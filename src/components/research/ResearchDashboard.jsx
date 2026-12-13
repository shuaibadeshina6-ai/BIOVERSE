import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Microscope,
  Plus,
  Sparkles,
  Clock3,
  FolderOpen,
  Activity,
  CheckCircle2,
  Bookmark,
  BookOpen,
  Lightbulb,
  FileText,
  Brain,
  FlaskConical
} from "lucide-react";

import {
  RESEARCH_NAVIGATION,
  RESEARCH_STATISTICS
} from "../../data/researchConfig.js";

import "./research-dashboard.css";

const STAT_ICONS = {
  total: FolderOpen,
  active: Activity,
  completed: CheckCircle2,
  saved: Bookmark
};

const QUICK_LINKS = [
  {
    id: "topics",
    title: "Discover Research Topics",
    description: "Find ideas and develop scientific questions.",
    icon: Lightbulb
  },
  {
    id: "proposal",
    title: "Build a Research Proposal",
    description: "Structure your next research project.",
    icon: FileText
  },
  {
    id: "literature",
    title: "Explore Scientific Literature",
    description: "Organise and understand existing studies.",
    icon: BookOpen
  },
  {
    id: "assistant",
    title: "Meet Research AI",
    description: "Get assistance with scientific research.",
    icon: Brain
  }
];

export default function ResearchDashboard({
  projects = [],
  statistics = {},
  onNavigate,
  onCreateProject,
  onOpenProject
}) {
  const safeProjects = Array.isArray(projects) ? projects : [];

  const completedProjects = safeProjects.filter(
    (project) => project.status === "Completed"
  ).length;

  const activeProjects = safeProjects.filter(
    (project) => project.status === "In Progress"
  ).length;

  const statValues = {
    total: statistics.total ?? safeProjects.length,
    active: statistics.active ?? activeProjects,
    completed: statistics.completed ?? completedProjects,
    saved: statistics.saved ?? 0
  };

  const progress = safeProjects.length
    ? Math.round((completedProjects / safeProjects.length) * 100)
    : 0;

  const navigate = (section) => {
    if (typeof onNavigate === "function") {
      onNavigate(section);
    }
  };

  const openProject = (project) => {
    if (typeof onOpenProject === "function") {
      onOpenProject(project);
    }
  };

  const recentProjects = [...safeProjects]
    .sort((a, b) => {
      return new Date(b.updated_at || b.created_at || 0) -
        new Date(a.updated_at || a.created_at || 0);
    })
    .slice(0, 5);

  return (
    <div className="research-dashboard">

      <section className="research-welcome">
        <div className="research-welcome-content">
          <span className="research-eyebrow">
            BIOVERSE / SCIENTIFIC DISCOVERY
          </span>

          <h1>
            Your ideas.
            <span> Your research.</span>
            A world of discovery.
          </h1>

          <p>
            Explore scientific questions, organise investigations,
            develop research projects and turn curiosity into
            meaningful scientific knowledge.
          </p>

          <div className="research-welcome-actions">
            <button
              type="button"
              className="research-primary-button"
              onClick={() => onCreateProject?.()}
            >
              <Plus size={18} />
              Create Research Project
            </button>

            <button
              type="button"
              className="research-secondary-button"
              onClick={() => navigate("topics")}
            >
              Explore Research Topics
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        <div className="research-welcome-art" aria-hidden="true">
          <div className="research-orbit orbit-one" />
          <div className="research-orbit orbit-two" />
          <div className="research-orbit orbit-three" />

          <div className="research-microscope-icon">
            <Microscope size={76} strokeWidth={1.3} />
          </div>

          <span className="research-art-label">
            SCIENCE · INQUIRY · DISCOVERY
          </span>
        </div>
      </section>

      <section className="research-stats-section">
        <div className="research-section-heading">
          <div>
            <span className="research-section-eyebrow">
              YOUR WORKSPACE
            </span>
            <h2>Research at a glance</h2>
            <p>Keep track of your scientific activities.</p>
          </div>
        </div>

        <div className="research-stats-grid">
          {RESEARCH_STATISTICS.map((stat) => {
            const Icon = STAT_ICONS[stat.id];

            return (
              <article
                className="research-stat-card"
                key={stat.id}
              >
                <div className={`research-stat-icon ${stat.id}`}>
                  <Icon size={21} />
                </div>

                <div className="research-stat-information">
                  <strong>{statValues[stat.id]}</strong>
                  <span>{stat.label}</span>
                  <small>{stat.description}</small>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="research-progress-panel">
        <div className="research-progress-heading">
          <div>
            <span className="research-section-eyebrow">
              YOUR PROGRESS
            </span>
            <h2>Research journey</h2>
            <p>
              Your completed projects compared with your total projects.
            </p>
          </div>

          <div className="research-progress-number">
            {progress}%
          </div>
        </div>

        <div
          className="research-progress-track"
          role="progressbar"
          aria-label="Completed research projects"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="research-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="research-progress-footer">
          <span>
            {completedProjects} completed
          </span>
          <span>
            {safeProjects.length} total projects
          </span>
        </div>
      </section>

      <section className="research-quick-section">
        <div className="research-section-heading">
          <div>
            <span className="research-section-eyebrow">
              GET STARTED
            </span>
            <h2>Where would you like to begin?</h2>
            <p>Quick access to important research activities.</p>
          </div>
        </div>

        <div className="research-quick-grid">
          {QUICK_LINKS.map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                className="research-quick-card"
                key={item.id}
                onClick={() => navigate(item.id)}
              >
                <span className="research-quick-icon">
                  <Icon size={23} />
                </span>

                <span className="research-quick-content">
                  <strong>{item.title}</strong>
                  <small>{item.description}</small>
                </span>

                <ArrowUpRight
                  className="research-quick-arrow"
                  size={19}
                />
              </button>
            );
          })}
        </div>
      </section>

      <section className="research-recent-section">
        <div className="research-section-heading research-recent-heading">
          <div>
            <span className="research-section-eyebrow">
              RECENT ACTIVITY
            </span>
            <h2>Your research projects</h2>
            <p>Continue working on your latest investigations.</p>
          </div>

          <button
            type="button"
            className="research-view-all"
            onClick={() => navigate("projects")}
          >
            View all
            <ArrowRight size={16} />
          </button>
        </div>

        {recentProjects.length === 0 ? (
          <div className="research-empty-state">
            <div className="research-empty-icon">
              <FolderOpen size={31} />
            </div>

            <h3>Your research journey starts here.</h3>

            <p>
              You haven't created a research project yet.
              Start organising your ideas and scientific investigations.
            </p>

            <button
              type="button"
              className="research-primary-button"
              onClick={() => onCreateProject?.()}
            >
              <Plus size={17} />
              Create Your First Project
            </button>
          </div>
        ) : (
          <div className="research-project-list">
            {recentProjects.map((project) => (
              <button
                type="button"
                className="research-project-row"
                key={project.id}
                onClick={() => openProject(project)}
              >
                <span className="research-project-icon">
                  <FlaskConical size={21} />
                </span>

                <span className="research-project-details">
                  <strong>{project.title}</strong>
                  <small>
                    {project.discipline || "Life Sciences"}
                    {" · "}
                    {project.level || "Research"}
                  </small>
                </span>

                <span className="research-project-status">
                  {project.status || "Planning"}
                </span>

                <ArrowRight
                  size={17}
                  className="research-project-arrow"
                />
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="research-ai-banner">
        <div className="research-ai-banner-icon">
          <Sparkles size={27} />
        </div>

        <div className="research-ai-banner-content">
          <span>INTELLIGENT RESEARCH SUPPORT</span>
          <h2>Meet your Research AI assistant.</h2>
          <p>
            Get help developing research questions, understanding
            scientific concepts and organising your investigations.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("assistant")}
        >
          Explore Research AI
          <ArrowRight size={17} />
        </button>
      </section>

      <footer className="research-dashboard-footer">
        <Clock3 size={15} />
        <span>
          BIOVERSE Research Centre · Explore Life. Understand Science.
        </span>
      </footer>

    </div>
  );
}