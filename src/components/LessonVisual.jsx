import React from "react";

const getText = (value, fallback = "") =>
  typeof value === "string" ? value : fallback;

function VisualImage({ visual }) {
  return (
    <figure className="lesson-visual-image">
      <img
        src={visual.imageUrl}
        alt={visual.alt || visual.title || "Scientific illustration"}
        loading="lazy"
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />
      {visual.caption && (
        <figcaption>{visual.caption}</figcaption>
      )}
    </figure>
  );
}

function FlowDiagram({ visual }) {
  const steps = Array.isArray(visual.steps)
    ? visual.steps
    : [];

  return (
    <div className="lesson-flow">
      {steps.map((step, index) => (
        <React.Fragment key={index}>
          <article className="lesson-flow-step">
            <span className="lesson-flow-number">
              {index + 1}
            </span>

            <strong>
              {getText(step.title, `Step ${index + 1}`)}
            </strong>

            {step.description && (
              <p>{step.description}</p>
            )}
          </article>

          {index < steps.length - 1 && (
            <div className="lesson-flow-arrow" aria-hidden="true">
              ↓
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

function CycleDiagram({ visual }) {
  const steps = Array.isArray(visual.steps)
    ? visual.steps
    : [];

  return (
    <div className="lesson-cycle">
      {steps.map((step, index) => (
        <article
          className="lesson-cycle-step"
          key={index}
        >
          <span>{index + 1}</span>
          <strong>
            {getText(step.title, `Stage ${index + 1}`)}
          </strong>
          {step.description && (
            <p>{step.description}</p>
          )}
        </article>
      ))}

      <p className="lesson-cycle-note">
        ↻ This process repeats as part of the biological cycle.
      </p>
    </div>
  );
}

function LabelledDiagram({ visual }) {
  const parts = Array.isArray(visual.parts)
    ? visual.parts
    : [];

  return (
    <div className="lesson-labelled">
      {visual.imageUrl && (
        <VisualImage visual={visual} />
      )}

      <div className="lesson-labelled-parts">
        {parts.map((part, index) => (
          <article key={index}>
            <span>{index + 1}</span>

            <div>
              <strong>
                {getText(part.label, `Structure ${index + 1}`)}
              </strong>

              <p>
                {part.description || ""}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function ComparisonDiagram({ visual }) {
  const items = Array.isArray(visual.items)
    ? visual.items
    : [];

  return (
    <div className="lesson-comparison">
      {items.map((item, index) => (
        <article key={index}>
          <h4>{item.title || `Category ${index + 1}`}</h4>

          <ul>
            {(Array.isArray(item.features)
              ? item.features
              : []
            ).map((feature, featureIndex) => (
              <li key={featureIndex}>{feature}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

function ScientificVisual({ visual }) {
  if (!visual || typeof visual !== "object") {
    return null;
  }

  const type = visual.type || "labelled";

  switch (type) {
    case "image":
      return visual.imageUrl
        ? <VisualImage visual={visual} />
        : null;

    case "flowchart":
      return <FlowDiagram visual={visual} />;

    case "cycle":
      return <CycleDiagram visual={visual} />;

    case "labelled":
    case "diagram":
      return <LabelledDiagram visual={visual} />;

    case "comparison":
      return <ComparisonDiagram visual={visual} />;

    default:
      return null;
  }
}

export default function LessonVisual({ visuals }) {
  if (!Array.isArray(visuals) || visuals.length === 0) {
    return null;
  }

  const validVisuals = visuals.filter(
    (visual) =>
      visual &&
      typeof visual === "object" &&
      typeof visual.title === "string"
  );

  if (validVisuals.length === 0) {
    return null;
  }

  return (
    <div className="lesson-visual-gallery">
      <div className="lesson-visual-heading">
        <span>🔬</span>
        <div>
          <h3>Scientific Visual Learning</h3>
          <p>
            Explore diagrams, biological structures
            and scientific processes.
          </p>
        </div>
      </div>

      {validVisuals.map((visual, index) => (
        <section
          className="lesson-visual-card"
          key={visual.id || index}
        >
          <h4>{visual.title}</h4>

          {visual.description && (
            <p className="lesson-visual-description">
              {visual.description}
            </p>
          )}

          <ScientificVisual visual={visual} />

          {visual.explanation && (
            <div className="lesson-visual-explanation">
              <strong>Understanding the visual</strong>
              <p>{visual.explanation}</p>
            </div>
          )}

          {visual.source && (
            <small className="lesson-visual-source">
              Source: {visual.source}
            </small>
          )}
        </section>
      ))}
    </div>
  );
}