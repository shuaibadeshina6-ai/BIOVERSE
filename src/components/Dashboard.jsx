import React from "react";
import {
  Activity,
  ArrowRight,
  Atom,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Dna,
  Microscope,
  Sparkles,
} from "lucide-react";

function Dashboard({ navigate, searchQuery = "", modules = [] }) {
  const query = searchQuery.trim().toLowerCase();

  const visibleModules = modules.filter((module) =>
    `${module.title} ${module.description}`
      .toLowerCase()
      .includes(query)
  );

  const overview = [
    { label: "Scientific disciplines", value: "23", note: "Fields to explore", icon: Atom, color: "green" },
    { label: "Learning pathways", value: "100L–PhD", note: "Foundation to research", icon: BookOpen, color: "blue" },
    { label: "Practical science", value: "LAB", note: "Methods and procedures", icon: Microscope, color: "purple" },
    { label: "Your workspace", value: "Ready", note: "Build your science journey", icon: Activity, color: "orange" },
  ];

  return (
    <div className="dashboard animate-fade">
      <section className="welcome-section">
        <div>
          <span className="section-eyebrow">WELCOME TO YOUR SCIENCE WORKSPACE</span>
          <h1>
            Explore life.
            <span>Understand science.</span>
          </h1>
          <p>
            A connected environment for learning, laboratory practice,
            scientific discovery and research across the life sciences.
          </p>
          <div className="welcome-actions">
            <button className="btn btn-primary" onClick={() => navigate("Disciplines")}>
              Explore disciplines <ArrowRight size={16} />
            </button>
            <button className="btn btn-secondary" onClick={() => navigate("Learning Centre")}>
              Enter learning centre
            </button>
          </div>
        </div>

        <div className="welcome-visual">
          <div className="visual-circle circle-one" />
          <div className="visual-circle circle-two" />
          <div className="visual-dna"><Dna size={54} /></div>
          <span className="visual-label">LIFE SCIENCES</span>
        </div>
      </section>

      <section className="overview-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">THE BIOVERSE ECOSYSTEM</span>
            <h2>Platform overview</h2>
            <p>One workspace. Multiple ways to explore science.</p>
          </div>
          <div className="live-status"><span /> Foundation active</div>
        </div>

        <div className="overview-grid">
          {overview.map((item) => {
            const Icon = item.icon;
            return (
              <article className="overview-card" key={item.label}>
                <div className={`overview-icon ${item.color}`}>
                  <Icon size={21} />
                </div>
                <div className="overview-information">
                  <span>{item.label}</span>
                  <h3>{item.value}</h3>
                  <p>{item.note}</p>
                </div>
                <ChevronRight className="overview-arrow" size={16} />
              </article>
            );
          })}
        </div>
      </section>

      <section className="modules-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">DISCOVER YOUR WORKSPACE</span>
            <h2>Explore BIOVERSE</h2>
            <p>Choose an area to begin exploring.</p>
          </div>
          <span className="module-count">{visibleModules.length} modules</span>
        </div>

        <div className="module-grid">
          {visibleModules.length > 0 ? visibleModules.map((module) => {
            const Icon = module.icon;
            return (
              <button
                className="module-card"
                key={module.page}
                onClick={() => navigate(module.page)}
              >
                <div className={`module-icon ${module.color}`}>
                  <Icon size={23} />
                </div>
                <div className="module-information">
                  <h3>{module.title}</h3>
                  <p>{module.description}</p>
                </div>
                <div className="module-footer">
                  <span>Explore module</span>
                  <ArrowRight size={16} />
                </div>
              </button>
            );
          }) : (
            <div className="empty-search">
              <h3>No matching modules</h3>
              <p>Try another search term.</p>
            </div>
          )}
        </div>
      </section>

      <section className="discovery-banner">
        <div className="discovery-icon"><Sparkles size={25} /></div>
        <div className="discovery-text">
          <span>KEEP EXPLORING</span>
          <h2>Science connects everything.</h2>
          <p>Start with a discipline, build your knowledge and keep asking better questions.</p>
        </div>
        <button className="discovery-button" onClick={() => navigate("Disciplines")}>
          Discover <ArrowRight size={15} />
        </button>
      </section>

      <footer className="dashboard-footer">
        <span>© {new Date().getFullYear()} BIOVERSE. Explore Life. Understand Science.</span>
        <div><CheckCircle2 size={14} /> Foundation interface</div>
      </footer>
    </div>
  );
}

export default Dashboard;