export const DEFAULT_ECOSYSTEM_SETTINGS = {
  initialProducers: 1000,
  initialHerbivores: 120,
  initialPredators: 25,
  carryingCapacity: 1500,
  growthRate: 0.25,
  environmentalChange: 0,
  generations: 100,
};

const clamp = (value, min, max) =>
  Math.min(max, Math.max(min, value));

const safeNumber = (value) =>
  Number.isFinite(value) ? value : 0;

export function simulateEcosystem(settings = {}) {
  const config = {
    ...DEFAULT_ECOSYSTEM_SETTINGS,
    ...settings,
  };

  let producers = Math.max(0, config.initialProducers);
  let herbivores = Math.max(0, config.initialHerbivores);
  let predators = Math.max(0, config.initialPredators);

  const initial = {
    producers,
    herbivores,
    predators,
  };

  const history = [
    {
      generation: 0,
      producers,
      herbivores,
      predators,
    },
  ];

  const generations = clamp(
    Math.floor(config.generations),
    1,
    500
  );

  const carryingCapacity = Math.max(
    1,
    config.carryingCapacity
  );

  const growthRate = clamp(config.growthRate, 0, 1);

  const environmentalChange = clamp(
    config.environmentalChange,
    -0.5,
    0.5
  );

  for (let generation = 1; generation <= generations; generation++) {
    const environmentalFactor = Math.max(
      0.1,
      1 + environmentalChange
    );

    const currentCapacity =
      carryingCapacity * environmentalFactor;

    const producerGrowth =
      growthRate *
      producers *
      (1 - producers / currentCapacity);

    const herbivoreConsumption =
      Math.min(
        producers,
        herbivores * 0.035
      );

    const producerLoss =
      herbivoreConsumption * 0.65;

    const herbivoreGrowth =
      herbivores *
      (
        0.16 *
          (producers / Math.max(1, producers + 150)) -
        0.045
      );

    const predatorConsumption =
      Math.min(
        herbivores,
        predators * 0.045
      );

    const herbivoreLoss =
      predatorConsumption * 0.8;

    const predatorGrowth =
      predators *
      (
        0.12 *
          (herbivores / Math.max(1, herbivores + 40)) -
        0.035
      );

    producers = clamp(
      producers + producerGrowth - producerLoss,
      0,
      currentCapacity * 1.5
    );

    herbivores = clamp(
      herbivores +
        herbivoreGrowth -
        herbivoreLoss,
      0,
      10000
    );

    predators = clamp(
      predators + predatorGrowth,
      0,
      5000
    );

    if (producers < 0.5) producers = 0;
    if (herbivores < 0.5) herbivores = 0;
    if (predators < 0.5) predators = 0;

    history.push({
      generation,
      producers: safeNumber(producers),
      herbivores: safeNumber(herbivores),
      predators: safeNumber(predators),
    });
  }

  const final = {
    producers: Math.round(producers),
    herbivores: Math.round(herbivores),
    predators: Math.round(predators),
  };

  const totalPopulation =
    final.producers +
    final.herbivores +
    final.predators;

  return {
    initial,
    final,
    history,
    totalPopulation,
    generations,
  };
}

export function getPopulationStatus(population, initial) {
  const current = Math.max(0, safeNumber(population));
  const starting = Math.max(0, safeNumber(initial));

  if (current === 0) {
    return {
      status: "Extinct",
      description:
        "This population has fallen to zero in the simulation.",
    };
  }

  if (starting === 0) {
    return {
      status: "Established",
      description:
        "A population has become established in the simulated ecosystem.",
    };
  }

  const change = ((current - starting) / starting) * 100;

  if (change > 10) {
    return {
      status: "Growing",
      description: `The population increased by ${Math.round(change)}% from its starting value.`,
    };
  }

  if (change < -10) {
    return {
      status: "Declining",
      description: `The population decreased by ${Math.round(Math.abs(change))}% from its starting value.`,
    };
  }

  return {
    status: "Stable",
    description:
      "The population has remained relatively close to its starting value.",
  };
}

export function analyseEcosystem(result) {
  const producers = result.final.producers;
  const herbivores = result.final.herbivores;
  const predators = result.final.predators;

  const extinctCount = [
    producers,
    herbivores,
    predators,
  ].filter((population) => population === 0).length;

  if (extinctCount >= 2) {
    return {
      condition: "critical",
      title: "Ecosystem Collapse",
      description:
        "Multiple populations have become extinct. The simulated ecosystem has experienced severe ecological disruption.",
    };
  }

  if (extinctCount === 1) {
    return {
      condition: "critical",
      title: "Population Extinction Detected",
      description:
        "One population has become extinct. This may disrupt feeding relationships and affect the remaining organisms.",
    };
  }

  const producerHerbivoreRatio =
    producers / Math.max(1, herbivores);

  if (producerHerbivoreRatio < 1.5 || predators > herbivores) {
    return {
      condition: "warning",
      title: "Ecological Imbalance",
      description:
        "The relationship between populations suggests possible ecological pressure. Changes in food availability or predation may affect ecosystem stability.",
    };
  }

  return {
    condition: "stable",
    title: "Relatively Balanced Ecosystem",
    description:
      "All three populations remain present. The simulated food-chain relationships show no immediate sign of population collapse.",
  };
}

export function formatPopulation(value) {
  return Math.round(safeNumber(value)).toLocaleString();
}