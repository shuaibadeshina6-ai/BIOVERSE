import React, { useState } from "react";
import { FlaskConical, Microscope, BookOpen } from "lucide-react";

import Laboratory from "../pages/Laboratory.jsx";
import VirtualLaboratory from "./VirtualLaboratory.jsx";

export default function VirtualLabHub() {
  const [activeTab, setActiveTab] = useState("workspaces");

  const tabs = [
    {
      id: "workspaces",
      label: "Laboratory Workspaces",
      icon: Microscope,
    },
    {
      id: "catalogue",
      label: "Experiment Catalogue",
      icon: BookOpen,
    },
  ];

  return (
    <div style={{ width: "100%" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "22px",
        }}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "9px",
                padding: "12px 17px",
                borderRadius: "10px",
                border: active
                  ? "1px solid #16835d"
                  : "1px solid #dce9e1",
                background: active ? "#16835d" : "#ffffff",
                color: active ? "#ffffff" : "#315b48",
                fontWeight: 700,
                fontSize: "12px",
                cursor: "pointer",
              }}
            >
              <Icon size={17} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "workspaces" ? (
        <Laboratory />
      ) : (
        <VirtualLaboratory />
      )}
    </div>
  );
}