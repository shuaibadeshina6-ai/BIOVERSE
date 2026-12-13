import React, { useMemo, useState } from "react";
import {
  Activity,
  ArrowLeft,
  BarChart3,
  Dna,
  Info,
  Play,
  RotateCcw,
  Settings2,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

import {
  DEFAULT_EVOLUTION_SETTINGS,
  EVOLUTION_MODELS,
  simulateEvolution,
  interpretEvolution,
  formatPercentage,
} from "../lib/evolutionEngine";

const cardStyle = {
  background: "#ffffff",
  border: "1px solid #e5eee9",
  borderRadius: "16px",
  padding: "20px",
  boxShadow: "0 3px 12px rgba(20, 70, 50, 0.04)",
};

function MetricCard({ label, value, description }) {
  return (
    <div style={cardStyle}>
      <div style={{ color: "#64748b", fontSize: "13px" }}>
        {label}
      </div>

      <div
        style={{
          fontSize: "27px",
          fontWeight: 800,
          color: "#087f5b",
          margin: "9px 0",
        }}
      >
        {value}
      </div>

      <div style={{ color: "#94a3b8", fontSize: "12px" }}>
        {description}
      </div>
    </div>
  );
}

function EvolutionGraph({ history }) {
  const width = 720;
  const height = 270;
  const padding = 38;

  const graphWidth = width - padding * 2;
  const graphHeight = height - padding * 2;

  const makePoints = (key) =>
    history
      .map((item, index) => {
        const x =
          padding +
          (index / Math.max(1, history.length - 1)) *
            graphWidth;

        const y =
          height -
          padding -
          item[key] * graphHeight;

        return `${x},${y}`;
      })
      .join(" ");

  const yLabels = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: "100%", minWidth: "480px" }}
        role="img"
        aria-label="Evolution of allele and genotype frequencies across generations"
      >
        {yLabels.map((value) => {
          const y =
            height - padding - value * graphHeight;

          return (
            <g key={value}>
              <line
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                stroke="#e5eee9"
                strokeDasharray="4 4"
              />

              <text
                x={padding - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#64748b"
              >
                {Math.round(value * 100)}%
              </text>
            </g>
          );
        })}

        <line
          x1={padding}
          y1={padding}
          x2={padding}
          y2={height - padding}
          stroke="#94a3b8"
        />

        <line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="#94a3b8"
        />

        <polyline
          points={makePoints("alleleA")}
          fill="none"
          stroke="#087f5b"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        <polyline
          points={makePoints("alleleA2")}
          fill="none"
          stroke="#0ea5e9"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        <polyline
          points={makePoints("heterozygous")}
          fill="none"
          stroke="#d97706"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        <polyline
          points={makePoints("alleleA3")}
          fill="none"
          stroke="#a855f7"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        <text
          x={width / 2}
          y={height - 5}
          textAnchor="middle"
          fontSize="11"
          fill="#64748b"
        >
          Generations
        </text>
      </svg>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          fontSize: "12px",
          marginTop: "10px",
        }}
      >
        <span style={{ color: "#087f5b" }}>● Allele A</span>
        <span style={{ color: "#0ea5e9" }}>● AA</span>
        <span style={{ color: "#d97706" }}>● Aa</span>
        <span style={{ color: "#a855f7" }}>● aa</span>
      </div>
    </div>
  );
}

function ControlSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
  description,
}) {
  return (
    <div style={{ marginBottom: "22px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "12px",
          marginBottom: "8px",
        }}
      >
        <label style={{ fontWeight: 700, fontSize: "13px" }}>
          {label}
        </label>

        <strong style={{ color: "#087f5b", fontSize: "13px" }}>
          {display ?? value}
        </strong>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) =>
          onChange(Number(event.target.value))
        }
        style={{ width: "100%", accentColor: "#087f5b" }}
      />

      {description && (
        <p
          style={{
            color: "#94a3b8",
            fontSize: "11px",
            margin: "5px 0 0",
          }}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default function EvolutionExplorer({ onBack }) {
  const [settings, setSettings] = useState(
    DEFAULT_EVOLUTION_SETTINGS
  );

  const [hasSimulated, setHasSimulated] = useState(false);

  const result = useMemo(
    () => simulateEvolution(settings),
    [settings]
  );

  const interpretation = interpretEvolution(result);

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setHasSimulated(false);
  };

  const resetSimulation = () => {
    setSettings(DEFAULT_EVOLUTION_SETTINGS);
    setHasSimulated(false);
  };

  const runSimulation = () => {
    setHasSimulated(true);
  };

  const directionIcon =
    interpretation.direction === "increasing" ? (
      <TrendingUp size={22} />
    ) : interpretation.direction === "decreasing" ? (
      <TrendingDown size={22} />
    ) : (
      <Activity size={22} />
    );

  return (
    <div
      style={{
        maxWidth: "1250px",
        margin: "0 auto",
        padding: "20px",
        color: "#173b2d",
      }}
    >
      <button
        onClick={onBack}
        style={{
          border: "none",
          background: "transparent",
          color: "#087f5b",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          cursor: "pointer",
          marginBottom: "20px",
          fontWeight: 700,
        }}
      >
        <ArrowLeft size={18} />
        Back to Interactive Science Hub
      </button>

      <header
        style={{
          background: "linear-gradient(120deg, #063f31, #087f5b)",
          color: "white",
          borderRadius: "20px",
          padding: "30px",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "12px",
          }}
        >
          <Dna size={30} />

          <span style={{ fontSize: "12px", letterSpacing: "2px" }}>
            BIOVERSE · INTERACTIVE SCIENCE
          </span>
        </div>

        <h1 style={{ fontSize: "clamp(25px, 5vw, 38px)", margin: "0 0 10px" }}>
          Evolution Explorer
        </h1>

        <p
          style={{
            maxWidth: "700px",
            color: "#d1fae5",
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          Investigate how natural selection and mutation
          influence allele frequencies across generations.
          Experiment with evolutionary models and observe
          genetic change in a simulated population.
        </p>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: "14px",
          marginBottom: "24px",
        }}
      >
        <MetricCard
          label="Initial allele A frequency"
          value={formatPercentage(result.initialFrequency)}
          description="Starting population frequency"
        />

        <MetricCard
          label="Final allele A frequency"
          value={formatPercentage(result.finalFrequency)}
          description="After simulated generations"
        />

        <MetricCard
          label="Frequency change"
          value={`${result.change >= 0 ? "+" : ""}${(result.change * 100).toFixed(2)}%`}
          description="Absolute percentage-point change"
        />

        <MetricCard
          label="Generations"
          value={settings.generations}
          description="Simulated evolutionary generations"
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
          gap: "20px",
          alignItems: "start",
        }}
      >
        <section style={cardStyle}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "9px",
              marginBottom: "20px",
            }}
          >
            <Settings2 color="#087f5b" />
            <h2 style={{ fontSize: "18px", margin: 0 }}>
              Simulation Controls
            </h2>
          </div>

          <ControlSlider
            label="Initial allele A frequency"
            value={settings.initialFrequency}
            min={0}
            max={1}
            step={0.01}
            onChange={(value) =>
              updateSetting("initialFrequency", value)
            }
            display={formatPercentage(settings.initialFrequency)}
            description="The starting proportion of allele A."
          />

          <ControlSlider
            label="Generations"
            value={settings.generations}
            min={1}
            max={500}
            step={1}
            onChange={(value) =>
              updateSetting("generations", value)
            }
            description="Number of generations to simulate."
          />

          <ControlSlider
            label="Selection strength"
            value={settings.selectionStrength}
            min={0}
            max={1}
            step={0.01}
            onChange={(value) =>
              updateSetting("selectionStrength", value)
            }
            display={formatPercentage(settings.selectionStrength)}
            description="The strength of differential reproductive success."
          />

          <ControlSlider
            label="Mutation rate"
            value={settings.mutationRate}
            min={0}
            max={0.1}
            step={0.001}
            onChange={(value) =>
              updateSetting("mutationRate", value)
            }
            display={formatPercentage(settings.mutationRate, 2)}
            description="Probability of mutation in either allele direction."
          />

          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                fontWeight: 700,
                fontSize: "13px",
                marginBottom: "9px",
              }}
            >
              Evolutionary model
            </label>

            <select
              value={settings.model}
              onChange={(event) =>
                updateSetting("model", event.target.value)
              }
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #dce8e1",
                borderRadius: "10px",
                background: "white",
                color: "#173b2d",
              }}
            >
              {EVOLUTION_MODELS.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.name}
                </option>
              ))}
            </select>

            <p
              style={{
                color: "#94a3b8",
                fontSize: "11px",
                lineHeight: 1.5,
              }}
            >
              {
                EVOLUTION_MODELS.find(
                  (model) => model.id === settings.model
                )?.description
              }
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={runSimulation}
              style={{
                flex: 1,
                background: "#087f5b",
                color: "white",
                border: "none",
                padding: "13px",
                borderRadius: "10px",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
            >
              <Play size={17} />
              Run Simulation
            </button>

            <button
              onClick={resetSimulation}
              title="Reset settings"
              style={{
                background: "#edf5f0",
                color: "#087f5b",
                border: "none",
                padding: "12px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              <RotateCcw size={18} />
            </button>
          </div>
        </section>

        <div style={{ display: "grid", gap: "20px" }}>
          <section style={cardStyle}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "9px",
                marginBottom: "18px",
              }}
            >
              <BarChart3 color="#087f5b" />
              <h2 style={{ fontSize: "18px", margin: 0 }}>
                Evolutionary Trends
              </h2>
            </div>

            <EvolutionGraph history={result.history} />

            <p
              style={{
                color: "#94a3b8",
                fontSize: "11px",
                marginTop: "12px",
              }}
            >
              The graph displays the predicted frequencies
              of allele A and the three genotypes across
              generations.
            </p>
          </section>

          <section
            style={{
              ...cardStyle,
              borderLeft: "4px solid #087f5b",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
                color: "#087f5b",
              }}
            >
              {directionIcon}

              <h2 style={{ fontSize: "17px", margin: 0 }}>
                {interpretation.title}
              </h2>
            </div>

            <p style={{ color: "#64748b", lineHeight: 1.7 }}>
              {interpretation.description}
            </p>

            {hasSimulated && (
              <div
                style={{
                  background: "#edf8f2",
                  borderRadius: "10px",
                  padding: "12px",
                  fontSize: "12px",
                  color: "#087f5b",
                }}
              >
                Simulation completed using{" "}
                {settings.model} selection across{" "}
                {settings.generations} generations.
              </div>
            )}
          </section>

          <section style={cardStyle}>
            <h2 style={{ fontSize: "17px", marginTop: 0 }}>
              Final Genotype Distribution
            </h2>

            {Object.entries(result.finalGenotypes).map(
              ([genotype, frequency]) => (
                <div key={genotype} style={{ marginBottom: "15px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "13px",
                      marginBottom: "6px",
                    }}
                  >
                    <strong>{genotype}</strong>
                    <span>{formatPercentage(frequency)}</span>
                  </div>

                  <div
                    style={{
                      height: "9px",
                      background: "#edf2ef",
                      borderRadius: "20px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${frequency * 100}%`,
                        height: "100%",
                        background: "#087f5b",
                        borderRadius: "20px",
                      }}
                    />
                  </div>
                </div>
              )
            )}
          </section>
        </div>
      </div>

      <section
        style={{
          ...cardStyle,
          marginTop: "22px",
          background: "#f5faf7",
        }}
      >
        <div style={{ display: "flex", gap: "10px" }}>
          <Info color="#087f5b" size={21} />

          <div>
            <h2 style={{ fontSize: "17px", margin: "0 0 10px" }}>
              Scientific Background & Limitations
            </h2>

            <p style={{ color: "#64748b", lineHeight: 1.8, fontSize: "13px" }}>
              This simulator uses a simplified population-genetics
              model. It assumes random mating, Hardy-Weinberg
              genotype formation before selection, constant
              selection strength, and symmetric mutation between
              two alleles.
            </p>

            <p style={{ color: "#64748b", lineHeight: 1.8, fontSize: "13px" }}>
              Genetic drift, migration, recombination, changing
              environments, population structure and random
              sampling are not included. The population is treated
              as effectively infinite, so the results are
              deterministic rather than stochastic.
            </p>

            <p style={{ color: "#64748b", lineHeight: 1.8, fontSize: "13px" }}>
              The three models describe simplified fitness
              relationships. They are educational representations,
              not universal descriptions of how real genes behave.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}