const STORAGE_KEY = "bioverse_research_projects_v2";

function readProjects() {
  if (typeof window === "undefined") return [];

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Research project loading failed:", error);
    return [];
  }
}

function writeProjects(projects) {
  if (typeof window === "undefined") {
    throw new Error("Project storage is unavailable.");
  }

  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(projects)
    );
    return true;
  } catch (error) {
    console.error("Research project saving failed:", error);
    throw new Error("Unable to save projects on this device.");
  }
}

export function getResearchProjects() {
  return readProjects();
}

export function createResearchProject(projectData) {
  const projects = readProjects();
  const now = new Date().toISOString();

  const project = {
    ...projectData,
    id: globalThis.crypto?.randomUUID?.() ||
      `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    createdAt: now,
    updatedAt: now
  };

  writeProjects([project, ...projects]);
  return project;
}

export function updateResearchProject(projectId, updates) {
  const projects = readProjects();

  const updated = projects.map((project) =>
    project.id === projectId
      ? {
          ...project,
          ...updates,
          id: project.id,
          createdAt: project.createdAt,
          updatedAt: new Date().toISOString()
        }
      : project
  );

  writeProjects(updated);
  return updated.find((project) => project.id === projectId);
}

export function deleteResearchProject(projectId) {
  const projects = readProjects();
  const updated = projects.filter(
    (project) => project.id !== projectId
  );

  writeProjects(updated);
  return updated;
}