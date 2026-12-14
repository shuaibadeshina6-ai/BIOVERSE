import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  FolderOpen,
  Lightbulb,
  BookOpen,
  FlaskConical,
  PenTool,
  Brain,
  ChevronRight,
  Microscope,
  RefreshCw
} from "lucide-react";

import ResearchDashboard from "./research/ResearchDashboard";
import ResearchProjects from "./research/projects/ResearchProjects";
import ResearchDiscoveryProposal from "./research/discovery/ResearchDiscoveryProposal";
import LiteratureReferences from "./research/literature/LiteratureReferences";
import ResearchMethodsAnalysis from "./research/methods/ResearchMethodsAnalysis";
import ResearchWritingFilesEthics from "./research/final/ResearchWritingFilesEthics";

import { getResearchProjects } from "../services/researchProjectService";

import "./research/research-centre-shell.css";

const SECTIONS = [
  {
    id: "overview",
    label: "Overview",
    icon: LayoutDashboard
  },
  {
    id: "projects",
    label: "Research Projects",
    icon: FolderOpen
  },
  {
    id: "discovery",
    label: "Topic Discovery & Proposal",
    icon: Lightbulb
  },
  {
    id: "literature",
    label: "Literature & References",
    icon: BookOpen
  },
  {
    id: "methods",
    label: "Methods & Analysis",
    icon: FlaskConical
  },
  {
    id: "writing",
    label: "Writing, Files & Ethics",
    icon: PenTool
  }
];

const SECTION_TITLES = {
  overview: "Research Overview",
  projects: "Research Projects",
  discovery: "Topic Discovery & Proposal",
  literature: "Literature & References",
  methods: "Methods & Analysis",
  writing: "Writing, Files & Ethics"
};

function ResearchCentre() {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("overview");
  const [projects, setProjects] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // Load research projects safely.
  async function refreshProjects() {
    try {
      const records = await getResearchProjects();

      setProjects(
        Array.isArray(records) ? records : []
      );
    } catch (error) {
      console.error(
        "Unable to load research projects:",
        error
      );

      setProjects([]);
    }
  }

  // Load projects when the Overview section is active.
  useEffect(() => {
    if (activeSection === "overview") {
      refreshProjects();
    }
  }, [activeSection]);

  // Navigate between Research Centre sections.
  function handleNavigation(section) {
    const destinations = {
      topics: "discovery",
      proposal: "discovery",
      literature: "literature",
      citations: "literature",
      methodology: "methods",
      analysis: "methods",
      writing: "writing",
      ethics: "writing"
    };

    if (section === "assistant") {
      navigate("/research-ai");
      return;
    }

    setActiveSection(
      destinations[section] || section
    );
  }

  // Manually refresh research projects.
  async function handleRefresh() {
    setRefreshing(true);

    try {
      await refreshProjects();
    } finally {
      setRefreshing(false);
    }
  }

  // Render the selected research module.
  function renderActiveSection() {
    switch (activeSection) {
      case "projects":
        return <ResearchProjects />;

      case "discovery":
        return <ResearchDiscoveryProposal />;

      case "literature":
        return <LiteratureReferences />;

      case "methods":
        return <ResearchMethodsAnalysis />;

      case "writing":
        return <ResearchWritingFilesEthics />;

      case "overview":
      default:
        return (
          <ResearchDashboard
            projects={projects}
            statistics={{
              total: projects.length,

              active: projects.filter(
                (project) =>
                  project.status === "In Progress"
              ).length,

              completed: projects.filter(
                (project) =>
                  project.status === "Completed"
              ).length,

              saved: 0
            }}
            onNavigate={handleNavigation}
            onCreateProject={() =>
              setActiveSection("projects")
            }
            onOpenProject={() =>
              setActiveSection("projects")
            }
          />
        );
    }
  }

  return (
    <main className="research-centre-shell">

      {/* HEADER */}

      <header className="rc-shell-header">

        <div className="rc-shell-heading">

          <div className="rc-shell-icon">
            <Microscope size={25} />
          </div>

          <div>

            <span className="rc-shell-eyebrow">
              BIOVERSE / ACADEMIC WORKSPACE
            </span>

            <h1>Research Centre</h1>

            <p>
              Discover ideas, develop projects and
              advance scientific research.
            </p>

          </div>

        </div>

        <div className="rc-shell-actions">

          <button
            type="button"
            className="rc-ai-button"
            onClick={() => navigate("/research-ai")}
          >
            <Brain size={17} />
            Research AI
          </button>

          <button
            type="button"
            className="rc-refresh-button"
            onClick={handleRefresh}
            aria-label="Refresh research projects"
            title="Refresh"
            disabled={refreshing}
          >
            <RefreshCw
              size={17}
              className={
                refreshing ? "rc-spinning" : ""
              }
            />
          </button>

        </div>

      </header>

      {/* SECTION NAVIGATION */}

      <nav
        className="rc-section-navigation"
        aria-label="Research Centre sections"
      >

        {SECTIONS.map((section) => {

          const Icon = section.icon;

          const active =
            activeSection === section.id;

          return (
            <button
              type="button"
              key={section.id}
              className={`rc-section-link ${
                active ? "active" : ""
              }`}
              onClick={() =>
                setActiveSection(section.id)
              }
              aria-current={
                active ? "page" : undefined
              }
            >

              <Icon size={18} />

              <span>{section.label}</span>

              {active && (
                <ChevronRight size={15} />
              )}

            </button>
          );
        })}

      </nav>

      {/* CURRENT SECTION */}

      <div className="rc-current-section">

        <span>
          {SECTION_TITLES[activeSection]}
        </span>

        <span className="rc-section-indicator">

          {SECTIONS.findIndex(
            (section) =>
              section.id === activeSection
          ) + 1}

          {" / "}

          {SECTIONS.length}

        </span>

      </div>

      {/* MODULE CONTENT */}

      <section className="rc-module-content">
        {renderActiveSection()}
      </section>

    </main>
  );
}

export default ResearchCentre;