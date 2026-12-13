export const scienceHubModules = [
  {
    id: "genetics",
    name: "Genetics Simulator",
    shortName: "Genetics",
    description:
      "Explore genes, DNA, inheritance patterns, genetic crosses, mutations and hereditary traits.",
    category: "Molecular Biology",
    icon: "Dna",
    color: "#8b5cf6",
    level: "Beginner to Advanced",
    status: "Available",
    features: [
      "DNA and gene exploration",
      "Genotype and phenotype analysis",
      "Punnett square generator",
      "Monohybrid and dihybrid crosses",
      "Dominant and recessive inheritance",
      "Mutation exploration",
      "Genetic probability calculations",
    ],
    learningObjectives: [
      "Distinguish between genes, alleles, genotypes and phenotypes.",
      "Predict inheritance patterns using genetic crosses.",
      "Calculate genotype and phenotype ratios.",
      "Explain how mutations influence genetic variation.",
      "Interpret patterns of Mendelian inheritance.",
    ],
    route: "genetics",
  },
  {
    id: "evolution",
    name: "Evolution Explorer",
    shortName: "Evolution",
    description:
      "Investigate how populations change across generations through natural selection, adaptation, mutation and evolutionary processes.",
    category: "Evolutionary Biology",
    icon: "GitBranch",
    color: "#16a34a",
    level: "Beginner to Advanced",
    status: "Available",
    features: [
      "Natural selection simulator",
      "Adaptation exploration",
      "Population variation",
      "Mutation and selection",
      "Genetic drift",
      "Gene flow",
      "Evolutionary modelling",
      "Allele frequency analysis",
    ],
    learningObjectives: [
      "Explain the mechanisms of biological evolution.",
      "Explore how natural selection changes populations.",
      "Distinguish genetic drift from natural selection.",
      "Understand adaptation and reproductive fitness.",
      "Interpret evolutionary changes across generations.",
    ],
    route: "evolution",
  },
  {
    id: "ecosystem",
    name: "Ecosystem Simulator",
    shortName: "Ecosystems",
    description:
      "Build and investigate interactive ecosystems by exploring organisms, food webs, population changes and environmental relationships.",
    category: "Ecology",
    icon: "Trees",
    color: "#0d9488",
    level: "Beginner to Advanced",
    status: "Available",
    features: [
      "Ecosystem modelling",
      "Food chain relationships",
      "Interactive food webs",
      "Predator-prey relationships",
      "Population dynamics",
      "Energy transfer",
      "Environmental disturbance",
      "Biodiversity analysis",
    ],
    learningObjectives: [
      "Identify biotic and abiotic ecosystem components.",
      "Explain energy transfer through trophic levels.",
      "Investigate predator-prey relationships.",
      "Understand population fluctuations.",
      "Evaluate the effects of environmental changes.",
    ],
    route: "ecosystem",
  },
];

export const getScienceHubModule = (moduleId) =>
  scienceHubModules.find(
    (module) => module.id === moduleId
  );

export const getAvailableScienceHubModules = () =>
  scienceHubModules.filter(
    (module) => module.status === "Available"
  );

export const getScienceHubModulesByCategory = (category) =>
  scienceHubModules.filter(
    (module) => module.category === category
  );

export const scienceHubCategories = [
  "Molecular Biology",
  "Evolutionary Biology",
  "Ecology",
];