export const virtualLabCategories = [
  {
    id: "mixing",
    name: "Mix & Prepare",
    description: "Prepare and combine supported laboratory materials.",
    icon: "FlaskConical",
  },
  {
    id: "microscopy",
    name: "Examine & Identify",
    description: "Explore simulated specimens and microscopic structures.",
    icon: "Microscope",
  },
  {
    id: "experiments",
    name: "Experiments",
    description: "Investigate scientific processes through simulations.",
    icon: "Activity",
  },
  {
    id: "analysis",
    name: "Data Analysis",
    description: "Calculate, visualise and interpret scientific results.",
    icon: "ChartLine",
  },
];

export const virtualLabMaterials = [
  {
    id: "water",
    name: "Distilled Water",
    category: "Solvent",
    formula: "H₂O",
    description: "A model solvent used in supported solution simulations.",
    supported: true,
  },
  {
    id: "sodium-chloride",
    name: "Sodium Chloride",
    category: "Solute",
    formula: "NaCl",
    description: "Common salt used in concentration and dilution models.",
    supported: true,
  },
  {
    id: "sucrose",
    name: "Sucrose",
    category: "Solute",
    formula: "C₁₂H₂₂O₁₁",
    description: "A sugar used in supported solution preparation models.",
    supported: true,
  },
  {
    id: "food-dye",
    name: "Food Colouring",
    category: "Indicator",
    formula: "Mixture",
    description: "A visual material for observing simulated mixing and diffusion.",
    supported: true,
  },
];

export const virtualLabSpecimens = [
  {
    id: "onion-epidermis",
    name: "Onion Epidermal Cells",
    category: "Plant Biology",
    discipline: "Botany",
    magnifications: [40, 100, 400],
    description:
      "A simulated plant epidermal specimen used to study cell arrangement and cell walls.",
    observations: [
      "Cells appear arranged in a regular pattern.",
      "Distinct cell boundaries represent cell walls.",
      "The nucleus may be visible in a suitably stained specimen.",
    ],
    structures: [
      "Cell wall",
      "Cell membrane",
      "Cytoplasm",
      "Nucleus",
      "Vacuole",
    ],
  },
  {
    id: "cheek-epithelium",
    name: "Cheek Epithelial Cells",
    category: "Animal Biology",
    discipline: "Zoology",
    magnifications: [40, 100, 400],
    description:
      "A simulated animal cell specimen for examining epithelial cell structure.",
    observations: [
      "Cells have irregular or rounded outlines.",
      "A distinct nucleus may be visible.",
      "A rigid plant-like cell wall is absent.",
    ],
    structures: [
      "Cell membrane",
      "Cytoplasm",
      "Nucleus",
    ],
  },
  {
    id: "bacterial-smear",
    name: "Prepared Bacterial Smear",
    category: "Microbiology",
    discipline: "Microbiology",
    magnifications: [400, 1000],
    description:
      "A schematic prepared specimen illustrating common bacterial cell shapes.",
    observations: [
      "Cells may appear spherical, rod-shaped or spiral.",
      "Cell arrangement varies between illustrative examples.",
      "A schematic image cannot establish the identity of an unknown bacterium.",
    ],
    structures: [
      "Cocci",
      "Bacilli",
      "Spirilla",
      "Cell arrangement",
    ],
  },
];

export const virtualLabExperiments = [
  {
    id: "solution-concentration",
    title: "Solution Concentration",
    category: "mixing",
    discipline: "Chemistry",
    level: "Beginner",
    description:
      "Investigate how solute mass and solution volume influence concentration.",
    objective:
      "Understand mass concentration and its relationship with solution volume.",
    model: "mass-concentration",
    variables: [
      "Solute mass",
      "Solution volume",
    ],
    output: "Concentration in grams per litre (g/L).",
  },
  {
    id: "serial-dilution",
    title: "Solution Dilution",
    category: "mixing",
    discipline: "Chemistry",
    level: "Intermediate",
    description:
      "Explore how dilution changes the concentration of a solution.",
    objective:
      "Understand the relationship between initial and final concentrations.",
    model: "dilution",
    variables: [
      "Initial concentration",
      "Initial volume",
      "Final volume",
    ],
    output: "Final concentration.",
  },
  {
    id: "diffusion-model",
    title: "Diffusion Simulation",
    category: "experiments",
    discipline: "Biology",
    level: "Beginner",
    description:
      "Explore how particles spread from regions of higher concentration to lower concentration.",
    objective:
      "Understand the relationship between concentration gradients and diffusion.",
    model: "diffusion",
    variables: [
      "Initial concentration difference",
      "Temperature",
      "Simulation time",
    ],
    output: "A model of changing concentration distribution.",
  },
  {
    id: "microscope-exploration",
    title: "Virtual Microscopy",
    category: "microscopy",
    discipline: "Biology",
    level: "Beginner",
    description:
      "Explore prepared specimens at different microscope magnifications.",
    objective:
      "Understand magnification and recognise visible specimen structures.",
    model: "microscopy",
    variables: [
      "Specimen",
      "Magnification",
    ],
    output: "Simulated microscopic observations.",
  },
];

export const virtualLabRules = {
  simulationNotice:
    "Virtual laboratory results are educational simulations, not physical experimental measurements.",

  unsupportedNotice:
    "This material combination does not yet have a validated simulation model.",

  safetyNotice:
    "Do not use this educational simulator as authorisation to perform real chemical, biological or physical experiments.",

  identificationNotice:
    "Specimen observations are educational aids. They do not independently confirm the identity of an unknown real-world sample.",
};
import {
  virtualLabExperiments,
  virtualLabMaterials,
  virtualLabSpecimens,
} from "./virtualLabExperiments.js";

export function calculateConcentration(mass, volume) {
  const m = Number(mass);
  const v = Number(volume);

  if (!Number.isFinite(m) || !Number.isFinite(v) || m < 0 || v <= 0) {
    return {
      success: false,
      error: "Enter a valid mass and a volume greater than zero.",
    };
  }

  return {
    success: true,
    value: m / v,
    unit: "g/L",
    explanation: "Mass concentration = solute mass ÷ solution volume.",
  };
}

export function calculateDilution(initialConcentration, initialVolume, finalVolume) {
  const c1 = Number(initialConcentration);
  const v1 = Number(initialVolume);
  const v2 = Number(finalVolume);

  if (
    !Number.isFinite(c1) ||
    !Number.isFinite(v1) ||
    !Number.isFinite(v2) ||
    c1 < 0 ||
    v1 <= 0 ||
    v2 <= 0 ||
    v2 < v1
  ) {
    return {
      success: false,
      error: "Enter valid values. Final volume must not be smaller than initial volume.",
    };
  }

  const result = (c1 * v1) / v2;

  return {
    success: true,
    value: result,
    unit: "g/L",
    explanation:
      "Using the dilution equation C₁V₁ = C₂V₂, final concentration = (C₁ × V₁) ÷ V₂.",
  };
}

export function simulateDiffusion({
  highConcentration = 100,
  lowConcentration = 0,
  time = 5,
  temperature = 25,
}) {
  const high = Number(highConcentration);
  const low = Number(lowConcentration);
  const duration = Number(time);
  const temp = Number(temperature);

  if (
    ![high, low, duration, temp].every(Number.isFinite) ||
    high < 0 ||
    low < 0 ||
    high < low ||
    duration < 0 ||
    temp < 0
  ) {
    return {
      success: false,
      error: "Enter valid non-negative values. The high concentration must be at least the low concentration.",
    };
  }

  const initialDifference = high - low;

  const temperatureFactor = Math.max(
    0.1,
    1 + (temp - 25) * 0.01
  );

  const timeFactor = Math.exp(
    -0.12 * duration * temperatureFactor
  );

  const remainingDifference = initialDifference * timeFactor;
  const average = (high + low) / 2;

  const finalHigh = average + remainingDifference / 2;
  const finalLow = average - remainingDifference / 2;

  return {
    success: true,
    initial: {
      high,
      low,
    },
    final: {
      high: Number(finalHigh.toFixed(2)),
      low: Number(finalLow.toFixed(2)),
    },
    temperature: temp,
    time: duration,
    explanation:
      "This simplified educational model shows concentrations becoming more evenly distributed over time. It is not a full physical diffusion simulation.",
  };
}

export function getMicroscopeObservation(specimenId, magnification) {
  const specimen = virtualLabSpecimens.find(
    (item) => item.id === specimenId
  );

  if (!specimen) {
    return {
      success: false,
      error: "Specimen not found.",
    };
  }

  const power = Number(magnification);

  if (!specimen.magnifications.includes(power)) {
    return {
      success: false,
      error: "This magnification is not available for the selected specimen.",
    };
  }

  return {
    success: true,
    specimen: specimen.name,
    magnification: power,
    observations: specimen.observations,
    visibleStructures: specimen.structures,
    description: specimen.description,
    notice:
      "These are educational specimen observations, not a real microscope image or confirmed specimen identification.",
  };
}

export function runVirtualExperiment(experimentId, inputs = {}) {
  const experiment = virtualLabExperiments.find(
    (item) => item.id === experimentId
  );

  if (!experiment) {
    return {
      success: false,
      error: "Experiment not found.",
    };
  }

  switch (experiment.model) {
    case "mass-concentration":
      return calculateConcentration(
        inputs.mass,
        inputs.volume
      );

    case "dilution":
      return calculateDilution(
        inputs.initialConcentration,
        inputs.initialVolume,
        inputs.finalVolume
      );

    case "diffusion":
      return simulateDiffusion({
        highConcentration: inputs.highConcentration,
        lowConcentration: inputs.lowConcentration,
        time: inputs.time,
        temperature: inputs.temperature,
      });

    case "microscopy":
      return getMicroscopeObservation(
        inputs.specimenId,
        inputs.magnification
      );

    default:
      return {
        success: false,
        error: "A validated simulation model has not yet been added for this experiment.",
      };
  }
}

export function getAvailableLabMaterials() {
  return virtualLabMaterials.filter(
    (material) => material.supported
  );
}

export function getAvailableExperiments() {
  return virtualLabExperiments;
}

export function getAvailableSpecimens() {
  return virtualLabSpecimens;
}
import React, { useMemo, useState } from "react";
import {
  Activity,
  Beaker,
  FlaskConical,
  Microscope,
  Search,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Atom,
  BarChart3,
  ChevronRight,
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

const icons = {
  mixing: FlaskConical,
  microscopy: Microscope,
  experiments: Activity,
  analysis: BarChart3,
};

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

  const updateInput = (name, value) => {
    setInputs((previous) => ({
      ...previous,
      [name]: value,
    }));

    setResult(null);
  };

  const openExperiment = (experiment) => {
    setSelectedExperiment(experiment);
    setInputs({});
    setResult(null);
  };

  const closeExperiment = () => {
    setSelectedExperiment(null);
    setInputs({});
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

  const resetExperiment = () => {
    setInputs({});
    setResult(null);
  };

  return (
    <section className="virtual-lab">
      <style>{`
        .virtual-lab {
          color: #173b32;
          animation: vlFade .3s ease;
        }

        @keyframes vlFade {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .vl-hero {
          padding: 32px;
          border-radius: 22px;
          background: linear-gradient(125deg, #123f32, #087b59);
          color: white;
          margin-bottom: 25px;
          position: relative;
          overflow: hidden;
        }

        .vl-hero::after {
          content: "";
          position: absolute;
          width: 220px;
          height: 220px;
          border: 1px solid rgba(255,255,255,.13);
          border-radius: 50%;
          right: -65px;
          top: -90px;
          box-shadow: 0 0 0 25px rgba(255,255,255,.04),
            0 0 0 55px rgba(255,255,255,.03);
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
          gap: 20px;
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
          margin-top: 2px;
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
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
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

        .vl-category-icon {
          width: 39px;
          height: 39px;
          border-radius: 11px;
          display: grid;
          place-items: center;
          background: #e8f5ed;
          color: #16835d;
          margin-bottom: 13px;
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
          flex-wrap: wrap;
        }

        .vl-search {
          display: flex;
          align-items: center;
          gap: 10px;
          flex: 1;
          min-width: 200px;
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
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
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

        .vl-card-icon {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: #eaf5ee;
          color: #16835d;
          display: grid;
          place-items: center;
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

        .vl-observation:last-child {
          border-bottom: none;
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
      `}</style>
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
          {virtualLabRules.simulationNotice} This workspace
          does not replace a supervised physical laboratory.
        </span>
      </div>

      <div className="vl-heading">
        <h2>Choose Your Workspace</h2>
        <p>
          Select an area of science to begin exploring.
        </p>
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
          const Icon = icons[category.id] || Activity;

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
            const Icon = icons[experiment.category] || Beaker;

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
          onClick={closeExperiment}
        >
          <div
            className="vl-workspace-panel"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Virtual experiment workspace"
          >
            <div className="vl-workspace-header">
              <div>
                <div className="vl-eyebrow">
                  VIRTUAL LAB WORKSPACE
                </div>

                <h2>{selectedExperiment.title}</h2>

                <p>
                  {selectedExperiment.discipline} ·{" "}
                  {selectedExperiment.level}
                </p>
              </div>

              <button
                type="button"
                className="vl-close"
                onClick={closeExperiment}
                aria-label="Close laboratory"
              >
                <span>×</span>
              </button>
            </div>

            <div className="vl-objective">
              <strong>Experiment Objective</strong>
              <br />
              {selectedExperiment.objective}
            </div>

            <div className="vl-form">
              <h3>Experiment Controls</h3>

              {selectedExperiment.model === "mass-concentration" && (
                <>
                  <div className="vl-field">
                    <label>Solute Mass (grams)</label>
                    <input
                      type="number"
                      min="0"
                      step="any"
                      placeholder="e.g. 10"
                      value={inputs.mass ?? ""}
                      onChange={(event) =>
                        updateInput("mass", event.target.value)
                      }
                    />
                  </div>

                  <div className="vl-field">
                    <label>Solution Volume (litres)</label>
                    <input
                      type="number"
                      min="0.0001"
                      step="any"
                      placeholder="e.g. 2"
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
                    <label>Initial Concentration (g/L)</label>
                    <input
                      type="number"
                      min="0"
                      step="any"
                      placeholder="e.g. 20"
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
                    <label>Initial Volume (litres)</label>
                    <input
                      type="number"
                      min="0.0001"
                      step="any"
                      placeholder="e.g. 1"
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
                    <label>Final Volume (litres)</label>
                    <input
                      type="number"
                      min="0.0001"
                      step="any"
                      placeholder="e.g. 2"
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
                    <label>Initial High Concentration</label>
                    <input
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
                    <label>Initial Low Concentration</label>
                    <input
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
                    <label>Simulation Time (arbitrary model units)</label>
                    <input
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
                    <label>Temperature (°C)</label>
                    <input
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
                    <label>Select Specimen</label>

                    <select
                      value={inputs.specimenId ?? ""}
                      onChange={(event) =>
                        updateInput("specimenId", event.target.value)
                      }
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
                    <label>Magnification</label>

                    <select
                      value={inputs.magnification ?? ""}
                      onChange={(event) =>
                        updateInput(
                          "magnification",
                          event.target.value
                        )
                      }
                    >
                      <option value="">
                        Choose magnification
                      </option>

                      {[40, 100, 400, 1000].map((power) => (
                        <option key={power} value={power}>
                          {power}×
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              <div className="vl-actions">
                <button
                  type="button"
                  className="vl-run"
                  onClick={executeExperiment}
                >
                  <Play size={16} />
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
            </div>

            {result && (
              <div
                className={`vl-result ${
                  result.success ? "" : "error"
                }`}
              >
                <h3>
                  {result.success
                    ? "Simulation Results"
                    : "Unable to Run Simulation"}
                </h3>

                {!result.success ? (
                  <p>{result.error}</p>
                ) : (
                  <>
                    {typeof result.value === "number" && (
                      <div className="vl-result-value">
                        {result.value.toFixed(4)} {result.unit}
                      </div>
                    )}

                    {result.explanation && (
                      <p>{result.explanation}</p>
                    )}

                    {result.final && (
                      <>
                        <div className="vl-observation">
                          Initial high concentration:{" "}
                          {result.initial.high}
                        </div>

                        <div className="vl-observation">
                          Initial low concentration:{" "}
                          {result.initial.low}
                        </div>

                        <div className="vl-observation">
                          Final high concentration:{" "}
                          {result.final.high}
                        </div>

                        <div className="vl-observation">
                          Final low concentration:{" "}
                          {result.final.low}
                        </div>
                      </>
                    )}

                    {result.observations && (
                      <>
                        <h3>Microscopic Observations</h3>

                        {result.observations.map((observation, index) => (
                          <div
                            className="vl-observation"
                            key={index}
                          >
                            <CheckCircle2
                              size={14}
                              style={{
                                verticalAlign: "middle",
                                marginRight: 7,
                              }}
                            />
                            {observation}
                          </div>
                        ))}

                        <h3 style={{ marginTop: 18 }}>
                          Structures to Identify
                        </h3>

                        {result.visibleStructures.map((structure) => (
                          <div
                            className="vl-observation"
                            key={structure}
                          >
                            {structure}
                          </div>
                        ))}

                        <p>{result.description}</p>
                      </>
                    )}

                    <div className="vl-result-note">
                      <AlertTriangle size={15} />
                      <span>
                        {result.notice || virtualLabRules.simulationNotice}
                      </span>
                    </div>
                  </>
                )}
              </div>
            )}

            <div className="vl-workspace-footer">
              BIOVERSE Virtual Laboratory · Educational simulation
              environment. Results depend on the scientific model
              implemented for each experiment.
            </div>
          </div>
        </div>
      )}
    </section>
  );
}