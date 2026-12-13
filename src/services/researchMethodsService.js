const STORAGE_KEY = "bioverse_research_methods_v1";

function readData() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Research methods loading failed:", error);
    return [];
  }
}

function writeData(records) {
  if (typeof window === "undefined") {
    throw new Error("Local storage is unavailable.");
  }

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(records)
    );
  } catch (error) {
    console.error("Research methods saving failed:", error);
    throw new Error("Unable to save research records.");
  }
}

function createId() {
  return (
    globalThis.crypto?.randomUUID?.() ||
    `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
}

export function getResearchMethodRecords() {
  return readData();
}

export function addResearchMethodRecord(record) {
  const records = readData();
  const now = new Date().toISOString();

  const newRecord = {
    ...record,
    id: createId(),
    createdAt: now,
    updatedAt: now
  };

  writeData([newRecord, ...records]);

  return newRecord;
}

export function updateResearchMethodRecord(id, updates) {
  const records = readData();
  const exists = records.some((item) => item.id === id);

  if (!exists) {
    throw new Error("Research record was not found.");
  }

  const updated = records.map((item) =>
    item.id === id
      ? {
          ...item,
          ...updates,
          id: item.id,
          createdAt: item.createdAt,
          updatedAt: new Date().toISOString()
        }
      : item
  );

  writeData(updated);

  return updated.find((item) => item.id === id);
}

export function deleteResearchMethodRecord(id) {
  const records = readData();
  const updated = records.filter((item) => item.id !== id);

  if (updated.length === records.length) {
    return false;
  }

  writeData(updated);
  return true;
}

export function calculateSlovinSampleSize(population, marginPercent) {
  const N = Number(population);
  const percentage = Number(marginPercent);

  if (
    !Number.isFinite(N) ||
    !Number.isFinite(percentage) ||
    N <= 0 ||
    percentage <= 0 ||
    percentage >= 100
  ) {
    throw new Error(
      "Enter a positive population and a margin of error between 0 and 100."
    );
  }

  const e = percentage / 100;
  const sampleSize = N / (1 + N * e * e);

  return Math.ceil(sampleSize);
}