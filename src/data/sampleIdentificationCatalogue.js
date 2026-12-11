// ============================================
// BIOVERSE SAMPLE IDENTIFICATION CENTRE
// Multidisciplinary Architecture
// ============================================

export const IDENTIFICATION_DISCIPLINES = [
  {
    id: "biochemistry",
    name: "Biochemistry",
    group: "Primary Discipline",
    description: "Identification and examination of biological molecules and biochemical compounds.",
    categories: [
      "Proteins",
      "Carbohydrates",
      "Lipids",
      "Enzymes",
      "Nucleic acids",
      "Metabolites",
      "Biochemical compounds",
    ],
    methods: [
      "Colorimetric analysis",
      "Spectrophotometry",
      "Chromatography",
      "Electrophoresis",
      "Chemical testing",
    ],
  },

  {
    id: "microbiology",
    name: "Microbiology",
    group: "Primary Discipline",
    description: "Identification and examination of microorganisms.",
    categories: [
      "Bacteria",
      "Viruses",
      "Fungi",
      "Protozoa",
      "Algae",
      "Microbial cultures",
    ],
    methods: [
      "Microscopy",
      "Staining",
      "Culture examination",
      "Biochemical testing",
      "Molecular analysis",
    ],
  },

  {
    id: "botany",
    name: "Botany",
    group: "Primary Discipline",
    description: "Identification of plants, plant structures and botanical materials.",
    categories: [
      "Leaves",
      "Roots",
      "Stems",
      "Flowers",
      "Fruits",
      "Seeds",
      "Plant tissues",
      "Plant specimens",
    ],
    methods: [
      "Macroscopic examination",
      "Light microscopy",
      "Morphological comparison",
      "Plant taxonomy",
      "Anatomical examination",
    ],
  },

  {
    id: "zoology",
    name: "Zoology",
    group: "Primary Discipline",
    description: "Identification and classification of animals and animal structures.",
    categories: [
      "Mammals",
      "Birds",
      "Reptiles",
      "Amphibians",
      "Fish",
      "Invertebrates",
      "Animal tissues",
      "Animal structures",
    ],
    methods: [
      "Morphological examination",
      "Microscopy",
      "Comparative anatomy",
      "Taxonomic classification",
      "Behavioural observation",
    ],
  },

  {
    id: "biology",
    name: "Biology",
    group: "Primary Discipline",
    description: "General identification of living organisms and biological structures.",
    categories: [
      "Living organisms",
      "Cells",
      "Tissues",
      "Biological structures",
      "Life forms",
      "Biological specimens",
    ],
    methods: [
      "Observation",
      "Microscopy",
      "Morphological comparison",
      "Classification",
      "Scientific examination",
    ],
  },

  {
    id: "anatomy",
    name: "Anatomy",
    group: "Subdiscipline",
    description: "Identification of anatomical structures and body organisation.",
    categories: [
      "Organs",
      "Bones",
      "Muscles",
      "Nerves",
      "Blood vessels",
      "Body systems",
      "Anatomical tissues",
    ],
    methods: [
      "Gross anatomical examination",
      "Histology",
      "Microscopy",
      "Anatomical imaging",
      "Comparative anatomy",
    ],
  },

  {
    id: "physiology",
    name: "Physiology",
    group: "Subdiscipline",
    description: "Examination of biological functions and physiological measurements.",
    categories: [
      "Physiological measurements",
      "Blood parameters",
      "Respiratory parameters",
      "Cardiovascular parameters",
      "Metabolic indicators",
      "Functional responses",
    ],
    methods: [
      "Physiological measurement",
      "Laboratory analysis",
      "Functional testing",
      "Data interpretation",
    ],
  },

  {
    id: "genetics",
    name: "Genetics",
    group: "Subdiscipline",
    description: "Identification and interpretation of genetic characteristics and inheritance patterns.",
    categories: [
      "Genes",
      "Alleles",
      "Chromosomes",
      "Genetic markers",
      "Inheritance patterns",
      "Genetic variations",
    ],
    methods: [
      "Pedigree analysis",
      "Genetic mapping",
      "Molecular testing",
      "Chromosome analysis",
      "Sequence interpretation",
    ],
  },

  {
    id: "molecular-biology",
    name: "Molecular Biology",
    group: "Subdiscipline",
    description: "Examination of biological molecules and molecular processes.",
    categories: [
      "DNA",
      "RNA",
      "Proteins",
      "Molecular markers",
      "Gene expression",
      "Molecular samples",
    ],
    methods: [
      "PCR analysis",
      "Gel electrophoresis",
      "DNA sequencing",
      "Molecular hybridisation",
      "Protein analysis",
    ],
  },

  {
    id: "cell-biology",
    name: "Cell Biology",
    group: "Subdiscipline",
    description: "Identification and examination of cells, organelles and cellular structures.",
    categories: [
      "Animal cells",
      "Plant cells",
      "Cell organelles",
      "Cell membranes",
      "Cell inclusions",
      "Cellular tissues",
    ],
    methods: [
      "Light microscopy",
      "Fluorescence microscopy",
      "Electron microscopy",
      "Cell staining",
      "Cellular imaging",
    ],
  },

  {
    id: "immunology",
    name: "Immunology",
    group: "Subdiscipline",
    description: "Examination of immune cells, antibodies and immunological indicators.",
    categories: [
      "White blood cells",
      "Antibodies",
      "Antigens",
      "Immune markers",
      "Immune complexes",
      "Immunological samples",
    ],
    methods: [
      "Immunoassays",
      "ELISA",
      "Agglutination testing",
      "Flow cytometry",
      "Immunofluorescence",
    ],
  },

  {
    id: "parasitology",
    name: "Parasitology",
    group: "Subdiscipline",
    description: "Identification and classification of parasites and their developmental stages.",
    categories: [
      "Protozoan parasites",
      "Helminths",
      "Nematodes",
      "Cestodes",
      "Trematodes",
      "Parasite eggs",
      "Larvae",
      "Cysts",
    ],
    methods: [
      "Microscopy",
      "Morphological identification",
      "Staining",
      "Concentration techniques",
      "Molecular testing",
    ],
  },

  {
    id: "biotechnology",
    name: "Biotechnology",
    group: "Subdiscipline",
    description: "Identification and examination of biological materials and biotechnology products.",
    categories: [
      "Microbial products",
      "Biological cultures",
      "Fermentation products",
      "Recombinant materials",
      "Tissue cultures",
      "Bioprocess samples",
    ],
    methods: [
      "Culture analysis",
      "Molecular analysis",
      "Biochemical testing",
      "Product characterisation",
      "Analytical techniques",
    ],
  },

  {
    id: "bioinformatics",
    name: "Bioinformatics",
    group: "Subdiscipline",
    description: "Identification and analysis of biological sequences and computational datasets.",
    categories: [
      "DNA sequences",
      "RNA sequences",
      "Protein sequences",
      "Genomic datasets",
      "Biological databases",
      "Phylogenetic data",
    ],
    methods: [
      "Sequence alignment",
      "Database comparison",
      "Sequence annotation",
      "Phylogenetic analysis",
      "Computational classification",
    ],
  },
];

// ============================================
// IDENTIFICATION METHODS
// ============================================

export const IDENTIFICATION_METHODS = [
  {
    id: "visual",
    name: "Visual Examination",
    description: "Identification using visible physical characteristics.",
    inputTypes: ["image", "observation"],
  },
  {
    id: "microscopy",
    name: "Microscopic Examination",
    description: "Examination of microscopic structures and features.",
    inputTypes: ["image", "observation", "measurement"],
  },
  {
    id: "morphological",
    name: "Morphological Identification",
    description: "Identification through structural characteristics.",
    inputTypes: ["image", "observation"],
  },
  {
    id: "biochemical",
    name: "Biochemical Analysis",
    description: "Interpretation of biochemical reactions and test results.",
    inputTypes: ["test-result", "measurement"],
  },
  {
    id: "molecular",
    name: "Molecular Identification",
    description: "Analysis of DNA, RNA and other molecular information.",
    inputTypes: ["sequence", "test-result"],
  },
  {
    id: "immunological",
    name: "Immunological Analysis",
    description: "Interpretation of antigen-antibody reactions and immune markers.",
    inputTypes: ["test-result", "measurement"],
  },
  {
    id: "computational",
    name: "Computational Identification",
    description: "Identification using biological datasets and computational comparisons.",
    inputTypes: ["sequence", "dataset"],
  },
  {
    id: "histological",
    name: "Histological Examination",
    description: "Examination of tissues and their microscopic organisation.",
    inputTypes: ["image", "observation"],
  },
];

// ============================================
// IDENTIFICATION RECORD STATUS
// ============================================

export const IDENTIFICATION_RECORD_STATUS = {
  DRAFT: "draft",
  IN_PROGRESS: "in-progress",
  IDENTIFIED: "identified",
  NEEDS_REVIEW: "needs-review",
  INCONCLUSIVE: "inconclusive",
};

// ============================================
// IDENTIFICATION CONFIDENCE LEVELS
// ============================================

export const IDENTIFICATION_CONFIDENCE = {
  LOW: "low",
  MODERATE: "moderate",
  HIGH: "high",
  UNCONFIRMED: "unconfirmed",
};

// ============================================
// DISCIPLINE HELPERS
// ============================================

export function getIdentificationDisciplines() {
  return IDENTIFICATION_DISCIPLINES;
}

export function getIdentificationDiscipline(id) {
  return (
    IDENTIFICATION_DISCIPLINES.find(
      (discipline) => discipline.id === id
    ) || null
  );
}

export function getIdentificationDisciplineByName(name) {
  const search = String(name || "").trim().toLowerCase();

  return (
    IDENTIFICATION_DISCIPLINES.find(
      (discipline) =>
        discipline.name.toLowerCase() === search
    ) || null
  );
}

export function getDisciplineIdentificationCategories(id) {
  const discipline = getIdentificationDiscipline(id);
  return discipline ? discipline.categories : [];
}

export function getDisciplineIdentificationMethods(id) {
  const discipline = getIdentificationDiscipline(id);
  return discipline ? discipline.methods : [];
}

export function searchIdentificationDisciplines(query = "") {
  const search = String(query).trim().toLowerCase();

  if (!search) return IDENTIFICATION_DISCIPLINES;

  return IDENTIFICATION_DISCIPLINES.filter((discipline) => {
    const searchable = [
      discipline.name,
      discipline.description,
      discipline.group,
      ...discipline.categories,
      ...discipline.methods,
    ].join(" ").toLowerCase();

    return searchable.includes(search);
  });
}

// ============================================
// CATALOGUE STATISTICS
// ============================================

export const SAMPLE_IDENTIFICATION_STATS = {
  totalDisciplines: IDENTIFICATION_DISCIPLINES.length,

  primaryDisciplines: IDENTIFICATION_DISCIPLINES.filter(
    (item) => item.group === "Primary Discipline"
  ).length,

  subdisciplines: IDENTIFICATION_DISCIPLINES.filter(
    (item) => item.group === "Subdiscipline"
  ).length,

  totalIdentificationMethods: IDENTIFICATION_METHODS.length,

  totalIdentificationCategories:
    IDENTIFICATION_DISCIPLINES.reduce(
      (total, discipline) =>
        total + discipline.categories.length,
      0
    ),
};

export default IDENTIFICATION_DISCIPLINES;