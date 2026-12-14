import {
  LIFE_SIMULATOR_HABITATS,
  getLifeSimulatorOrganism,
  canOrganismEat,
} from "../data/lifeSimulatorCatalogue";

// ============================================
// DEFAULT SIMULATION SETTINGS
// ============================================

export const DEFAULT_LIFE_SIMULATOR_SETTINGS = {
  habitat: "forest",
  sunlight: 65,
  water: 70,
  temperature: 22,
  simulationSpeed: 1,
  maxOrganisms: 100,
};

// ============================================
// WORLD CREATION
// ============================================

let organismCounter = 0;

const createInstanceId = () => {
  organismCounter += 1;
  return `life-${Date.now()}-${organismCounter}`;
};

const clamp = (value, min, max) =>
  Math.max(min, Math.min(max, value));

const randomPosition = () => ({
  x: Math.round(8 + Math.random() * 84),
  y: Math.round(12 + Math.random() * 76),
});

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
    for (let i = 0; i < count; i += 1) {
      const organism = getLifeSimulatorOrganism(organismId);

      if (!organism) continue;

      organisms.push({
        instanceId: createInstanceId(),
        organismId,
        name: organism.name,
        x: randomPosition().x,
        y: randomPosition().y,
        energy: organism.stats.energy,
        health: organism.stats.health,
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
      {
        id: createInstanceId(),
        tick: 0,
        type: "system",
        message: `${habitat.name} ecosystem created.`,
      },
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
  const organism = getLifeSimulatorOrganism(organismId);

  if (!organism) {
    throw new Error("Organism not found in catalogue.");
  }

  if (!organism.habitats.includes(world.habitat)) {
    throw new Error(
      `${organism.name} is not compatible with this habitat.`
    );
  }

  if (
    world.organisms.length >=
    DEFAULT_LIFE_SIMULATOR_SETTINGS.maxOrganisms
  ) {
    throw new Error("The ecosystem has reached its organism limit.");
  }

  const coordinates = position || randomPosition();

  const newOrganism = {
    instanceId: createInstanceId(),
    organismId,
    name: organism.name,
    x: clamp(coordinates.x, 0, 100),
    y: clamp(coordinates.y, 0, 100),
    energy: organism.stats.energy,
    health: organism.stats.health,
    age: 0,
    alive: true,
    lastFed: 0,
  };

  return {
    ...world,
    organisms: [...world.organisms, newOrganism],
    events: [
      {
        id: createInstanceId(),
        tick: world.tick,
        type: "introduced",
        message: `${organism.name} introduced into the ecosystem.`,
      },
      ...world.events,
    ].slice(0, 100),
  };
}

export function removeLifeOrganism(world, instanceId) {
  const target = world.organisms.find(
    (item) => item.instanceId === instanceId
  );

  if (!target) return world;

  return {
    ...world,
    organisms: world.organisms.filter(
      (item) => item.instanceId !== instanceId
    ),
    events: [
      {
        id: createInstanceId(),
        tick: world.tick,
        type: "removed",
        message: `${target.name} removed from the ecosystem.`,
      },
      ...world.events,
    ].slice(0, 100),
  };
}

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

  const organism = getLifeSimulatorOrganism(
    target.organismId
  );

  if (!organism || organism.diet.length === 0) {
    throw new Error("This organism cannot be fed this way.");
  }

  const foodId = foodOrganismId || organism.diet[0];

  if (!organism.diet.includes(foodId)) {
    throw new Error(
      `${organism.name} does not normally eat this food.`
    );
  }

  const food = getLifeSimulatorOrganism(foodId);

  if (!food) {
    throw new Error("Food source not found.");
  }

  const updatedOrganisms = world.organisms.map((item) => {
    if (item.instanceId !== instanceId) return item;

    return {
      ...item,
      energy: clamp(item.energy + 25, 0, 200),
      health: clamp(item.health + 5, 0, 100),
      lastFed: world.tick,
    };
  });

  return {
    ...world,
    organisms: updatedOrganisms,
    events: [
      {
        id: createInstanceId(),
        tick: world.tick,
        type: "feeding",
        message: `${organism.name} was provided with ${food.name}.`,
      },
      ...world.events,
    ].slice(0, 100),
  };
}

// ============================================
// ENVIRONMENT CONTROL
// ============================================

export function updateLifeEnvironment(world, changes) {
  const environment = {
    sunlight: clamp(
      changes.sunlight ?? world.environment.sunlight,
      0,
      100
    ),
    water: clamp(
      changes.water ?? world.environment.water,
      0,
      100
    ),
    temperature: clamp(
      changes.temperature ?? world.environment.temperature,
      -10,
      50
    ),
  };

  return {
    ...world,
    environment,
    events: [
      {
        id: createInstanceId(),
        tick: world.tick,
        type: "environment",
        message: "Environmental conditions were changed.",
      },
      ...world.events,
    ].slice(0, 100),
  };
}

// ============================================
// ECOSYSTEM CONDITIONS
// ============================================

function getEnvironmentalFitness(world) {
  const { sunlight, water, temperature } =
    world.environment;

  const lightFitness = 1 - Math.abs(sunlight - 65) / 100;
  const waterFitness = 1 - Math.abs(water - 65) / 100;
  const temperatureFitness =
    1 - Math.abs(temperature - 22) / 45;

  return clamp(
    (lightFitness + waterFitness + temperatureFitness) / 3,
    0.1,
    1
  );
}

// ============================================
// SIMULATION EVENTS
// ============================================

function createEvent(tick, type, message) {
  return {
    id: createInstanceId(),
    tick,
    type,
    message,
  };
}

// ============================================
// SIMULATION ENGINE
// ============================================

export function simulateLifeTick(world) {
  const nextTick = world.tick + 1;
  const fitness = getEnvironmentalFitness(world);

  let organisms = world.organisms.map((item) => ({
    ...item,
  }));

  const events = [];

  // ------------------------------------------
  // 1. PLANT REGENERATION
  // ------------------------------------------

  organisms = organisms.map((item) => {
    const organism = getLifeSimulatorOrganism(
      item.organismId
    );

    if (organism?.role !== "Producer") return item;

    const growth = Math.max(0, fitness * 3);

    return {
      ...item,
      energy: clamp(item.energy + growth, 0, 200),
      health: clamp(
        item.health + (fitness - 0.5),
        0,
        100
      ),
    };
  });

  // ------------------------------------------
  // 2. ANIMAL ENERGY CONSUMPTION
  // ------------------------------------------

  organisms = organisms.map((item) => {
    const organism = getLifeSimulatorOrganism(
      item.organismId
    );

    if (
      !organism ||
      organism.role === "Producer" ||
      organism.role === "Decomposer"
    ) {
      return item;
    }

    return {
      ...item,
      energy: Math.max(0, item.energy - 4),
      age: item.age + 1,
    };
  });

  // ------------------------------------------
  // 3. FEEDING INTERACTIONS
  // ------------------------------------------

  const feedingPredators = organisms.filter((item) => {
    const organism = getLifeSimulatorOrganism(
      item.organismId
    );

    return (
      organism &&
      organism.diet.length > 0 &&
      organism.role !== "Producer" &&
      organism.role !== "Decomposer" &&
      item.energy < 160
    );
  });

  feedingPredators.forEach((predator) => {
    const predatorInfo = getLifeSimulatorOrganism(
      predator.organismId
    );

    if (!predatorInfo) return;

    const availableFood = organisms.find((prey) => {
      if (prey.instanceId === predator.instanceId) {
        return false;
      }

      if (!prey.alive) return false;

      return canOrganismEat(
        predator.organismId,
        prey.organismId
      );
    });

    if (!availableFood) return;

    const foodInfo = getLifeSimulatorOrganism(
      availableFood.organismId
    );

    if (!foodInfo) return;

    // Plant feeding reduces plant energy rather
    // than removing the entire plant organism.
    if (foodInfo.role === "Producer") {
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
      if (item.instanceId !== predator.instanceId) {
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
        `${predatorInfo.name} fed on ${foodInfo.name}.`
      )
    );
  });

  // ------------------------------------------
  // 4. DECOMPOSER ACTIVITY
  // ------------------------------------------

  organisms = organisms.map((item) => {
    const organism = getLifeSimulatorOrganism(
      item.organismId
    );

    if (
      organism?.role !== "Decomposer" &&
      organism?.role !== "Detritivore"
    ) {
      return item;
    }

    return {
      ...item,
      energy: clamp(item.energy + 2, 0, 200),
      health: clamp(item.health + 0.5, 0, 100),
    };
  });

  // ------------------------------------------
  // 5. STARVATION
  // ------------------------------------------

  organisms = organisms.filter((item) => {
    if (item.energy > 0) return true;

    const organism = getLifeSimulatorOrganism(
      item.organismId
    );

    if (!organism || organism.role === "Producer") {
      return true;
    }

    events.push(
      createEvent(
        nextTick,
        "death",
        `${item.name} died because of insufficient energy.`
      )
    );

    return false;
  });

  // ------------------------------------------
  // 6. REPRODUCTION
  // ------------------------------------------

  const reproductionCandidates = [...organisms];

  reproductionCandidates.forEach((parent) => {
    const organism = getLifeSimulatorOrganism(
      parent.organismId
    );

    if (!organism) return;

    if (parent.energy < 110 || parent.health < 60) {
      return;
    }

    if (organism.stats.reproduction < 3) return;

    if (
      organisms.length >=
      DEFAULT_LIFE_SIMULATOR_SETTINGS.maxOrganisms
    ) {
      return;
    }

    // Reproduction is simplified and controlled
    // by simulation ticks for predictable teaching.
    const reproductionInterval = Math.max(
      4,
      12 - organism.stats.reproduction * 2
    );

    if (nextTick % reproductionInterval !== 0) {
      return;
    }

    const childPosition = {
      x: clamp(parent.x + (Math.random() * 12 - 6), 0, 100),
      y: clamp(parent.y + (Math.random() * 12 - 6), 0, 100),
    };

    organisms.push({
      instanceId: createInstanceId(),
      organismId: parent.organismId,
      name: parent.name,
      x: childPosition.x,
      y: childPosition.y,
      energy: Math.round(organism.stats.energy * 0.7),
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
  // 7. POPULATION RECORD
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
      fitness.toFixed(2)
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

  world.organisms.forEach((item) => {
    populations[item.organismId] =
      (populations[item.organismId] || 0) + 1;
  });

  const groups = {};

  world.organisms.forEach((item) => {
    const organism = getLifeSimulatorOrganism(
      item.organismId
    );

    if (!organism) return;

    groups[organism.group] =
      (groups[organism.group] || 0) + 1;
  });

  const total = world.organisms.length;

  const producers = world.organisms.filter((item) => {
    const organism = getLifeSimulatorOrganism(
      item.organismId
    );

    return organism?.role === "Producer";
  }).length;

  const consumers = world.organisms.filter((item) => {
    const organism = getLifeSimulatorOrganism(
      item.organismId
    );

    return (
      organism &&
      organism.trophicLevel > 1
    );
  }).length;

  const decomposers = world.organisms.filter((item) => {
    const organism = getLifeSimulatorOrganism(
      item.organismId
    );

    return (
      organism?.role === "Decomposer" ||
      organism?.role === "Detritivore"
    );
  }).length;

  return {
    total,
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
// SIMULATION RESET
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