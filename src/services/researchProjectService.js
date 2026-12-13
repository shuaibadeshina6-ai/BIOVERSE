import {
  getWorkspaceRecords,
  saveWorkspaceRecord,
  deleteWorkspaceRecord,
  migrateLocalRecords
} from "./researchWorkspaceService";

const RECORD_TYPE = "project";
const STORAGE_KEY = "bioverse_research_projects_v2";

export async function getResearchProjects() {
  await migrateLocalRecords(RECORD_TYPE, STORAGE_KEY);
  return getWorkspaceRecords(RECORD_TYPE);
}

export async function createResearchProject(projectData) {
  const now = new Date().toISOString();

  const project = {
    ...projectData,
    id:
      globalThis.crypto?.randomUUID?.() ||
      `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    createdAt: now,
    updatedAt: now
  };

  return saveWorkspaceRecord(RECORD_TYPE, project);
}

export async function updateResearchProject(projectId, updates) {
  const projects = await getWorkspaceRecords(RECORD_TYPE);

  const existing = projects.find(
    (project) => project.id === projectId
  );

  if (!existing) {
    throw new Error("Research project was not found.");
  }

  return saveWorkspaceRecord(RECORD_TYPE, {
    ...existing,
    ...updates,
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString()
  });
}

export async function deleteResearchProject(projectId) {
  return deleteWorkspaceRecord(RECORD_TYPE, projectId);
}