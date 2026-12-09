export const virtualLabCategories = [
  {
    id: "mixing",
    name: "Mix & Prepare",
    description: "Prepare and combine supported laboratory materials.",
    icon: "FlaskConical",
  },
  {
    id: "microscopy",
    name: "Examine & Identify",
    description: "Explore simulated specimens and microscopic structures.",
    icon: "Microscope",
  },
  {
    id: "experiments",
    name: "Experiments",
    description: "Investigate scientific processes through simulations.",
    icon: "Activity",
  },
  {
    id: "analysis",
    name: "Data Analysis",
    description: "Calculate, visualise and interpret scientific results.",
    icon: "ChartLine",
  },
];

export const virtualLabMaterials = [
  {
    id: "water",
    name: "Distilled Water",
    category: "Solvent",
    formula: "H₂O",
    description: "A model solvent used in supported solution simulations.",
    supported: true,
  },
  {
    id: "sodium-chloride",
    name: "Sodium Chloride",
    category: "Solute",
    formula: "NaCl",
    description: "Common salt used in concentration and dilution models.",
    supported: true,
  },
  {
    id: "sucrose",
    name: "Sucrose",
    category: "Solute",
    formula: "C₁₂H₂₂O₁₁",
    description: "A sugar used in supported solution preparation models.",
    supported: true,
  },
  {
    id: "food-dye",
    name: "Food Colouring",
    category: "Indicator",
    formula: "Mixture",
    description: "A visual material for observing simulated mixing and diffusion.",
    supported: true,
  },
];

export const virtualLabSpecimens = [
  {
    id: "onion-epidermis",
    name: "Onion Epidermal Cells",
    category: "Plant Biology",
    discipline: "Botany",
    magnifications: [40, 100, 400],
    description:
      "A simulated plant epidermal specimen used to study cell arrangement and cell walls.",
    observations: [
      "Cells appear arranged in a regular pattern.",
      "Distinct cell boundaries represent cell walls.",
      "The nucleus may be visible in a suitably stained specimen.",
    ],
    structures: [
      "Cell wall",
      "Cell membrane",
      "Cytoplasm",
      "Nucleus",
      "Vacuole",
    ],
  },
  {
    id: "cheek-epithelium",
    name: "Cheek Epithelial Cells",
    category: "Animal Biology",
    discipline: "Zoology",
    magnifications: [40, 100, 400],
    description:
      "A simulated animal cell specimen for examining epithelial cell structure.",
    observations: [
      "Cells have irregular or rounded outlines.",
      "A distinct nucleus may be visible.",
      "A rigid plant-like cell wall is absent.",
    ],
    structures: [
      "Cell membrane",
      "Cytoplasm",
      "Nucleus",
    ],
  },
  {
    id: "bacterial-smear",
    name: "Prepared Bacterial Smear",
    category: "Microbiology",
    discipline: "Microbiology",
    magnifications: [400, 1000],
    description:
      "A schematic prepared specimen illustrating common bacterial cell shapes.",
    observations: [
      "Cells may appear spherical, rod-shaped or spiral.",
      "Cell arrangement varies between illustrative examples.",
      "A schematic image cannot establish the identity of an unknown bacterium.",
    ],
    structures: [
      "Cocci",
      "Bacilli",
      "Spirilla",
      "Cell arrangement",
    ],
  },
];

export const virtualLabExperiments = [
  {
    id: "solution-concentration",
    title: "Solution Concentration",
    category: "mixing",
    discipline: "Chemistry",
    level: "Beginner",
    description:
      "Investigate how solute mass and solution volume influence concentration.",
    objective:
      "Understand mass concentration and its relationship with solution volume.",
    model: "mass-concentration",
    variables: [
      "Solute mass",
      "Solution volume",
    ],
    output: "Concentration in grams per litre (g/L).",
  },
  {
    id: "serial-dilution",
    title: "Solution Dilution",
    category: "mixing",
    discipline: "Chemistry",
    level: "Intermediate",
    description:
      "Explore how dilution changes the concentration of a solution.",
    objective:
      "Understand the relationship between initial and final concentrations.",
    model: "dilution",
    variables: [
      "Initial concentration",
      "Initial volume",
      "Final volume",
    ],
    output: "Final concentration.",
  },
  {
    id: "diffusion-model",
    title: "Diffusion Simulation",
    category: "experiments",
    discipline: "Biology",
    level: "Beginner",
    description:
      "Explore how particles spread from regions of higher concentration to lower concentration.",
    objective:
      "Understand the relationship between concentration gradients and diffusion.",
    model: "diffusion",
    variables: [
      "Initial concentration difference",
      "Temperature",
      "Simulation time",
    ],
    output: "A model of changing concentration distribution.",
  },
  {
    id: "microscope-exploration",
    title: "Virtual Microscopy",
    category: "microscopy",
    discipline: "Biology",
    level: "Beginner",
    description:
      "Explore prepared specimens at different microscope magnifications.",
    objective:
      "Understand magnification and recognise visible specimen structures.",
    model: "microscopy",
    variables: [
      "Specimen",
      "Magnification",
    ],
    output: "Simulated microscopic observations.",
  },
];

export const virtualLabRules = {
  simulationNotice:
    "Virtual laboratory results are educational simulations, not physical experimental measurements.",

  unsupportedNotice:
    "This material combination does not yet have a validated simulation model.",

  safetyNotice:
    "Do not use this educational simulator as authorisation to perform real chemical, biological or physical experiments.",

  identificationNotice:
    "Specimen observations are educational aids. They do not independently confirm the identity of an unknown real-world sample.",
};