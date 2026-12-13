import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  Activity,
  Leaf,
  Rabbit,
  PawPrint,
  Play,
  RotateCcw,
  Info,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
} from "lucide-react";

import {
  DEFAULT_ECOSYSTEM_SETTINGS,
  simulateEcosystem,
  analyseEcosystem,
  getPopulationStatus,
  formatPopulation,
} from "../lib/ecosystemEngine";

const cardStyle = {
  background: "#ffffff",
  border: "1px solid #e4eee8",
  borderRadius: "16px",
  padding: "20px",
  boxShadow: "0 3px 12px rgba(20, 70, 50, 0.04)",
};

function MetricCard({ title, value, description, icon: Icon }) {
  return (
    <div style={cardStyle}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: "13px", color: "#64748b" }}>
          {title}
        </span>

        <Icon size={20} color="#087f5b" />
      </div>

      <h2
        style={{
          fontSize: "27px",
          color: "#087f5b",
          margin: "12px 0 5px",
        }}
      >
        {value}
      </h2>

      <p style={{ fontSize: "11px", color: "#94a3b8", margin: 0 }}>
        {description}
      </p>
    </div>
  );
}

function SliderControl({
  label,
  value,
  min,
  max,
  step,
  onChange,
  description,
}) {
  return (
    <div style={{ marginBottom: "21px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "10px",
          marginBottom: "8px",
        }}
      >
        <label style={{ fontSize: "13px", fontWeight: 700 }}>
          {label}
        </label>

        <strong style={{ color: "#087f5b", fontSize: "13px" }}>
          {value}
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
        style={{
          width: "100%",
          accentColor: "#087f5b",
        }}
      />

      <p
        style={{
          color: "#94a3b8",
          fontSize: "11px",
          margin: "5px 0 0",
        }}
      >
        {description}
      </p>
    </div>
  );
}

function PopulationGraph({ history }) {
  const width = 720;
  const height = 300;
  const padding = 42;

  const maxPopulation = Math.max(
    100,
    ...history.flatMap((item) => [
      item.producers,
      item.herbivores,
      item.predators,
    ])
  );

  const graphWidth = width - padding * 2;
  const graphHeight = height - padding * 2;

  const getPoints = (key) =>
    history
      .map((item, index) => {
        const x =
          padding +
          (index / Math.max(1, history.length - 1)) *
            graphWidth;

        const y =
          height -
          padding -
          (item[key] / maxPopulation) * graphHeight;

        return `${x},${y}`;
      })
      .join(" ");

  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: "100%", minWidth: "480px" }}
        role="img"
        aria-label="Ecosystem population changes over generations"
      >
        {[0, 0.25, 0.5, 0.75, 1].map((fraction) => {
          const y =
            height - padding - fraction * graphHeight;

          return (
            <g key={fraction}>
              <line
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                stroke="#e5eee9"
                strokeDasharray="4 4"
              />

              <text
                x={padding - 7}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#64748b"
              >
                {Math.round(maxPopulation * fraction)}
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
          points={getPoints("producers")}
          fill="none"
          stroke="#16a34a"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        <polyline
          points={getPoints("herbivores")}
          fill="none"
          stroke="#d97706"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        <polyline
          points={getPoints("predators")}
          fill="none"
          stroke="#dc2626"
          strokeWidth="3"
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
          gap: "18px",
          fontSize: "12px",
          marginTop: "10px",
        }}
      >
        <span style={{ color: "#16a34a" }}>● Producers</span>
        <span style={{ color: "#d97706" }}>● Herbivores</span>
        <span style={{ color: "#dc2626" }}>● Predators</span>
      </div>
    </div>
  );
}

function PopulationStatus({ name, population, initial }) {
  const result = getPopulationStatus(population, initial);

  const color =
    result.status === "Growing"
      ? "#16a34a"
      : result.status === "Declining" ||
          result.status === "Extinct"
        ? "#dc2626"
        : "#d97706";

  return (
    <div
      style={{
        padding: "14px",
        border: "1px solid #e5eee9",
        borderRadius: "12px",
        marginBottom: "10px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "10px",
        }}
      >
        <strong style={{ fontSize: "13px" }}>{name}</strong>

        <strong style={{ color, fontSize: "12px" }}>
          {result.status}
        </strong>
      </div>

      <p
        style={{
          fontSize: "11px",
          color: "#64748b",
          marginBottom: 0,
        }}
      >
        {result.description}
      </p>
    </div>
  );
}

export default function EcosystemSimulator({ onBack }) {
  const [settings, setSettings] = useState(
    DEFAULT_ECOSYSTEM_SETTINGS
  );

  const [hasSimulated, setHasSimulated] = useState(false);

  const result = useMemo(
    () => simulateEcosystem(settings),
    [settings]
  );

  const analysis = analyseEcosystem(result);

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setHasSimulated(false);
  };

  const reset = () => {
    setSettings(DEFAULT_ECOSYSTEM_SETTINGS);
    setHasSimulated(false);
  };

  const run = () => {
    setHasSimulated(true);
  };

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
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: "transparent",
          border: "none",
          color: "#087f5b",
          fontWeight: 700,
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        <ArrowLeft size={18} />
        Back to Interactive Science Hub
      </button>

      <header
        style={{
          background: "linear-gradient(120deg, #064e3b, #15803d)",
          color: "white",
          padding: "30px",
          borderRadius: "20px",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "12px",
          }}
        >
          <Activity size={29} />

          <span style={{ fontSize: "12px", letterSpacing: "2px" }}>
            BIOVERSE · INTERACTIVE SCIENCE
          </span>
        </div>

        <h1
          style={{
            fontSize: "clamp(26px, 5vw, 38px)",
            margin: "0 0 10px",
          }}
        >
          Ecosystem Simulator
        </h1>

        <p
          style={{
            maxWidth: "720px",
            lineHeight: 1.7,
            color: "#dcfce7",
            margin: 0,
          }}
        >
          Explore the relationships between producers,
          herbivores and predators. Manipulate ecological
          conditions and investigate how changes in one
          population influence the entire ecosystem.
        </p>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: "14px",
          marginBottom: "22px",
        }}
      >
        <MetricCard
          title="Producers"
          value={formatPopulation(result.final.producers)}
          description="Plants and other primary producers"
          icon={Leaf}
        />

        <MetricCard
          title="Herbivores"
          value={formatPopulation(result.final.herbivores)}
          description="Primary consumers"
          icon={Rabbit}
        />

        <MetricCard
          title="Predators"
          value={formatPopulation(result.final.predators)}
          description="Secondary consumers"
          icon={PawPrint}
        />

        <MetricCard
          title="Total Population"
          value={formatPopulation(result.totalPopulation)}
          description="Combined simulated population"
          icon={Activity}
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
          <h2 style={{ fontSize: "18px", marginTop: 0 }}>
            Environmental Controls
          </h2>

          <SliderControl
            label="Initial producers"
            value={settings.initialProducers}
            min={0}
            max={2000}
            step={10}
            onChange={(value) =>
              updateSetting("initialProducers", value)
            }
            description="Starting producer population."
          />

          <SliderControl
            label="Initial herbivores"
            value={settings.initialHerbivores}
            min={0}
            max={500}
            step={5}
            onChange={(value) =>
              updateSetting("initialHerbivores", value)
            }
            description="Starting herbivore population."
          />

          <SliderControl
            label="Initial predators"
            value={settings.initialPredators}
            min={0}
            max={200}
            step={1}
            onChange={(value) =>
              updateSetting("initialPredators", value)
            }
            description="Starting predator population."
          />

          <SliderControl
            label="Carrying capacity"
            value={settings.carryingCapacity}
            min={100}
            max={3000}
            step={50}
            onChange={(value) =>
              updateSetting("carryingCapacity", value)
            }
            description="Maximum producer population supported by the environment."
          />

          <SliderControl
            label="Producer growth rate"
            value={settings.growthRate}
            min={0}
            max={1}
            step={0.01}
            onChange={(value) =>
              updateSetting("growthRate", value)
            }
            description="Rate at which producers reproduce."
          />

          <SliderControl
            label="Environmental change"
            value={settings.environmentalChange}
            min={-0.5}
            max={0.5}
            step={0.01}
            onChange={(value) =>
              updateSetting("environmentalChange", value)
            }
            description="Negative values reduce carrying capacity; positive values increase it."
          />

          <SliderControl
            label="Simulation generations"
            value={settings.generations}
            min={1}
            max={500}
            step={1}
            onChange={(value) =>
              updateSetting("generations", value)
            }
            description="Number of ecological time steps."
          />

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={run}
              style={{
                flex: 1,
                background: "#087f5b",
                color: "white",
                border: "none",
                borderRadius: "10px",
                padding: "13px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              <Play size={17} />
              Run Simulation
            </button>

            <button
              onClick={reset}
              title="Reset simulation"
              style={{
                background: "#edf5f0",
                color: "#087f5b",
                border: "none",
                borderRadius: "10px",
                padding: "12px",
                cursor: "pointer",
              }}
            >
              <RotateCcw size={18} />
            </button>
          </div>
        </section>

        <div style={{ display: "grid", gap: "20px" }}>
          <section style={cardStyle}>
            <h2 style={{ fontSize: "18px", marginTop: 0 }}>
              Population Dynamics
            </h2>

            <PopulationGraph history={result.history} />

            <p
              style={{
                color: "#94a3b8",
                fontSize: "11px",
                lineHeight: 1.6,
              }}
            >
              Population trajectories are calculated across
              successive ecological time steps.
            </p>
          </section>

          <section style={cardStyle}>
            <h2 style={{ fontSize: "18px", marginTop: 0 }}>
              Population Assessment
            </h2>

            <PopulationStatus
              name="Producers"
              population={result.final.producers}
              initial={result.initial.producers}
            />

            <PopulationStatus
              name="Herbivores"
              population={result.final.herbivores}
              initial={result.initial.herbivores}
            />

            <PopulationStatus
              name="Predators"
              population={result.final.predators}
              initial={result.initial.predators}
            />
          </section>

          <section
            style={{
              ...cardStyle,
              borderLeft: `4px solid ${
                analysis.condition === "critical"
                  ? "#dc2626"
                  : analysis.condition === "warning"
                    ? "#d97706"
                    : "#16a34a"
              }`,
            }}
          >
            <div style={{ display: "flex", gap: "10px" }}>
              {analysis.condition === "critical" ? (
                <AlertTriangle color="#dc2626" />
              ) : analysis.condition === "warning" ? (
                <TrendingDown color="#d97706" />
              ) : (
                <TrendingUp color="#16a34a" />
              )}

              <h3 style={{ margin: 0, fontSize: "16px" }}>
                {analysis.title}
              </h3>
            </div>

            <p
              style={{
                color: "#64748b",
                lineHeight: 1.7,
                fontSize: "13px",
              }}
            >
              {analysis.description}
            </p>

            {hasSimulated && (
              <div
                style={{
                  background: "#edf8f2",
                  padding: "11px",
                  borderRadius: "9px",
                  color: "#087f5b",
                  fontSize: "12px",
                }}
              >
                Simulation completed over{" "}
                {settings.generations} generations.
              </div>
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
            <h2 style={{ margin: "0 0 10px", fontSize: "17px" }}>
              Ecological Concepts and Model Limitations
            </h2>

            <p
              style={{
                fontSize: "13px",
                color: "#64748b",
                lineHeight: 1.8,
              }}
            >
              Producers convert energy into organic matter.
              Herbivores obtain energy by consuming producers,
              while predators obtain energy by consuming other
              animals. These feeding relationships connect
              populations within an ecosystem.
            </p>

            <p
              style={{
                fontSize: "13px",
                color: "#64748b",
                lineHeight: 1.8,
              }}
            >
              This educational model uses simplified deterministic
              population equations. It does not explicitly model
              decomposers, nutrient cycling, seasonal changes,
              disease, migration, age structure, spatial habitats
              or random environmental events.
            </p>

            <p
              style={{
                fontSize: "13px",
                color: "#64748b",
                lineHeight: 1.8,
              }}
            >
              The plotted values represent simulated population
              indices, not measured animal or plant counts.
              Real ecosystems are more complex and may behave
              differently.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}