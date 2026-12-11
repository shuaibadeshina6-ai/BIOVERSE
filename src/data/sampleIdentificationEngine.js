// ============================================
// BIOVERSE SAMPLE IDENTIFICATION ENGINE
// FILE: sampleIdentificationEngine.js
// VERSION: 1.1.0
// ============================================

import {
  SAMPLE_SPECIMENS,
  getSampleSpecimenById,
} from "./sampleIdentificationSpecimens.js";

import {
  IDENTIFICATION_DISCIPLINES,
  IDENTIFICATION_METHODS,
} from "./sampleIdentificationCatalogue.js";

const STORAGE_KEY = "bioverse_sample_identification_records";
const ENGINE_VERSION = "1.1.0";
const MINIMUM_MATCH_SCORE = 10;

const MATCH_WEIGHTS = {
  name: 18,
  category: 8,
  specimenType: 12,
  discipline: 10,
  method: 8,
  feature: 30,
  description: 8,
  evidence: 6,
};

// ============================================
// GENERAL HELPERS
// ============================================

function normalise(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9\s.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function toArray(value) {
  if (Array.isArray(value)) return value;

  if (value === undefined || value === null || value === "") {
    return [];
  }

  return [value];
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function containsTerm(text, term) {
  const a = normalise(text);
  const b = normalise(term);

  if (!a || !b) return false;

  return a.includes(b) || b.includes(a);
}

function categoryMatches(selected, reference) {
  const a = normalise(selected);
  const b = normalise(reference);

  if (!a || !b) return true;

  if (a === b || a.includes(b) || b.includes(a)) {
    return true;
  }

  const aliases = {
    bacteria: ["bacterium", "bacterial"],
    fungi: ["fungus", "yeast", "mould", "mold"],
    protozoa: ["protozoan", "protozoa"],
    algae: ["alga", "algae"],
    proteins: ["protein"],
    carbohydrates: ["carbohydrate", "sugar", "polysaccharide"],
    lipids: ["lipid", "fat"],
    enzymes: ["enzyme"],
    nucleicacids: ["dna", "rna", "nucleic acid"],
    cells: ["cell", "cell types"],
    tissues: ["tissue"],
    organs: ["organ"],
    bones: ["bone", "skeleton"],
    insects: ["insect", "arthropod"],
    fish: ["fish"],
    amphibians: ["amphibian", "frog"],
    nematodes: ["nematode", "roundworm"],
    cestodes: ["cestode", "tapeworm"],
    helminths: ["helminth", "worm"],
    antibodies: ["antibody", "immunoglobulin"],
    antigens: ["antigen"],
    chromosomes: ["chromosome", "karyotype"],
    genes: ["gene", "allele"],
    sequences: ["sequence", "dna", "rna"],
    datasets: ["dataset", "data", "recording"],
  };

  const compact = (value) => value.replace(/\s/g, "");

  const selectedKey = compact(a);
  const referenceKey = compact(b);

  const selectedAliases = aliases[selectedKey] || [];
  const referenceAliases = aliases[referenceKey] || [];

  return (
    selectedAliases.some((item) => containsTerm(b, item)) ||
    referenceAliases.some((item) => containsTerm(a, item))
  );
}

// ============================================
// DISCIPLINE AND METHOD ACCESS
// ============================================

export function getSupportedIdentificationDisciplines() {
  return IDENTIFICATION_DISCIPLINES;
}

export function isSupportedDiscipline(disciplineId) {
  return IDENTIFICATION_DISCIPLINES.some(
    (discipline) => discipline.id === disciplineId
  );
}

export function getSupportedIdentificationMethods() {
  return IDENTIFICATION_METHODS;
}

export function getSampleIdentificationMethods(disciplineId) {
  const discipline = IDENTIFICATION_DISCIPLINES.find(
    (item) => item.id === disciplineId
  );

  if (!discipline) return IDENTIFICATION_METHODS;

  const methodMap = {
    visual: [
      "visual",
      "macroscopic",
      "observation",
      "anatomical imaging",
    ],
    microscopy: [
      "microscopy",
      "staining",
      "culture examination",
      "cellular imaging",
    ],
    morphological: [
      "morphological",
      "morphology",
      "comparative anatomy",
      "taxonomy",
      "classification",
    ],
    biochemical: [
      "biochemical",
      "chemical testing",
      "colorimetric",
      "spectrophotometry",
      "chromatography",
      "electrophoresis",
      "protein analysis",
      "laboratory analysis",
    ],
    molecular: [
      "molecular",
      "pcr",
      "dna sequencing",
      "hybridisation",
      "genetic mapping",
      "sequence interpretation",
    ],
    immunological: [
      "immunological",
      "immunoassay",
      "elisa",
      "agglutination",
      "flow cytometry",
      "immunofluorescence",
    ],
    computational: [
      "computational",
      "data interpretation",
      "sequence alignment",
      "database comparison",
      "phylogenetic",
      "pedigree analysis",
      "genetic mapping",
    ],
    histological: [
      "histology",
      "histological",
      "tissue",
      "anatomical examination",
    ],
  };

  const labels = discipline.methods.map(normalise);

  return IDENTIFICATION_METHODS.filter((method) => {
    const keywords = methodMap[method.id] || [];

    return labels.some((label) =>
      keywords.some((keyword) =>
        label.includes(normalise(keyword))
      )
    );
  });
}

// ============================================
// INPUT PREPARATION
// ============================================

export function prepareIdentificationInput(input = {}) {
  return {
    sampleName: normalise(input.sampleName || input.name),

    disciplineId: input.disciplineId || "",

    category: normalise(input.category),

    specimenType: normalise(input.specimenType),

    observations: toArray(input.observations)
      .map(normalise)
      .filter(Boolean),

    identifyingFeatures: toArray(
      input.identifyingFeatures || input.features
    )
      .map(normalise)
      .filter(Boolean),

    methods: toArray(input.methods || input.method)
      .map(normalise)
      .filter(Boolean),

    evidenceTypes: toArray(
      input.evidenceTypes || input.evidence
    )
      .map(normalise)
      .filter(Boolean),

    testResults: toArray(input.testResults)
      .map(normalise)
      .filter(Boolean),

    measurements: toArray(input.measurements),

    sequence: normalise(input.sequence),

    dataset: input.dataset || null,

    notes: String(input.notes || "").trim(),

    imageProvided: Boolean(input.image || input.imageUrl),

    submittedAt: new Date().toISOString(),
  };
}

// ============================================
// TEXT MATCHING
// ============================================

function scoreTextMatch(inputValues, referenceValues, weight) {
  if (!inputValues.length || !referenceValues.length) {
    return 0;
  }

  let matches = 0;

  inputValues.forEach((inputValue) => {
    const found = referenceValues.some((referenceValue) =>
      containsTerm(inputValue, referenceValue)
    );

    if (found) matches += 1;
  });

  return Math.min(
    weight,
    (matches / inputValues.length) * weight
  );
}

// ============================================
// CANDIDATE SCORING
// ============================================

function scoreCandidate(input, specimen) {
  let score = 0;

  const reasons = [];
  const penalties = [];

  if (
    input.sampleName &&
    containsTerm(specimen.name, input.sampleName)
  ) {
    score += MATCH_WEIGHTS.name;
    reasons.push("Sample name is consistent with the reference.");
  }

  if (
    input.category &&
    categoryMatches(input.category, specimen.category)
  ) {
    score += MATCH_WEIGHTS.category;
    reasons.push("Sample category is compatible.");
  }

  if (
    input.specimenType &&
    containsTerm(specimen.specimenType, input.specimenType)
  ) {
    score += MATCH_WEIGHTS.specimenType;
    reasons.push("Specimen type is compatible.");
  }

  if (
    input.disciplineId &&
    input.disciplineId === specimen.disciplineId
  ) {
    score += MATCH_WEIGHTS.discipline;
    reasons.push("Selected discipline matches the reference.");
  }

  const methodScore = scoreTextMatch(
    input.methods,
    specimen.methods || [],
    MATCH_WEIGHTS.method
  );

  if (methodScore > 0) {
    score += methodScore;
    reasons.push("Selected examination method is compatible.");
  }

  const featureInputs = [
    ...input.observations,
    ...input.identifyingFeatures,
    ...input.testResults,
  ];

  const featureScore = scoreTextMatch(
    featureInputs,
    specimen.identifyingFeatures || [],
    MATCH_WEIGHTS.feature
  );

  if (featureScore > 0) {
    score += featureScore;
    reasons.push("One or more identifying features match.");
  }

  if (
    input.observations.some((observation) =>
      containsTerm(specimen.description, observation)
    )
  ) {
    score += MATCH_WEIGHTS.description;
    reasons.push("Observation agrees with the reference description.");
  }

  const evidenceScore = scoreTextMatch(
    input.evidenceTypes,
    specimen.evidenceRequired || [],
    MATCH_WEIGHTS.evidence
  );

  if (evidenceScore > 0) {
    score += evidenceScore;
    reasons.push("Evidence type is relevant to this reference.");
  }

  if (
    input.disciplineId &&
    input.disciplineId !== specimen.disciplineId
  ) {
    penalties.push("This reference belongs to another discipline.");
  }

  return {
    score: Math.min(100, Math.round(score)),
    reasons,
    penalties,
  };
}

// ============================================
// CONFIDENCE CLASSIFICATION
// ============================================

export function classifyIdentificationConfidence(score) {
  if (score >= 75) return "high";
  if (score >= 45) return "moderate";
  if (score >= MINIMUM_MATCH_SCORE) return "low";

  return "unconfirmed";
}

function getIdentificationStatus(score, input) {
  const hasEvidence =
    input.sampleName ||
    input.observations.length ||
    input.identifyingFeatures.length ||
    input.testResults.length ||
    input.sequence ||
    input.dataset ||
    input.imageProvided;

  if (!hasEvidence) return "needs-more-evidence";
  if (score < MINIMUM_MATCH_SCORE) return "inconclusive";
  if (score >= 75) return "candidate-match";

  return "needs-review";
}
// ============================================
// REFERENCE SEARCH
// ============================================

export function findIdentificationCandidates(input = {}) {
  const prepared = prepareIdentificationInput(input);

  let references = SAMPLE_SPECIMENS;

  if (prepared.disciplineId) {
    references = references.filter(
      (specimen) =>
        specimen.disciplineId === prepared.disciplineId
    );
  }

  // Category is used as a relevance preference.
  // It no longer removes every candidate when labels differ.
  let categoryFiltered = references;

  if (prepared.category) {
    const matching = references.filter((specimen) =>
      categoryMatches(prepared.category, specimen.category)
    );

    if (matching.length > 0) {
      categoryFiltered = matching;
    }
  }

  const candidates = categoryFiltered
    .map((specimen) => {
      const result = scoreCandidate(prepared, specimen);

      return {
        specimenId: specimen.id,
        name: specimen.name,
        disciplineId: specimen.disciplineId,
        category: specimen.category,
        specimenType: specimen.specimenType,
        description: specimen.description,

        score: result.score,

        confidence: classifyIdentificationConfidence(
          result.score
        ),

        status: getIdentificationStatus(
          result.score,
          prepared
        ),

        reasons: result.reasons,

        warnings: [
          ...result.penalties,
          specimen.limitation,
        ].filter(Boolean),

        suitableMethods: specimen.methods || [],

        identifyingFeatures:
          specimen.identifyingFeatures || [],

        referenceOnly: true,
      };
    })
    .filter(
      (candidate) =>
        candidate.score >= MINIMUM_MATCH_SCORE
    )
    .sort((a, b) => b.score - a.score);

  return {
    engineVersion: ENGINE_VERSION,

    status: candidates.length
      ? "candidates-found"
      : "no-suitable-reference",

    input: prepared,

    totalCandidates: candidates.length,

    candidates: candidates.slice(0, 20),

    message: candidates.length
      ? "Potential reference matches found. Review the evidence before accepting an identification."
      : "No sufficiently similar reference was found. Add observations or expand the reference catalogue.",

    disclaimer:
      "These are educational candidate matches, not definitive scientific or clinical identifications.",

    generatedAt: new Date().toISOString(),
  };
}

// ============================================
// SINGLE SPECIMEN COMPARISON
// ============================================

export function compareWithReference(input, specimenId) {
  const specimen = getSampleSpecimenById(specimenId);

  if (!specimen) {
    return {
      success: false,
      message: "Reference specimen was not found.",
    };
  }

  const prepared = prepareIdentificationInput(input);
  const comparison = scoreCandidate(prepared, specimen);

  return {
    success: true,

    specimen: {
      id: specimen.id,
      name: specimen.name,
      disciplineId: specimen.disciplineId,
    },

    score: comparison.score,

    confidence: classifyIdentificationConfidence(
      comparison.score
    ),

    status: getIdentificationStatus(
      comparison.score,
      prepared
    ),

    matchingReasons: comparison.reasons,

    warnings: [
      ...comparison.penalties,
      specimen.limitation,
    ].filter(Boolean),
  };
}

// ============================================
// INPUT VALIDATION
// ============================================

export function validateIdentificationInput(input = {}) {
  const errors = [];

  if (
    input.disciplineId &&
    !isSupportedDiscipline(input.disciplineId)
  ) {
    errors.push("The selected discipline is not supported.");
  }

  const observations = toArray(input.observations);
  const features = toArray(
    input.identifyingFeatures || input.features
  );
  const tests = toArray(input.testResults);

  const hasEvidence =
    Boolean(input.sampleName || input.name) ||
    observations.length > 0 ||
    features.length > 0 ||
    tests.length > 0 ||
    Boolean(input.sequence) ||
    Boolean(input.dataset) ||
    Boolean(input.image || input.imageUrl);

  if (!hasEvidence) {
    errors.push(
      "Provide a sample name, observation, identifying feature or evidence."
    );
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// ============================================
// COMPLETE IDENTIFICATION WORKFLOW
// ============================================

export function identifySample(input = {}) {
  const validation = validateIdentificationInput(input);

  if (!validation.valid) {
    return {
      success: false,
      status: "invalid-input",
      errors: validation.errors,
      candidates: [],
    };
  }

  const results = findIdentificationCandidates(input);

  return {
    success: true,

    ...results,

    requiresHumanReview: true,

    automatedImageAnalysis: false,

    sequenceAnalysis: false,

    note:
      "The current engine compares submitted text and structured evidence against its local reference catalogue. It does not independently analyse image pixels, biological sequences or raw datasets.",
  };
}

// ============================================
// LOCAL RECORD STORAGE
// ============================================

function readStoredRecords() {
  try {
    if (typeof localStorage === "undefined") {
      return [];
    }

    const stored = localStorage.getItem(STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStoredRecords(records) {
  try {
    if (typeof localStorage === "undefined") {
      return false;
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(records)
    );

    return true;
  } catch {
    return false;
  }
}

// ============================================
// SAVE IDENTIFICATION RECORD
// ============================================

export function saveIdentificationRecord(input = {}) {
  const result = identifySample(input);

  if (!result.success) {
    return {
      success: false,
      errors: result.errors,
      message: "Identification record could not be created.",
    };
  }

  const record = {
    id: `sample-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}`,

    input: result.input,

    status: result.status,

    candidates: result.candidates,

    createdAt: new Date().toISOString(),

    updatedAt: new Date().toISOString(),

    engineVersion: ENGINE_VERSION,
  };

  const records = readStoredRecords();

  records.unshift(record);

  const saved = writeStoredRecords(records);

  return {
    success: saved,
    record: saved ? record : null,
    message: saved
      ? "Identification record saved."
      : "Record could not be saved in this browser.",
  };
}

// ============================================
// RECORD HISTORY
// ============================================

export function getIdentificationHistory() {
  return readStoredRecords();
}

export function getIdentificationRecord(recordId) {
  return (
    readStoredRecords().find(
      (record) => record.id === recordId
    ) || null
  );
}

export function deleteIdentificationRecord(recordId) {
  const records = readStoredRecords();

  const updated = records.filter(
    (record) => record.id !== recordId
  );

  if (updated.length === records.length) {
    return false;
  }

  return writeStoredRecords(updated);
}

export function clearIdentificationHistory() {
  return writeStoredRecords([]);
}

// ============================================
// ENGINE INFORMATION
// ============================================

export function getIdentificationEngineInfo() {
  return {
    name: "BIOVERSE Sample Identification Engine",

    version: ENGINE_VERSION,

    supportedDisciplines:
      IDENTIFICATION_DISCIPLINES.length,

    availableReferenceRecords:
      SAMPLE_SPECIMENS.length,

    supportedMethods:
      IDENTIFICATION_METHODS.length,

    capabilities: [
      "Multidisciplinary reference catalogue",
      "Observation matching",
      "Feature comparison",
      "Category compatibility matching",
      "Candidate ranking",
      "Confidence classification",
      "Identification history",
      "Local record storage",
    ],

    limitations: [
      "No automatic image recognition.",
      "No direct laboratory instrument integration.",
      "No independent DNA sequence alignment.",
      "No independent raw dataset analysis.",
      "No definitive clinical diagnosis.",
      "Reference catalogue is expandable and not exhaustive.",
    ],
  };
}

export default identifySample;