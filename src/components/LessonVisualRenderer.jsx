import React from "react";

const palette = {
  ink: "#173b32",
  green: "#087f63",
  pale: "#eaf5ef",
  line: "#a9cbb9",
  gold: "#d99b2b",
  muted: "#60766c",
};

const asText = (item) => {
  if (typeof item === "string") return item;
  if (!item || typeof item !== "object") return String(item ?? "");
  return item.label || item.name || item.title || item.text || item.description || "";
};

function Arrow({ x1, y1, x2, y2 }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2}
    stroke={palette.green} strokeWidth="3" markerEnd="url(#lesson-arrow)" />;
}

function FlowVisual({ items, cycle = false }) {
  const values = (items || []).map(asText).filter(Boolean);
  if (!values.length) return null;
  const width = 760, rowH = 86, height = Math.max(116, values.length * rowH + 24);
  const boxW = 560, boxX = 100, boxH = 58;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img"
      aria-label={cycle ? "Scientific cycle diagram" : "Scientific process flowchart"}
      style={{ width: "100%", height: "auto", display: "block" }}>
      <defs><marker id="lesson-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill={palette.green} />
      </marker></defs>
      {values.map((value, index) => {
        const y = 12 + index * rowH;
        const nextY = y + rowH;
        return <g key={index}>
          <rect x={boxX} y={y} width={boxW} height={boxH} rx="13"
            fill={index % 2 ? "#f4f8f5" : palette.pale}
            stroke={index === 0 ? palette.gold : palette.line} strokeWidth="2" />
          <circle cx={boxX + 27} cy={y + boxH / 2} r="15" fill={palette.green} />
          <text x={boxX + 27} y={y + boxH / 2 + 5} fill="#fff" fontSize="14"
            fontWeight="700" textAnchor="middle">{index + 1}</text>
          <text x={boxX + 55} y={y + boxH / 2 + 5} fill={palette.ink}
            fontSize="17" fontWeight="600">{value.length > 55 ? value.slice(0, 52) + "…" : value}</text>
          {index < values.length - 1 && <Arrow x1={width / 2} y1={y + boxH + 3} x2={width / 2} y2={nextY - 5} />}
        </g>;
      })}
      {cycle && values.length > 1 && <text x="380" y={height - 2} textAnchor="middle"
        fontSize="11" fill={palette.muted}>Cycle repeats as conditions permit</text>}
    </svg>
  );
}

function CardsVisual({ items, labelled = false }) {
  const values = (items || []).map(asText).filter(Boolean);
  if (!values.length) return null;
  const cols = values.length === 1 ? 1 : 2;
  const rows = Math.ceil(values.length / cols);
  const width = 760, cardW = cols === 1 ? 650 : 318, cardH = 94, gapX = 18, gapY = 16;
  const height = rows * cardH + (rows - 1) * gapY + 28;
  return <svg viewBox={`0 0 ${width} ${height}`} role="img"
    aria-label={labelled ? "Labelled scientific diagram" : "Concept diagram"}
    style={{ width: "100%", height: "auto", display: "block" }}>
    {values.map((value, index) => {
      const x = cols === 1 ? (width - cardW) / 2 : 40 + (index % cols) * (cardW + gapX);
      const y = 12 + Math.floor(index / cols) * (cardH + gapY);
      const lines = value.match(/.{1,38}(?:\\s|$)/g) || [value];
      return <g key={index}>
        <rect x={x} y={y} width={cardW} height={cardH} rx="13"
          fill={index % 2 ? "#f5f8f6" : palette.pale}
          stroke={labelled ? palette.gold : palette.line} strokeWidth="2" />
        <circle cx={x + 25} cy={y + 26} r="10" fill={palette.green} />
        <text x={x + 45} y={y + 31} fill={palette.ink} fontSize="15" fontWeight="600">
          {lines.slice(0, 2).map((line, lineIndex) =>
            <tspan key={lineIndex} x={x + 45} dy={lineIndex === 0 ? 0 : 21}>{line.trim()}</tspan>)}
        </text>
      </g>;
    })}
  </svg>;
}

export default function LessonVisualRenderer({ visual }) {
  if (!visual || typeof visual !== "object") return null;
  const title = visual.title || "Scientific illustration";
  const type = visual.type;
  if (type === "image" && visual.imageUrl) {
    return <figure style={{ margin: "14px 0", padding: 12, border: "1px solid #dce9e1", borderRadius: 14 }}>
      <img src={visual.imageUrl} alt={visual.alt || title} loading="lazy"
        style={{ display: "block", width: "100%", maxHeight: 460, objectFit: "contain" }} />
      <figcaption style={{ color: palette.muted, fontSize: 12, marginTop: 8 }}>{title}</figcaption>
    </figure>;
  }
  let graphic = null;
  if (type === "flowchart") graphic = <FlowVisual items={visual.steps} />;
  else if (type === "cycle") graphic = <FlowVisual items={visual.steps} cycle />;
  else if (type === "comparison") graphic = <CardsVisual items={visual.items} />;
  else if (type === "labelled" || type === "diagram") graphic = <CardsVisual items={visual.parts} labelled={type === "labelled"} />;
  if (!graphic) return null;
  return <figure style={{ margin: "14px 0", padding: "14px 12px", background: "#fff",
    border: "1px solid #dce9e1", borderRadius: 14, overflow: "hidden" }}>
    <figcaption style={{ color: palette.ink, fontWeight: 750, fontSize: 13, marginBottom: 12 }}>{title}</figcaption>
    {graphic}
  </figure>;
}
