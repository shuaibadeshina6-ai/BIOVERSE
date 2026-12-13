export const scienceHubModules = [
  {
    id: "genetics",
    name: "Genetics Simulator",
    shortName: "Genetics",
    description:
      "Explore genes, DNA, inheritance patterns, genetic crosses, mutations and the transmission of hereditary traits.",
    category: "Molecular Biology",
    icon: "Dna",
    color: "purple",
    level: "Beginner to Advanced",
    status: "Available",
    features: [
      "DNA and gene exploration",
      "Genotype and phenotype analysis",
      "Punnett square generator",
      "Monohybrid and dihybrid crosses",
      "Dominant and recessive inheritance",
      "Incomplete dominance and codominance",
      "Sex-linked inheritance",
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
    color: "green",
    level: "Beginner to Advanced",
    status: "Coming Soon",
    features: [
      "Natural selection simulator",
      "Adaptation exploration",
      "Population variation",
      "Mutation and selection",
      "Genetic drift",
      "Gene flow",
      "Speciation exploration",
      "Evolutionary timelines",
      "Phylogenetic relationships",
    ],
    learningObjectives: [
      "Explain the mechanisms of biological evolution.",
      "Explore how natural selection changes populations.",
      "Distinguish genetic drift from natural selection.",
      "Understand adaptation and reproductive fitness.",
      "Interpret evolutionary relationships.",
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
    color: "teal",
    level: "Beginner to Advanced",
    status: "Coming Soon",
    features: [
      "Ecosystem construction",
      "Food chain modelling",
      "Interactive food webs",
      "Predator-prey relationships",
      "Population dynamics",
      "Energy transfer",
      "Nutrient cycling",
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
  {
    id: "case-studies",
    name: "Case Study Centre",
    shortName: "Case Studies",
    description:
      "Solve realistic biological, medical, microbiological and ecological investigations through evidence-based scientific reasoning.",
    category: "Applied Life Sciences",
    icon: "ClipboardList",
    color: "orange",
    level: "Intermediate to Advanced",
    status: "Coming Soon",
    features: [
      "Clinical investigation cases",
      "Microbial identification cases",
      "Genetic disorder investigations",
      "Ecological problem-solving",
      "Laboratory result interpretation",
      "Evidence analysis",
      "Diagnostic reasoning",
      "Interactive scientific decisions",
      "Case assessment and feedback",
    ],
    learningObjectives: [
      "Analyse scientific evidence systematically.",
      "Develop and evaluate scientific hypotheses.",
      "Interpret biological and laboratory findings.",
      "Apply theoretical knowledge to real-world problems.",
      "Communicate evidence-based conclusions.",
    ],
    route: "case-studies",
  },
  {
    id: "field-science",
    name: "Field Science Centre",
    shortName: "Field Science",
    description:
      "Experience biological fieldwork through biodiversity surveys, ecological sampling, specimen observations and environmental investigations.",
    category: "Field Biology",
    icon: "Compass",
    color: "emerald",
    level: "Beginner to Advanced",
    status: "Coming Soon",
    features: [
      "Virtual field exploration",
      "Biodiversity surveys",
      "Quadrat sampling",
      "Transect sampling",
      "Population estimation",
      "Species observation records",
      "Habitat assessment",
      "Environmental monitoring",
      "Field data analysis",
    ],
    learningObjectives: [
      "Understand biological field sampling methods.",
      "Conduct virtual biodiversity investigations.",
      "Estimate population distribution and abundance.",
      "Record and interpret ecological observations.",
      "Understand relationships between organisms and habitats.",
    ],
    route: "field-science",
  },
  {
    id: "practicals",
    name: "Interactive Scientific Practicals",
    shortName: "Scientific Practicals",
    description:
      "Perform guided virtual scientific experiments, manipulate experimental variables, collect results and interpret laboratory observations.",
    category: "Experimental Biology",
    icon: "FlaskConical",
    color: "blue",
    level: "Beginner to Advanced",
    status: "Coming Soon",
    features: [
      "Virtual experiment environments",
      "Interactive experimental procedures",
      "Laboratory equipment exploration",
      "Variable manipulation",
      "Experimental observations",
      "Results recording",
      "Graph generation",
      "Scientific error analysis",
      "Practical assessments",
    ],
    learningObjectives: [
      "Understand experimental design.",
      "Identify independent and dependent variables.",
      "Apply scientific laboratory procedures.",
      "Record and analyse experimental results.",
      "Evaluate experimental errors and limitations.",
    ],
    route: "practicals",
  },
  {
    id: "microscopy",
    name: "Advanced Microscopy & Specimen Exploration",
    shortName: "Microscopy",
    description:
      "Explore cells, tissues, microorganisms and biological specimens through interactive microscopy and structured specimen investigations.",
    category: "Cell Biology and Microscopy",
    icon: "Microscope",
    color: "pink",
    level: "Beginner to Advanced",
    status: "Coming Soon",
    features: [
      "Virtual microscope environment",
      "Magnification exploration",
      "Cell structure investigation",
      "Plant and animal tissue exploration",
      "Microorganism examination",
      "Specimen comparison",
      "Cellular structure identification",
      "Microscope operation guidance",
      "Microscopy knowledge assessments",
    ],
    learningObjectives: [
      "Identify major cellular structures.",
      "Understand microscope magnification.",
      "Differentiate plant and animal cells.",
      "Recognise important tissue structures.",
      "Interpret microscopic observations.",
    ],
    route: "microscopy",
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
  "Applied Life Sciences",
  "Field Biology",
  "Experimental Biology",
  "Cell Biology and Microscopy",
];