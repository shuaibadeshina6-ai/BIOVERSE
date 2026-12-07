import React from "react";

import {
  BookOpen,
  Microscope,
  Activity,
  BrainCircuit,
  ArrowUpRight,
  Atom,
  ChevronRight,
  Dna,
  Sparkles,
} from "lucide-react";

/* =========================================
   DASHBOARD
========================================= */

function Dashboard({ navigate, searchQuery, modules }) {

  const filteredModules = modules.filter((module) =>
    `${module.title} ${module.description}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <div className="dashboard animate-fade">

      {/* WELCOME SECTION */}

      <section className="welcome-section">

        <div>

          <span className="section-eyebrow">
            YOUR SCIENCE WORKSPACE
          </span>

          <h1>
            Explore Life.
            <span> Understand Science.</span>
          </h1>

          <p>
            Welcome to BIOVERSE, an integrated environment
            for scientific learning, practical exploration
            and research discovery.
          </p>

          <div className="welcome-actions">

            <button
              className="btn btn-primary"
              onClick={() => navigate("Disciplines")}
            >
              Explore Disciplines
              <ArrowUpRight size={17} />
            </button>

            <button
              className="btn btn-outline"
              onClick={() => navigate("Learning Centre")}
            >
              Start Learning
              <BookOpen size={17} />
            </button>

          </div>

        </div>

        <div className="welcome-visual">

          <div className="visual-circle circle-one" />

          <div className="visual-circle circle-two" />

          <div className="visual-dna">
            <Dna size={100} strokeWidth={1.1} />
          </div>

          <span className="visual-label">
            THE SCIENCE OF LIFE
          </span>

        </div>

      </section>

      {/* PLATFORM OVERVIEW */}

      <section className="overview-section">

        <div className="section-heading">

          <div>

            <span className="section-eyebrow">
              PLATFORM OVERVIEW
            </span>

            <h2>
              Your scientific journey starts here.
            </h2>

          </div>

          <span className="live-status">
            <span />
            Foundation active
          </span>

        </div>

        <div className="overview-grid">

          <OverviewCard
            icon={BookOpen}
            label="Learning"
            value="Explore"
            description="Courses and scientific lessons"
            color="green"
          />

          <OverviewCard
            icon={Microscope}
            label="Practical Science"
            value="Discover"
            description="Laboratory and identification"
            color="purple"
          />

          <OverviewCard
            icon={Activity}
            label="Research"
            value="Investigate"
            description="Scientific exploration"
            color="blue"
          />

          <OverviewCard
            icon={BrainCircuit}
            label="Intelligence"
            value="Innovate"
            description="AI-assisted scientific learning"
            color="orange"
          />

        </div>

      </section>

      {/* APPLICATION MODULES */}

      <section className="modules-section">

        <div className="section-heading">

          <div>

            <span className="section-eyebrow">
              THE BIOVERSE ECOSYSTEM
            </span>

            <h2>Explore the platform</h2>

            <p>
              Everything you need to explore the world
              of life sciences.
            </p>

          </div>

          <span className="module-count">
            {filteredModules.length} MODULES
          </span>

        </div>

        <div className="module-grid">

          {filteredModules.map((module) => (

            <ModuleCard
              key={module.title}
              module={module}
              onClick={() => navigate(module.page)}
            />

          ))}

          {filteredModules.length === 0 && (

            <div className="empty-search">

              <h3>No matching modules</h3>

              <p>
                Try another search term.
              </p>

            </div>

          )}

        </div>

      </section>

      {/* DISCOVERY BANNER */}

      <section className="discovery-banner">

        <div className="discovery-icon">
          <Atom size={32} />
        </div>

        <div className="discovery-text">

          <span>SCIENCE NEVER STOPS EVOLVING</span>

          <h2>
            Curiosity is the beginning of discovery.
          </h2>

          <p>
            Learn, investigate and develop a deeper
            understanding of the living world.
          </p>

        </div>

        <button
          className="discovery-button"
          onClick={() => navigate("Research Centre")}
        >
          Discover More
          <ArrowUpRight size={17} />
        </button>

      </section>

      {/* FOOTER */}

      <footer className="dashboard-footer">

        <div>
          <Dna size={17} />
          <strong>BIOVERSE</strong>
        </div>

        <span>
          Explore Life. Understand Science.
        </span>

        <span>
          © 2026 BIOVERSE
        </span>

      </footer>

    </div>
  );
}

/* =========================================
   OVERVIEW CARD
========================================= */

function OverviewCard({
  icon: Icon,
  label,
  value,
  description,
  color,
}) {

  return (

    <div className="overview-card">

      <div className={`overview-icon ${color}`}>
        <Icon size={21} />
      </div>

      <div className="overview-information">

        <span>{label}</span>

        <h3>{value}</h3>

        <p>{description}</p>

      </div>

      <ArrowUpRight
        className="overview-arrow"
        size={17}
      />

    </div>

  );
}

/* =========================================
   MODULE CARD
========================================= */

function ModuleCard({ module, onClick }) {

  const Icon = module.icon;

  return (

    <button
      className="module-card"
      onClick={onClick}
    >

      <div className={`module-icon ${module.color}`}>
        <Icon size={24} />
      </div>

      <div className="module-information">

        <h3>{module.title}</h3>

        <p>{module.description}</p>

      </div>

      <div className="module-footer">

        <span>Explore module</span>

        <ChevronRight size={17} />

      </div>

    </button>

  );
}

export default Dashboard;