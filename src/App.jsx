import React, {
  useMemo,
  useState,
  lazy,
  Suspense,
} from "react";

import {
  LayoutDashboard,
  BookOpen,
  Microscope,
  FlaskConical,
  GraduationCap,
  Calculator,
  Search,
  Library,
  BrainCircuit,
  FileText,
  Award,
  Settings,
  Bell,
  ChevronRight,
  Menu,
  X,
  Atom,
  Dna,
  Compass,
  UserCircle,
  Activity,
  ArrowRight,
  Command,
} from "lucide-react";

import Dashboard from "./components/Dashboard.jsx";
import DisciplinesCentre from "./components/DisciplinesCentre.jsx";
import CoursesCentre from "./components/CoursesCentre.jsx";
import LaboratoryCentre from "./components/LaboratoryCentre.jsx";
import VirtualLabHub from "./components/VirtualLabHub.jsx";
import LessonGenerationManagerLoader from "./components/LessonGenerationManagerLoader.jsx";

import "./styles/app.css";

const LearningCentre = lazy(() =>
  import("./components/LearningCentre.jsx")
);

const SampleIdentificationCentre = lazy(() =>
  import("./components/SampleIdentificationCentre.jsx")
);

const AssessmentCentre = lazy(() =>
  import("./components/AssessmentCentre.jsx")
);

const ScienceToolsCentre = lazy(() =>
  import("./components/ScienceToolsCentre.jsx")
);

const ResearchCentre = lazy(() =>
  import("./components/ResearchCentre.jsx")
);

// INTERACTIVE SCIENCE HUB
const InteractiveScienceHub = lazy(() =>
  import("./components/InteractiveScienceHub.jsx")
);

const GeneticsSimulator = lazy(() =>
  import("./components/GeneticsSimulator.jsx")
);

const EvolutionExplorer = lazy(() =>
  import("./components/EvolutionExplorer.jsx")
);

const EcosystemSimulator = lazy(() =>
  import("./components/EcosystemSimulator.jsx")
);

// MAIN NAVIGATION
const navigation = [
  {
    title: "OVERVIEW",
    items: [
      { name: "Dashboard", icon: LayoutDashboard },
      { name: "Disciplines", icon: Atom },
      { name: "Courses", icon: BookOpen },
    ],
  },
  {
    title: "LEARNING",
    items: [
      { name: "Learning Centre", icon: GraduationCap },
      { name: "Lesson Generation Manager", icon: FileText },
      { name: "Laboratory", icon: Microscope },
      { name: "Virtual Lab", icon: FlaskConical },
      { name: "Sample Identification", icon: Search },
      { name: "Assessment Centre", icon: FileText },
    ],
  },
  {
    title: "SCIENCE & RESEARCH",
    items: [
      { name: "Science Tools", icon: Calculator },
      { name: "Research Centre", icon: FlaskConical },
      { name: "Interactive Science Hub", icon: Dna },
      { name: "Scientific Library", icon: Library },
    ],
  },
  {
    title: "INTELLIGENCE",
    items: [
      { name: "BIOVERSE AI", icon: BrainCircuit },
      { name: "Achievements", icon: Award },
    ],
  },
];

// DASHBOARD MODULES
const modules = [
  {
    title: "Explore Disciplines",
    description: "Discover the fascinating fields of life sciences.",
    icon: Atom,
    color: "green",
    page: "Disciplines",
  },
  {
    title: "Learning Centre",
    description: "Study structured courses and scientific concepts.",
    icon: BookOpen,
    color: "blue",
    page: "Learning Centre",
  },
  {
    title: "Laboratory Centre",
    description: "Explore laboratory equipment, techniques and procedures.",
    icon: Microscope,
    color: "purple",
    page: "Laboratory",
  },
  {
    title: "Virtual Lab",
    description:
      "Conduct scientific simulations, examine specimens and analyse results.",
    icon: FlaskConical,
    color: "green",
    page: "Virtual Lab",
  },
  {
    title: "Sample Identification",
    description:
      "Explore biological specimens and scientific evidence across 14 disciplines.",
    icon: Search,
    color: "teal",
    page: "Sample Identification",
  },
  {
    title: "Assessment Centre",
    description:
      "Test your knowledge through interactive quizzes, examinations and practical assessments.",
    icon: GraduationCap,
    color: "orange",
    page: "Assessment Centre",
  },
  {
    title: "Research Centre",
    description:
      "Explore scientific literature and develop research projects.",
    icon: FlaskConical,
    color: "teal",
    page: "Research Centre",
  },
  {
    title: "Interactive Science Hub",
    description:
      "Experiment with genetics, evolution and ecosystem simulations.",
    icon: Dna,
    color: "green",
    page: "Interactive Science Hub",
  },
  {
    title: "Scientific Library",
    description: "Access educational and scientific resources.",
    icon: Library,
    color: "pink",
    page: "Scientific Library",
  },
  {
    title: "Science Tools",
    description: "Use scientific calculators and utilities.",
    icon: Calculator,
    color: "yellow",
    page: "Science Tools",
  },
  {
    title: "BIOVERSE AI",
    description: "Your intelligent companion for scientific learning.",
    icon: BrainCircuit,
    color: "indigo",
    page: "BIOVERSE AI",
  },
];

// GLOBAL SEARCH INDEX
const searchablePages = [
  ...navigation.flatMap((group) =>
    group.items.map((item) => ({
      name: item.name,
      icon: item.icon,
      group: group.title,
    }))
  ),
  {
    name: "Account",
    icon: UserCircle,
    group: "PERSONAL",
  },
  {
    name: "Settings",
    icon: Settings,
    group: "PERSONAL",
  },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  // Tracks which simulator is currently open.
  const [activeScienceModule, setActiveScienceModule] =
    useState(null);

  const navigate = (page) => {
    setActivePage(page);
    setActiveScienceModule(null);
    setSidebarOpen(false);
    setSearchOpen(false);
    setSearchQuery("");
  };

  const openScienceModule = (module) => {
    setActiveScienceModule(module.route);
  };

  const returnToScienceHub = () => {
    setActiveScienceModule(null);
  };

  const activeModule = modules.find(
    (module) => module.page === activePage
  );

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return [];

    return searchablePages
      .filter((page) =>
        page.name.toLowerCase().includes(query)
      )
      .slice(0, 8);
  }, [searchQuery]);

  const handleSearchKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();

      if (searchResults.length > 0) {
        navigate(searchResults[0].name);
      }
    }

    if (event.key === "Escape") {
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const handleSearchResult = (page) => {
    navigate(page);
  };

  const PlaceholderIcon =
    activeModule?.icon ||
    (activePage === "BIOVERSE AI"
      ? BrainCircuit
      : activePage === "Account"
      ? UserCircle
      : Compass);

  return (
    <div className="app-layout">
      <style>{`
        .global-search {
          position: relative;
        }

        .global-search input {
          min-width: 0;
        }

        .global-search-results {
          position: absolute;
          top: calc(100% + 12px);
          right: 0;
          width: min(340px, 85vw);
          max-height: 390px;
          overflow-y: auto;
          background: #ffffff;
          border: 1px solid #e1ebe5;
          border-radius: 14px;
          box-shadow: 0 15px 40px rgba(20, 50, 35, 0.14);
          padding: 10px;
          z-index: 999;
        }

        .global-search-heading {
          padding: 9px 10px;
          color: #82948a;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.2px;
        }

        .global-search-result {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 11px 10px;
          border: none;
          background: transparent;
          border-radius: 9px;
          text-align: left;
          cursor: pointer;
          color: #244b3c;
        }

        .global-search-result:hover,
        .global-search-result:focus {
          background: #edf7f0;
          outline: none;
        }

        .global-search-result-icon {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border-radius: 9px;
          background: #e8f4ec;
          color: #16835d;
          flex-shrink: 0;
        }

        .global-search-result-text {
          flex: 1;
          min-width: 0;
        }

        .global-search-result-text strong {
          display: block;
          font-size: 13px;
          font-weight: 700;
        }

        .global-search-result-text small {
          display: block;
          margin-top: 3px;
          color: #899a90;
          font-size: 10px;
        }

        .global-search-result-arrow {
          color: #9aaba1;
        }

        .global-search-empty {
          padding: 22px 12px;
          text-align: center;
          color: #82948a;
          font-size: 12px;
          line-height: 1.6;
        }

        .global-search-footer {
          border-top: 1px solid #edf2ee;
          margin-top: 6px;
          padding: 10px;
          color: #91a097;
          font-size: 10px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .search-clear-button {
          border: none;
          background: transparent;
          color: #82948a;
          cursor: pointer;
          display: grid;
          place-items: center;
          padding: 4px;
        }

        @media (max-width: 600px) {
          .global-search-results {
            right: -65px;
          }
        }
      `}</style>

      {/* SIDEBAR */}
      <aside
        className={`sidebar ${
          sidebarOpen ? "sidebar-open" : ""
        }`}
      >
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Dna size={25} />
          </div>

          <div className="brand-details">
            <h2>BIOVERSE</h2>
            <span>EXPLORE LIFE. UNDERSTAND SCIENCE.</span>
          </div>

          <button
            className="mobile-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-content">
          <div className="workspace-label">
            SCIENCE WORKSPACE
          </div>

          {navigation.map((group) => (
            <div className="nav-group" key={group.title}>
              <p className="nav-group-title">
                {group.title}
              </p>

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.name}
                    className={`nav-item ${
                      activePage === item.name ? "active" : ""
                    }`}
                    onClick={() => navigate(item.name)}
                    aria-current={
                      activePage === item.name ? "page" : undefined
                    }
                  >
                    <Icon size={18} />
                    <span>{item.name}</span>

                    {activePage === item.name && (
                      <span className="active-indicator" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="sidebar-bottom">
          <button
            className={`nav-item ${
              activePage === "Settings" ? "active" : ""
            }`}
            onClick={() => navigate("Settings")}
          >
            <Settings size={18} />
            <span>Settings</span>
          </button>

          <div className="sidebar-version">
            <div className="version-indicator" />
            <span>BIOVERSE V1.0</span>
            <span className="version-status">FOUNDATION</span>
          </div>
        </div>
      </aside>

      {/* MAIN APPLICATION */}
      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={22} />
            </button>

            <div className="breadcrumb">
              <span>BIOVERSE</span>
              <ChevronRight size={14} />
              <strong>
                {activeScienceModule
                  ? activeScienceModule === "genetics"
                    ? "Genetics Simulator"
                    : activeScienceModule === "evolution"
                    ? "Evolution Explorer"
                    : "Ecosystem Simulator"
                  : activePage}
              </strong>
            </div>
          </div>

          <div className="topbar-right">
            <div className="global-search">
              <Search size={17} />

              <input
                type="search"
                placeholder="Search BIOVERSE..."
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                onKeyDown={handleSearchKeyDown}
                aria-label="Search BIOVERSE sections"
                aria-expanded={searchOpen}
                aria-controls="global-search-results"
              />

              {searchQuery && (
                <button
                  className="search-clear-button"
                  onClick={() => {
                    setSearchQuery("");
                    setSearchOpen(true);
                  }}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}

              {!searchQuery && (
                <span className="search-shortcut">/</span>
              )}

              {searchOpen && searchQuery.trim() && (
                <div
                  className="global-search-results"
                  id="global-search-results"
                >
                  <div className="global-search-heading">
                    SEARCH RESULTS
                  </div>

                  {searchResults.length > 0 ? (
                    searchResults.map((result) => {
                      const Icon = result.icon;

                      return (
                        <button
                          className="global-search-result"
                          key={result.name}
                          onClick={() =>
                            handleSearchResult(result.name)
                          }
                        >
                          <span className="global-search-result-icon">
                            <Icon size={17} />
                          </span>

                          <span className="global-search-result-text">
                            <strong>{result.name}</strong>
                            <small>{result.group}</small>
                          </span>

                          <ArrowRight
                            size={15}
                            className="global-search-result-arrow"
                          />
                        </button>
                      );
                    })
                  ) : (
                    <div className="global-search-empty">
                      <Search size={22} />
                      <p>
                        No matching BIOVERSE sections found.
                        Try another keyword.
                      </p>
                    </div>
                  )}

                  <div className="global-search-footer">
                    <Command size={12} />
                    Press Enter to open the first result
                  </div>
                </div>
              )}
            </div>

            <button
              className="notification-button"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="notification-dot" />
            </button>

            <button
              className="profile-button"
              onClick={() => navigate("Account")}
              aria-label="My account"
            >
              <UserCircle size={25} />
            </button>
          </div>
        </header>
        {/* PAGE CONTENT */}
        <div
          className="page-content"
          onClick={() => {
            if (searchOpen) setSearchOpen(false);
          }}
        >
          {activePage === "Dashboard" ? (
            <Dashboard
              navigate={navigate}
              searchQuery=""
              modules={modules}
            />
          ) : activePage === "Disciplines" ? (
            <DisciplinesCentre />
          ) : activePage === "Courses" ? (
            <CoursesCentre />
          ) : activePage === "Learning Centre" ? (
            <Suspense
              fallback={
                <div style={{ padding: 30, textAlign: "center" }}>
                  Loading Learning Centre...
                </div>
              }
            >
              <LearningCentre />
            </Suspense>
          ) : activePage === "Lesson Generation Manager" ? (
            <LessonGenerationManagerLoader />
          ) : activePage === "Laboratory" ? (
            <LaboratoryCentre />
          ) : activePage === "Virtual Lab" ? (
            <VirtualLabHub />
          ) : activePage === "Sample Identification" ? (
            <Suspense
              fallback={
                <div style={{ padding: 30, textAlign: "center" }}>
                  Loading Sample Identification Centre...
                </div>
              }
            >
              <SampleIdentificationCentre />
            </Suspense>
          ) : activePage === "Assessment Centre" ? (
            <Suspense
              fallback={
                <div style={{ padding: 30, textAlign: "center" }}>
                  Loading Assessment Centre...
                </div>
              }
            >
              <AssessmentCentre />
            </Suspense>
          ) : activePage === "Science Tools" ? (
            <Suspense
              fallback={
                <div style={{ padding: 30, textAlign: "center" }}>
                  Loading Science Tools Centre...
                </div>
              }
            >
              <ScienceToolsCentre />
            </Suspense>
          ) : activePage === "Research Centre" ? (
            <Suspense
              fallback={
                <div style={{ padding: 30, textAlign: "center" }}>
                  Loading Research Centre...
                </div>
              }
            >
              <ResearchCentre />
            </Suspense>
          ) : activePage === "Interactive Science Hub" ? (
            <Suspense
              fallback={
                <div style={{ padding: 30, textAlign: "center" }}>
                  Loading Interactive Science Hub...
                </div>
              }
            >
              {activeScienceModule === "genetics" ? (
                <GeneticsSimulator
                  onBack={returnToScienceHub}
                />
              ) : activeScienceModule === "evolution" ? (
                <EvolutionExplorer
                  onBack={returnToScienceHub}
                />
              ) : activeScienceModule === "ecosystem" ? (
                <EcosystemSimulator
                  onBack={returnToScienceHub}
                />
              ) : (
                <InteractiveScienceHub
                  onOpenModule={openScienceModule}
                />
              )}
            </Suspense>
          ) : (
            <section className="module-placeholder">
              <div className="placeholder-icon">
                <PlaceholderIcon size={34} />
              </div>

              <span className="placeholder-label">
                BIOVERSE SCIENCE WORKSPACE
              </span>

              <h1>{activePage}</h1>

              <p>
                {activeModule?.description ||
                  `The ${activePage} workspace is part of the BIOVERSE platform.`}
              </p>

              <div className="placeholder-status">
                <Activity size={16} />
                <span>
                  This workspace is awaiting its full implementation.
                </span>
              </div>

              <button
                className="placeholder-back-button"
                onClick={() => navigate("Dashboard")}
              >
                <ArrowRight size={16} />
                Return to Dashboard
              </button>
            </section>
          )}
        </div>

        {/* FOOTER */}
        <footer className="app-footer">
          <span>
            © {new Date().getFullYear()} BIOVERSE
          </span>

          <span>
            Explore Life. Understand Science.
          </span>
        </footer>
      </main>

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}

export default App;