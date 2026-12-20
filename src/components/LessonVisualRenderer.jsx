import React from "react";
import ScientificDiagram from "./ScientificDiagram.jsx";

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

const wrapText = (text, limit = 46, maxLines = 3) => {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const candidate = line ? line + " " + word : word;
    if (candidate.length > limit && line) {
      lines.push(line);
      line = word;
    } else line = candidate;
  });
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = lines[maxLines - 1].replace(/[.,;:]?$/, "…");
  }
  return lines;
};

function Arrow({ x1, y1, x2, y2 }) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const size = 8;
  const bx = x2 - Math.cos(angle) * size;
  const by = y2 - Math.sin(angle) * size;
  const left = [bx + Math.cos(angle + Math.PI / 2) * 5, by + Math.sin(angle + Math.PI / 2) * 5];
  const right = [bx + Math.cos(angle - Math.PI / 2) * 5, by + Math.sin(angle - Math.PI / 2) * 5];
  return <g>
    <line x1={x1} y1={y1} x2={bx} y2={by} stroke={palette.green} strokeWidth="3" />
    <polygon points={`${x2},${y2} ${left[0]},${left[1]} ${right[0]},${right[1]}`} fill={palette.green} />
  </g>;
}

function FlowVisual({ items }) {
  const values = (items || []).map(asText).filter(Boolean);
  if (!values.length) return null;
  const width = 760, rowH = 102, height = values.length * rowH + 8;
  const boxW = 620, boxX = 70, boxH = 72;
  return <svg viewBox={`0 0 ${width} ${height}`} role="img"
    aria-label="Scientific process flowchart" style={{ width: "100%", height: "auto", display: "block" }}>
    {values.map((value, index) => {
      const y = 8 + index * rowH;
      const lines = wrapText(value, 58, 2);
      return <g key={index}>
        <rect x={boxX} y={y} width={boxW} height={boxH} rx="13"
          fill={index % 2 ? "#f4f8f5" : palette.pale}
          stroke={index === 0 ? palette.gold : palette.line} strokeWidth="2" />
        <circle cx={boxX + 30} cy={y + boxH / 2} r="16" fill={palette.green} />
        <text x={boxX + 30} y={y + boxH / 2 + 5} fill="#fff" fontSize="14"
          fontWeight="700" textAnchor="middle">{index + 1}</text>
        <text x={boxX + 62} y={y + (lines.length === 1 ? 43 : 32)}
          fill={palette.ink} fontSize="17" fontWeight="600">
          {lines.map((line, lineIndex) => <tspan key={lineIndex} x={boxX + 62}
            dy={lineIndex === 0 ? 0 : 22}>{line}</tspan>)}
        </text>
        {index < values.length - 1 && <Arrow x1={width / 2} y1={y + boxH + 2}
          x2={width / 2} y2={y + rowH - 8} />}
      </g>;
    })}
  </svg>;
}

function CycleVisual({ items }) {
  const values = (items || []).map(asText).filter(Boolean).slice(0, 8);
  if (values.length < 2) return <FlowVisual items={values} />;
  const width = 760, height = 560, cx = 380, cy = 280, rx = 235, ry = 185;
  const boxW = 176, boxH = 70;
  const points = values.map((_, index) => {
    const angle = -Math.PI / 2 + (index * Math.PI * 2) / values.length;
    return { x: cx + Math.cos(angle) * rx, y: cy + Math.sin(angle) * ry, angle };
  });
  return <svg viewBox={`0 0 ${width} ${height}`} role="img"
    aria-label="Circular scientific process diagram" style={{ width: "100%", height: "auto", display: "block" }}>
    <circle cx={cx} cy={cy} r="82" fill={palette.pale} stroke={palette.line} strokeWidth="2" />
    <text x={cx} y={cy - 5} textAnchor="middle" fill={palette.ink} fontSize="18" fontWeight="700">CYCLE</text>
    <text x={cx} y={cy + 20} textAnchor="middle" fill={palette.muted} fontSize="12">repeats</text>
    {points.map((point, index) => {
      const next = points[(index + 1) % points.length];
      const dx = next.x - point.x, dy = next.y - point.y;
      const length = Math.hypot(dx, dy) || 1;
      const ux = dx / length, uy = dy / length;
      const startX = point.x + ux * (boxW * 0.42);
      const startY = point.y + uy * (boxH * 0.42);
      const endX = next.x - ux * (boxW * 0.42);
      const endY = next.y - uy * (boxH * 0.42);
      const lines = wrapText(values[index], 21, 3);
      return <g key={index}>
        <Arrow x1={startX} y1={startY} x2={endX} y2={endY} />
        <rect x={point.x - boxW / 2} y={point.y - boxH / 2} width={boxW} height={boxH}
          rx="12" fill={index % 2 ? "#f4f8f5" : palette.pale}
          stroke={index === 0 ? palette.gold : palette.line} strokeWidth="2" />
        <text x={point.x} y={point.y - (lines.length - 1) * 9 + 5} textAnchor="middle"
          fill={palette.ink} fontSize="12.5" fontWeight="650">
          {lines.map((line, lineIndex) => <tspan key={lineIndex} x={point.x}
            dy={lineIndex === 0 ? 0 : 18}>{line}</tspan>)}
        </text>
      </g>;
    })}
  </svg>;
}

function CardsVisual({ items, labelled = false }) {
  const values = (items || []).map(asText).filter(Boolean);
  if (!values.length) return null;
  const cols = values.length === 1 ? 1 : 2;
  const rows = Math.ceil(values.length / cols);
  const width = 760, cardW = cols === 1 ? 650 : 318, cardH = 108, gapX = 18, gapY = 16;
  const height = rows * cardH + (rows - 1) * gapY + 24;
  return <svg viewBox={`0 0 ${width} ${height}`} role="img"
    aria-label={labelled ? "Labelled concept schematic" : "Scientific concept map"}
    style={{ width: "100%", height: "auto", display: "block" }}>
    {values.map((value, index) => {
      const x = cols === 1 ? (width - cardW) / 2 : 40 + (index % cols) * (cardW + gapX);
      const y = 12 + Math.floor(index / cols) * (cardH + gapY);
      const lines = wrapText(value, cols === 1 ? 72 : 34, 3);
      return <g key={index}>
        <rect x={x} y={y} width={cardW} height={cardH} rx="13"
          fill={index % 2 ? "#f5f8f6" : palette.pale}
          stroke={labelled ? palette.gold : palette.line} strokeWidth="2" />
        <circle cx={x + 27} cy={y + 29} r="11" fill={palette.green} />
        <text x={x + 27} y={y + 33} fill="#fff" fontSize="11" fontWeight="700" textAnchor="middle">{index + 1}</text>
        <text x={x + 49} y={y + (lines.length === 1 ? 59 : 38)} fill={palette.ink} fontSize="14" fontWeight="600">
          {lines.map((line, lineIndex) => <tspan key={lineIndex} x={x + 49}
            dy={lineIndex === 0 ? 0 : 19}>{line}</tspan>)}
        </text>
      </g>;
    })}
  </svg>;
}

export default function LessonVisualRenderer({ visual }) {
  if (!visual || typeof visual !== "object") return null;
  const title = visual.title || "Scientific illustration";
  const type = visual.type;
  if (type === "scientific") return <ScientificDiagram diagramId={visual.diagramId} />;
  if (type === "image" && visual.imageUrl) {
    return <figure style={{ margin: "14px 0", padding: 12, border: "1px solid #dce9e1", borderRadius: 14 }}>
      <img src={visual.imageUrl} alt={visual.alt || title} loading="lazy"
        style={{ display: "block", width: "100%", maxHeight: 460, objectFit: "contain" }} />
      <figcaption style={{ color: palette.muted, fontSize: 12, marginTop: 8 }}>{title}</figcaption>
    </figure>;
  }
  let graphic = null;
  if (type === "flowchart") graphic = <FlowVisual items={visual.steps} />;
  else if (type === "cycle") graphic = <CycleVisual items={visual.steps} />;
  else if (type === "comparison") graphic = <CardsVisual items={visual.items} />;
  else if (type === "labelled" || type === "diagram") graphic = <CardsVisual items={visual.parts} labelled={type === "labelled"} />;
  if (!graphic) return null;
  return <figure style={{ margin: "14px 0", padding: "14px 12px", background: "#fff",
    border: "1px solid #dce9e1", borderRadius: 14, overflow: "hidden" }}>
    <figcaption style={{ color: palette.ink, fontWeight: 750, fontSize: 13, marginBottom: 12 }}>{title}</figcaption>
    {graphic}
  </figure>;
}
