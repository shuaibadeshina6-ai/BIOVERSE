export const ASSESSMENT_LEVELS = [
  "100L",
  "200L",
  "300L",
  "400L",
  "500L",
  "600L",
  "Postgraduate",
  "Masters",
  "PhD",
];

export const ASSESSMENT_TYPES = [
  {
    id: "practice",
    name: "Practice Quiz",
    description: "Untimed revision and knowledge checks.",
    icon: "BookOpen",
  },
  {
    id: "examination",
    name: "Examination",
    description: "Structured, timed academic examinations.",
    icon: "GraduationCap",
  },
  {
    id: "theory",
    name: "Theory Assessment",
    description: "Written scientific explanations and essays.",
    icon: "FileText",
  },
  {
    id: "practical",
    name: "Practical Assessment",
    description: "Laboratory procedures, observations and interpretation.",
    icon: "Microscope",
  },
  {
    id: "mixed",
    name: "Mixed Assessment",
    description: "A combination of objective, theory and practical questions.",
    icon: "Layers",
  },
];

export const QUESTION_TYPES = [
  {
    id: "mcq",
    name: "Multiple Choice",
    automaticallyMarked: true,
  },
  {
    id: "true_false",
    name: "True or False",
    automaticallyMarked: true,
  },
  {
    id: "fill_blank",
    name: "Fill in the Blank",
    automaticallyMarked: true,
  },
  {
    id: "short_answer",
    name: "Short Answer",
    automaticallyMarked: false,
  },
  {
    id: "essay",
    name: "Essay",
    automaticallyMarked: false,
  },
  {
    id: "practical",
    name: "Practical Interpretation",
    automaticallyMarked: false,
  },
];

export const ASSESSMENT_DISCIPLINES = [
  "Biochemistry",
  "Microbiology",
  "Botany",
  "Zoology",
  "Biology",
  "Anatomy",
  "Physiology",
  "Genetics",
  "Molecular Biology",
  "Cell Biology",
  "Ecology",
  "Evolutionary Biology",
  "Neuroscience",
  "Immunology",
  "Parasitology",
  "Virology",
  "Mycology",
  "Biotechnology",
  "Pharmacology",
  "Biomedical Science",
  "Marine Biology",
  "Environmental Biology",
  "Bioinformatics",
];

export const ASSESSMENT_RULES = {
  minimumQuestions: 1,
  maximumQuestions: 200,
  defaultDurationMinutes: 30,
  minimumDurationMinutes: 1,
  maximumDurationMinutes: 300,
  allowRetakes: true,
  shuffleQuestions: false,
  showCorrectAnswersAfterSubmission: true,
  requireSubmissionBeforeResults: true,
};

export const ASSESSMENT_CATEGORIES = [
  {
    id: "foundations",
    name: "Foundations",
    description: "Fundamental concepts and introductory scientific principles.",
  },
  {
    id: "conceptual",
    name: "Conceptual Understanding",
    description: "Understanding scientific ideas, mechanisms and relationships.",
  },
  {
    id: "application",
    name: "Scientific Application",
    description: "Applying scientific knowledge to unfamiliar situations.",
  },
  {
    id: "calculations",
    name: "Scientific Calculations",
    description: "Numerical problems, equations, units and data interpretation.",
  },
  {
    id: "laboratory",
    name: "Laboratory Science",
    description: "Experimental methods, equipment, safety and observations.",
  },
  {
    id: "research",
    name: "Research and Analysis",
    description: "Research interpretation, experimental design and evidence evaluation.",
  },
];

export const STARTER_QUESTIONS = [
  {
    id: "BIO-MCQ-001",
    discipline: "Biology",
    level: "100L",
    topic: "Cell Biology",
    category: "foundations",
    type: "mcq",
    difficulty: "Easy",
    marks: 2,
    question: "Which organelle is primarily responsible for ATP production in eukaryotic cells?",
    options: [
      "Ribosome",
      "Mitochondrion",
      "Golgi apparatus",
      "Lysosome",
    ],
    correctAnswer: "Mitochondrion",
    explanation: "Mitochondria are the principal sites of aerobic cellular respiration and ATP production in eukaryotic cells.",
  },
  {
    id: "BIO-MCQ-002",
    discipline: "Biology",
    level: "100L",
    topic: "Cell Biology",
    category: "conceptual",
    type: "mcq",
    difficulty: "Easy",
    marks: 2,
    question: "Which structure controls the movement of substances into and out of a cell?",
    options: [
      "Cell membrane",
      "Nucleolus",
      "Chromosome",
      "Ribosome",
    ],
    correctAnswer: "Cell membrane",
    explanation: "The plasma membrane regulates the movement of substances between the cell and its environment.",
  },
  {
    id: "MIC-MCQ-001",
    discipline: "Microbiology",
    level: "100L",
    topic: "Microbial Structure",
    category: "foundations",
    type: "mcq",
    difficulty: "Easy",
    marks: 2,
    question: "Which structure is characteristic of most bacterial cells?",
    options: [
      "Membrane-bound nucleus",
      "70S ribosomes",
      "Mitochondria",
      "Chloroplasts",
    ],
    correctAnswer: "70S ribosomes",
    explanation: "Bacteria are prokaryotes and possess 70S ribosomes. They do not have membrane-bound nuclei or mitochondria.",
  },
  {
    id: "MIC-MCQ-002",
    discipline: "Microbiology",
    level: "200L",
    topic: "Bacterial Identification",
    category: "laboratory",
    type: "mcq",
    difficulty: "Medium",
    marks: 3,
    question: "Which staining method differentiates bacteria based on cell wall characteristics?",
    options: [
      "Simple staining",
      "Gram staining",
      "Negative staining",
      "Endospore staining",
    ],
    correctAnswer: "Gram staining",
    explanation: "Gram staining differentiates bacteria into Gram-positive and Gram-negative groups based on cell envelope properties.",
  },
  {
    id: "BIOC-MCQ-001",
    discipline: "Biochemistry",
    level: "100L",
    topic: "Enzymes",
    category: "foundations",
    type: "mcq",
    difficulty: "Easy",
    marks: 2,
    question: "What is the primary function of an enzyme?",
    options: [
      "Increase activation energy",
      "Lower activation energy",
      "Change the equilibrium constant",
      "Become permanently consumed",
    ],
    correctAnswer: "Lower activation energy",
    explanation: "Enzymes act as biological catalysts and increase reaction rates by lowering activation energy.",
  },
  {
    id: "GEN-MCQ-001",
    discipline: "Genetics",
    level: "100L",
    topic: "Mendelian Genetics",
    category: "application",
    type: "mcq",
    difficulty: "Medium",
    marks: 3,
    question: "In a monohybrid cross between two heterozygous parents (Aa × Aa), what is the expected genotypic ratio?",
    options: [
      "3:1",
      "1:2:1",
      "1:1",
      "9:3:3:1",
    ],
    correctAnswer: "1:2:1",
    explanation: "The possible genotypes are AA, Aa, Aa and aa, giving a 1:2:1 genotypic ratio.",
  },
  {
    id: "BOT-MCQ-001",
    discipline: "Botany",
    level: "100L",
    topic: "Plant Physiology",
    category: "foundations",
    type: "mcq",
    difficulty: "Easy",
    marks: 2,
    question: "Which plant tissue is mainly responsible for transporting water?",
    options: [
      "Phloem",
      "Xylem",
      "Epidermis",
      "Cortex",
    ],
    correctAnswer: "Xylem",
    explanation: "Xylem transports water and dissolved mineral nutrients from roots towards other parts of the plant.",
  },
  {
    id: "ZOO-MCQ-001",
    discipline: "Zoology",
    level: "100L",
    topic: "Animal Diversity",
    category: "foundations",
    type: "mcq",
    difficulty: "Easy",
    marks: 2,
    question: "Which feature is characteristic of arthropods?",
    options: [
      "Jointed appendages",
      "Absence of an exoskeleton",
      "A single undivided cell",
      "Lack of bilateral organisation",
    ],
    correctAnswer: "Jointed appendages",
    explanation: "Arthropods possess segmented bodies, jointed appendages and a chitinous exoskeleton.",
  },
  {
    id: "MOL-MCQ-001",
    discipline: "Molecular Biology",
    level: "200L",
    topic: "Molecular Genetics",
    category: "conceptual",
    type: "mcq",
    difficulty: "Medium",
    marks: 3,
    question: "Which enzyme synthesises RNA using a DNA template during transcription?",
    options: [
      "DNA ligase",
      "RNA polymerase",
      "DNA helicase",
      "Reverse transcriptase",
    ],
    correctAnswer: "RNA polymerase",
    explanation: "RNA polymerase reads the DNA template strand and synthesises a complementary RNA molecule.",
  },
  {
    id: "IMM-MCQ-001",
    discipline: "Immunology",
    level: "200L",
    topic: "Immune System",
    category: "foundations",
    type: "mcq",
    difficulty: "Medium",
    marks: 3,
    question: "Which cells are primarily responsible for producing antibodies?",
    options: [
      "Neutrophils",
      "Plasma cells",
      "Platelets",
      "Red blood cells",
    ],
    correctAnswer: "Plasma cells",
    explanation: "Plasma cells are differentiated B lymphocytes that secrete antibodies.",
  },
  {
    id: "ECO-MCQ-001",
    discipline: "Ecology",
    level: "200L",
    topic: "Ecosystem Ecology",
    category: "application",
    type: "mcq",
    difficulty: "Medium",
    marks: 3,
    question: "What is the primary source of energy for most ecosystems?",
    options: [
      "Soil minerals",
      "Sunlight",
      "Decomposers",
      "Wind",
    ],
    correctAnswer: "Sunlight",
    explanation: "Most ecosystems receive their energy from sunlight, which photosynthetic organisms convert into chemical energy.",
  },
  {
    id: "PHY-MCQ-001",
    discipline: "Physiology",
    level: "200L",
    topic: "Human Physiology",
    category: "conceptual",
    type: "mcq",
    difficulty: "Medium",
    marks: 3,
    question: "Which part of the nephron is the main site of blood filtration?",
    options: [
      "Collecting duct",
      "Glomerulus",
      "Loop of Henle",
      "Distal convoluted tubule",
    ],
    correctAnswer: "Glomerulus",
    explanation: "Blood plasma is filtered from glomerular capillaries into Bowman's capsule.",
  },
  {
    id: "ANA-MCQ-001",
    discipline: "Anatomy",
    level: "100L",
    topic: "Human Anatomy",
    category: "foundations",
    type: "mcq",
    difficulty: "Easy",
    marks: 2,
    question: "Which bone forms the upper arm?",
    options: [
      "Radius",
      "Ulna",
      "Humerus",
      "Femur",
    ],
    correctAnswer: "Humerus",
    explanation: "The humerus is the long bone of the upper arm, extending between the shoulder and elbow.",
  },
  {
    id: "BIOINF-MCQ-001",
    discipline: "Bioinformatics",
    level: "300L",
    topic: "Biological Databases",
    category: "research",
    type: "mcq",
    difficulty: "Medium",
    marks: 3,
    question: "What is a primary purpose of biological sequence databases?",
    options: [
      "Store and organise biological sequence information",
      "Replace laboratory experiments",
      "Generate all scientific conclusions automatically",
      "Measure organism body temperature",
    ],
    correctAnswer: "Store and organise biological sequence information",
    explanation: "Sequence databases organise DNA, RNA and protein sequences for retrieval, comparison and research.",
  },
  {
    id: "BIO-TF-001",
    discipline: "Biology",
    level: "100L",
    topic: "Cell Biology",
    category: "foundations",
    type: "true_false",
    difficulty: "Easy",
    marks: 1,
    question: "All living cells possess a plasma membrane.",
    correctAnswer: true,
    explanation: "The plasma membrane forms the boundary of cells and regulates exchange with the environment.",
  },
  {
    id: "MIC-SHORT-001",
    discipline: "Microbiology",
    level: "200L",
    topic: "Microbial Growth",
    category: "conceptual",
    type: "short_answer",
    difficulty: "Medium",
    marks: 5,
    question: "Explain two factors that can influence bacterial growth.",
    markingGuide: [
      "Temperature and its effect on enzyme activity.",
      "pH and its effect on cellular processes.",
      "Nutrient availability.",
      "Oxygen availability.",
      "Water availability.",
    ],
    explanation: "Bacterial growth depends on environmental conditions that influence metabolism, enzyme activity and cellular reproduction.",
  },
  {
    id: "BIO-PRACT-001",
    discipline: "Biology",
    level: "200L",
    topic: "Microscopy",
    category: "laboratory",
    type: "practical",
    difficulty: "Medium",
    marks: 10,
    question: "A student observes a prepared specimen under a light microscope. Describe the correct approach to focusing and recording observations.",
    markingGuide: [
      "Place and secure the prepared slide.",
      "Begin with the lowest objective lens.",
      "Use the coarse adjustment carefully at low power.",
      "Use fine adjustment for sharper focus.",
      "Adjust illumination appropriately.",
      "Record labelled observations accurately.",
    ],
    explanation: "Correct microscopy technique improves image clarity and reduces the risk of damaging the slide or objective lens.",
  },
];

export function getAssessmentQuestions(filters = {}) {
  const {
    discipline,
    level,
    topic,
    category,
    type,
    difficulty,
    search,
  } = filters;

  const term = String(search || "").trim().toLowerCase();

  return STARTER_QUESTIONS.filter((question) => {
    if (discipline && question.discipline !== discipline) return false;
    if (level && question.level !== level) return false;
    if (topic && question.topic !== topic) return false;
    if (category && question.category !== category) return false;
    if (type && question.type !== type) return false;
    if (difficulty && question.difficulty !== difficulty) return false;

    if (
      term &&
      ![
        question.question,
        question.topic,
        question.discipline,
        question.id,
      ]
        .join(" ")
        .toLowerCase()
        .includes(term)
    ) {
      return false;
    }

    return true;
  });
}

export function getAssessmentTopics(discipline) {
  const questions = discipline
    ? getAssessmentQuestions({ discipline })
    : STARTER_QUESTIONS;

  return [...new Set(questions.map((question) => question.topic))];
}

export function getAssessmentStatistics() {
  return {
    totalQuestions: STARTER_QUESTIONS.length,
    totalDisciplines: new Set(
      STARTER_QUESTIONS.map((question) => question.discipline)
    ).size,
    objectiveQuestions: STARTER_QUESTIONS.filter((question) =>
      ["mcq", "true_false", "fill_blank"].includes(question.type)
    ).length,
    writtenQuestions: STARTER_QUESTIONS.filter((question) =>
      ["short_answer", "essay", "practical"].includes(question.type)
    ).length,
  };
}