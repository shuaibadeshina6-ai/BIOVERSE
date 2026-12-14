import React from "react";
import { getLifeSimulatorOrganism } from "../../data/lifeSimulatorCatalogue";
import "./LifeSimulatorHabitat.css";

// ============================================
// HABITAT SCENERY
// ============================================

const scenery = {
  forest: {
    sky: "linear-gradient(180deg, #91c9df 0%, #c4e3d1 55%, #78a96b 100%)",
    trees: ["🌲", "🌳", "🌲", "🌳"],
    plants: ["🌿", "🍀", "🌱", "🍄"],
    ground: "linear-gradient(180deg, #719c55, #365f36)",
    title: "Forest Ecosystem",
  },

  grassland: {
    sky: "linear-gradient(180deg, #8ccce8 0%, #d7edc1 58%, #a4ca75 100%)",
    trees: ["🌳", "🌳"],
    plants: ["🌾", "🌻", "🌱", "🌼"],
    ground: "linear-gradient(180deg, #a5c96d, #688e42)",
    title: "Grassland Ecosystem",
  },
};

// ============================================
// LIFE SIMULATOR HABITAT
// ============================================

export default function LifeSimulatorHabitat({
  habitatId,
  world,
  selectedOrganism,
  onSelectOrganism,
  onPlaceOrganism,
}) {
  const habitat = scenery[habitatId] || scenery.forest;

  // ==========================================
  // ORGANISM PLACEMENT
  // ==========================================

  const handleStageClick = (event) => {
    if (!onPlaceOrganism) return;

    const bounds = event.currentTarget.getBoundingClientRect();

    const x =
      ((event.clientX - bounds.left) / bounds.width) * 100;

    const y =
      ((event.clientY - bounds.top) / bounds.height) * 100;

    onPlaceOrganism({
      x: Math.max(3, Math.min(97, x)),
      y: Math.max(5, Math.min(95, y)),
    });
  };

  // ==========================================
  // RENDER HABITAT
  // ==========================================

  return (
    <div
      style={{
        width: "100%",
        overflow: "hidden",
        borderRadius: "18px",
        border: "1px solid #b5d3b9",
        background: "#d5e9d3",
      }}
    >
      {/* =====================================
          HABITAT HEADER
      ===================================== */}

      <div
        style={{
          padding: "12px 15px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "8px",
          background: "#173e30",
          color: "#ffffff",
        }}
      >
        <div>
          <strong style={{ fontSize: "14px" }}>
            {habitat.title}
          </strong>

          <div
            style={{
              fontSize: "10px",
              opacity: 0.75,
              marginTop: "3px",
            }}
          >
            Virtual biological environment
          </div>
        </div>

        <span
          style={{
            fontSize: "11px",
            background: "#ffffff22",
            padding: "6px 9px",
            borderRadius: "20px",
          }}
        >
          Tick {world.tick}
        </span>
      </div>

      {/* =====================================
          ECOSYSTEM STAGE
      ===================================== */}

      <div
        onClick={handleStageClick}
        style={{
          height: "410px",
          width: "100%",
          position: "relative",
          overflow: "hidden",
          cursor: "crosshair",
          background: habitat.sky,
          isolation: "isolate",
        }}
      >
        {/* SUN */}

        <div
          className="life-sun"
          style={{
            position: "absolute",
            top: "22px",
            right: "35px",
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            background: "#fff2a6",
            boxShadow: "0 0 35px #fff3a6",
          }}
        />

        {/* DISTANT CLOUDS */}

        <div
          className="life-cloud"
          style={{
            position: "absolute",
            top: "55px",
            left: "12%",
            fontSize: "35px",
            opacity: 0.55,
          }}
        >
          ☁️
        </div>

        <div
          className="life-cloud"
          style={{
            position: "absolute",
            top: "90px",
            right: "28%",
            fontSize: "25px",
            opacity: 0.4,
            animationDelay: "-5s",
          }}
        >
          ☁️
        </div>

        {/* DISTANT TREES */}

        {habitat.trees.map((tree, index) => (
          <div
            key={`tree-${index}`}
            className="life-tree"
            style={{
              position: "absolute",
              bottom: "105px",
              left: `${index * 24 + 5}%`,
              fontSize: index % 2 === 0 ? "65px" : "48px",
              opacity: 0.55,
              pointerEvents: "none",
              animationDelay: `${index * -1.2}s`,
            }}
          >
            {tree}
          </div>
        ))}

        {/* TERRAIN */}

        <div
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            height: "37%",
            background: habitat.ground,
            borderRadius: "48% 48% 0 0 / 15% 15% 0 0",
          }}
        />

        {/* VEGETATION */}

        {Array.from({ length: 15 }).map((_, index) => (
          <div
            key={`plant-${index}`}
            className="life-plant"
            style={{
              position: "absolute",
              bottom: `${12 + (index % 4) * 5}%`,
              left: `${index * 7}%`,
              fontSize: index % 3 === 0 ? "29px" : "21px",
              opacity: 0.75,
              pointerEvents: "none",
              animationDelay: `${index * -0.3}s`,
            }}
          >
            {habitat.plants[index % habitat.plants.length]}
          </div>
        ))}

        {/* WATER / SOIL DETAIL */}

        <div
          style={{
            position: "absolute",
            bottom: "5%",
            left: "35%",
            width: "30%",
            height: "18px",
            borderRadius: "50%",
            background: "rgba(83, 153, 183, 0.45)",
            filter: "blur(5px)",
            pointerEvents: "none",
          }}
        />

        {/* =================================
            LIVING ORGANISMS
        ================================= */}

        {world.organisms.map((instance) => {
          const organism = getLifeSimulatorOrganism(
            instance.organismId
          );

          if (!organism) return null;

          const selected =
            selectedOrganism === instance.instanceId;

          return (
            <button
              key={instance.instanceId}
              type="button"
              className="life-organism"
              title={organism.name}
              aria-label={`Select ${organism.name}`}
              aria-pressed={selected}
              onClick={(event) => {
                event.stopPropagation();
                onSelectOrganism(instance.instanceId);
              }}
              style={{
                position: "absolute",
                left: `${instance.x}%`,
                top: `${instance.y}%`,
                transform: "translate(-50%, -50%)",
                width: selected ? "53px" : "43px",
                height: selected ? "53px" : "43px",
                borderRadius: "50%",
                border: selected
                  ? "3px solid #087c50"
                  : "1px solid #ffffff",
                background: selected
                  ? "#ffffff"
                  : "rgba(255,255,255,0.82)",
                boxShadow: selected
                  ? "0 0 0 6px rgba(8,124,80,0.2)"
                  : "0 3px 8px rgba(0,0,0,0.18)",
                fontSize: selected ? "30px" : "25px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 0,
                cursor: "pointer",
                zIndex: selected ? 10 : 4,
                transition:
                  "left 1.8s ease, top 1.8s ease, width 0.2s ease, height 0.2s ease",
              }}
            >
              {organism.emoji}
            </button>
          );
        })}

        {/* EMPTY ECOSYSTEM MESSAGE */}

        {world.organisms.length === 0 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              color: "#ffffff",
              fontWeight: 700,
              textShadow: "0 2px 5px #25452b",
              pointerEvents: "none",
            }}
          >
            Your ecosystem is empty.
            <br />
            Introduce an organism to begin.
          </div>
        )}
      </div>

      {/* =====================================
          HABITAT INSTRUCTIONS
      ===================================== */}

      <div
        style={{
          padding: "10px 13px",
          background: "#edf6ef",
          color: "#466653",
          fontSize: "11px",
          lineHeight: 1.6,
        }}
      >
        🌱 Select an organism to inspect it. Tap an open
        area to introduce the currently selected species.
      </div>
    </div>
  );
}