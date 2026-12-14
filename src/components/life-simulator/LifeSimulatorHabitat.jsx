import React from "react";
import { getLifeSimulatorOrganism } from "../../data/lifeSimulatorCatalogue";
import "./LifeSimulatorHabitat.css";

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

export default function LifeSimulatorHabitat({
  habitatId,
  world,
  selectedOrganism,
  onSelectOrganism,
  onPlaceOrganism,
}) {
  const habitat = scenery[habitatId] || scenery.forest;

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

  return (    <>
      <style>{`
        @keyframes life-cloud-drift {
          0%, 100% { translate: 0 0; }
          50% { translate: 22px 0; }
        }

        @keyframes life-sun-pulse {
          0%, 100% { box-shadow: 0 0 25px #fff3a6; }
          50% { box-shadow: 0 0 48px #fff3a6; }
        }

        @keyframes life-plant-sway {
          0%, 100% { rotate: -3deg; }
          50% { rotate: 4deg; }
        }

        @keyframes life-organism-float {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -4px; }
        }

        .life-cloud {
          animation: life-cloud-drift 12s ease-in-out infinite;
        }

        .life-sun {
          animation: life-sun-pulse 4s ease-in-out infinite;
        }

        .life-plant {
          animation: life-plant-sway 3s ease-in-out infinite;
          transform-origin: bottom center;
        }

        .life-tree {
          animation: life-plant-sway 5s ease-in-out infinite;
          transform-origin: bottom center;
        }

        .life-organism {
          animation: life-organism-float 3s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .life-cloud, .life-sun, .life-plant,
          .life-tree, .life-organism {
            animation: none;
          }
        }
      `}</style>
    <div
      style={{
        width: "100%",
        overflow: "hidden",
        borderRadius: "18px",
        border: "1px solid #b5d3b9",
        background: "#d5e9d3",
      }}
    >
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
          style={{
            position: "absolute",
            top: "90px",
            right: "28%",
            fontSize: "25px",
            opacity: 0.4,
          }}
        >
          ☁️
        </div>

        {/* DISTANT VEGETATION */}

        {habitat.trees.map((tree, index) => (
          <div
            key={`tree-${index}`}
            style={{
              position: "absolute",
              bottom: "105px",
              left: `${index * 24 + 5}%`,
              fontSize: index % 2 === 0 ? "65px" : "48px",
              opacity: 0.55,
              pointerEvents: "none",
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
            style={{
              position: "absolute",
              bottom: `${12 + (index % 4) * 5}%`,
              left: `${index * 7}%`,
              fontSize: index % 3 === 0 ? "29px" : "21px",
              opacity: 0.75,
              pointerEvents: "none",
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

        {/* ORGANISMS */}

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
              title={organism.name}
              aria-label={`Select ${organism.name}`}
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

        {/* EMPTY WORLD MESSAGE */}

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
    </>
  );
}