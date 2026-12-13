import React, { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  FolderOpen,
  Microscope,
  CalendarDays,
  Pencil,
  Trash2,
  X,
  Eye,
  ArrowUpRight,
  CircleCheck,
  Clock3,
  PauseCircle
} from "lucide-react";

import {
  RESEARCH_DISCIPLINES,
  RESEARCH_LEVELS,
  RESEARCH_PROJECT_STATUSES
} from "../../../data/researchConfig";

import {
  getResearchProjects,
  createResearchProject,
  updateResearchProject,
  deleteResearchProject
} from "../../../services/researchProjectService";

import {
  getWorkspaceRecords
} from "../../../services/researchWorkspaceService";

import "./research-projects.css";

const EMPTY_FORM = {
  title: "",
  discipline: "Microbiology",
  level: "100 Level",
  status: "Planning",
  description: "",
  researchQuestion: "",
  objectives: "",
  deadline: ""
};

function formatDate(date) {
  if (!date) return "No deadline";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Invalid date";
  }

  return parsed.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function StatusIcon({ status }) {
  if (status === "Completed") {
    return <CircleCheck size={15} />;
  }

  if (status === "On Hold") {
    return <PauseCircle size={15} />;
  }

  return <Clock3 size={15} />;
}

export default function ResearchProjects() {
  const [projects, setProjects] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Load projects from Supabase.
  useEffect(() => {
    let active = true;

    async function loadProjects() {
      try {
        const saved = await getResearchProjects();

        if (active) {
          setProjects(saved);
          setError("");
        }
      } catch (loadError) {
        if (active) {
          setError(
            loadError.message ||
            "Unable to load research projects."
          );
        }
      } finally {
        if (active) {
          setLoaded(true);
        }
      }
    }

    loadProjects();

    return () => {
      active = false;
    };
  }, []);

  // Clear temporary success messages.
  useEffect(() => {
    if (!notice) return undefined;

    const timer = window.setTimeout(() => {
      setNotice("");
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [notice]);

  // Filter projects.
  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesSearch =
        !query ||
        [
          project.title,
          project.discipline,
          project.description,
          project.researchQuestion
        ]
          .filter(Boolean)
          .some((value) =>
            String(value).toLowerCase().includes(query)
          );

      const matchesStatus =
        statusFilter === "All" ||
        project.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [projects, search, statusFilter]);

  // Project statistics.
  const statistics = useMemo(() => ({
    total: projects.length,

    active: projects.filter(
      (item) => item.status === "In Progress"
    ).length,

    completed: projects.filter(
      (item) => item.status === "Completed"
    ).length,

    planning: projects.filter(
      (item) => item.status === "Planning"
    ).length
  }), [projects]);

  async function refreshProjects() {
    const savedProjects = await getWorkspaceRecords("project");
    setProjects(savedProjects);
    return savedProjects;
  }

  function openCreateForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError("");
    setFormOpen(true);
  }

  function openEditForm(project) {
    setEditingId(project.id);

    setForm({
      ...EMPTY_FORM,
      ...project
    });

    setSelectedProject(null);
    setError("");
    setFormOpen(true);
  }

  function closeForm() {
    if (saving) return;

    setFormOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError("");
  }

  function updateField(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  // Create or update a project.
  async function handleSubmit(event) {
    event.preventDefault();

    if (saving) return;

    setError("");

    if (!form.title.trim()) {
      setError("Please enter a project title.");
      return;
    }

    setSaving(true);

    try {
      if (editingId) {
        await updateResearchProject(editingId, {
          ...form,
          title: form.title.trim()
        });

        setNotice(
          "Research project updated successfully."
        );
      } else {
        await createResearchProject({
          ...form,
          title: form.title.trim()
        });

        setNotice(
          "New research project created successfully."
        );
      }

      await refreshProjects();

      setFormOpen(false);
      setEditingId(null);
      setForm(EMPTY_FORM);
      setError("");
    } catch (saveError) {
      setError(
        saveError.message ||
        "Unable to save this project."
      );
    } finally {
      setSaving(false);
    }
  }

  // Delete a project.
  async function handleDelete(project) {
    const confirmed = window.confirm(
      `Delete "${project.title}"? This cannot be undone.`
    );

    if (!confirmed) return;

    setError("");

    try {
      await deleteResearchProject(project.id);

      await refreshProjects();

      setSelectedProject(null);
      setNotice("Research project deleted.");
    } catch (deleteError) {
      setError(
        deleteError.message ||
        "Unable to delete this project."
      );
    }
  }

  // Update project status.
  async function handleStatusChange(project, status) {
    setError("");

    try {
      await updateResearchProject(project.id, {
        status
      });

      const savedProjects = await refreshProjects();

      const updatedProject = savedProjects.find(
        (item) => item.id === project.id
      );

      if (updatedProject) {
        setSelectedProject(updatedProject);
      }

      setNotice("Project status updated.");
    } catch (statusError) {
      setError(
        statusError.message ||
        "Unable to update project status."
      );
    }
  }

  if (!loaded) {
    return (
      <div className="rp-loading">
        Loading your research projects...
      </div>
    );
  }

  return (
    <main className="research-projects">
      <header className="rp-header">
        <div>
          <span className="rp-eyebrow">
            RESEARCH WORKSPACE
          </span>

          <h1>My Research Projects</h1>

          <p>
            Organise your scientific investigations,
            track progress and develop your research ideas.
          </p>
        </div>

        <button
          className="rp-primary-button"
          onClick={openCreateForm}
        >
          <Plus size={18} />
          New Project
        </button>
      </header>

      {notice && (
        <div className="rp-notice" role="status">
          <CircleCheck size={17} />
          {notice}
        </div>
      )}

      {error && !formOpen && (
        <div className="rp-error" role="alert">
          {error}
        </div>
      )}

      <section className="rp-stat-grid">
        <article className="rp-stat-card">
          <span>Total Projects</span>
          <strong>{statistics.total}</strong>
          <FolderOpen size={21} />
        </article>

        <article className="rp-stat-card">
          <span>In Progress</span>
          <strong>{statistics.active}</strong>
          <Microscope size={21} />
        </article>

        <article className="rp-stat-card">
          <span>Completed</span>
          <strong>{statistics.completed}</strong>
          <CircleCheck size={21} />
        </article>

        <article className="rp-stat-card">
          <span>Planning</span>
          <strong>{statistics.planning}</strong>
          <Clock3 size={21} />
        </article>
      </section>

      <section className="rp-controls">
        <label className="rp-search">
          <Search size={18} />

          <input
            type="search"
            placeholder="Search your projects..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />
        </label>

        <label className="rp-filter-label">
          <span>Project status</span>

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
          >
            <option value="All">All statuses</option>

            {RESEARCH_PROJECT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </section>
      {filteredProjects.length === 0 ? (
        <section className="rp-empty-state">
          <div className="rp-empty-icon">
            <FolderOpen size={34} />
          </div>

          <h2>
            {projects.length === 0
              ? "Your research workspace is ready"
              : "No matching projects"}
          </h2>

          <p>
            {projects.length === 0
              ? "Create your first project and start organising your scientific research."
              : "Try another search term or change your status filter."}
          </p>

          {projects.length === 0 && (
            <button
              className="rp-primary-button"
              onClick={openCreateForm}
            >
              <Plus size={18} />
              Create First Project
            </button>
          )}
        </section>
      ) : (
        <section className="rp-project-grid">
          {filteredProjects.map((project) => (
            <article
              className="rp-project-card"
              key={project.id}
            >
              <div className="rp-card-top">
                <span className="rp-discipline">
                  {project.discipline}
                </span>

                <span
                  className={`rp-status status-${String(
                    project.status || "planning"
                  )
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                >
                  <StatusIcon status={project.status} />
                  {project.status}
                </span>
              </div>

              <h2>{project.title}</h2>

              <p className="rp-project-description">
                {project.description ||
                  "No project description has been added yet."}
              </p>

              {project.researchQuestion && (
                <div className="rp-question-preview">
                  <span>RESEARCH QUESTION</span>
                  <p>{project.researchQuestion}</p>
                </div>
              )}

              <div className="rp-card-meta">
                <span>
                  <Microscope size={15} />
                  {project.level}
                </span>

                <span>
                  <CalendarDays size={15} />
                  {formatDate(project.deadline)}
                </span>
              </div>

              <div className="rp-card-actions">
                <button
                  onClick={() =>
                    setSelectedProject(project)
                  }
                >
                  <Eye size={16} />
                  View
                </button>

                <button
                  onClick={() =>
                    openEditForm(project)
                  }
                >
                  <Pencil size={16} />
                  Edit
                </button>

                <button
                  className="rp-delete-button"
                  onClick={() =>
                    handleDelete(project)
                  }
                  aria-label={`Delete ${project.title}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </article>
          ))}
        </section>
      )}

      {formOpen && (
        <div className="rp-modal-backdrop">
          <section
            className="rp-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="rp-form-title"
          >
            <div className="rp-modal-heading">
              <div>
                <span className="rp-eyebrow">
                  PROJECT WORKSPACE
                </span>

                <h2 id="rp-form-title">
                  {editingId
                    ? "Edit Project"
                    : "Create a Project"}
                </h2>
              </div>

              <button
                className="rp-icon-button"
                onClick={closeForm}
                aria-label="Close form"
                disabled={saving}
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label className="rp-field rp-full-field">
                Project title *
                <input
                  name="title"
                  value={form.title}
                  onChange={updateField}
                  placeholder="Enter your research title"
                  required
                  maxLength={180}
                />
              </label>

              <div className="rp-form-grid">
                <label className="rp-field">
                  Discipline

                  <select
                    name="discipline"
                    value={form.discipline}
                    onChange={updateField}
                  >
                    {RESEARCH_DISCIPLINES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="rp-field">
                  Academic level

                  <select
                    name="level"
                    value={form.level}
                    onChange={updateField}
                  >
                    {RESEARCH_LEVELS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="rp-field">
                  Project status

                  <select
                    name="status"
                    value={form.status}
                    onChange={updateField}
                  >
                    {RESEARCH_PROJECT_STATUSES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="rp-field">
                  Target deadline

                  <input
                    type="date"
                    name="deadline"
                    value={form.deadline}
                    onChange={updateField}
                  />
                </label>
              </div>

              <label className="rp-field rp-full-field">
                Project description

                <textarea
                  name="description"
                  value={form.description}
                  onChange={updateField}
                  placeholder="Describe what this research project is about..."
                  rows={3}
                />
              </label>

              <label className="rp-field rp-full-field">
                Research question

                <textarea
                  name="researchQuestion"
                  value={form.researchQuestion}
                  onChange={updateField}
                  placeholder="What question will your investigation answer?"
                  rows={3}
                />
              </label>

              <label className="rp-field rp-full-field">
                Research objectives

                <textarea
                  name="objectives"
                  value={form.objectives}
                  onChange={updateField}
                  placeholder="List the main objectives of this project..."
                  rows={3}
                />
              </label>

              {error && (
                <p className="rp-error" role="alert">
                  {error}
                </p>
              )}

              <div className="rp-form-actions">
                <button
                  type="button"
                  className="rp-secondary-button"
                  onClick={closeForm}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rp-primary-button"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Save Changes"
                      : "Create Project"}

                  <ArrowUpRight size={17} />
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {selectedProject && (
        <div className="rp-modal-backdrop">
          <section
            className="rp-modal rp-details-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="rp-details-title"
          >
            <div className="rp-modal-heading">
              <div>
                <span className="rp-eyebrow">
                  PROJECT DETAILS
                </span>

                <h2 id="rp-details-title">
                  {selectedProject.title}
                </h2>
              </div>

              <button
                className="rp-icon-button"
                onClick={() =>
                  setSelectedProject(null)
                }
                aria-label="Close details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="rp-detail-content">
              <div className="rp-detail-row">
                <span>Discipline</span>
                <strong>
                  {selectedProject.discipline}
                </strong>
              </div>

              <div className="rp-detail-row">
                <span>Academic level</span>
                <strong>
                  {selectedProject.level}
                </strong>
              </div>

              <label className="rp-field">
                Project status

                <select
                  value={selectedProject.status}
                  onChange={(event) =>
                    handleStatusChange(
                      selectedProject,
                      event.target.value
                    )
                  }
                >
                  {RESEARCH_PROJECT_STATUSES.map(
                    (status) => (
                      <option
                        key={status}
                        value={status}
                      >
                        {status}
                      </option>
                    )
                  )}
                </select>
              </label>

              <div className="rp-detail-block">
                <span>Description</span>
                <p>
                  {selectedProject.description ||
                    "Not provided."}
                </p>
              </div>

              <div className="rp-detail-block">
                <span>Research question</span>
                <p>
                  {selectedProject.researchQuestion ||
                    "Not provided."}
                </p>
              </div>

              <div className="rp-detail-block">
                <span>Research objectives</span>
                <p>
                  {selectedProject.objectives ||
                    "Not provided."}
                </p>
              </div>

              <div className="rp-detail-row">
                <span>Deadline</span>
                <strong>
                  {formatDate(selectedProject.deadline)}
                </strong>
              </div>

              <div className="rp-detail-row">
                <span>Created</span>
                <strong>
                  {formatDate(selectedProject.createdAt)}
                </strong>
              </div>
            </div>

            <div className="rp-form-actions">
              <button
                className="rp-secondary-button"
                onClick={() =>
                  setSelectedProject(null)
                }
              >
                Close
              </button>

              <button
                className="rp-primary-button"
                onClick={() =>
                  openEditForm(selectedProject)
                }
              >
                <Pencil size={16} />
                Edit Project
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}