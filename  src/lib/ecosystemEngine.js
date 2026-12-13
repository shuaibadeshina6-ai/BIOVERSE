export const DEFAULT_ECOSYSTEM_SETTINGS = {
  initialProducers: 500,
  initialHerbivores: 100,
  initialPredators: 20,
  carryingCapacity: 1000,
  growthRate: 0.35,
  herbivoreConsumption: 0.002,
  predatorEfficiency: 0.0008,
  predatorMortality: 0.15,
  environmentalChange: 0,
  generations: 100,
};

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function safeNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

export function calculateEcosystemStep(populations, settings) {
  const producers = Math.max(0, populations.producers);
  const herbivores = Math.max(0, populations.herbivores);
  const predators = Math.max(0, populations.predators);

  const capacity = Math.max(
    1,
    safeNumber(settings.carryingCapacity, 1000)
  );

  const growthRate = clamp(
    safeNumber(settings.growthRate, 0.35),
    0,
    2
  );

  const consumption = clamp(
    safeNumber(settings.herbivoreConsumption, 0.002),
    0,
    0.02
  );

  const predatorEfficiency = clamp(
    safeNumber(settings.predatorEfficiency, 0.0008),
    0,
    0.02
  );

  const predatorMortality = clamp(
    safeNumber(settings.predatorMortality, 0.15),
    0,
    1
  );

  const environmentalChange = clamp(
    safeNumber(settings.environmentalChange, 0),
    -0.5,
    0.5
  );

  // Producer growth follows a logistic growth model.
  const effectiveCapacity = Math.max(
    1,
    capacity * (1 + environmentalChange)
  );

  const producerGrowth =
    growthRate *
    producers *
    (1 - producers / effectiveCapacity);

  // Herbivores consume producers.
  const producerConsumption =
    consumption * producers * herbivores;

  const nextProducers = Math.max(
    0,
    producers + producerGrowth - producerConsumption
  );

  // Herbivore reproduction depends on available food.
  const foodAvailability =
    producers / (producers + 200);

  const herbivoreBirths =
    herbivores * 0.3 * foodAvailability;

  const herbivorePredation =
    predatorEfficiency * herbivores * predators;

  const nextHerbivores = Math.max(
    0,
    herbivores +
      herbivoreBirths -
      herbivorePredation -
      herbivores * 0.08
  );

  // Predator growth depends on captured prey.
  const predatorBirths =
    predatorEfficiency *
    herbivores *
    predators *
    0.8;

  const nextPredators = Math.max(
    0,
    predators +
      predatorBirths -
      predators * predatorMortality
  );

  return {
    producers: nextProducers,
    herbivores: nextHerbivores,
    predators: nextPredators,
  };
}

export function simulateEcosystem(settings = {}) {
  const config = {
    ...DEFAULT_ECOSYSTEM_SETTINGS,
    ...settings,
  };

  let populations = {
    producers: Math.max(0, safeNumber(config.initialProducers, 500)),
    herbivores: Math.max(0, safeNumber(config.initialHerbivores, 100)),
    predators: Math.max(0, safeNumber(config.initialPredators, 20)),
  };

  const generations = Math.round(
    clamp(safeNumber(config.generations, 100), 1, 500)
  );

  const history = [
    {
      generation: 0,
      ...populations,
    },
  ];

  for (let generation = 1; generation <= generations; generation++) {
    populations = calculateEcosystemStep(
      populations,
      config
    );

    history.push({
      generation,
      ...populations,
    });
  }

  const initial = history[0];
  const final = history[history.length - 1];

  return {
    settings: config,
    history,
    initial,
    final,
    changes: {
      producers: final.producers - initial.producers,
      herbivores: final.herbivores - initial.herbivores,
      predators: final.predators - initial.predators,
    },
    totalPopulation:
      final.producers +
      final.herbivores +
      final.predators,
  };
}

export function getPopulationStatus(population, initialPopulation) {
  if (population <= 0.01) {
    return {
      status: "Extinct",
      description: "The population has collapsed.",
    };
  }

  const change =
    initialPopulation > 0
      ? (population - initialPopulation) / initialPopulation
      : 0;

  if (change > 0.2) {
    return {
      status: "Growing",
      description: "The population has increased significantly.",
    };
  }

  if (change < -0.2) {
    return {
      status: "Declining",
      description: "The population has decreased significantly.",
    };
  }

  return {
    status: "Relatively Stable",
    description: "The population has remained relatively stable.",
  };
}

export function analyseEcosystem(result) {
  const populations = [
    {
      name: "Producers",
      value: result.final.producers,
      initial: result.initial.producers,
    },
    {
      name: "Herbivores",
      value: result.final.herbivores,
      initial: result.initial.herbivores,
    },
    {
      name: "Predators",
      value: result.final.predators,
      initial: result.initial.predators,
    },
  ];

  const extinct = populations.filter(
    (item) => item.value <= 0.01
  );

  if (extinct.length > 0) {
    return {
      title: "Ecosystem Imbalance Detected",
      description: `${extinct.map((item) => item.name).join(", ")} experienced population collapse. This may disrupt the food web.`,
      condition: "critical",
    };
  }

  const declining = populations.filter(
    (item) =>
      item.initial > 0 &&
      item.value < item.initial * 0.5
  );

  if (declining.length > 0) {
    return {
      title: "Population Decline",
      description: `${declining.map((item) => item.name).join(", ")} declined substantially during the simulation.`,
      condition: "warning",
    };
  }

  return {
    title: "Ecosystem Populations Maintained",
    description:
      "No population experienced complete collapse. Examine the graph to understand how populations changed over time.",
    condition: "stable",
  };
}

export function formatPopulation(value) {
  return Math.round(value).toLocaleString();
}