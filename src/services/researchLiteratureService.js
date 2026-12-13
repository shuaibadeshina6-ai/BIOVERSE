const STORAGE_KEY = "bioverse_research_literature_v1";
const LEGACY_KEY = "bioverse_research_centre_v1";

const EMPTY_DATA = {
  literature: [],
  references: [],
};

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function readData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      return {
        literature: Array.isArray(parsed.literature)
          ? parsed.literature
          : [],
        references: Array.isArray(parsed.references)
          ? parsed.references
          : [],
      };
    }

    // Migrate compatible records from the previous Research Centre.
    const legacy = localStorage.getItem(LEGACY_KEY);

    if (legacy) {
      const oldData = JSON.parse(legacy);

      const migrated = {
        literature: Array.isArray(oldData.literature)
          ? oldData.literature
          : [],
        references: Array.isArray(oldData.citations)
          ? oldData.citations
          : [],
      };

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(migrated)
      );

      return migrated;
    }
  } catch (error) {
    console.error("Research literature storage error:", error);
  }

  return { ...EMPTY_DATA };
}

function writeData(data) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(data)
    );

    return true;
  } catch (error) {
    console.error("Unable to save research literature:", error);
    throw new Error(
      "Your changes could not be saved. Check your device storage."
    );
  }
}

export function getResearchLiterature() {
  return readData().literature;
}

export function addResearchLiterature(source) {
  const data = readData();

  const item = {
    id: createId(),
    title: source.title?.trim() || "Untitled publication",
    author: source.author?.trim() || "",
    year: source.year || "",
    journal: source.journal?.trim() || "",
    doi: source.doi?.trim() || "",
    url: source.url?.trim() || "",
    discipline: source.discipline || "Biology",
    studyType: source.studyType || "Other",
    findings: source.findings?.trim() || "",
    limitations: source.limitations?.trim() || "",
    researchGap: source.researchGap?.trim() || "",
    notes: source.notes?.trim() || "",
    status: source.status || "To Read",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  data.literature.unshift(item);
  writeData(data);

  return item;
}

export function updateResearchLiterature(id, updates) {
  const data = readData();
  const index = data.literature.findIndex(
    (item) => item.id === id
  );

  if (index === -1) {
    throw new Error("Literature record not found.");
  }

  data.literature[index] = {
    ...data.literature[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  writeData(data);

  return data.literature[index];
}

export function deleteResearchLiterature(id) {
  const data = readData();

  data.literature = data.literature.filter(
    (item) => item.id !== id
  );

  writeData(data);
  return true;
}

export function getResearchReferences() {
  return readData().references;
}

export function addResearchReference(reference) {
  const data = readData();

  if (!reference.author?.trim() || !reference.title?.trim()) {
    throw new Error("Author and publication title are required.");
  }

  const item = {
    id: createId(),
    author: reference.author.trim(),
    year: reference.year || "",
    title: reference.title.trim(),
    journal: reference.journal?.trim() || "",
    volume: reference.volume?.trim() || "",
    issue: reference.issue?.trim() || "",
    pages: reference.pages?.trim() || "",
    doi: reference.doi?.trim() || "",
    url: reference.url?.trim() || "",
    referenceType: reference.referenceType || "Journal Article",
    createdAt: new Date().toISOString(),
  };

  data.references.unshift(item);
  writeData(data);

  return item;
}

export function deleteResearchReference(id) {
  const data = readData();

  data.references = data.references.filter(
    (item) => item.id !== id
  );

  writeData(data);
  return true;
}

export function exportResearchData() {
  return readData();
}