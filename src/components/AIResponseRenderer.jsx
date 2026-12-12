import React, { Fragment } from "react";

/*
  BIOVERSE UNIVERSAL AI RESPONSE RENDERER

  Supports:
  - Readable paragraphs and headings
  - Markdown lists
  - Mathematical expressions
  - Fractions, powers and subscripts
  - Greek scientific symbols
  - Chemical equations
  - Tables
  - Inline code and code blocks
  - BIOVERSE custom formula notation
*/

function cleanResponse(value) {
  if (value === null || value === undefined) return "";

  let text = typeof value === "string"
    ? value
    : JSON.stringify(value, null, 2);

  return text
    .replace(/\\r\\n/g, "\n")
    .replace(/\\n/g, "\n")
    .replace(/\\t/g, "  ")
    .replace(/#\/formula\(div\)/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .trim();
}

function decodeScientificSymbols(text) {
  const symbols = {
    "\\alpha": "α",
    "\\beta": "β",
    "\\gamma": "γ",
    "\\delta": "δ",
    "\\theta": "θ",
    "\\lambda": "λ",
    "\\mu": "μ",
    "\\pi": "π",
    "\\rho": "ρ",
    "\\sigma": "σ",
    "\\omega": "ω",
    "\\Delta": "Δ",
    "\\Sigma": "Σ",
    "\\Omega": "Ω",
    "\\times": "×",
    "\\div": "÷",
    "\\pm": "±",
    "\\approx": "≈",
    "\\neq": "≠",
    "\\leq": "≤",
    "\\geq": "≥",
    "\\rightarrow": "→",
    "\\to": "→",
    "\\infty": "∞",
    "\\degree": "°",
    "\\cdot": "·",
    "\\therefore": "∴",
    "\\propto": "∝",
    "\\sqrt": "√",
  };

  let output = text;

  Object.entries(symbols).forEach(([key, value]) => {
    output = output.replaceAll(key, value);
  });

  return output;
}

function renderFraction(numerator, denominator, key) {
  return (
    <span className="bioverse-fraction" key={key}>
      <span className="bioverse-fraction-top">
        {renderInline(numerator, `${key}-n`)}
      </span>

      <span className="bioverse-fraction-bottom">
        {renderInline(denominator, `${key}-d`)}
      </span>
    </span>
  );
}

function convertMath(text, keyPrefix = "math") {
  let output = decodeScientificSymbols(text);

  // Convert LaTeX fractions.
  output = output.replace(
    /\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g,
    (_, numerator, denominator) =>
      `[[FRACTION:${numerator}|${denominator}]]`
  );

  // Convert common plain-text fractions.
  output = output.replace(
    /\b([A-Za-z0-9]+)\s*\/\s*([A-Za-z0-9]+)\b/g,
    (match, numerator, denominator) => {
      if (match.includes("://")) return match;
      return `[[FRACTION:${numerator}|${denominator}]]`;
    }
  );

  // Powers such as x^2 and 10^{−3}.
  output = output.replace(
    /\^\{([^{}]+)\}/g,
    "^$1^"
  );

  // Subscripts such as H_2O and x_{1}.
  output = output.replace(
    /_\{([^{}]+)\}/g,
    "_$1_"
  );

  return output;
}

function renderInline(text, keyPrefix = "inline") {
  if (!text) return null;

  const parts = [];
  const pattern =
    /(\[\[FRACTION:[^|]+\|[^\]]+\]\]|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\$[^$]+\$|\^[^^]+\^|_[^_]+_)/g;

  const segments = String(text).split(pattern);

  segments.forEach((segment, index) => {
    if (!segment) return;

    const key = `${keyPrefix}-${index}`;

    if (segment.startsWith("[[FRACTION:")) {
      const match = segment.match(
        /^\[\[FRACTION:([^|]+)\|([^\]]+)\]\]$/
      );

      if (match) {
        parts.push(
          renderFraction(match[1], match[2], key)
        );
      }

      return;
    }

    if (segment.startsWith("`") && segment.endsWith("`")) {
      parts.push(
        <code className="bioverse-inline-code" key={key}>
          {segment.slice(1, -1)}
        </code>
      );
      return;
    }

    if (segment.startsWith("**") && segment.endsWith("**")) {
      parts.push(
        <strong key={key}>
          {segment.slice(2, -2)}
        </strong>
      );
      return;
    }

    if (segment.startsWith("*") && segment.endsWith("*")) {
      parts.push(
        <em key={key}>
          {segment.slice(1, -1)}
        </em>
      );
      return;
    }

    if (segment.startsWith("$") && segment.endsWith("$")) {
      parts.push(
        <span className="bioverse-math" key={key}>
          {renderInline(
            convertMath(segment.slice(1, -1), key),
            key
          )}
        </span>
      );
      return;
    }

    if (segment.startsWith("^") && segment.endsWith("^")) {
      parts.push(
        <sup key={key}>
          {segment.slice(1, -1)}
        </sup>
      );
      return;
    }

    if (segment.startsWith("_") && segment.endsWith("_")) {
      parts.push(
        <sub key={key}>
          {segment.slice(1, -1)}
        </sub>
      );
      return;
    }

    parts.push(
      <Fragment key={key}>
        {segment}
      </Fragment>
    );
  });

  return parts;
}

function renderLine(line, index) {
  const trimmed = line.trim();

  if (!trimmed) return null;

  // Markdown headings.
  const heading = trimmed.match(/^(#{1,4})\s+(.+)$/);

  if (heading) {
    const level = heading[1].length;
    const Tag = `h${level + 1}`;

    return (
      <Tag className="bioverse-ai-heading" key={index}>
        {renderInline(convertMath(heading[2]), `heading-${index}`)}
      </Tag>
    );
  }

  // Horizontal divider.
  if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
    return <hr className="bioverse-ai-divider" key={index} />;
  }

  // Unordered lists.
  const bullet = trimmed.match(/^[-*•]\s+(.+)$/);

  if (bullet) {
    return (
      <div className="bioverse-ai-list-item" key={index}>
        <span className="bioverse-ai-bullet">•</span>
        <span>
          {renderInline(
            convertMath(bullet[1]),
            `bullet-${index}`
          )}
        </span>
      </div>
    );
  }

  // Numbered lists.
  const numbered = trimmed.match(/^(\d+)[.)]\s+(.+)$/);

  if (numbered) {
    return (
      <div className="bioverse-ai-numbered-item" key={index}>
        <strong>{numbered[1]}.</strong>
        <span>
          {renderInline(
            convertMath(numbered[2]),
            `number-${index}`
          )}
        </span>
      </div>
    );
  }

  // Block quotes.
  if (trimmed.startsWith(">")) {
    return (
      <blockquote className="bioverse-ai-quote" key={index}>
        {renderInline(
          convertMath(trimmed.replace(/^>\s*/, "")),
          `quote-${index}`
        )}
      </blockquote>
    );
  }

  return (
    <p className="bioverse-ai-paragraph" key={index}>
      {renderInline(
        convertMath(trimmed),
        `paragraph-${index}`
      )}
    </p>
  );
}

export default function AIResponseRenderer({
  content,
  className = "",
}) {
  const text = cleanResponse(content);

  if (!text) return null;

  const lines = text.split("\n");
  const elements = [];

  let codeLines = [];
  let insideCode = false;
  let codeLanguage = "";
  let codeIndex = 0;

  lines.forEach((line, index) => {
    const fence = line.trim().match(/^```([\w-]*)/);

    if (fence) {
      if (!insideCode) {
        insideCode = true;
        codeLanguage = fence[1] || "text";
        codeLines = [];
      } else {
        elements.push(
          <pre
            className="bioverse-ai-code"
            key={`code-${codeIndex++}`}
          >
            <div className="bioverse-ai-code-label">
              {codeLanguage}
            </div>
            <code>{codeLines.join("\n")}</code>
          </pre>
        );

        insideCode = false;
        codeLines = [];
      }

      return;
    }

    if (insideCode) {
      codeLines.push(line);
      return;
    }

    // Basic Markdown table detection.
    if (
      line.includes("|") &&
      index + 1 < lines.length &&
      /^\s*\|?[\s:|-]+\|/.test(lines[index + 1])
    ) {
      const tableLines = [line];
      let next = index + 1;

      while (
        next < lines.length &&
        lines[next].includes("|")
      ) {
        tableLines.push(lines[next]);
        next++;
      }

      const rows = tableLines
        .filter(row => !/^\s*\|?[\s:|-]+\|?\s*$/.test(row))
        .map(row =>
          row
            .trim()
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|")
            .map(cell => cell.trim())
        );

      if (rows.length) {
        elements.push(
          <div
            className="bioverse-ai-table-wrapper"
            key={`table-${index}`}
          >
            <table className="bioverse-ai-table">
              <thead>
                <tr>
                  {rows[0].map((cell, cellIndex) => (
                    <th key={cellIndex}>
                      {renderInline(
                        convertMath(cell),
                        `th-${index}-${cellIndex}`
                      )}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {rows.slice(1).map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex}>
                        {renderInline(
                          convertMath(cell),
                          `td-${index}-${rowIndex}-${cellIndex}`
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }

      return;
    }

    elements.push(renderLine(line, index));
  });

  // Preserve code blocks that were not closed.
  if (insideCode && codeLines.length) {
    elements.push(
      <pre className="bioverse-ai-code" key="unfinished-code">
        <div className="bioverse-ai-code-label">
          {codeLanguage}
        </div>
        <code>{codeLines.join("\n")}</code>
      </pre>
    );
  }

  return (
    <div className={`bioverse-ai-response ${className}`}>
      <style>{`
        .bioverse-ai-response {
          width: 100%;
          min-width: 0;
          color: inherit;
          font-size: inherit;
          line-height: 1.8;
          overflow-wrap: anywhere;
          word-break: normal;
        }

        .bioverse-ai-response * {
          box-sizing: border-box;
        }

        .bioverse-ai-heading {
          color: var(--text-primary, #176b4c);
          font-weight: 800;
          line-height: 1.4;
          margin: 20px 0 9px;
        }

        .bioverse-ai-heading:first-child {
          margin-top: 0;
        }

        .bioverse-ai-paragraph {
          margin: 9px 0;
          line-height: 1.85;
          white-space: pre-wrap;
        }

        .bioverse-ai-list-item,
        .bioverse-ai-numbered-item {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          margin: 7px 0;
          padding-left: 3px;
          line-height: 1.8;
        }

        .bioverse-ai-bullet {
          color: #12845c;
          font-weight: 900;
          flex-shrink: 0;
        }

        .bioverse-ai-numbered-item > strong {
          color: #12845c;
          flex-shrink: 0;
        }

        .bioverse-ai-divider {
          border: 0;
          border-top: 1px solid var(--border-color, #dce8e1);
          margin: 17px 0;
        }

        .bioverse-ai-quote {
          margin: 12px 0;
          padding: 11px 15px;
          border-left: 4px solid #16835d;
          background: #edf7f0;
          border-radius: 5px;
        }

        .bioverse-inline-code {
          padding: 2px 6px;
          border-radius: 5px;
          background: #e9f0ed;
          color: #176b4c;
          font-family: monospace;
          font-size: .92em;
        }

        .bioverse-ai-code {
          width: 100%;
          overflow-x: auto;
          padding: 13px;
          margin: 13px 0;
          border-radius: 9px;
          background: #172a25;
          color: #e2f5e9;
          font-size: 12px;
          line-height: 1.7;
          white-space: pre;
        }

        .bioverse-ai-code-label {
          margin-bottom: 8px;
          color: #9dcdb1;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .bioverse-ai-code code {
          font-family: monospace;
        }

        .bioverse-ai-table-wrapper {
          width: 100%;
          overflow-x: auto;
          margin: 14px 0;
        }

        .bioverse-ai-table {
          width: 100%;
          border-collapse: collapse;
          font-size: .95em;
        }

        .bioverse-ai-table th,
        .bioverse-ai-table td {
          padding: 9px 11px;
          border: 1px solid var(--border-color, #dce8e1);
          text-align: left;
          vertical-align: top;
        }

        .bioverse-ai-table th {
          background: #edf7f0;
          color: #176b4c;
          font-weight: 800;
        }

        .bioverse-ai-math {
          display: inline-block;
          margin: 2px 1px;
          font-family: "Times New Roman", serif;
          font-size: 1.08em;
        }

        .bioverse-fraction {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          vertical-align: middle;
          margin: 0 4px;
          line-height: 1.15;
          font-family: "Times New Roman", serif;
          font-size: 1.05em;
        }

        .bioverse-fraction-top {
          padding: 0 5px 3px;
          border-bottom: 1px solid currentColor;
          text-align: center;
        }

        .bioverse-fraction-bottom {
          padding: 3px 5px 0;
          text-align: center;
        }

        .bioverse-ai-response sup,
        .bioverse-ai-response sub {
          line-height: 0;
          font-size: .75em;
        }
      `}</style>

      {elements}
    </div>
  );
}