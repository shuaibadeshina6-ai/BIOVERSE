import React, { useState } from "react";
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
} from "lucide-react";

import Dashboard from "./components/Dashboard.jsx";
import DisciplinesCentre from "./components/DisciplinesCentre.jsx";

import "./styles/app.css";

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
      { name: "Laboratory", icon: Microscope },
      { name: "Sample Identification", icon: Search },
      { name: "Assessment Centre", icon: FileText },
    ],
  },
  {
    title: "SCIENCE & RESEARCH",
    items: [
      { name: "Science Tools", icon: Calculator },
      { name: "Research Centre", icon: FlaskConical },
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
    title: "Virtual Laboratory",
    description: "Explore laboratory methods and practical procedures.",
    icon: Microscope,
    color: "purple",
    page: "Laboratory",
  },
  {
    title: "Assessment Centre",
    description: "Evaluate your knowledge and track your progress.",
    icon: GraduationCap,
    color: "orange",
    page: "Assessment Centre",
  },
  {
    title: "Research Centre",
    description: "Explore scientific literature and research.",
    icon: FlaskConical,
    color: "teal",
    page: "Research Centre",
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

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = (page) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  const activeModule = modules.find(
    (module) => module.page === activePage
  );

  return (
    <div className="app-layout">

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

      {/* MAIN CONTENT */}

      <main className="main-content">

        {/* TOPBAR */}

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
              <strong>{activePage}</strong>
            </div>

          </div>

          <div className="topbar-right">

            <div className="global-search">
              <Search size={17} />

              <input
                type="search"
                placeholder="Search BIOVERSE..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              <span className="search-shortcut">/</span>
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

        <div className="page-content">

          {activePage === "Dashboard" ? (

            <Dashboard
              navigate={navigate}
              searchQuery={searchQuery}
              modules={modules}
            />

          ) : activePage === "Disciplines" ? (

            <DisciplinesCentre />

          ) : activeModule ? (

            <ModulePage module={activeModule} />

          ) : (

            <div className="coming-page">

              <div className="coming-icon">
                <Compass size={34} />
              </div>

              <span className="section-eyebrow">
                BIOVERSE WORKSPACE
              </span>

              <h1>{activePage}</h1>

              <p>
                This module is part of the BIOVERSE ecosystem.
                Its dedicated functionality will be developed
                and integrated into the platform.
              </p>

              <div className="coming-badge">
                <Activity size={15} />
                Module foundation in progress
              </div>

              <button
                className="back-dashboard"
                onClick={() => navigate("Dashboard")}
              >
                Return to Dashboard
              </button>

            </div>

          )}

        </div>

      </main>

    </div>
  );
}

/* MODULE PAGE */

function ModulePage({ module }) {

  const Icon = module.icon;

  return (
    <div className="module-page animate-fade">

      <div className={`module-page-icon ${module.color}`}>
        <Icon size={34} />
      </div>

      <span className="section-eyebrow">
        BIOVERSE SCIENCE ECOSYSTEM
      </span>

      <h1>{module.title}</h1>

      <p>{module.description}</p>

      <div className="coming-badge">
        Module development in progress
      </div>

    </div>
  );
}

export default App;