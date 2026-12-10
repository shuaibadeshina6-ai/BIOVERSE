export const IDENTIFICATION_CATEGORIES = {
  MICROORGANISM: "microorganism",
  PLANT: "plant",
  ANIMAL: "animal",
  CELL: "cell",
  TISSUE: "tissue",
  GENERAL: "general",
};

export const TAXONOMIC_RANKS = [
  "domain",
  "kingdom",
  "phylum",
  "class",
  "order",
  "family",
  "genus",
  "species",
];

export const IDENTIFICATION_STATUS = {
  DRAFT: "draft",
  COMPLETED: "completed",
  NEEDS_REVIEW: "needs-review",
};

export const SPECIMEN_LIBRARY = [
  {
    id: "e-coli",
    name: "Escherichia coli",
    commonName: "E. coli",
    category: "microorganism",
    group: "Bacterium",
    characteristics: [
      "bacillus",
      "gram-negative",
      "prokaryotic",
      "unicellular",
    ],
    description:
      "A rod-shaped bacterium commonly found in the intestinal tract.",
    taxonomy: {
      domain: "Bacteria",
      kingdom: "Bacteria",
      phylum: "Pseudomonadota",
      class: "Gammaproteobacteria",
      order: "Enterobacterales",
      family: "Enterobacteriaceae",
      genus: "Escherichia",
      species: "Escherichia coli",
    },
    identificationNote:
      "A Gram-negative rod alone cannot confirm E. coli. Further testing is required.",
  },

  {
    id: "staphylococcus-aureus",
    name: "Staphylococcus aureus",
    commonName: "S. aureus",
    category: "microorganism",
    group: "Bacterium",
    characteristics: [
      "coccus",
      "gram-positive",
      "clusters",
      "prokaryotic",
      "unicellular",
    ],
    description:
      "A Gram-positive spherical bacterium commonly appearing in clusters.",
    taxonomy: {
      domain: "Bacteria",
      kingdom: "Bacteria",
      phylum: "Bacillota",
      class: "Bacilli",
      order: "Bacillales",
      family: "Staphylococcaceae",
      genus: "Staphylococcus",
      species: "Staphylococcus aureus",
    },
    identificationNote:
      "Clustered Gram-positive cocci suggest Staphylococcus. Further tests are needed for confirmation.",
  },

  {
    id: "amoeba-proteus",
    name: "Amoeba proteus",
    commonName: "Amoeba",
    category: "microorganism",
    group: "Protozoan",
    characteristics: [
      "eukaryotic",
      "unicellular",
      "pseudopodia",
      "irregular-shape",
      "nucleus",
    ],
    description:
      "A unicellular organism that moves and captures food using pseudopodia.",
    taxonomy: {
      domain: "Eukaryota",
      kingdom: "Protozoa",
      phylum: "Amoebozoa",
      class: "Tubulinea",
      order: "Euamoebida",
      family: "Amoebidae",
      genus: "Amoeba",
      species: "Amoeba proteus",
    },
    identificationNote:
      "Pseudopodia and an irregular changing outline support an amoeboid identification.",
  },

  {
    id: "spirogyra",
    name: "Spirogyra",
    commonName: "Water silk",
    category: "plant",
    group: "Green alga",
    characteristics: [
      "filamentous",
      "chloroplast",
      "spiral-chloroplast",
      "photosynthetic",
      "cell-wall",
    ],
    description:
      "A filamentous freshwater green alga with characteristic spiral chloroplasts.",
    taxonomy: {
      domain: "Eukaryota",
      kingdom: "Plantae",
      phylum: "Charophyta",
      class: "Zygnematophyceae",
      order: "Zygnematales",
      family: "Zygnemataceae",
      genus: "Spirogyra",
      species: "Not specified",
    },
    identificationNote:
      "Spiral chloroplasts inside filaments are characteristic of Spirogyra.",
  },

  {
    id: "onion-epidermis",
    name: "Onion epidermal cells",
    commonName: "Onion skin cells",
    category: "cell",
    group: "Plant tissue",
    characteristics: [
      "eukaryotic",
      "cell-wall",
      "rectangular-cells",
      "nucleus",
      "large-vacuole",
    ],
    description:
      "Plant epidermal cells commonly examined under a light microscope.",
    taxonomy: {
      domain: "Eukaryota",
      kingdom: "Plantae",
      phylum: "Tracheophyta",
      class: "Liliopsida",
      order: "Asparagales",
      family: "Amaryllidaceae",
      genus: "Allium",
      species: "Allium cepa",
    },
    identificationNote:
      "Rectangular cells with distinct cell walls are consistent with onion epidermis.",
  },
];

const normalize = (value) =>
  String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function uniqueStrings(values = []) {
  return [...new Set(
    values.map((value) => String(value).trim()).filter(Boolean)
  )];
}

// ========================================
// SPECIMEN LIBRARY
// ========================================

export function getIdentificationSpecimens({
  category,
  query = "",
} = {}) {
  const term = normalize(query);

  return SPECIMEN_LIBRARY.filter((specimen) => {
    const matchesCategory =
      !category || specimen.category === category;

    const searchable = normalize([
      specimen.name,
      specimen.commonName,
      specimen.group,
      specimen.description,
      ...specimen.characteristics,
    ].join(" "));

    return (
      matchesCategory &&
      (!term || searchable.includes(term))
    );
  });
}

export function getIdentificationSpecimenById(id) {
  return SPECIMEN_LIBRARY.find(
    (item) => item.id === id
  ) || null;
}

// ========================================
// TAXONOMIC CLASSIFICATION
// ========================================

export function getTaxonomy(specimenId) {
  const specimen = getIdentificationSpecimenById(specimenId);

  if (!specimen) {
    throw new Error("Specimen not found.");
  }

  return TAXONOMIC_RANKS.map((rank) => ({
    rank,
    value: specimen.taxonomy[rank] || "Not specified",
  }));
}

// ========================================
// EXAMINATION RECORDS
// ========================================

export function createExaminationRecord({
  userId = null,
  specimenLabel = "",
  category = IDENTIFICATION_CATEGORIES.GENERAL,
  examinationMethod = "light-microscopy",
} = {}) {
  return {
    id: globalThis.crypto?.randomUUID?.() ||
      `exam-${Date.now()}`,

    userId,
    specimenLabel: String(specimenLabel).trim(),
    category,
    examinationMethod,

    observations: [],
    selectedCharacteristics: [],
    notes: "",

    status: IDENTIFICATION_STATUS.DRAFT,

    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function addExaminationObservation(record, observation) {
  if (
    !record?.id ||
    record.status !== IDENTIFICATION_STATUS.DRAFT
  ) {
    throw new Error("Editable examination record required.");
  }

  const text = String(observation || "").trim();

  if (!text) {
    throw new Error("Enter an observation.");
  }

  if (text.length > 1500) {
    throw new Error("Observation is too long.");
  }

  return {
    ...record,

    observations: [
      ...record.observations,
      {
        id: globalThis.crypto?.randomUUID?.() ||
          `obs-${Date.now()}`,
        text,
        createdAt: new Date().toISOString(),
      },
    ],

    updatedAt: new Date().toISOString(),
  };
}

export function setObservedCharacteristics(
  record,
  characteristics = []
) {
  if (
    !record?.id ||
    record.status !== IDENTIFICATION_STATUS.DRAFT
  ) {
    throw new Error("Editable examination record required.");
  }

  return {
    ...record,
    selectedCharacteristics: uniqueStrings(
      characteristics
    ).map(normalize),
    updatedAt: new Date().toISOString(),
  };
}

export function updateExaminationNotes(record, notes = "") {
  if (
    !record?.id ||
    record.status !== IDENTIFICATION_STATUS.DRAFT
  ) {
    throw new Error("Editable examination record required.");
  }

  return {
    ...record,
    notes: String(notes).trim().slice(0, 5000),
    updatedAt: new Date().toISOString(),
  };
}

// ========================================
// CHARACTERISTIC COMPARISON
// ========================================

export function compareObservedCharacteristics(
  observed = [],
  candidates = SPECIMEN_LIBRARY
) {
  const observedSet = new Set(
    uniqueStrings(observed).map(normalize)
  );

  return candidates.map((specimen) => {
    const characteristics =
      specimen.characteristics.map(normalize);

    const matched = characteristics.filter(
      (item) => observedSet.has(item)
    );

    const unmatched = characteristics.filter(
      (item) => !observedSet.has(item)
    );

    const score = observedSet.size
      ? Math.round(
          (matched.length /
            Math.max(characteristics.length, observedSet.size)) *
            100
        )
      : 0;

    return {
      specimenId: specimen.id,
      name: specimen.name,
      matchedCharacteristics: matched,
      unmatchedCharacteristics: unmatched,
      score,

      interpretation:
        score >= 70
          ? "Strong feature overlap. Further confirmation required."
          : score >= 35
          ? "Possible match. Examine more characteristics."
          : "Limited feature overlap.",
    };
  }).sort((a, b) => b.score - a.score);
}

// ========================================
// IDENTIFICATION SUGGESTIONS
// ========================================

export function generateIdentificationSuggestions(record) {
  if (!record?.id) {
    throw new Error("Valid examination record required.");
  }

  const candidates = SPECIMEN_LIBRARY.filter(
    (specimen) =>
      record.category === IDENTIFICATION_CATEGORIES.GENERAL ||
      specimen.category === record.category
  );

  return compareObservedCharacteristics(
    record.selectedCharacteristics,
    candidates
  ).map((match) => {
    const specimen = getIdentificationSpecimenById(
      match.specimenId
    );

    return {
      ...match,

      group: specimen.group,
      description: specimen.description,
      taxonomy: specimen.taxonomy,
      identificationNote: specimen.identificationNote,

      confidenceLabel:
        match.score >= 70
          ? "Higher feature match"
          : match.score >= 35
          ? "Possible match"
          : "Low feature match",

      isConfirmed: false,
    };
  });
}

// ========================================
// COMPLETE EXAMINATION
// ========================================

export function completeExaminationRecord(record) {
  if (
    !record?.id ||
    record.status !== IDENTIFICATION_STATUS.DRAFT
  ) {
    throw new Error("Editable examination record required.");
  }

  if (
    !record.observations.length &&
    !record.selectedCharacteristics.length
  ) {
    throw new Error(
      "Record an observation before completing."
    );
  }

  return {
    ...record,

    status: IDENTIFICATION_STATUS.NEEDS_REVIEW,

    suggestions: generateIdentificationSuggestions(record),

    completedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),

    scientificDisclaimer:
      "Identification suggestions are educational comparisons, not definitive diagnoses or confirmed species identifications. Validated laboratory methods and expert review may be required.",
  };
}

// ========================================
// VALIDATION
// ========================================

export function validateExaminationRecord(record) {
  const errors = [];

  if (!record || typeof record !== "object") {
    errors.push("A record is required.");
  } else {
    if (!record.id) {
      errors.push("Record ID is missing.");
    }

    if (
      !Object.values(IDENTIFICATION_CATEGORIES)
        .includes(record.category)
    ) {
      errors.push("Invalid identification category.");
    }

    if (!Array.isArray(record.observations)) {
      errors.push("Observations must be an array.");
    }

    if (!Array.isArray(record.selectedCharacteristics)) {
      errors.push("Characteristics must be an array.");
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// ========================================
// ENGINE SUMMARY
// ========================================

export function getIdentificationEngineSummary() {
  return {
    specimenCount: SPECIMEN_LIBRARY.length,

    categories: Object.values(
      IDENTIFICATION_CATEGORIES
    ),

    taxonomyRanks: [...TAXONOMIC_RANKS],

    capabilities: [
      "Specimen library search",
      "Microscopy examination",
      "Observation recording",
      "Characteristic comparison",
      "Taxonomic classification",
      "Identification suggestions",
      "Examination review",
    ],
  };
}

export default {
  IDENTIFICATION_CATEGORIES,
  TAXONOMIC_RANKS,
  IDENTIFICATION_STATUS,
  SPECIMEN_LIBRARY,

  getIdentificationSpecimens,
  getIdentificationSpecimenById,
  getTaxonomy,

  createExaminationRecord,
  addExaminationObservation,
  setObservedCharacteristics,
  updateExaminationNotes,

  compareObservedCharacteristics,
  generateIdentificationSuggestions,
  completeExaminationRecord,

  validateExaminationRecord,
  getIdentificationEngineSummary,
};