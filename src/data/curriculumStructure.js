export const ACADEMIC_LEVELS = [
  {
    id: "100L",
    name: "100 Level",
    stage: "Foundation",
    description:
      "Introduces fundamental principles, terminology, scientific thinking and essential concepts.",
    minimumCourses: 6,
  },
  {
    id: "200L",
    name: "200 Level",
    stage: "Intermediate",
    description:
      "Develops deeper conceptual understanding, core scientific mechanisms and foundational applications.",
    minimumCourses: 6,
  },
  {
    id: "300L",
    name: "300 Level",
    stage: "Advanced Undergraduate",
    description:
      "Explores advanced theories, experimental methods, specialised knowledge and practical applications.",
    minimumCourses: 6,
  },
  {
    id: "400L",
    name: "400 Level",
    stage: "Specialisation",
    description:
      "Develops advanced disciplinary competence, independent analysis and research preparation.",
    minimumCourses: 6,
  },
  {
    id: "500L-600L",
    name: "500–600 Level",
    stage: "Postgraduate",
    description:
      "Covers master's-level specialisation, advanced research methods, critical analysis and professional practice.",
    minimumCourses: 6,
  },
  {
    id: "PHD",
    name: "PhD",
    stage: "Doctoral Research",
    description:
      "Focuses on original research, advanced scholarship, critical evaluation and contributions to scientific knowledge.",
    minimumCourses: 6,
  },
];

export const DISCIPLINES = [
  {
    id: "anatomy",
    name: "Anatomy",
    category: "Human and Organismal Biology",
    description: "The study of biological structures and their organisation.",
  },
  {
    id: "biochemistry",
    name: "Biochemistry",
    category: "Molecular and Cellular Sciences",
    description: "The chemistry of living organisms and biological processes.",
  },
  {
    id: "microbiology",
    name: "Microbiology",
    category: "Microbial and Health Sciences",
    description: "The study of microorganisms and their biological activities.",
  },
  {
    id: "botany",
    name: "Botany",
    category: "Plant and Environmental Sciences",
    description: "The scientific study of plants and their biological systems.",
  },
  {
    id: "zoology",
    name: "Zoology",
    category: "Human and Organismal Biology",
    description: "The scientific study of animals and their biology.",
  },
  {
    id: "genetics",
    name: "Genetics",
    category: "Molecular and Cellular Sciences",
    description: "The study of heredity, genes and biological variation.",
  },
  {
    id: "cell-biology",
    name: "Cell Biology",
    category: "Molecular and Cellular Sciences",
    description: "The study of cells, their structures and functions.",
  },
  {
    id: "molecular-biology",
    name: "Molecular Biology",
    category: "Molecular and Cellular Sciences",
    description: "The study of biological processes at the molecular level.",
  },
  {
    id: "ecology",
    name: "Ecology",
    category: "Plant and Environmental Sciences",
    description: "The study of organisms and their interactions with environments.",
  },
  {
    id: "evolutionary-biology",
    name: "Evolutionary Biology",
    category: "Human and Organismal Biology",
    description: "The study of evolutionary processes and biological diversity.",
  },
  {
    id: "physiology",
    name: "Physiology",
    category: "Human and Organismal Biology",
    description: "The study of how living organisms and their systems function.",
  },
  {
    id: "immunology",
    name: "Immunology",
    category: "Microbial and Health Sciences",
    description: "The study of immune systems and biological defence mechanisms.",
  },
  {
    id: "parasitology",
    name: "Parasitology",
    category: "Microbial and Health Sciences",
    description: "The study of parasites, hosts and host-parasite relationships.",
  },
  {
    id: "mycology",
    name: "Mycology",
    category: "Microbial and Health Sciences",
    description: "The scientific study of fungi.",
  },
  {
    id: "virology",
    name: "Virology",
    category: "Microbial and Health Sciences",
    description: "The study of viruses and viral interactions with hosts.",
  },
  {
    id: "biotechnology",
    name: "Biotechnology",
    category: "Applied and Emerging Sciences",
    description: "The application of biological systems to develop useful technologies.",
  },
  {
    id: "bioinformatics",
    name: "Bioinformatics",
    category: "Applied and Emerging Sciences",
    description: "The use of computational methods to analyse biological information.",
  },
  {
    id: "neuroscience",
    name: "Neuroscience",
    category: "Human and Organismal Biology",
    description: "The study of the nervous system and its functions.",
  },
  {
    id: "marine-biology",
    name: "Marine Biology",
    category: "Plant and Environmental Sciences",
    description: "The study of marine organisms and ocean ecosystems.",
  },
  {
    id: "environmental-biology",
    name: "Environmental Biology",
    category: "Plant and Environmental Sciences",
    description: "The study of biological systems in relation to the environment.",
  },
  {
    id: "entomology",
    name: "Entomology",
    category: "Human and Organismal Biology",
    description: "The scientific study of insects.",
  },
  {
    id: "pathology",
    name: "Pathology",
    category: "Microbial and Health Sciences",
    description: "The study of disease processes and their effects on organisms.",
  },
  {
    id: "developmental-biology",
    name: "Developmental Biology",
    category: "Molecular and Cellular Sciences",
    description: "The study of growth, development and biological differentiation.",
  },
];

export const COURSE_REQUIREMENTS = {
  minimumCoursesPerLevel: 6,
  minimumLevelsPerDiscipline: 6,
  minimumCoursesPerDiscipline: 36,

  requiredCourseFields: [
    "id",
    "code",
    "title",
    "discipline",
    "academicLevel",
    "creditUnits",
    "description",
    "learningOutcomes",
    "modules",
    "assessmentStructure",
    "references",
  ],

  requiredLessonElements: [
    "learningObjectives",
    "detailedExplanation",
    "scientificExamples",
    "realWorldApplications",
    "diagramsAndIllustrations",
    "revisionQuestions",
    "lessonSummary",
    "references",
  ],

  doctoralRequirements: [
    "advancedResearchMethods",
    "criticalLiteratureAnalysis",
    "researchDesign",
    "scientificArgumentation",
    "researchEthics",
    "originalResearchDevelopment",
  ],
};

export const CURRICULUM_STATISTICS = {
  disciplines: DISCIPLINES.length,
  academicLevels: ACADEMIC_LEVELS.length,
  minimumCoursesPerDiscipline: 36,
  minimumTotalCourses:
    DISCIPLINES.length * ACADEMIC_LEVELS.length * 6,
};