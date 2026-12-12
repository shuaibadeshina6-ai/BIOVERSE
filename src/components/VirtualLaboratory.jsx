import React, { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Atom,
  BarChart3,
  Beaker,
  ChevronRight,
  FlaskConical,
  Microscope,
  Play,
  RotateCcw,
  Search,
  X,
} from "lucide-react";

import {
  virtualLabCategories,
  virtualLabExperiments,
  virtualLabSpecimens,
  virtualLabRules,
} from "../data/virtualLabExperiments.js";

import {
  runVirtualExperiment,
} from "../data/virtualLabEngine.js";

import VirtualLabAIAssistant from "./VirtualLabAIAssistant.jsx";

const categoryIcons = {
  mixing: FlaskConical,
  microscopy: Microscope,
  experiments: Activity,
  analysis: BarChart3,
};

const styles = `
.virtual-lab {
  color: #173b32;
  animation: vlFade .3s ease;
}

@keyframes vlFade {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.vl-hero {
  padding: 30px;
  border-radius: 22px;
  background: linear-gradient(125deg, #123f32, #087b59);
  color: white;
  margin-bottom: 24px;
}

.vl-eyebrow {
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 1.8px;
  color: #a9e8c5;
}

.vl-hero h1 {
  font-size: clamp(28px, 5vw, 42px);
  margin: 13px 0;
}

.vl-hero p {
  max-width: 650px;
  color: #d3eee0;
  font-size: 13px;
  line-height: 1.8;
  margin: 0;
}

.vl-hero-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin-top: 24px;
}

.vl-hero-stat {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #d8f4e4;
  font-size: 11px;
  font-weight: 700;
}

.vl-notice {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 14px;
  border: 1px solid #f1e4c4;
  background: #fff9eb;
  color: #80652f;
  border-radius: 12px;
  font-size: 11px;
  line-height: 1.7;
  margin-bottom: 25px;
}

.vl-notice svg {
  flex-shrink: 0;
}

.vl-heading {
  margin-bottom: 17px;
}

.vl-heading h2 {
  font-size: 19px;
  margin: 0 0 6px;
}

.vl-heading p {
  font-size: 12px;
  color: #809287;
  margin: 0;
  line-height: 1.6;
}

.vl-category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 13px;
  margin-bottom: 28px;
}

.vl-category {
  border: 1px solid #e0ebe4;
  border-radius: 15px;
  background: white;
  padding: 17px;
  text-align: left;
  cursor: pointer;
  transition: .2s ease;
  color: #244b3c;
}

.vl-category:hover,
.vl-category.active {
  border-color: #16835d;
  background: #f0f8f2;
  transform: translateY(-2px);
}

.vl-category-icon,
.vl-card-icon {
  width: 40px;
  height: 40px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  background: #e8f5ed;
  color: #16835d;
  margin-bottom: 12px;
}

.vl-category strong {
  display: block;
  font-size: 13px;
  margin-bottom: 6px;
}

.vl-category small {
  color: #809287;
  font-size: 10px;
  line-height: 1.6;
}

.vl-toolbar {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.vl-search {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  border: 1px solid #dfeae3;
  border-radius: 11px;
  padding: 12px 14px;
  background: white;
  color: #82968a;
}

.vl-search input {
  border: none;
  outline: none;
  background: transparent;
  width: 100%;
  font: inherit;
  font-size: 12px;
  color: #173b32;
}

.vl-experiment-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 15px;
}

.vl-experiment-card {
  background: white;
  border: 1px solid #e1ebe5;
  border-radius: 16px;
  padding: 20px;
  transition: .2s ease;
}

.vl-experiment-card:hover {
  border-color: #9bcdb0;
  box-shadow: 0 12px 25px rgba(20,90,60,.07);
  transform: translateY(-3px);
}

.vl-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.vl-level {
  padding: 6px 9px;
  background: #f1f6f2;
  border-radius: 20px;
  font-size: 9px;
  font-weight: 800;
  color: #638171;
}

.vl-experiment-card h3 {
  font-size: 15px;
  margin: 17px 0 8px;
}

.vl-experiment-card p {
  color: #788c80;
  font-size: 11px;
  line-height: 1.7;
  min-height: 55px;
}

.vl-card-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin: 14px 0;
}

.vl-meta-tag {
  background: #f0f6f2;
  color: #5e7b6d;
  padding: 6px 9px;
  border-radius: 20px;
  font-size: 9px;
  font-weight: 700;
}

.vl-open-button {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 9px;
  background: #16835d;
  color: white;
  font-size: 11px;
  font-weight: 800;
  cursor: pointer;
  margin-top: 14px;
}

.vl-open-button:hover {
  background: #106b4c;
}

.vl-empty {
  text-align: center;
  padding: 45px 20px;
  border: 1px dashed #d2e1d7;
  border-radius: 15px;
  color: #82948a;
}

.vl-workspace {
  position: fixed;
  inset: 0;
  z-index: 1200;
  background: rgba(8,28,20,.72);
  display: grid;
  place-items: center;
  padding: 12px;
}
.vl-workspace-panel {
  background: #f7faf8;
  width: min(100%, 850px);
  max-height: 94vh;
  overflow-y: auto;
  border-radius: 20px;
  padding: 25px;
}

.vl-workspace-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 15px;
  margin-bottom: 20px;
}

.vl-workspace-header h2 {
  margin: 7px 0;
  font-size: 22px;
}

.vl-workspace-header p {
  color: #82948a;
  font-size: 11px;
  line-height: 1.6;
  margin: 0;
}

.vl-close {
  border: none;
  background: #e8f1eb;
  color: #315a47;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  cursor: pointer;
  flex-shrink: 0;
}

.vl-objective {
  background: #eaf5ee;
  border: 1px solid #d5e9db;
  padding: 14px;
  border-radius: 11px;
  color: #426d56;
  font-size: 11px;
  line-height: 1.7;
  margin-bottom: 18px;
}

.vl-form {
  background: white;
  border: 1px solid #e0eae3;
  border-radius: 14px;
  padding: 20px;
}

.vl-form h3 {
  font-size: 15px;
  margin: 0 0 17px;
}

.vl-field {
  margin-bottom: 16px;
}

.vl-field label {
  display: block;
  color: #557064;
  font-size: 11px;
  font-weight: 800;
  margin-bottom: 7px;
}

.vl-field input,
.vl-field select {
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #dce8e1;
  border-radius: 9px;
  padding: 12px;
  background: white;
  color: #173b32;
  font: inherit;
  font-size: 12px;
}

.vl-field input:focus,
.vl-field select:focus {
  outline: 2px solid #b5dfc4;
  border-color: #16835d;
}

.vl-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 18px;
}

.vl-run,
.vl-reset {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  border-radius: 9px;
  padding: 12px 17px;
  font-size: 11px;
  font-weight: 800;
  cursor: pointer;
}

.vl-run {
  background: #16835d;
  color: white;
  flex: 1;
}

.vl-reset {
  background: #edf4ef;
  color: #527362;
}

.vl-result {
  margin-top: 18px;
  padding: 18px;
  background: #edf7f0;
  border: 1px solid #d4e9da;
  border-radius: 13px;
}

.vl-result.error {
  background: #fff3ef;
  border-color: #f0d7ce;
}

.vl-result h3 {
  margin: 0 0 12px;
  font-size: 14px;
  color: #245c40;
}

.vl-result.error h3 {
  color: #a34a34;
}

.vl-result-value {
  font-size: 26px;
  font-weight: 900;
  color: #16835d;
  margin: 10px 0;
  overflow-wrap: anywhere;
}

.vl-result p {
  color: #627c6d;
  font-size: 11px;
  line-height: 1.8;
  margin: 8px 0 0;
}

.vl-observation {
  padding: 12px 0;
  border-bottom: 1px solid #dcebe0;
  color: #557064;
  font-size: 11px;
  line-height: 1.7;
}

.vl-result-note {
  display: flex;
  gap: 8px;
  color: #80652f;
  background: #fff8e9;
  border: 1px solid #f1e4c4;
  padding: 12px;
  border-radius: 9px;
  font-size: 10px;
  line-height: 1.7;
  margin-top: 15px;
}

.vl-result-note svg {
  flex-shrink: 0;
}

.vl-workspace-footer {
  margin-top: 17px;
  color: #8a9b91;
  font-size: 10px;
  line-height: 1.7;
}

@media (max-width: 600px) {
  .vl-hero {
    padding: 23px;
  }

  .vl-category-grid,
  .vl-experiment-grid {
    grid-template-columns: 1fr;
  }

  .vl-workspace-panel {
    padding: 17px;
  }

  .vl-actions {
    flex-direction: column;
  }
}
`;

export default function VirtualLaboratory() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedExperiment, setSelectedExperiment] = useState(null);
  const [inputs, setInputs] = useState({});
  const [result, setResult] = useState(null);

  const experiments = useMemo(() => {
    const term = search.trim().toLowerCase();

    return virtualLabExperiments.filter((experiment) => {
      const matchesCategory =
        activeCategory === "all" ||
        experiment.category === activeCategory;

      const matchesSearch =
        !term ||
        experiment.title.toLowerCase().includes(term) ||
        experiment.description.toLowerCase().includes(term) ||
        experiment.discipline.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const selectedSpecimen = virtualLabSpecimens.find(
    (specimen) => specimen.id === inputs.specimenId
  );

  const updateInput = (name, value) => {
    setInputs((previous) => ({
      ...previous,
      [name]: value,
    }));

    setResult(null);
  };

  const openExperiment = (experiment) => {
    setSelectedExperiment(experiment);
    setResult(null);

    if (experiment.model === "diffusion") {
      setInputs({
        highConcentration: "100",
        lowConcentration: "0",
        time: "5",
        temperature: "25",
      });
    } else {
      setInputs({});
    }
  };

  const closeExperiment = () => {
    setSelectedExperiment(null);
    setInputs({});
    setResult(null);
  };

  const resetExperiment = () => {
    if (selectedExperiment?.model === "diffusion") {
      setInputs({
        highConcentration: "100",
        lowConcentration: "0",
        time: "5",
        temperature: "25",
      });
    } else {
      setInputs({});
    }

    setResult(null);
  };

  const executeExperiment = () => {
    if (!selectedExperiment) return;

    const response = runVirtualExperiment(
      selectedExperiment.id,
      inputs
    );

    setResult(response);
  };

  return (
    <section className="virtual-lab">
      <style>{styles}</style>

      <div className="vl-hero">
        <div className="vl-eyebrow">
          BIOVERSE INTERACTIVE SCIENCE
        </div>

        <h1>Virtual Laboratory</h1>

        <p>
          Welcome to your digital scientific workspace.
          Explore specimens, prepare supported solutions,
          investigate scientific processes and analyse
          experimental results through interactive simulations.
        </p>

        <div className="vl-hero-stats">
          <span className="vl-hero-stat">
            <FlaskConical size={16} />
            Interactive Experiments
          </span>

          <span className="vl-hero-stat">
            <Microscope size={16} />
            Virtual Specimens
          </span>

          <span className="vl-hero-stat">
            <BarChart3 size={16} />
            Scientific Analysis
          </span>
        </div>
      </div>

      <div className="vl-notice">
        <AlertTriangle size={17} />
        <span>
          {virtualLabRules.simulationNotice}
          {" "}This workspace does not replace a supervised physical laboratory.
        </span>
      </div>
      <div className="vl-heading">
        <h2>Choose Your Workspace</h2>
        <p>Select an area of science to begin exploring.</p>
      </div>

      <div className="vl-category-grid">
        <button
          type="button"
          className={`vl-category ${
            activeCategory === "all" ? "active" : ""
          }`}
          onClick={() => setActiveCategory("all")}
        >
          <div className="vl-category-icon">
            <Atom size={21} />
          </div>

          <strong>All Activities</strong>
          <small>Explore every available simulation.</small>
        </button>

        {virtualLabCategories.map((category) => {
          const Icon = categoryIcons[category.id] || Activity;

          return (
            <button
              type="button"
              key={category.id}
              className={`vl-category ${
                activeCategory === category.id ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              <div className="vl-category-icon">
                <Icon size={21} />
              </div>

              <strong>{category.name}</strong>
              <small>{category.description}</small>
            </button>
          );
        })}
      </div>

      <div className="vl-heading">
        <h2>Available Experiments</h2>
        <p>
          Choose an experiment to enter its interactive workspace.
        </p>
      </div>

      <div className="vl-toolbar">
        <div className="vl-search">
          <Search size={17} />

          <input
            type="search"
            placeholder="Search experiments or disciplines..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      </div>

      {experiments.length > 0 ? (
        <div className="vl-experiment-grid">
          {experiments.map((experiment) => {
            const Icon =
              categoryIcons[experiment.category] || Beaker;

            return (
              <article
                className="vl-experiment-card"
                key={experiment.id}
              >
                <div className="vl-card-top">
                  <div className="vl-card-icon">
                    <Icon size={21} />
                  </div>

                  <span className="vl-level">
                    {experiment.level}
                  </span>
                </div>

                <h3>{experiment.title}</h3>
                <p>{experiment.description}</p>

                <div className="vl-card-meta">
                  <span className="vl-meta-tag">
                    {experiment.discipline}
                  </span>

                  <span className="vl-meta-tag">
                    {experiment.model === "microscopy"
                      ? "Specimen Study"
                      : "Simulation"}
                  </span>
                </div>

                <button
                  type="button"
                  className="vl-open-button"
                  onClick={() => openExperiment(experiment)}
                >
                  Enter Laboratory
                  <ChevronRight size={16} />
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="vl-empty">
          <Search size={28} />
          <h3>No matching experiments</h3>
          <p>Try another search or workspace category.</p>
        </div>
      )}

      {selectedExperiment && (
        <div
          className="vl-workspace"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeExperiment();
            }
          }}
        >
          <div
            className="vl-workspace-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="vl-workspace-title"
          >
            <div className="vl-workspace-header">
              <div>
                <div className="vl-eyebrow">
                  VIRTUAL EXPERIMENT WORKSPACE
                </div>

                <h2 id="vl-workspace-title">
                  {selectedExperiment.title}
                </h2>

                <p>{selectedExperiment.description}</p>
              </div>

              <button
                type="button"
                className="vl-close"
                onClick={closeExperiment}
                aria-label="Close experiment"
              >
                <X size={19} />
              </button>
            </div>

            <div className="vl-objective">
              <strong>Experiment objective</strong>
              <br />
              {selectedExperiment.objective}
            </div>

            <div className="vl-form">
              <h3>Experiment Controls</h3>

              {selectedExperiment.model === "mass-concentration" && (
                <>
                  <div className="vl-field">
                    <label htmlFor="vl-mass">
                      Solute mass (g)
                    </label>

                    <input
                      id="vl-mass"
                      type="number"
                      min="0"
                      step="any"
                      placeholder="Enter solute mass"
                      value={inputs.mass ?? ""}
                      onChange={(event) =>
                        updateInput("mass", event.target.value)
                      }
                    />
                  </div>

                  <div className="vl-field">
                    <label htmlFor="vl-volume">
                      Solution volume (L)
                    </label>

                    <input
                      id="vl-volume"
                      type="number"
                      min="0"
                      step="any"
                      placeholder="Enter solution volume"
                      value={inputs.volume ?? ""}
                      onChange={(event) =>
                        updateInput("volume", event.target.value)
                      }
                    />
                  </div>
                </>
              )}

              {selectedExperiment.model === "dilution" && (
                <>
                  <div className="vl-field">
                    <label htmlFor="vl-initial-concentration">
                      Initial concentration (g/L)
                    </label>

                    <input
                      id="vl-initial-concentration"
                      type="number"
                      min="0"
                      step="any"
                      placeholder="Enter initial concentration"
                      value={inputs.initialConcentration ?? ""}
                      onChange={(event) =>
                        updateInput(
                          "initialConcentration",
                          event.target.value
                        )
                      }
                    />
                  </div>

                  <div className="vl-field">
                    <label htmlFor="vl-initial-volume">
                      Initial volume (mL)
                    </label>

                    <input
                      id="vl-initial-volume"
                      type="number"
                      min="0"
                      step="any"
                      placeholder="Enter initial volume"
                      value={inputs.initialVolume ?? ""}
                      onChange={(event) =>
                        updateInput(
                          "initialVolume",
                          event.target.value
                        )
                      }
                    />
                  </div>

                  <div className="vl-field">
                    <label htmlFor="vl-final-volume">
                      Final volume (mL)
                    </label>

                    <input
                      id="vl-final-volume"
                      type="number"
                      min="0"
                      step="any"
                      placeholder="Enter final volume"
                      value={inputs.finalVolume ?? ""}
                      onChange={(event) =>
                        updateInput(
                          "finalVolume",
                          event.target.value
                        )
                      }
                    />
                  </div>
                </>
              )}
              {selectedExperiment.model === "diffusion" && (
                <>
                  <div className="vl-field">
                    <label htmlFor="vl-high">
                      Initial high concentration
                    </label>

                    <input
                      id="vl-high"
                      type="number"
                      min="0"
                      step="any"
                      value={inputs.highConcentration ?? "100"}
                      onChange={(event) =>
                        updateInput(
                          "highConcentration",
                          event.target.value
                        )
                      }
                    />
                  </div>

                  <div className="vl-field">
                    <label htmlFor="vl-low">
                      Initial low concentration
                    </label>

                    <input
                      id="vl-low"
                      type="number"
                      min="0"
                      step="any"
                      value={inputs.lowConcentration ?? "0"}
                      onChange={(event) =>
                        updateInput(
                          "lowConcentration",
                          event.target.value
                        )
                      }
                    />
                  </div>

                  <div className="vl-field">
                    <label htmlFor="vl-time">
                      Time elapsed (minutes)
                    </label>

                    <input
                      id="vl-time"
                      type="number"
                      min="0"
                      step="any"
                      value={inputs.time ?? "5"}
                      onChange={(event) =>
                        updateInput("time", event.target.value)
                      }
                    />
                  </div>

                  <div className="vl-field">
                    <label htmlFor="vl-temperature">
                      Temperature (°C)
                    </label>

                    <input
                      id="vl-temperature"
                      type="number"
                      min="0"
                      step="any"
                      value={inputs.temperature ?? "25"}
                      onChange={(event) =>
                        updateInput("temperature", event.target.value)
                      }
                    />
                  </div>
                </>
              )}

              {selectedExperiment.model === "microscopy" && (
                <>
                  <div className="vl-field">
                    <label htmlFor="vl-specimen">
                      Select specimen
                    </label>

                    <select
                      id="vl-specimen"
                      value={inputs.specimenId ?? ""}
                      onChange={(event) => {
                        setInputs((previous) => ({
                          ...previous,
                          specimenId: event.target.value,
                          magnification: "",
                        }));

                        setResult(null);
                      }}
                    >
                      <option value="">
                        Choose a specimen
                      </option>

                      {virtualLabSpecimens.map((specimen) => (
                        <option
                          key={specimen.id}
                          value={specimen.id}
                        >
                          {specimen.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="vl-field">
                    <label htmlFor="vl-magnification">
                      Microscope magnification
                    </label>

                    <select
                      id="vl-magnification"
                      value={inputs.magnification ?? ""}
                      onChange={(event) =>
                        updateInput(
                          "magnification",
                          event.target.value
                        )
                      }
                      disabled={!selectedSpecimen}
                    >
                      <option value="">
                        Choose magnification
                      </option>

                      {(selectedSpecimen?.magnifications || []).map(
                        (power) => (
                          <option key={power} value={power}>
                            {power}×
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  {selectedSpecimen && (
                    <div className="vl-objective">
                      <strong>Specimen information</strong>
                      <br />
                      {selectedSpecimen.description}
                    </div>
                  )}
                </>
              )}

              <div className="vl-actions">
                <button
                  type="button"
                  className="vl-run"
                  onClick={executeExperiment}
                >
                  <Play size={15} />
                  Run Simulation
                </button>

                <button
                  type="button"
                  className="vl-reset"
                  onClick={resetExperiment}
                >
                  <RotateCcw size={15} />
                  Reset
                </button>
              </div>

              {result && (
                <div
                  className={`vl-result ${
                    result.success ? "" : "error"
                  }`}
                  aria-live="polite"
                >
                  <h3>
                    {result.success
                      ? "Simulation Results"
                      : "Unable to Run Simulation"}
                  </h3>

                  {result.success ? (
                    <>
                      {result.value !== undefined && (
                        <div className="vl-result-value">
                          {Number(
                            result.value.toFixed(4)
                          ).toLocaleString()}
                          {result.unit ? ` ${result.unit}` : ""}
                        </div>
                      )}

                      {result.specimen && (
                        <p>
                          <strong>Specimen:</strong>{" "}
                          {result.specimen}
                        </p>
                      )}

                      {result.magnification && (
                        <p>
                          <strong>Magnification:</strong>{" "}
                          {result.magnification}×
                        </p>
                      )}

                      {result.explanation && (
                        <p>{result.explanation}</p>
                      )}

                      {result.observations && (
                        <div>
                          <strong>Observations</strong>

                          {result.observations.map(
                            (observation, index) => (
                              <div
                                className="vl-observation"
                                key={index}
                              >
                                {observation}
                              </div>
                            )
                          )}
                        </div>
                      )}

                      {result.visibleStructures && (
                        <div>
                          <strong>Visible Structures</strong>

                          {result.visibleStructures.map(
                            (structure, index) => (
                              <div
                                className="vl-observation"
                                key={index}
                              >
                                {structure}
                              </div>
                            )
                          )}
                        </div>
                      )}

                      {result.final && (
                        <div>
                          <strong>
                            Modelled final concentrations
                          </strong>

                          <div className="vl-observation">
                            High concentration: {result.final.high}
                          </div>

                          <div className="vl-observation">
                            Low concentration: {result.final.low}
                          </div>
                        </div>
                      )}

                      {result.initial && (
                        <p>
                          Initial concentration difference:{" "}
                          {result.initial.high - result.initial.low}
                        </p>
                      )}

                      {result.description && (
                        <p>{result.description}</p>
                      )}

                      {result.notice && (
                        <div className="vl-result-note">
                          <AlertTriangle size={15} />
                          <span>{result.notice}</span>
                        </div>
                      )}
                    </>
                  ) : (
                    <p>{result.error}</p>
                  )}
                </div>
              )}

              {/* VIRTUAL LAB AI INTEGRATION */}

              <VirtualLabAIAssistant
                key={selectedExperiment.id}
                experiment={selectedExperiment}
                inputs={inputs}
                result={result}
              />
            </div>

            <div className="vl-workspace-footer">
              {virtualLabRules.safetyNotice}
              {" "}
              {virtualLabRules.unsupportedNotice}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}