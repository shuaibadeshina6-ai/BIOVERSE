// ======================================================
// BIOVERSE — REFERENCE LIBRARY
// Recommended textbooks, open resources and research links
// ======================================================

export const RESOURCE_TYPES = {
  TEXTBOOK: "Textbook",
  OPEN_BOOK: "Free Textbook",
  RESEARCH: "Research Resource",
  JOURNAL: "Scientific Journal",
  DATABASE: "Scientific Database",
  LEARNING: "Learning Resource",
};

export const referenceLibrary = [
  // ======================================================
  // MICROBIOLOGY
  // ======================================================

  {
    id: "mic-ref-001",
    disciplineId: "microbiology",
    discipline: "Microbiology",
    title: "Brock Biology of Microorganisms",
    authors: [
      "Michael T. Madigan",
      "John M. Martinko",
      "Kelly S. Bender",
      "Daniel H. Buckley",
      "David A. Stahl",
    ],
    edition: "16th Edition",
    level: ["100L", "200L", "300L", "400L", "500L-600L"],
    type: RESOURCE_TYPES.TEXTBOOK,
    description:
      "A comprehensive textbook covering microbial diversity, physiology, genetics, ecology, metabolism and applied microbiology.",
    topics: [
      "Microbial diversity",
      "Microbial physiology",
      "Microbial genetics",
      "Microbial ecology",
      "Microbial metabolism",
    ],
    access: "Publisher information",
    url: "https://www.pearson.com/",
    recommended: true,
  },

  {
    id: "mic-ref-002",
    disciplineId: "microbiology",
    discipline: "Microbiology",
    title: "Microbiology: An Introduction",
    authors: [
      "Gerard J. Tortora",
      "Christine L. Case",
      "Berdell R. Funke",
      "Warner B. Bair",
      "Derek Weber",
    ],
    edition: "14th Edition",
    level: ["100L", "200L", "300L"],
    type: RESOURCE_TYPES.TEXTBOOK,
    description:
      "An accessible introduction to microbial life, microbial diseases, metabolism, genetics and laboratory principles.",
    topics: [
      "Introduction to microbiology",
      "Microbial structure",
      "Microbial growth",
      "Microbial diseases",
      "Immunology",
    ],
    access: "Publisher information",
    url:
      "https://www.pearson.com/en-us/subject-catalog/p/microbiology-an-introduction/P200000009851",
    recommended: true,
  },

  {
    id: "mic-ref-003",
    disciplineId: "microbiology",
    discipline: "Microbiology",
    title: "Microbiology",
    authors: [
      "Nina Parker",
      "Mark Schneegurt",
      "Anh-Hue Thi Tu",
      "Philip Lister",
      "Brian M. Forster",
    ],
    edition: "OpenStax Edition",
    level: ["100L", "200L", "300L"],
    type: RESOURCE_TYPES.OPEN_BOOK,
    description:
      "A free online microbiology textbook covering fundamental concepts, microbial diversity, physiology, disease and applications.",
    topics: [
      "Microbial structure",
      "Microbial metabolism",
      "Microbial genetics",
      "Infectious diseases",
      "Microbial applications",
    ],
    access: "Free online textbook and PDF",
    url:
      "https://openstax.org/books/microbiology/pages/preface",
    recommended: true,
  },

  {
    id: "mic-ref-004",
    disciplineId: "microbiology",
    discipline: "Microbiology",
    title: "Medical Microbiology",
    authors: [
      "Patrick R. Murray",
      "Ken S. Rosenthal",
      "Michael A. Pfaller",
    ],
    level: ["300L", "400L", "500L-600L", "PhD"],
    type: RESOURCE_TYPES.TEXTBOOK,
    description:
      "A major clinical microbiology reference covering infectious agents, pathogenesis, diagnosis and antimicrobial treatment principles.",
    topics: [
      "Medical bacteriology",
      "Medical virology",
      "Medical mycology",
      "Parasitology",
      "Infectious diseases",
    ],
    access: "Find book information",
    url:
      "https://books.google.com/books?q=Medical+Microbiology+Murray+Rosenthal+Pfaller",
    recommended: true,
  },

  {
    id: "mic-ref-005",
    disciplineId: "microbiology",
    discipline: "Microbiology",
    title: "Molecular Microbiology: Diagnostic Principles and Practice",
    authors: [
      "David H. Persing",
      "Fred C. Tenover",
      "James Versalovic",
    ],
    level: ["400L", "500L-600L", "PhD"],
    type: RESOURCE_TYPES.TEXTBOOK,
    description:
      "A specialist reference on molecular diagnostic methods and their applications in clinical microbiology.",
    topics: [
      "Molecular diagnostics",
      "PCR",
      "Molecular identification",
      "Diagnostic assay development",
    ],
    access: "Find book information",
    url:
      "https://books.google.com/books?q=Molecular+Microbiology+Diagnostic+Principles+and+Practice",
    recommended: false,
  },

  {
    id: "mic-ref-006",
    disciplineId: "microbiology",
    discipline: "Microbiology",
    title: "Janeway's Immunobiology",
    authors: [
      "Kenneth Murphy",
      "Casey Weaver",
    ],
    level: ["200L", "300L", "400L", "500L-600L", "PhD"],
    type: RESOURCE_TYPES.TEXTBOOK,
    description:
      "An advanced reference explaining immune system organisation, immune responses, molecular immunology and host defence.",
    topics: [
      "Innate immunity",
      "Adaptive immunity",
      "Antibodies",
      "Immune regulation",
      "Host-pathogen interactions",
    ],
    access: "Find book information",
    url:
      "https://books.google.com/books?q=Janeway%27s+Immunobiology",
    recommended: true,
  },

  {
    id: "mic-ref-007",
    disciplineId: "microbiology",
    discipline: "Microbiology",
    title: "Bergey's Manual of Systematics of Archaea and Bacteria",
    authors: ["Bergey's Manual Editorial Team"],
    level: ["300L", "400L", "500L-600L", "PhD"],
    type: RESOURCE_TYPES.TEXTBOOK,
    description:
      "A specialist taxonomic reference for the classification, identification and systematic study of bacteria and archaea.",
    topics: [
      "Bacterial taxonomy",
      "Microbial systematics",
      "Bacterial identification",
      "Phylogeny",
    ],
    access: "Publisher information",
    url:
      "https://onlinelibrary.wiley.com/",
    recommended: true,
  },

  {
    id: "mic-ref-008",
    disciplineId: "microbiology",
    discipline: "Microbiology",
    title: "Principles of Virology",
    authors: [
      "S. Jane Flint",
      "Vincent R. Racaniello",
      "Glenn F. Rall",
      "Anna Marie Skalka",
    ],
    level: ["300L", "400L", "500L-600L", "PhD"],
    type: RESOURCE_TYPES.TEXTBOOK,
    description:
      "A detailed resource covering viral structure, replication, genetics, evolution and interactions with host cells.",
    topics: [
      "Viral structure",
      "Viral replication",
      "Viral genetics",
      "Viral pathogenesis",
    ],
    access: "Find book information",
    url:
      "https://books.google.com/books?q=Principles+of+Virology+Flint",
    recommended: true,
  },

  {
    id: "mic-ref-009",
    disciplineId: "microbiology",
    discipline: "Microbiology",
    title: "Microbiology: A Laboratory Manual",
    authors: [
      "Cappuccino",
      "Welsh",
    ],
    level: ["100L", "200L", "300L", "400L"],
    type: RESOURCE_TYPES.TEXTBOOK,
    description:
      "A practical laboratory reference introducing microbiological techniques, observation, staining and culture principles.",
    topics: [
      "Microscopy",
      "Aseptic techniques",
      "Microbial culture",
      "Staining",
      "Laboratory safety",
    ],
    access: "Find book information",
    url:
      "https://books.google.com/books?q=Cappuccino+Welsh+Microbiology+A+Laboratory+Manual",
    recommended: true,
  },

  {
    id: "mic-ref-010",
    disciplineId: "microbiology",
    discipline: "Microbiology",
    title: "Industrial Microbiology",
    authors: [
      "Waites",
      "Morgan",
      "Rockey",
      "Higton",
    ],
    level: ["300L", "400L", "500L-600L", "PhD"],
    type: RESOURCE_TYPES.TEXTBOOK,
    description:
      "Explores the use of microorganisms in industrial production, fermentation, biotechnology and commercial processes.",
    topics: [
      "Industrial fermentation",
      "Bioprocessing",
      "Microbial products",
      "Industrial biotechnology",
    ],
    access: "Find book information",
    url:
      "https://books.google.com/books?q=Industrial+Microbiology+Waites+Morgan",
    recommended: false,
  },

  // ======================================================
  // GENERAL SCIENTIFIC RESEARCH RESOURCES
  // ======================================================

  {
    id: "general-ref-001",
    disciplineId: "all",
    discipline: "All Disciplines",
    title: "PubMed",
    authors: ["U.S. National Library of Medicine"],
    level: ["200L", "300L", "400L", "500L-600L", "PhD"],
    type: RESOURCE_TYPES.DATABASE,
    description:
      "A major biomedical literature database for discovering scientific articles, reviews and research publications.",
    topics: [
      "Biomedical literature",
      "Medical research",
      "Microbiology",
      "Molecular biology",
      "Life sciences",
    ],
    access: "Free search database",
    url: "https://pubmed.ncbi.nlm.nih.gov/",
    recommended: true,
  },

  {
    id: "general-ref-002",
    disciplineId: "all",
    discipline: "All Disciplines",
    title: "PubMed Central",
    authors: ["U.S. National Library of Medicine"],
    level: ["200L", "300L", "400L", "500L-600L", "PhD"],
    type: RESOURCE_TYPES.DATABASE,
    description:
      "A free full-text archive of biomedical and life sciences journal literature.",
    topics: [
      "Open-access research",
      "Scientific articles",
      "Biomedical literature",
      "Research reviews",
    ],
    access: "Free full-text archive",
    url: "https://pmc.ncbi.nlm.nih.gov/",
    recommended: true,
  },

  {
    id: "general-ref-003",
    disciplineId: "all",
    discipline: "All Disciplines",
    title: "Directory of Open Access Journals",
    authors: ["DOAJ"],
    level: ["200L", "300L", "400L", "500L-600L", "PhD"],
    type: RESOURCE_TYPES.DATABASE,
    description:
      "A directory for discovering peer-reviewed open-access journals across scientific disciplines.",
    topics: [
      "Open-access journals",
      "Scientific publishing",
      "Research literature",
    ],
    access: "Free journal directory",
    url: "https://doaj.org/",
    recommended: true,
  },

  {
    id: "general-ref-004",
    disciplineId: "all",
    discipline: "All Disciplines",
    title: "Google Scholar",
    authors: ["Google"],
    level: ["200L", "300L", "400L", "500L-600L", "PhD"],
    type: RESOURCE_TYPES.DATABASE,
    description:
      "A search platform for discovering scholarly literature, academic papers, theses, books and citations.",
    topics: [
      "Research discovery",
      "Academic papers",
      "Citation tracking",
      "Literature reviews",
    ],
    access: "Free search platform",
    url: "https://scholar.google.com/",
    recommended: true,
  },

  {
    id: "general-ref-005",
    disciplineId: "all",
    discipline: "All Disciplines",
    title: "NCBI Bookshelf",
    authors: ["National Center for Biotechnology Information"],
    level: ["100L", "200L", "300L", "400L", "500L-600L", "PhD"],
    type: RESOURCE_TYPES.DATABASE,
    description:
      "A collection of freely accessible biomedical books, reports and scientific documents.",
    topics: [
      "Biomedical textbooks",
      "Clinical references",
      "Life sciences",
      "Scientific reports",
    ],
    access: "Free online resources",
    url: "https://www.ncbi.nlm.nih.gov/books/",
    recommended: true,
  },

  {
    id: "general-ref-006",
    disciplineId: "all",
    discipline: "All Disciplines",
    title: "OpenStax",
    authors: ["Rice University"],
    level: ["100L", "200L", "300L"],
    type: RESOURCE_TYPES.OPEN_BOOK,
    description:
      "Provides free, peer-reviewed and openly licensed textbooks in several academic subjects.",
    topics: [
      "Biology",
      "Chemistry",
      "Physics",
      "Statistics",
      "Mathematics",
    ],
    access: "Free textbooks",
    url: "https://openstax.org/subjects/science",
    recommended: true,
  },

  {
    id: "general-ref-007",
    disciplineId: "all",
    discipline: "All Disciplines",
    title: "Nature",
    authors: ["Nature Portfolio"],
    level: ["300L", "400L", "500L-600L", "PhD"],
    type: RESOURCE_TYPES.JOURNAL,
    description:
      "A major scientific publishing platform featuring research articles, reviews and scientific commentary.",
    topics: [
      "Life sciences",
      "Biotechnology",
      "Molecular biology",
      "Scientific discoveries",
    ],
    access: "Mixed open and subscription content",
    url: "https://www.nature.com/",
    recommended: true,
  },

  {
    id: "general-ref-008",
    disciplineId: "all",
    discipline: "All Disciplines",
    title: "ScienceDirect",
    authors: ["Elsevier"],
    level: ["300L", "400L", "500L-600L", "PhD"],
    type: RESOURCE_TYPES.DATABASE,
    description:
      "A scientific literature platform for exploring research articles and academic books across scientific fields.",
    topics: [
      "Life sciences",
      "Biological sciences",
      "Medical sciences",
      "Research publications",
    ],
    access: "Mixed open and subscription content",
    url: "https://www.sciencedirect.com/",
    recommended: true,
  },
];

// ======================================================
// REFERENCE LIBRARY FUNCTIONS
// ======================================================

export const getReferencesByDiscipline = (disciplineId) => {
  return referenceLibrary.filter(
    (item) =>
      item.disciplineId === disciplineId ||
      item.disciplineId === "all"
  );
};

export const getReferencesByLevel = (level) => {
  return referenceLibrary.filter((item) =>
    item.level.includes(level)
  );
};

export const getReferencesByType = (type) => {
  return referenceLibrary.filter(
    (item) => item.type === type
  );
};

export const searchReferences = (query) => {
  const normalisedQuery = query.trim().toLowerCase();

  if (!normalisedQuery) return referenceLibrary;

  return referenceLibrary.filter((item) => {
    const searchableText = [
      item.title,
      item.discipline,
      item.description,
      item.type,
      ...item.authors,
      ...item.topics,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalisedQuery);
  });
};

export const getRecommendedReferences = (disciplineId) => {
  return getReferencesByDiscipline(disciplineId).filter(
    (item) => item.recommended
  );
};

export default referenceLibrary;