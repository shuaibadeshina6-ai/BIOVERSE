import {
  LIFE_SIMULATOR_HABITATS,
  getLifeSimulatorOrganism,
  canOrganismEat,
} from "../data/lifeSimulatorCatalogue";

// ============================================
// DEFAULT SETTINGS
// ============================================

export const DEFAULT_LIFE_SIMULATOR_SETTINGS = {
  habitat: "forest",
  sunlight: 65,
  water: 70,
  temperature: 22,
  simulationSpeed: 1,
  maxOrganisms: 100,
};

let organismCounter = 0;

const clamp = (value, min, max) =>
  Math.max(min, Math.min(max, value));

const createInstanceId = () => {
  organismCounter += 1;
  return `life-${Date.now()}-${organismCounter}`;
};

const randomPosition = () => ({
  x: Math.round(8 + Math.random() * 84),
  y: Math.round(12 + Math.random() * 76),
});

const createEvent = (tick, type, message) => ({
  id: createInstanceId(),
  tick,
  type,
  message,
});

const addEvents = (world, events) => ({
  ...world,
  events: [...events, ...world.events].slice(0, 100),
});

// ============================================
// WORLD CREATION
// ============================================

export function createInitialLifeWorld(
  habitatId = "forest"
) {
  const habitat = LIFE_SIMULATOR_HABITATS.find(
    (item) => item.id === habitatId
  );

  if (!habitat) {
    throw new Error("Selected habitat does not exist.");
  }

  organismCounter = 0;

  const initialOrganisms =
    habitatId === "forest"
      ? [
          ["oak", 3],
          ["fern", 4],
          ["berry-bush", 2],
          ["caterpillar", 3],
          ["deer", 2],
          ["mouse", 3],
          ["butterfly", 2],
          ["frog", 2],
          ["snake", 1],
          ["fox", 1],
          ["mushroom", 3],
          ["earthworm", 3],
          ["bacteria", 2],
        ]
      : [
          ["grass", 5],
          ["wildflower", 3],
          ["acacia", 2],
          ["grasshopper", 4],
          ["rabbit", 3],
          ["mouse", 2],
          ["butterfly", 2],
          ["frog", 1],
          ["snake", 1],
          ["fox", 1],
          ["mushroom", 2],
          ["earthworm", 2],
          ["bacteria", 2],
        ];

  const organisms = [];

  initialOrganisms.forEach(([organismId, count]) => {
    const species = getLifeSimulatorOrganism(organismId);

    if (!species) return;

    for (let i = 0; i < count; i += 1) {
      const position = randomPosition();

      organisms.push({
        instanceId: createInstanceId(),
        organismId,
        name: species.name,
        x: position.x,
        y: position.y,
        energy: species.stats.energy,
        health: species.stats.health,
        age: 0,
        alive: true,
        lastFed: 0,
      });
    }
  });

  return {
    id: createInstanceId(),
    habitat: habitatId,
    organisms,
    environment: {
      sunlight: habitat.conditions.sunlight,
      water: habitat.conditions.water,
      temperature: habitat.conditions.temperature,
    },
    tick: 0,
    running: false,
    history: [],
    events: [
      createEvent(
        0,
        "system",
        `${habitat.name} ecosystem created.`
      ),
    ],
    createdAt: new Date().toISOString(),
  };
}

// ============================================
// ORGANISM MANAGEMENT
// ============================================

export function addLifeOrganism(
  world,
  organismId,
  position = null
) {
  const species = getLifeSimulatorOrganism(organismId);

  if (!species) {
    throw new Error("Organism not found in catalogue.");
  }

  if (!species.habitats.includes(world.habitat)) {
    throw new Error(
      `${species.name} is not compatible with this habitat.`
    );
  }

  if (
    world.organisms.length >=
    DEFAULT_LIFE_SIMULATOR_SETTINGS.maxOrganisms
  ) {
    throw new Error(
      "The ecosystem has reached its organism limit."
    );
  }

  const coordinates = position || randomPosition();

  const newOrganism = {
    instanceId: createInstanceId(),
    organismId,
    name: species.name,
    x: clamp(Number(coordinates.x) || 0, 0, 100),
    y: clamp(Number(coordinates.y) || 0, 0, 100),
    energy: species.stats.energy,
    health: species.stats.health,
    age: 0,
    alive: true,
    lastFed: world.tick,
  };

  return addEvents(
    {
      ...world,
      organisms: [...world.organisms, newOrganism],
    },
    [
      createEvent(
        world.tick,
        "introduced",
        `${species.name} introduced into the ecosystem.`
      ),
    ]
  );
}

export function removeLifeOrganism(world, instanceId) {
  const target = world.organisms.find(
    (item) => item.instanceId === instanceId
  );

  if (!target) return world;

  return addEvents(
    {
      ...world,
      organisms: world.organisms.filter(
        (item) => item.instanceId !== instanceId
      ),
    },
    [
      createEvent(
        world.tick,
        "removed",
        `${target.name} removed from the ecosystem.`
      ),
    ]
  );
}

// ============================================
// REAL FOOD AVAILABILITY
// ============================================

function findAvailableFood(
  organisms,
  consumer,
  foodId
) {
  return organisms.find((food) => {
    if (food.instanceId === consumer.instanceId) {
      return false;
    }

    if (!food.alive) return false;

    if (food.organismId !== foodId) {
      return false;
    }

    const foodSpecies = getLifeSimulatorOrganism(
      food.organismId
    );

    if (!foodSpecies) return false;

    // Plants can be grazed but are not immediately removed.
    if (foodSpecies.role === "Producer") {
      return food.energy > 0;
    }

    // Animals and other consumers are removed when eaten.
    return true;
  });
}

// ============================================
// MANUAL FEEDING
// ============================================

export function feedLifeOrganism(
  world,
  instanceId,
  foodOrganismId = null
) {
  const target = world.organisms.find(
    (item) => item.instanceId === instanceId
  );

  if (!target) {
    throw new Error("Organism not found.");
  }

  const species = getLifeSimulatorOrganism(
    target.organismId
  );

  if (!species || species.diet.length === 0) {
    throw new Error(
      "This organism cannot be fed directly."
    );
  }

  const foodId = foodOrganismId || species.diet[0];

  if (!canOrganismEat(target.organismId, foodId)) {
    throw new Error(
      `${species.name} does not normally eat this food.`
    );
  }

  const food = findAvailableFood(
    world.organisms,
    target,
    foodId
  );

  if (!food) {
    throw new Error(
      "This food is not currently available in the ecosystem."
    );
  }

  const foodSpecies = getLifeSimulatorOrganism(foodId);

  let organisms = [...world.organisms];

  if (foodSpecies.role === "Producer") {
    organisms = organisms.map((item) => {
      if (item.instanceId !== food.instanceId) {
        return item;
      }

      return {
        ...item,
        energy: Math.max(0, item.energy - 12),
        health: Math.max(0, item.health - 3),
      };
    });
  } else {
    organisms = organisms.filter(
      (item) => item.instanceId !== food.instanceId
    );
  }

  organisms = organisms.map((item) => {
    if (item.instanceId !== instanceId) {
      return item;
    }

    return {
      ...item,
      energy: clamp(item.energy + 25, 0, 200),
      health: clamp(item.health + 5, 0, 100),
      lastFed: world.tick,
    };
  });

  return addEvents(
    {
      ...world,
      organisms,
    },
    [
      createEvent(
        world.tick,
        "feeding",
        `${species.name} fed on ${foodSpecies.name}.`
      ),
    ]
  );
}

// ============================================
// ENVIRONMENT CONTROL
// ============================================

export function updateLifeEnvironment(world, changes = {}) {
  const environment = {
    sunlight: clamp(
      Number(changes.sunlight ?? world.environment.sunlight),
      0,
      100
    ),
    water: clamp(
      Number(changes.water ?? world.environment.water),
      0,
      100
    ),
    temperature: clamp(
      Number(
        changes.temperature ?? world.environment.temperature
      ),
      -10,
      50
    ),
  };

  return addEvents(
    {
      ...world,
      environment,
    },
    [
      createEvent(
        world.tick,
        "environment",
        "Environmental conditions were changed."
      ),
    ]
  );
}

// ============================================
// ENVIRONMENTAL FITNESS
// ============================================

function getEnvironmentalFitness(world, species) {
  const { sunlight, water, temperature } =
    world.environment;

  const idealConditions = {
    Plants: {
      sunlight: 70,
      water: 65,
      temperature: 22,
    },
    Herbivores: {
      sunlight: 60,
      water: 60,
      temperature: 22,
    },
    Omnivores: {
      sunlight: 60,
      water: 60,
      temperature: 22,
    },
    Pollinators: {
      sunlight: 70,
      water: 55,
      temperature: 23,
    },
    Carnivores: {
      sunlight: 60,
      water: 60,
      temperature: 22,
    },
    Decomposers: {
      sunlight: 40,
      water: 75,
      temperature: 22,
    },
    Microorganisms: {
      sunlight: 40,
      water: 70,
      temperature: 25,
    },
  };

  const ideal =
    idealConditions[species.group] ||
    idealConditions.Omnivores;

  const lightFitness =
    1 - Math.abs(sunlight - ideal.sunlight) / 100;

  const waterFitness =
    1 - Math.abs(water - ideal.water) / 100;

  const temperatureFitness =
    1 - Math.abs(temperature - ideal.temperature) / 45;

  return clamp(
    (
      lightFitness +
      waterFitness +
      temperatureFitness
    ) / 3,
    0.1,
    1
  );
}

// ============================================
// SIMULATION MOVEMENT
// ============================================

function moveOrganism(item, species) {
  if (species.stats.mobility <= 0) return item;

  const movement = species.stats.mobility * 0.35;

  return {
    ...item,
    x: clamp(
      item.x + (Math.random() * 2 - 1) * movement,
      3,
      97
    ),
    y: clamp(
      item.y + (Math.random() * 2 - 1) * movement,
      5,
      95
    ),
  };
}

// ============================================
// SIMULATION ENGINE
// ============================================

export function simulateLifeTick(world) {
  const nextTick = world.tick + 1;
  const events = [];

  let organisms = world.organisms.map((item) => ({
    ...item,
  }));

  // ------------------------------------------
  // 1. MOVEMENT AND ENVIRONMENTAL EFFECTS
  // ------------------------------------------

  organisms = organisms.map((item) => {
    const species = getLifeSimulatorOrganism(
      item.organismId
    );

    if (!species) return item;

    const fitness = getEnvironmentalFitness(
      world,
      species
    );

    let updated = moveOrganism(item, species);

    if (species.role === "Producer") {
      return {
        ...updated,
        energy: clamp(
          updated.energy + fitness * 3,
          0,
          200
        ),
        health: clamp(
          updated.health + (fitness - 0.5),
          0,
          100
        ),
      };
    }

    if (
      species.role === "Decomposer" ||
      species.role === "Detritivore"
    ) {
      return {
        ...updated,
        energy: clamp(
          updated.energy + fitness * 1.5 - 1,
          0,
          200
        ),
        age: updated.age + 1,
      };
    }

    const energyCost = fitness < 0.45 ? 6 : 4;

    return {
      ...updated,
      energy: Math.max(
        0,
        updated.energy - energyCost
      ),
      health: clamp(
        updated.health + (fitness - 0.6) * 2,
        0,
        100
      ),
      age: updated.age + 1,
    };
  });

  // ------------------------------------------
  // 2. FEEDING AND PREDATION
  // ------------------------------------------

  const feedingOrder = [...organisms].sort(
    (a, b) => a.energy - b.energy
  );

  feedingOrder.forEach((consumer) => {
    const currentConsumer = organisms.find(
      (item) =>
        item.instanceId === consumer.instanceId
    );

    if (!currentConsumer || currentConsumer.energy >= 160) {
      return;
    }

    const species = getLifeSimulatorOrganism(
      currentConsumer.organismId
    );

    if (!species || species.diet.length === 0) {
      return;
    }

    let availableFood = null;

    for (const foodId of species.diet) {
      availableFood = findAvailableFood(
        organisms,
        currentConsumer,
        foodId
      );

      if (availableFood) break;
    }

    if (!availableFood) return;

    const foodSpecies = getLifeSimulatorOrganism(
      availableFood.organismId
    );

    if (!foodSpecies) return;

    if (foodSpecies.role === "Producer") {
      organisms = organisms.map((item) => {
        if (
          item.instanceId !== availableFood.instanceId
        ) {
          return item;
        }

        return {
          ...item,
          energy: Math.max(0, item.energy - 12),
          health: Math.max(0, item.health - 3),
        };
      });
    } else {
      organisms = organisms.filter(
        (item) =>
          item.instanceId !== availableFood.instanceId
      );
    }

    organisms = organisms.map((item) => {
      if (
        item.instanceId !== currentConsumer.instanceId
      ) {
        return item;
      }

      return {
        ...item,
        energy: clamp(item.energy + 25, 0, 200),
        health: clamp(item.health + 3, 0, 100),
        lastFed: nextTick,
      };
    });

    events.push(
      createEvent(
        nextTick,
        "feeding",
        `${species.name} fed on ${foodSpecies.name}.`
      )
    );
  });

  // ------------------------------------------
  // 3. STARVATION
  // ------------------------------------------

  organisms = organisms.filter((item) => {
    const species = getLifeSimulatorOrganism(
      item.organismId
    );

    if (!species) return false;

    if (item.energy > 0 && item.health > 0) {
      return true;
    }

    // Producers can become damaged but do not
    // disappear simply because their energy is low.
    if (species.role === "Producer") {
      return true;
    }

    events.push(
      createEvent(
        nextTick,
        "death",
        `${item.name} died because of insufficient energy or health.`
      )
    );

    return false;
  });

  // ------------------------------------------
  // 4. REPRODUCTION
  // ------------------------------------------

  const reproductionCandidates = [...organisms];

  reproductionCandidates.forEach((parent) => {
    if (
      organisms.length >=
      DEFAULT_LIFE_SIMULATOR_SETTINGS.maxOrganisms
    ) {
      return;
    }

    const species = getLifeSimulatorOrganism(
      parent.organismId
    );

    if (!species) return;

    if (
      parent.energy < 110 ||
      parent.health < 70 ||
      species.stats.reproduction < 3
    ) {
      return;
    }

    const interval = Math.max(
      4,
      12 - species.stats.reproduction * 2
    );

    if (nextTick % interval !== 0) return;

    // Parent contributes energy to offspring.
    const parentIndex = organisms.findIndex(
      (item) => item.instanceId === parent.instanceId
    );

    if (parentIndex === -1) return;

    organisms[parentIndex] = {
      ...organisms[parentIndex],
      energy: Math.max(
        0,
        organisms[parentIndex].energy - 15
      ),
    };

    const position = {
      x: clamp(parent.x + (Math.random() * 12 - 6), 0, 100),
      y: clamp(parent.y + (Math.random() * 12 - 6), 0, 100),
    };

    organisms.push({
      instanceId: createInstanceId(),
      organismId: parent.organismId,
      name: parent.name,
      x: position.x,
      y: position.y,
      energy: Math.round(species.stats.energy * 0.7),
      health: 100,
      age: 0,
      alive: true,
      lastFed: nextTick,
    });

    events.push(
      createEvent(
        nextTick,
        "reproduction",
        `${parent.name} reproduced.`
      )
    );
  });

  // ------------------------------------------
  // 5. POPULATION RECORD
  // ------------------------------------------

  const populations = {};

  organisms.forEach((item) => {
    populations[item.organismId] =
      (populations[item.organismId] || 0) + 1;
  });

  const historyEntry = {
    tick: nextTick,
    totalPopulation: organisms.length,
    populations,
    environmentalFitness: Number(
      (
        organisms.length > 0
          ? organisms.reduce((sum, item) => {
              const species = getLifeSimulatorOrganism(
                item.organismId
              );

              return (
                sum +
                getEnvironmentalFitness(world, species)
              );
            }, 0) / organisms.length
          : 0
      ).toFixed(2)
    ),
  };

  return {
    ...world,
    organisms,
    tick: nextTick,
    history: [
      ...world.history,
      historyEntry,
    ].slice(-100),
    events: [
      ...events,
      ...world.events,
    ].slice(0, 100),
  };
}

// ============================================
// POPULATION STATISTICS
// ============================================

export function getLifePopulationStats(world) {
  const populations = {};
  const groups = {};

  world.organisms.forEach((item) => {
    populations[item.organismId] =
      (populations[item.organismId] || 0) + 1;

    const species = getLifeSimulatorOrganism(
      item.organismId
    );

    if (!species) return;

    groups[species.group] =
      (groups[species.group] || 0) + 1;
  });

  const producers = world.organisms.filter((item) => {
    const species = getLifeSimulatorOrganism(
      item.organismId
    );

    return species?.role === "Producer";
  }).length;

  const consumers = world.organisms.filter((item) => {
    const species = getLifeSimulatorOrganism(
      item.organismId
    );

    return Boolean(
      species && species.trophicLevel > 1
    );
  }).length;

  const decomposers = world.organisms.filter((item) => {
    const species = getLifeSimulatorOrganism(
      item.organismId
    );

    return (
      species?.role === "Decomposer" ||
      species?.role === "Detritivore"
    );
  }).length;

  return {
    total: world.organisms.length,
    speciesCount: Object.keys(populations).length,
    populations,
    groups,
    producers,
    consumers,
    decomposers,
    producerConsumerRatio:
      consumers > 0
        ? Number((producers / consumers).toFixed(2))
        : producers,
  };
}

// ============================================
// ECOSYSTEM ANALYSIS
// ============================================

export function analyseLifeEcosystem(world) {
  const stats = getLifePopulationStats(world);
  const messages = [];

  if (stats.total === 0) {
    messages.push(
      "The ecosystem contains no organisms."
    );
  }

  if (stats.producers === 0) {
    messages.push(
      "Warning: No producers are present. The ecosystem lacks its main biological energy input."
    );
  }

  if (stats.decomposers === 0) {
    messages.push(
      "Warning: Decomposers are absent. Nutrient recycling may be disrupted."
    );
  }

  if (
    stats.producers > 0 &&
    stats.consumers > stats.producers * 4
  ) {
    messages.push(
      "Consumer numbers are high relative to producers. Food availability may become a problem."
    );
  }

  if (stats.speciesCount < 4) {
    messages.push(
      "Species diversity is low. Consider introducing compatible organisms."
    );
  }

  if (stats.total > 0 && messages.length === 0) {
    messages.push(
      "The ecosystem currently contains producers, consumers and decomposers. Continue observing population changes."
    );
  }

  return {
    status:
      stats.total === 0
        ? "empty"
        : stats.producers === 0
          ? "critical"
          : stats.speciesCount < 4
            ? "fragile"
            : "developing",
    messages,
    statistics: stats,
    tick: world.tick,
  };
}

// ============================================
// RESET
// ============================================
export function resetLifeWorld(world) {
  return createInitialLifeWorld(world.habitat);
}

// ============================================
// HABITAT VALIDATION
// ============================================

export function isValidLifeHabitat(habitatId) {
  return LIFE_SIMULATOR_HABITATS.some(
    (habitat) => habitat.id === habitatId
  );
}