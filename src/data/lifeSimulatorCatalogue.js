// BIOVERSE LIFE SIMULATOR
// Organism catalogue for the free beta.
// Biological values are simplified for educational simulation.

export const LIFE_SIMULATOR_HABITATS = [
  {
    id: "grassland",
    name: "Grassland",
    description:
      "An open habitat containing grasses, flowering plants, insects, grazing animals and predators.",
    conditions: {
      sunlight: 75,
      water: 55,
      temperature: 24,
    },
    background: "grassland",
    availableOrganismIds: [
      "grass",
      "wildflower",
      "acacia",
      "grasshopper",
      "rabbit",
      "mouse",
      "butterfly",
      "frog",
      "snake",
      "fox",
      "eagle",
      "mushroom",
      "earthworm",
      "bacteria",
    ],
  },
  {
    id: "forest",
    name: "Forest",
    description:
      "A habitat containing trees, shrubs, insects, birds, mammals and decomposers.",
    conditions: {
      sunlight: 60,
      water: 75,
      temperature: 21,
    },
    background: "forest",
    availableOrganismIds: [
      "oak",
      "fern",
      "berry-bush",
      "caterpillar",
      "deer",
      "mouse",
      "butterfly",
      "frog",
      "snake",
      "fox",
      "eagle",
      "mushroom",
      "earthworm",
      "bacteria",
    ],
  },
];

export const LIFE_SIMULATOR_GROUPS = [
  "Plants",
  "Herbivores",
  "Omnivores",
  "Pollinators",
  "Carnivores",
  "Decomposers",
  "Microorganisms",
];

export const LIFE_SIMULATOR_ORGANISMS = [
  // PRODUCERS
  {
    id: "grass",
    name: "Grass",
    emoji: "🌾",
    group: "Plants",
    role: "Producer",
    trophicLevel: 1,
    habitats: ["grassland"],
    diet: [],
    foodFor: ["grasshopper", "rabbit", "mouse"],
    description:
      "Grass captures sunlight through photosynthesis and forms the base of many grassland food webs.",
    care: "Needs sunlight, water and suitable soil.",
    stats: {
      energy: 100,
      health: 100,
      mobility: 0,
      reproduction: 3,
    },
  },
  {
    id: "wildflower",
    name: "Wildflower",
    emoji: "🌼",
    group: "Plants",
    role: "Producer",
    trophicLevel: 1,
    habitats: ["grassland"],
    diet: [],
    foodFor: ["grasshopper", "butterfly"],
    description:
      "Flowering plants produce sugars through photosynthesis and provide nectar and leaves for other organisms.",
    care: "Needs sunlight, water and suitable soil.",
    stats: {
      energy: 100,
      health: 100,
      mobility: 0,
      reproduction: 2,
    },
  },
  {
    id: "acacia",
    name: "Acacia Tree",
    emoji: "🌳",
    group: "Plants",
    role: "Producer",
    trophicLevel: 1,
    habitats: ["grassland"],
    diet: [],
    foodFor: ["caterpillar", "deer"],
    description:
      "A woody producer that provides leaves, shelter and resources for grassland organisms.",
    care: "Needs sunlight, water, space and suitable soil.",
    stats: {
      energy: 140,
      health: 100,
      mobility: 0,
      reproduction: 1,
    },
  },
  {
    id: "oak",
    name: "Oak Tree",
    emoji: "🌳",
    group: "Plants",
    role: "Producer",
    trophicLevel: 1,
    habitats: ["forest"],
    diet: [],
    foodFor: ["caterpillar", "deer", "mouse"],
    description:
      "A forest tree that provides food and shelter while converting light energy into chemical energy.",
    care: "Needs light, water, nutrients and room to grow.",
    stats: {
      energy: 150,
      health: 100,
      mobility: 0,
      reproduction: 1,
    },
  },
  {
    id: "fern",
    name: "Fern",
    emoji: "🌿",
    group: "Plants",
    role: "Producer",
    trophicLevel: 1,
    habitats: ["forest"],
    diet: [],
    foodFor: ["caterpillar", "deer"],
    description:
      "A non-flowering vascular plant that reproduces using spores and often grows in moist, shaded environments.",
    care: "Prefers moisture and filtered light.",
    stats: {
      energy: 90,
      health: 100,
      mobility: 0,
      reproduction: 2,
    },
  },
  {
    id: "berry-bush",
    name: "Berry Bush",
    emoji: "🫐",
    group: "Plants",
    role: "Producer",
    trophicLevel: 1,
    habitats: ["forest"],
    diet: [],
    foodFor: ["mouse", "butterfly", "deer"],
    description:
      "A flowering shrub that provides leaves, nectar and fruits for animals.",
    care: "Needs sunlight, water and suitable soil.",
    stats: {
      energy: 100,
      health: 100,
      mobility: 0,
      reproduction: 2,
    },
  },

  // HERBIVORES
  {
    id: "grasshopper",
    name: "Grasshopper",
    emoji: "🦗",
    group: "Herbivores",
    role: "Primary consumer",
    trophicLevel: 2,
    habitats: ["grassland"],
    diet: ["grass", "wildflower"],
    foodFor: ["frog", "snake", "eagle"],
    description:
      "A plant-eating insect that transfers energy from producers to insect-eating animals.",
    care: "Needs plant food, suitable temperature and shelter.",
    stats: {
      energy: 65,
      health: 100,
      mobility: 3,
      reproduction: 3,
    },
  },
  {
    id: "caterpillar",
    name: "Caterpillar",
    emoji: "🐛",
    group: "Herbivores",
    role: "Primary consumer",
    trophicLevel: 2,
    habitats: ["forest"],
    diet: ["oak", "fern", "acacia"],
    foodFor: ["frog"],
    description:
      "A plant-feeding larva that may develop into an adult butterfly or moth.",
    care: "Needs suitable host leaves and protection.",
    stats: {
      energy: 55,
      health: 100,
      mobility: 1,
      reproduction: 2,
    },
  },
  {
    id: "rabbit",
    name: "Rabbit",
    emoji: "🐇",
    group: "Herbivores",
    role: "Primary consumer",
    trophicLevel: 2,
    habitats: ["grassland"],
    diet: ["grass", "wildflower"],
    foodFor: ["fox", "eagle"],
    description:
      "A grazing mammal that feeds on vegetation and serves as prey for predators.",
    care: "Needs vegetation, water, shelter and space.",
    stats: {
      energy: 85,
      health: 100,
      mobility: 4,
      reproduction: 4,
    },
  },
  {
    id: "deer",
    name: "Deer",
    emoji: "🦌",
    group: "Herbivores",
    role: "Primary consumer",
    trophicLevel: 2,
    habitats: ["forest", "grassland"],
    diet: ["oak", "fern", "acacia", "berry-bush"],
    foodFor: ["fox"],
    description:
      "A browsing herbivore that feeds on leaves, shoots and other plant material.",
    care: "Needs vegetation, water and cover.",
    stats: {
      energy: 110,
      health: 100,
      mobility: 3,
      reproduction: 2,
    },
  },

  // OMNIVORES
  {
    id: "mouse",
    name: "Field Mouse",
    emoji: "🐁",
    group: "Omnivores",
    role: "Primary consumer",
    trophicLevel: 2,
    habitats: ["grassland", "forest"],
    diet: ["grass", "oak", "berry-bush", "wildflower"],
    foodFor: ["snake", "fox", "eagle"],
    description:
      "A small omnivorous mammal that eats seeds, plant material and some invertebrates.",
    care: "Needs food, nesting cover and protection.",
    stats: {
      energy: 60,
      health: 100,
      mobility: 4,
      reproduction: 4,
    },
  },

  // POLLINATORS
  {
    id: "butterfly",
    name: "Butterfly",
    emoji: "🦋",
    group: "Pollinators",
    role: "Pollinator",
    trophicLevel: 2,
    habitats: ["grassland", "forest"],
    diet: ["wildflower", "berry-bush"],
    foodFor: ["frog"],
    description:
      "An insect that commonly feeds on nectar and can transfer pollen between flowers.",
    care: "Needs nectar sources and suitable host plants.",
    stats: {
      energy: 50,
      health: 100,
      mobility: 4,
      reproduction: 2,
    },
  },

  // CARNIVORES
  {
    id: "frog",
    name: "Frog",
    emoji: "🐸",
    group: "Carnivores",
    role: "Secondary consumer",
    trophicLevel: 3,
    habitats: ["grassland", "forest"],
    diet: ["grasshopper", "caterpillar", "butterfly"],
    foodFor: ["snake", "eagle"],
    description:
      "An insect-eating amphibian that depends on suitable moisture and clean habitat conditions.",
    care: "Needs moisture, shelter and small invertebrates.",
    stats: {
      energy: 70,
      health: 100,
      mobility: 3,
      reproduction: 2,
    },
  },
  {
    id: "snake",
    name: "Grass Snake",
    emoji: "🐍",
    group: "Carnivores",
    role: "Secondary consumer",
    trophicLevel: 3,
    habitats: ["grassland", "forest"],
    diet: ["mouse", "frog"],
    foodFor: ["eagle"],
    description:
      "A predator that feeds on small vertebrates and helps regulate their populations.",
    care: "Needs prey, cover and suitable temperature.",
    stats: {
      energy: 90,
      health: 100,
      mobility: 2,
      reproduction: 1,
    },
  },
  {
    id: "fox",
    name: "Fox",
    emoji: "🦊",
    group: "Carnivores",
    role: "Secondary consumer",
    trophicLevel: 3,
    habitats: ["grassland", "forest"],
    diet: ["rabbit", "mouse", "deer"],
    foodFor: [],
    description:
      "An adaptable predator and omnivore that feeds on small mammals and other available food.",
    care: "Needs prey, territory and shelter.",
    stats: {
      energy: 105,
      health: 100,
      mobility: 4,
      reproduction: 2,
    },
  },
  {
    id: "eagle",
    name: "Eagle",
    emoji: "🦅",
    group: "Carnivores",
    role: "Apex predator",
    trophicLevel: 4,
    habitats: ["grassland", "forest"],
    diet: ["rabbit", "mouse", "snake", "frog", "grasshopper"],
    foodFor: [],
    description:
      "A large bird of prey that can occupy a high trophic level in a food web.",
    care: "Needs prey, nesting habitat and territory.",
    stats: {
      energy: 125,
      health: 100,
      mobility: 5,
      reproduction: 1,
    },
  },

  // DECOMPOSERS
  {
    id: "mushroom",
    name: "Mushroom",
    emoji: "🍄",
    group: "Decomposers",
    role: "Decomposer",
    trophicLevel: 0,
    habitats: ["grassland", "forest"],
    diet: ["dead-organic-matter"],
    foodFor: [],
    description:
      "The visible fruiting body of a fungus. Fungal hyphae break down organic material and recycle nutrients.",
    care: "Needs organic matter, moisture and suitable temperature.",
    stats: {
      energy: 80,
      health: 100,
      mobility: 0,
      reproduction: 2,
    },
  },
  {
    id: "earthworm",
    name: "Earthworm",
    emoji: "🪱",
    group: "Decomposers",
    role: "Detritivore",
    trophicLevel: 1,
    habitats: ["grassland", "forest"],
    diet: ["dead-organic-matter"],
    foodFor: ["frog"],
    description:
      "A detritivore that consumes decaying organic matter and helps aerate soil.",
    care: "Needs moist soil and organic material.",
    stats: {
      energy: 45,
      health: 100,
      mobility: 1,
      reproduction: 2,
    },
  },

  // MICROORGANISMS
  {
    id: "bacteria",
    name: "Soil Bacteria",
    emoji: "🦠",
    group: "Microorganisms",
    role: "Decomposer",
    trophicLevel: 0,
    habitats: ["grassland", "forest"],
    diet: ["dead-organic-matter"],
    foodFor: [],
    description:
      "Soil bacteria include many species that decompose organic matter and contribute to nutrient cycling.",
    care: "Needs suitable moisture, nutrients, pH and temperature.",
    stats: {
      energy: 40,
      health: 100,
      mobility: 0,
      reproduction: 5,
    },
  },
];

// LOOKUP FUNCTIONS

export const getLifeSimulatorOrganism = (organismId) =>
  LIFE_SIMULATOR_ORGANISMS.find(
    (organism) => organism.id === organismId
  ) || null;

export const getOrganismsForHabitat = (habitatId) => {
  const habitat = LIFE_SIMULATOR_HABITATS.find(
    (item) => item.id === habitatId
  );

  if (!habitat) return [];

  return LIFE_SIMULATOR_ORGANISMS.filter(
    (organism) =>
      habitat.availableOrganismIds.includes(organism.id)
  );
};

export const getOrganismsByGroup = (habitatId) => {
  const organisms = getOrganismsForHabitat(habitatId);

  return LIFE_SIMULATOR_GROUPS.map((group) => ({
    group,
    organisms: organisms.filter(
      (organism) => organism.group === group
    ),
  })).filter((item) => item.organisms.length > 0);
};

export const canOrganismEat = (predatorId, preyId) => {
  const predator = getLifeSimulatorOrganism(predatorId);

  return Boolean(
    predator && predator.diet.includes(preyId)
  );
};

export const getOrganismCompatibility = (
  organismId,
  habitatId
) => {
  const organism = getLifeSimulatorOrganism(organismId);

  return Boolean(
    organism && organism.habitats.includes(habitatId)
  );
};