import React, { useEffect, useMemo, useState } from "react";
import LifeSimulatorHabitat from "./LifeSimulatorHabitat";
import {
  LIFE_SIMULATOR_HABITATS,
  LIFE_SIMULATOR_GROUPS,
  getOrganismsByGroup,
  getLifeSimulatorOrganism,
} from "../../data/lifeSimulatorCatalogue";

import {
  createInitialLifeWorld,
  addLifeOrganism,
  removeLifeOrganism,
  feedLifeOrganism,
  updateLifeEnvironment,
  simulateLifeTick,
  getLifePopulationStats,
  analyseLifeEcosystem,
  resetLifeWorld,
} from "../../lib/lifeSimulatorEngine";

// ============================================
// SMALL UI HELPERS
// ============================================

const panelStyle = {
  background: "#ffffff",
  border: "1px solid #e5eee9",
  borderRadius: "16px",
  padding: "16px",
};

const buttonStyle = {
  border: "none",
  borderRadius: "10px",
  padding: "10px 14px",
  fontWeight: 700,
  cursor: "pointer",
  fontSize: "13px",
};

function StatCard({ label, value, icon }) {
  return (
    <div
      style={{
        ...panelStyle,
        minWidth: 0,
        padding: "13px",
      }}
    >
      <div style={{ fontSize: "21px" }}>{icon}</div>

      <div
        style={{
          fontSize: "23px",
          fontWeight: 800,
          color: "#123d30",
          marginTop: "7px",
        }}
      >
        {value}
      </div>

      <div
        style={{
          fontSize: "11px",
          color: "#718078",
          marginTop: "3px",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function SectionTitle({ title, subtitle }) {
  return (
    <div style={{ marginBottom: "13px" }}>
      <h3
        style={{
          margin: 0,
          fontSize: "16px",
          color: "#153e31",
        }}
      >
        {title}
      </h3>

      {subtitle && (
        <p
          style={{
            margin: "5px 0 0",
            color: "#7a8981",
            fontSize: "12px",
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ============================================
// ORGANISM CARD
// ============================================

function OrganismCard({
  organism,
  selected,
  onSelect,
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      style={{
        width: "100%",
        textAlign: "left",
        background: selected ? "#e5f5ec" : "#ffffff",
        border: selected
          ? "1px solid #219568"
          : "1px solid #e7eee9",
        borderRadius: "12px",
        padding: "10px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: "9px",
      }}
    >
      <span style={{ fontSize: "25px" }}>
        {organism.emoji}
      </span>

      <span style={{ minWidth: 0 }}>
        <strong
          style={{
            display: "block",
            color: "#234438",
            fontSize: "12px",
          }}
        >
          {organism.name}
        </strong>

        <small
          style={{
            display: "block",
            color: "#819087",
            fontSize: "10px",
            marginTop: "3px",
          }}
        >
          {organism.role}
        </small>
      </span>
    </button>
  );
}

// ============================================
// ORGANISM INFORMATION
// ============================================

function OrganismInformation({
  organism,
  instance,
  onFeed,
  onRemove,
}) {
  if (!organism || !instance) {
    return (
      <div
        style={{
          padding: "18px",
          textAlign: "center",
          color: "#829087",
          fontSize: "12px",
        }}
      >
        Select an organism in the ecosystem to
        inspect its biological information.
      </div>
    );
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "15px",
        }}
      >
        <div style={{ fontSize: "42px" }}>
          {organism.emoji}
        </div>

        <div>
          <h3
            style={{
              margin: 0,
              color: "#173d30",
              fontSize: "17px",
            }}
          >
            {organism.name}
          </h3>

          <p
            style={{
              margin: "4px 0",
              color: "#7b8982",
              fontSize: "11px",
            }}
          >
            {organism.role}
          </p>
        </div>
      </div>

      <p
        style={{
          color: "#596d62",
          fontSize: "12px",
          lineHeight: 1.7,
        }}
      >
        {organism.description}
      </p>

      <div
        style={{
          background: "#f4f8f5",
          borderRadius: "10px",
          padding: "12px",
          marginTop: "12px",
        }}
      >
        <div style={{ fontSize: "12px", color: "#60736a" }}>
          Energy
        </div>

        <div
          style={{
            height: "7px",
            background: "#dce9df",
            borderRadius: "10px",
            marginTop: "7px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${Math.min(
                100,
                instance.energy / 2
              )}%`,
              background: "#24a16d",
              borderRadius: "10px",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "11px",
            marginTop: "9px",
            color: "#61746a",
          }}
        >
          <span>Health</span>
          <strong>{Math.round(instance.health)}%</strong>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "11px",
            marginTop: "8px",
            color: "#61746a",
          }}
        >
          <span>Age in simulation ticks</span>
          <strong>{instance.age}</strong>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "11px",
            marginTop: "8px",
            color: "#61746a",
          }}
        >
          <span>Biological group</span>
          <strong>{organism.group}</strong>
        </div>
      </div>

      <div style={{ marginTop: "13px" }}>
        <strong style={{ fontSize: "12px", color: "#294d3d" }}>
          Food sources
        </strong>

        <p
          style={{
            fontSize: "11px",
            color: "#73847a",
            lineHeight: 1.6,
          }}
        >
          {organism.diet.length
            ? organism.diet
                .map(
                  (id) =>
                    getLifeSimulatorOrganism(id)?.name || id
                )
                .join(", ")
            : "Produces its own food through photosynthesis or obtains nutrients through decomposition."}
        </p>
      </div>

      <div
        style={{
          background: "#f4f8f5",
          borderRadius: "10px",
          padding: "11px",
          fontSize: "11px",
          color: "#60746a",
          lineHeight: 1.6,
        }}
      >
        <strong>Habitat requirements</strong>
        <br />
        {organism.care}
      </div>

      <div
        style={{
          display: "flex",
          gap: "8px",
          marginTop: "14px",
        }}
      >
        {organism.diet.length > 0 && (
          <button
            type="button"
            onClick={onFeed}
            style={{
              ...buttonStyle,
              background: "#e1f4e9",
              color: "#16734d",
              flex: 1,
            }}
          >
            Feed
          </button>
        )}

        <button
          type="button"
          onClick={onRemove}
          style={{
            ...buttonStyle,
            background: "#fff0ed",
            color: "#b94c3e",
            flex: 1,
          }}
        >
          Remove
        </button>
      </div>
    </div>
  );
}

// ============================================
// ENVIRONMENT CONTROL
// ============================================

function EnvironmentControls({
  environment,
  onChange,
}) {
  const controls = [
    {
      key: "sunlight",
      label: "Sunlight",
      icon: "☀️",
      min: 0,
      max: 100,
    },
    {
      key: "water",
      label: "Water availability",
      icon: "💧",
      min: 0,
      max: 100,
    },
    {
      key: "temperature",
      label: "Temperature",
      icon: "🌡️",
      min: -10,
      max: 50,
    },
  ];

  return (
    <div>
      {controls.map((control) => (
        <div key={control.key} style={{ marginBottom: "17px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "12px",
              color: "#536c5f",
              marginBottom: "7px",
            }}
          >
            <strong>
              {control.icon} {control.label}
            </strong>

            <strong>
              {environment[control.key]}
              {control.key === "temperature" ? "°C" : "%"}
            </strong>
          </div>

          <input
            type="range"
            min={control.min}
            max={control.max}
            value={environment[control.key]}
            onChange={(event) =>
              onChange({
                [control.key]: Number(event.target.value),
              })
            }
            style={{
              width: "100%",
              accentColor: "#16865b",
            }}
          />
        </div>
      ))}
    </div>
  );
}

// ============================================
// MAIN LIFE SIMULATOR
// ============================================

export default function LifeSimulatorWorld() {
  const [habitatId, setHabitatId] = useState("forest");

  const [world, setWorld] = useState(() =>
    createInitialLifeWorld("forest")
  );

  const [selectedOrganism, setSelectedOrganism] =
    useState(null);

  const [selectedPaletteOrganism, setSelectedPaletteOrganism] =
    useState("oak");

  const [activeGroup, setActiveGroup] =
    useState("Plants");

  const [message, setMessage] = useState(
    "Welcome to your virtual ecosystem."
  );

  const [running, setRunning] = useState(false);

  const [showEvents, setShowEvents] = useState(false);

  // ------------------------------------------
  // CATALOGUE
  // ------------------------------------------

  const groupedOrganisms = useMemo(
    () => getOrganismsByGroup(habitatId),
    [habitatId]
  );

  const visibleOrganisms =
    groupedOrganisms.find(
      (item) => item.group === activeGroup
    )?.organisms || [];

  const selectedInstance = world.organisms.find(
    (item) => item.instanceId === selectedOrganism
  );

  const selectedOrganismInfo = selectedInstance
    ? getLifeSimulatorOrganism(
        selectedInstance.organismId
      )
    : null;

  // ------------------------------------------
  // STATISTICS
  // ------------------------------------------

  const statistics = useMemo(
    () => getLifePopulationStats(world),
    [world]
  );

  const analysis = useMemo(
    () => analyseLifeEcosystem(world),
    [world]
  );

  // ------------------------------------------
  // SIMULATION TIMER
  // ------------------------------------------

  useEffect(() => {
    if (!running) return undefined;

    const timer = setInterval(() => {
      setWorld((current) =>
        simulateLifeTick(current)
      );
    }, 2500);

    return () => clearInterval(timer);
  }, [running]);

  // ------------------------------------------
  // HABITAT SWITCHING
  // ------------------------------------------

  const changeHabitat = (newHabitat) => {
    setHabitatId(newHabitat);

    setWorld(createInitialLifeWorld(newHabitat));

    setSelectedOrganism(null);

    setRunning(false);

    setMessage(
      "A new ecosystem has been created."
    );
  };

  // ------------------------------------------
  // ADD ORGANISM
  // ------------------------------------------

  const introduceOrganism = (organismId, position) => {
    try {
      setWorld((current) =>
        addLifeOrganism(
          current,
          organismId,
          position
        )
      );

      const organism =
        getLifeSimulatorOrganism(organismId);

      setMessage(
        `${organism.name} introduced into the ecosystem.`
      );
    } catch (error) {
      setMessage(error.message);
    }
  };

  // ------------------------------------------
  // STAGE CLICK
  // ------------------------------------------

  const handleStageClick = (event) => {
    const bounds =
      event.currentTarget.getBoundingClientRect();

    const x =
      ((event.clientX - bounds.left) / bounds.width) *
      100;

    const y =
      ((event.clientY - bounds.top) / bounds.height) *
      100;

    introduceOrganism(
      selectedPaletteOrganism,
      { x, y }
    );
  };

  // ------------------------------------------
  // FEED ORGANISM
  // ------------------------------------------

  const handleFeed = () => {
    if (!selectedInstance) return;

    try {
      setWorld((current) =>
        feedLifeOrganism(
          current,
          selectedInstance.instanceId
        )
      );

      setMessage(
        `${selectedInstance.name} received food.`
      );
    } catch (error) {
      setMessage(error.message);
    }
  };

  // ------------------------------------------
  // REMOVE ORGANISM
  // ------------------------------------------

  const handleRemove = () => {
    if (!selectedInstance) return;

    setWorld((current) =>
      removeLifeOrganism(
        current,
        selectedInstance.instanceId
      )
    );

    setSelectedOrganism(null);

    setMessage("Organism removed.");
  };

  // ------------------------------------------
  // ENVIRONMENT CHANGES
  // ------------------------------------------

  const handleEnvironmentChange = (changes) => {
    setWorld((current) =>
      updateLifeEnvironment(current, changes)
    );
  };

  // ------------------------------------------
  // RESET
  // ------------------------------------------

  const handleReset = () => {
    setRunning(false);

    setWorld(resetLifeWorld(world));

    setSelectedOrganism(null);

    setMessage("Ecosystem reset successfully.");
  };

  // ------------------------------------------
  // MANUAL TICK
  // ------------------------------------------

  const advanceSimulation = () => {
    setWorld((current) =>
      simulateLifeTick(current)
    );
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100%",
        padding: "16px",
        boxSizing: "border-box",
        background: "#f3f8f5",
        color: "#234438",
        fontFamily: "inherit",
      }}
    >
      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "18px",
        }}
      >
        <div>
          <div
            style={{
              color: "#16865b",
              fontSize: "11px",
              fontWeight: 800,
              letterSpacing: "1.5px",
            }}
          >
            BIOVERSE EXPERIENCE
          </div>

          <h1
            style={{
              fontSize: "25px",
              margin: "5px 0",
              color: "#153e30",
            }}
          >
            Life Simulator 🌍
          </h1>

          <p
            style={{
              color: "#75877d",
              fontSize: "12px",
              margin: 0,
            }}
          >
            Build, explore and investigate living ecosystems.
          </p>
        </div>

        <div
          style={{
            background: "#e0f3e8",
            color: "#14724b",
            padding: "8px 12px",
            borderRadius: "30px",
            fontSize: "11px",
            fontWeight: 800,
          }}
        >
          FREE BETA
        </div>
      </div>

      {/* HABITAT SELECTOR */}

      <div style={{ ...panelStyle, marginBottom: "15px" }}>
        <SectionTitle
          title="Choose your living world"
          subtitle="Select an environment to begin your experiment."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(120px, 1fr))",
            gap: "9px",
          }}
        >
          {LIFE_SIMULATOR_HABITATS.map((habitat) => (
            <button
              type="button"
              key={habitat.id}
              onClick={() => changeHabitat(habitat.id)}
              style={{
                ...buttonStyle,
                background:
                  habitatId === habitat.id
                    ? "#167b54"
                    : "#edf5ef",
                color:
                  habitatId === habitat.id
                    ? "#ffffff"
                    : "#355c48",
              }}
            >
              {habitat.id === "forest" ? "🌲" : "🌾"}{" "}
              {habitat.name}
            </button>
          ))}
        </div>
      </div>

      {/* STATISTICS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(110px, 1fr))",
          gap: "9px",
          marginBottom: "15px",
        }}
      >
        <StatCard
          label="Living organisms"
          value={statistics.total}
          icon="🧬"
        />

        <StatCard
          label="Species"
          value={statistics.speciesCount}
          icon="🌿"
        />

        <StatCard
          label="Producers"
          value={statistics.producers}
          icon="🌱"
        />

        <StatCard
          label="Simulation ticks"
          value={world.tick}
          icon="⏱️"
        />
      </div>

      {/* SIMULATION CONTROLS */}

      <div
        style={{
          ...panelStyle,
          marginBottom: "15px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "10px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div>
            <strong style={{ fontSize: "14px" }}>
              Simulation controls
            </strong>

            <p
              style={{
                fontSize: "11px",
                color: "#7b8b82",
                margin: "4px 0 0",
              }}
            >
              {running
                ? "Simulation running..."
                : "Simulation paused."}
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "7px",
            }}
          >
            <button
              type="button"
              onClick={() => setRunning(!running)}
              style={{
                ...buttonStyle,
                background: running ? "#fff0df" : "#167b54",
                color: running ? "#a66b25" : "#ffffff",
              }}
            >
              {running ? "⏸ Pause" : "▶ Start"}
            </button>

            <button
              type="button"
              onClick={advanceSimulation}
              disabled={running}
              style={{
                ...buttonStyle,
                background: running ? "#e5e9e6" : "#e2f2e8",
                color: "#16734d",
                opacity: running ? 0.5 : 1,
              }}
            >
              + 1 Tick
            </button>

            <button
              type="button"
              onClick={handleReset}
              style={{
                ...buttonStyle,
                background: "#fff0ed",
                color: "#b94c3e",
              }}
            >
              ↻ Reset
            </button>
          </div>
        </div>
      </div>

      {/* MAIN WORKSPACE */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr)",
          gap: "15px",
        }}
      >
        {/* ECOSYSTEM WORLD */}

        <div style={panelStyle}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "10px",
              flexWrap: "wrap",
              marginBottom: "12px",
            }}
          >
            <div>
              <strong style={{ fontSize: "15px" }}>
                🌍 {habitatId === "forest" ? "Forest" : "Grassland"} World
              </strong>

              <p
                style={{
                  margin: "4px 0 0",
                  color: "#819087",
                  fontSize: "10px",
                }}
              >
                Select an organism below, then tap the world to place it.
              </p>
            </div>

            <span
              style={{
                background: "#e6f4eb",
                color: "#19744e",
                padding: "6px 9px",
                borderRadius: "20px",
                fontSize: "10px",
                fontWeight: 700,
              }}
            >
              {world.organisms.length} organisms
            </span>
          </div>

          <div
            onClick={handleStageClick}
            style={{
              width: "100%",
              height: "390px",
              position: "relative",
              overflow: "hidden",
              borderRadius: "15px",
              cursor: "crosshair",
              background:
                habitatId === "forest"
                  ? "linear-gradient(180deg, #bce7c9 0%, #d7edc9 48%, #9ac47e 100%)"
                  : "linear-gradient(180deg, #c8e9f4 0%, #e1efc9 50%, #b6d88e 100%)",
              border: "2px solid #b9d6bd",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "10px",
                left: "12px",
                fontSize: "26px",
                opacity: 0.6,
                pointerEvents: "none",
              }}
            >
              ☀️
            </div>

            <div
              style={{
                position: "absolute",
                bottom: "8px",
                right: "12px",
                fontSize: "27px",
                opacity: 0.5,
                pointerEvents: "none",
              }}
            >
              🌱
            </div>

            {habitatId === "forest" && (
              <>
                <div
                  style={{
                    position: "absolute",
                    top: "30px",
                    right: "13%",
                    fontSize: "45px",
                    opacity: 0.3,
                    pointerEvents: "none",
                  }}
                >
                  🌲
                </div>

                <div
                  style={{
                    position: "absolute",
                    bottom: "25px",
                    left: "8%",
                    fontSize: "38px",
                    opacity: 0.35,
                    pointerEvents: "none",
                  }}
                >
                  🌳
                </div>
              </>
            )}

            {world.organisms.map((instance) => {
              const organism = getLifeSimulatorOrganism(
                instance.organismId
              );

              if (!organism) return null;

              const selected =
                selectedOrganism === instance.instanceId;

              return (
                <button
                  type="button"
                  key={instance.instanceId}
                  title={organism.name}
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelectedOrganism(instance.instanceId);
                  }}
                  style={{
                    position: "absolute",
                    left: `${instance.x}%`,
                    top: `${instance.y}%`,
                    transform: "translate(-50%, -50%)",
                    width: "43px",
                    height: "43px",
                    borderRadius: "50%",
                    border: selected
                      ? "3px solid #087c50"
                      : "1px solid rgba(255,255,255,0.8)",
                    background: selected
                      ? "#ffffff"
                      : "rgba(255,255,255,0.78)",
                    boxShadow: selected
                      ? "0 0 0 5px rgba(20,130,80,0.2)"
                      : "0 2px 6px rgba(0,0,0,0.12)",
                    cursor: "pointer",
                    fontSize: "24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: selected ? 5 : 2,
                    padding: 0,
                  }}
                >
                  {organism.emoji}
                </button>
              );
            })}

            {world.organisms.length === 0 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#52765d",
                  fontSize: "13px",
                  textAlign: "center",
                  padding: "20px",
                }}
              >
                Your ecosystem is empty.
                <br />
                Select an organism and place it here.
              </div>
            )}
          </div>

          <div
            style={{
              background: "#edf6ef",
              borderRadius: "10px",
              padding: "10px",
              marginTop: "10px",
              fontSize: "11px",
              color: "#547061",
            }}
          >
            Selected for placement:{" "}
            <strong>
              {getLifeSimulatorOrganism(
                selectedPaletteOrganism
              )?.name || "None"}
            </strong>
          </div>
        </div>

        {/* ORGANISM SELECTOR */}

        <div style={panelStyle}>
          <SectionTitle
            title="🧬 Organism Collection"
            subtitle="Choose organisms to introduce into your ecosystem."
          />

          <div
            style={{
              display: "flex",
              gap: "6px",
              overflowX: "auto",
              paddingBottom: "10px",
              marginBottom: "10px",
            }}
          >
            {groupedOrganisms.map((item) => (
              <button
                type="button"
                key={item.group}
                onClick={() => {
                  setActiveGroup(item.group);

                  if (item.organisms[0]) {
                    setSelectedPaletteOrganism(
                      item.organisms[0].id
                    );
                  }
                }}
                style={{
                  ...buttonStyle,
                  whiteSpace: "nowrap",
                  background:
                    activeGroup === item.group
                      ? "#167b54"
                      : "#edf5ef",
                  color:
                    activeGroup === item.group
                      ? "#ffffff"
                      : "#456453",
                  padding: "8px 11px",
                }}
              >
                {item.group}
              </button>
            ))}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(135px, 1fr))",
              gap: "8px",
            }}
          >
            {visibleOrganisms.map((organism) => (
              <OrganismCard
                key={organism.id}
                organism={organism}
                selected={
                  selectedPaletteOrganism === organism.id
                }
                onSelect={() =>
                  setSelectedPaletteOrganism(organism.id)
                }
              />
            ))}
          </div>

          <p
            style={{
              fontSize: "11px",
              color: "#829087",
              marginTop: "13px",
              lineHeight: 1.6,
            }}
          >
            Choose an organism, then tap an empty area of the
            ecosystem to introduce it.
          </p>
        </div>

        {/* ORGANISM INFORMATION */}

        <div style={panelStyle}>
          <SectionTitle
            title="🔬 Organism Explorer"
            subtitle="Investigate the biological characteristics of an organism."
          />

          <OrganismInformation
            organism={selectedOrganismInfo}
            instance={selectedInstance}
            onFeed={handleFeed}
            onRemove={handleRemove}
          />
        </div>

        {/* ENVIRONMENT */}

        <div style={panelStyle}>
          <SectionTitle
            title="🌤️ Environmental Conditions"
            subtitle="Change environmental variables and observe their effects."
          />

          <EnvironmentControls
            environment={world.environment}
            onChange={handleEnvironmentChange}
          />

          <div
            style={{
              background: "#edf6ef",
              padding: "10px",
              borderRadius: "9px",
              color: "#61776a",
              fontSize: "11px",
              lineHeight: 1.6,
            }}
          >
            Environmental conditions influence the simplified
            survival and growth model.
          </div>
        </div>

        {/* ECOSYSTEM ANALYSIS */}

        <div style={panelStyle}>
          <SectionTitle
            title="📊 Ecosystem Analysis"
            subtitle="Review the current biological state of your ecosystem."
          />

          <div
            style={{
              background: "#edf6ef",
              padding: "12px",
              borderRadius: "10px",
              marginBottom: "10px",
            }}
          >
            <strong style={{ fontSize: "13px" }}>
              Status: {analysis.status.toUpperCase()}
            </strong>

            {analysis.messages.map((item, index) => (
              <p
                key={index}
                style={{
                  fontSize: "11px",
                  color: "#62756a",
                  lineHeight: 1.6,
                  marginBottom: 0,
                }}
              >
                • {item}
              </p>
            ))}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(2, minmax(0, 1fr))",
              gap: "8px",
            }}
          >
            <div
              style={{
                background: "#f4f8f5",
                borderRadius: "9px",
                padding: "10px",
              }}
            >
              <small style={{ color: "#819087" }}>
                Consumers
              </small>

              <strong
                style={{
                  display: "block",
                  fontSize: "20px",
                  marginTop: "4px",
                }}
              >
                {statistics.consumers}
              </strong>
            </div>

            <div
              style={{
                background: "#f4f8f5",
                borderRadius: "9px",
                padding: "10px",
              }}
            >
              <small style={{ color: "#819087" }}>
                Decomposers
              </small>

              <strong
                style={{
                  display: "block",
                  fontSize: "20px",
                  marginTop: "4px",
                }}
              >
                {statistics.decomposers}
              </strong>
            </div>
          </div>
        </div>

        {/* ECOSYSTEM EVENTS */}

        <div style={panelStyle}>
          <button
            type="button"
            onClick={() => setShowEvents(!showEvents)}
            style={{
              width: "100%",
              background: "transparent",
              border: "none",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: 0,
              cursor: "pointer",
              color: "#234438",
              fontWeight: 800,
              fontSize: "14px",
            }}
          >
            <span>📜 Ecosystem Activity</span>
            <span>{showEvents ? "−" : "+"}</span>
          </button>

          {showEvents && (
            <div style={{ marginTop: "12px" }}>
              {world.events.length === 0 ? (
                <p
                  style={{
                    fontSize: "11px",
                    color: "#829087",
                  }}
                >
                  No recorded events yet.
                </p>
              ) : (
                world.events.slice(0, 15).map((event) => (
                  <div
                    key={event.id}
                    style={{
                      borderBottom: "1px solid #edf1ed",
                      padding: "9px 0",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "10px",
                        color: "#16865b",
                        fontWeight: 800,
                      }}
                    >
                      TICK {event.tick} · {event.type.toUpperCase()}
                    </div>

                    <div
                      style={{
                        fontSize: "11px",
                        color: "#64766b",
                        marginTop: "4px",
                      }}
                    >
                      {event.message}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* MESSAGE */}

      <div
        role="status"
        style={{
          background: "#e2f3e8",
          color: "#176c49",
          padding: "12px",
          borderRadius: "10px",
          marginTop: "15px",
          fontSize: "12px",
          lineHeight: 1.5,
        }}
      >
        💡 {message}
      </div>

      {/* EDUCATIONAL NOTE */}

      <p
        style={{
          fontSize: "10px",
          color: "#89968e",
          lineHeight: 1.7,
          marginTop: "15px",
          textAlign: "center",
        }}
      >
        BIOVERSE Life Simulator is an educational model.
        Real ecosystems are more complex than the simplified
        interactions represented here.
      </p>
    </div>
  );
}