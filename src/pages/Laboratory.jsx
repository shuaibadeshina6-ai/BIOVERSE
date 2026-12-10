import React, { useMemo, useState } from "react";

import {
  getAllVirtualExperiments,
  createExperimentSession,
  updateExperimentStep,
  saveExperimentObservation,
  saveExperimentAnswer,
  completeExperimentSession,
} from "../services/sampleIdentificationService";

const sections = [
  {
    id: "identify",
    title: "Examine & Identify",
    description: "Observe and investigate biological specimens.",
    icon: "🔬",
  },
  {
    id: "experiment",
    title: "Experiment",
    description: "Conduct guided virtual laboratory experiments.",
    icon: "🧪",
  },
  {
    id: "analysis",
    title: "Data Analysis",
    description: "Analyse measurements and interpret results.",
    icon: "📊",
  },
];

const categories = [
  "Bacteria",
  "Fungi",
  "Parasites",
  "Plants",
  "Animals",
  "Human tissues",
  "Human organs",
  "Microscopy",
  "Laboratory equipment",
];

function Panel({ title, children }) {
  return (
    <div style={styles.panel}>
      <h3 style={styles.panelTitle}>{title}</h3>
      {children}
    </div>
  );
}

function ExamineWorkspace() {
  const [category, setCategory] = useState("Bacteria");
  const [specimen, setSpecimen] = useState("");
  const [observations, setObservations] = useState("");
  const [result, setResult] = useState(null);

  const guidance = {
    Bacteria: [
      "Observe cell shape and arrangement.",
      "Record Gram-staining characteristics if available.",
      "Compare colony morphology.",
      "Consider confirmatory biochemical tests.",
    ],
    Fungi: [
      "Observe hyphae and spores.",
      "Record colony appearance.",
      "Examine reproductive structures.",
      "Compare with recognised fungal references.",
    ],
    Parasites: [
      "Observe visible morphology.",
      "Record distinguishing structures.",
      "Consider the developmental stage.",
      "Compare with recognised parasitology references.",
    ],
    Plants: [
      "Observe leaf arrangement and venation.",
      "Examine stem and flower structures.",
      "Record visible distinguishing features.",
      "Compare with botanical references.",
    ],
    Animals: [
      "Observe body symmetry.",
      "Examine appendages and segmentation.",
      "Record distinguishing structures.",
      "Compare with zoological classification references.",
    ],
    "Human tissues": [
      "Observe tissue organisation.",
      "Examine cellular arrangement.",
      "Consider staining and magnification.",
      "Compare with approved histology references.",
    ],
    "Human organs": [
      "Observe anatomical landmarks.",
      "Identify surrounding structures.",
      "Consider anatomical orientation.",
      "Compare with established anatomy references.",
    ],
    Microscopy: [
      "Record microscope type.",
      "Record magnification.",
      "Describe visible structures.",
      "Compare observations with microscopy references.",
    ],
    "Laboratory equipment": [
      "Observe equipment shape and construction.",
      "Identify visible labels.",
      "Examine measurement markings.",
      "Compare with laboratory equipment references.",
    ],
  };

  function saveObservation() {
    if (!specimen.trim() || !observations.trim()) {
      setResult({
        error: "Enter the specimen name and your observations.",
      });
      return;
    }

    setResult({
      specimen,
      category,
      observations,
      savedAt: new Date().toLocaleString(),
    });
  }

  return (
    <div style={styles.workspace}>
      <Panel title="Specimen Examination Centre">
        <p style={styles.muted}>
          Record specimen characteristics and investigate
          their possible biological classification.
        </p>

        <label style={styles.label}>Specimen category</label>

        <select
          style={styles.input}
          value={category}
          onChange={(event) => {
            setCategory(event.target.value);
            setResult(null);
          }}
        >
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <label style={styles.label}>Specimen name or label</label>

        <input
          style={styles.input}
          value={specimen}
          onChange={(event) => setSpecimen(event.target.value)}
          placeholder="e.g. Unknown bacterial specimen"
        />

        <label style={styles.label}>Your observations</label>

        <textarea
          style={styles.textarea}
          value={observations}
          onChange={(event) => setObservations(event.target.value)}
          placeholder="Describe the visible characteristics..."
        />

        <button style={styles.primaryButton} onClick={saveObservation}>
          Save Observation
        </button>

        {result && (
          <div style={styles.result}>
            {result.error ? (
              <p>{result.error}</p>
            ) : (
              <>
                <strong>Observation recorded</strong>
                <p>Specimen: {result.specimen}</p>
                <p>Category: {result.category}</p>
                <p>{result.observations}</p>
                <small>{result.savedAt}</small>
              </>
            )}
          </div>
        )}
      </Panel>

      <Panel title="Identification Guidance">
        <p style={styles.muted}>
          Recommended examination steps for {category.toLowerCase()}.
        </p>

        <ol style={styles.list}>
          {guidance[category].map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ol>

        <div style={styles.notice}>
          Identification guidance is educational. It does not
          constitute confirmed specimen identification or medical diagnosis.
        </div>
      </Panel>
    </div>
  );
}

function AnalysisWorkspace() {
  const [values, setValues] = useState("12, 15, 18, 20, 25");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const measurements = useMemo(() => {
    return values
      .split(/[\s,;]+/)
      .filter(Boolean)
      .map(Number);
  }, [values]);

  function analyse() {
    if (
      !measurements.length ||
      measurements.some((value) => !Number.isFinite(value))
    ) {
      setError("Enter valid numerical measurements.");
      setResult(null);
      return;
    }

    const sorted = [...measurements].sort((a, b) => a - b);
    const total = measurements.reduce((sum, value) => sum + value, 0);
    const mean = total / measurements.length;

    const median =
      sorted.length % 2 === 0
        ? (sorted[sorted.length / 2 - 1] +
            sorted[sorted.length / 2]) /
          2
        : sorted[Math.floor(sorted.length / 2)];

    const variance =
      measurements.reduce(
        (sum, value) => sum + (value - mean) ** 2,
        0
      ) / measurements.length;

    setResult({
      count: measurements.length,
      mean,
      median,
      minimum: sorted[0],
      maximum: sorted[sorted.length - 1],
      range: sorted[sorted.length - 1] - sorted[0],
      standardDeviation: Math.sqrt(variance),
    });

    setError("");
  }

  return (
    <div style={styles.workspace}>
      <Panel title="Experimental Data Entry">
        <p style={styles.muted}>
          Enter numerical measurements separated by commas,
          spaces or new lines.
        </p>

        <textarea
          style={styles.textarea}
          value={values}
          onChange={(event) => setValues(event.target.value)}
          placeholder="Example: 12, 15, 18, 20, 25"
        />

        <button style={styles.primaryButton} onClick={analyse}>
          Analyse Data
        </button>

        {error && <p style={styles.error}>{error}</p>}
      </Panel>

      {result && (
        <Panel title="Statistical Analysis Results">
          <div style={styles.grid}>
            {[
              ["Observations", result.count],
              ["Mean", result.mean.toFixed(3)],
              ["Median", result.median.toFixed(3)],
              ["Minimum", result.minimum],
              ["Maximum", result.maximum],
              ["Range", result.range.toFixed(3)],
              [
                "Standard deviation",
                result.standardDeviation.toFixed(3),
              ],
            ].map(([label, value]) => (
              <div key={label} style={styles.statCard}>
                <small>{label}</small>
                <h2>{value}</h2>
              </div>
            ))}
          </div>

          <div style={styles.notice}>
            Standard deviation is calculated using the population
            formula. These results are descriptive statistics,
            not an inferential statistical test.
          </div>
        </Panel>
      )}
    </div>
  );
}
function ExperimentWorkspace() {
  const experiments = getAllVirtualExperiments();

  const [selectedId, setSelectedId] = useState("");
  const [session, setSession] = useState(null);
  const [observation, setObservation] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const selectedExperiment = experiments.find(
    (item) => item.id === selectedId
  );

  function startExperiment(experiment) {
    try {
      const newSession = createExperimentSession({
        experimentId: experiment.id,
      });

      setSelectedId(experiment.id);
      setSession(newSession);
      setObservation("");
      setMessage("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  function moveStep(index) {
    try {
      setSession((current) =>
        updateExperimentStep(current, index)
      );
      setMessage("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  function recordObservation() {
    try {
      setSession((current) =>
        saveExperimentObservation(current, observation)
      );
      setObservation("");
      setMessage("Observation saved successfully.");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  function answerQuestion(questionIndex, answerIndex) {
    try {
      setSession((current) =>
        saveExperimentAnswer(
          current,
          questionIndex,
          answerIndex
        )
      );
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  function finishExperiment() {
    try {
      const completed = completeExperimentSession(session);
      setSession(completed);
      setMessage("Experiment completed. Review your assessment below.");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  if (!session || !selectedExperiment) {
    return (
      <div style={styles.workspace}>
        <Panel title="Available Virtual Experiments">
          <p style={styles.muted}>
            Select an experiment to view its objectives, materials,
            procedures and assessment.
          </p>

          <div style={styles.experimentGrid}>
            {experiments.map((experiment) => (
              <div key={experiment.id} style={styles.experimentCard}>
                <span style={styles.badge}>
                  {experiment.level}
                </span>

                <h3>{experiment.title}</h3>

                <p style={styles.muted}>
                  {experiment.category}
                </p>

                <p>
                  {experiment.durationMinutes} minutes
                </p>

                <button
                  style={styles.primaryButton}
                  onClick={() => startExperiment(experiment)}
                >
                  Open Experiment
                </button>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    );
  }

  const currentStep = selectedExperiment.procedure[
    session.currentStep
  ];

  return (
    <div style={styles.workspace}>
      <Panel title={selectedExperiment.title}>
        <div style={styles.row}>
          <span style={styles.badge}>
            {selectedExperiment.level}
          </span>

          <span style={styles.muted}>
            {selectedExperiment.durationMinutes} minutes
          </span>
        </div>

        <h4>Learning objectives</h4>

        <ul style={styles.list}>
          {selectedExperiment.objectives.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <h4>Materials</h4>

        <ul style={styles.list}>
          {selectedExperiment.materials.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <div style={styles.notice}>
          {selectedExperiment.safety.join(" ")}
        </div>

        <button
          style={styles.secondaryButton}
          onClick={() => {
            setSession(null);
            setSelectedId("");
            setError("");
            setMessage("");
          }}
        >
          Back to Experiments
        </button>
      </Panel>

      <Panel title="Experimental Procedure">
        <div style={styles.progressTrack}>
          <div
            style={{
              ...styles.progressBar,
              width: `${
                ((session.currentStep + 1) /
                  selectedExperiment.procedure.length) *
                100
              }%`,
            }}
          />
        </div>

        <p style={styles.muted}>
          Step {session.currentStep + 1} of{" "}
          {selectedExperiment.procedure.length}
        </p>

        <div style={styles.stepCard}>
          <h3>{currentStep}</h3>
        </div>

        <div style={styles.row}>
          <button
            style={styles.secondaryButton}
            disabled={session.currentStep === 0}
            onClick={() => moveStep(session.currentStep - 1)}
          >
            Previous
          </button>

          <button
            style={styles.primaryButton}
            disabled={
              session.currentStep ===
              selectedExperiment.procedure.length - 1
            }
            onClick={() => moveStep(session.currentStep + 1)}
          >
            Next Step
          </button>
        </div>
      </Panel>

      <Panel title="Laboratory Observations">
        <textarea
          style={styles.textarea}
          value={observation}
          disabled={session.status === "completed"}
          onChange={(event) => setObservation(event.target.value)}
          placeholder="Record what you observe during this step..."
        />

        <button
          style={styles.primaryButton}
          disabled={session.status === "completed"}
          onClick={recordObservation}
        >
          Save Observation
        </button>

        {session.observations.length > 0 && (
          <div style={{ marginTop: 18 }}>
            <h4>Recorded observations</h4>

            {session.observations.map((item) => (
              <div key={item.id} style={styles.observationCard}>
                <strong>Step {item.step + 1}</strong>
                <p>{item.text}</p>
                <small>{new Date(item.createdAt).toLocaleString()}</small>
              </div>
            ))}
          </div>
        )}
      </Panel>

      <Panel title="Experiment Assessment">
        {selectedExperiment.assessment.map((question, index) => (
          <div key={index} style={styles.questionCard}>
            <h4>
              {index + 1}. {question.question}
            </h4>

            {question.options.map((option, optionIndex) => {
              const selected =
                session.answers[index] === optionIndex;

              const correct =
                session.status === "completed" &&
                question.answer === optionIndex;

              return (
                <button
                  key={optionIndex}
                  disabled={session.status === "completed"}
                  onClick={() =>
                    answerQuestion(index, optionIndex)
                  }
                  style={{
                    ...styles.optionButton,
                    ...(selected ? styles.selectedOption : {}),
                    ...(correct ? styles.correctOption : {}),
                  }}
                >
                  {option}
                </button>
              );
            })}

            {session.status === "completed" && (
              <div style={styles.feedback}>
                <strong>
                  {session.answers[index] === question.answer
                    ? "Correct"
                    : "Incorrect"}
                </strong>
                <p>{question.explanation}</p>
                <p>
                  Correct answer: {question.options[question.answer]}
                </p>
              </div>
            )}
          </div>
        ))}

        {session.status !== "completed" ? (
          <button
            style={styles.primaryButton}
            onClick={finishExperiment}
          >
            Complete Experiment
          </button>
        ) : (
          <div style={styles.result}>
            <h3>Experiment completed</h3>
            <h2>{session.assessment.score}%</h2>
            <p>
              Correct answers:{" "}
              {session.assessment.correctAnswers} /{" "}
              {session.assessment.totalQuestions}
            </p>
            <p>
              Answered questions:{" "}
              {session.assessment.answeredQuestions}
            </p>
          </div>
        )}
      </Panel>

      {message && <p style={styles.success}>{message}</p>}
      {error && <p style={styles.error}>{error}</p>}
    </div>
  );
}

export default function Laboratory() {
  const [activeSection, setActiveSection] = useState("identify");

  const active = sections.find(
    (section) => section.id === activeSection
  );

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <div>
          <span style={styles.eyebrow}>BIOVERSE SCIENCE TOOLS</span>
          <h1>Virtual Laboratory</h1>
          <p style={styles.muted}>
            Explore specimens, conduct experiments and analyse data.
          </p>
        </div>
      </header>

      <div style={styles.sectionGrid}>
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            style={{
              ...styles.sectionCard,
              ...(activeSection === section.id
                ? styles.activeSection
                : {}),
            }}
          >
            <span style={styles.sectionIcon}>{section.icon}</span>
            <strong>{section.title}</strong>
            <small>{section.description}</small>
          </button>
        ))}
      </div>

      <div style={styles.activeHeading}>
        <span>{active.icon}</span>
        <div>
          <h2>{active.title}</h2>
          <p>{active.description}</p>
        </div>
      </div>

      {activeSection === "identify" && <ExamineWorkspace />}
      {activeSection === "experiment" && <ExperimentWorkspace />}
      {activeSection === "analysis" && <AnalysisWorkspace />}
    </main>
  );
}

const styles = {
  page: {
    width: "100%",
    maxWidth: 1200,
    margin: "0 auto",
    padding: "24px 16px 50px",
    color: "#183b35",
    boxSizing: "border-box",
  },
  header: {
    marginBottom: 24,
  },
  eyebrow: {
    color: "#16866e",
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: 1.5,
  },
  sectionGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: 12,
    marginBottom: 30,
  },
  sectionCard: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 9,
    padding: 18,
    minHeight: 145,
    border: "1px solid #dce9e5",
    borderRadius: 14,
    background: "#ffffff",
    color: "#183b35",
    textAlign: "left",
    cursor: "pointer",
  },
  activeSection: {
    border: "2px solid #159777",
    background: "#effaf6",
  },
  sectionIcon: {
    fontSize: 27,
  },
  activeHeading: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    marginBottom: 20,
  },
  workspace: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 18,
  },
  panel: {
    minWidth: 0,
    padding: 20,
    border: "1px solid #e0ebe7",
    borderRadius: 16,
    background: "#ffffff",
    boxShadow: "0 4px 16px rgba(20, 70, 55, 0.04)",
  },
  panelTitle: {
    marginTop: 0,
    marginBottom: 14,
    color: "#145c4c",
  },
  muted: {
    color: "#71847e",
    lineHeight: 1.6,
  },
  label: {
    display: "block",
    marginTop: 14,
    marginBottom: 7,
    fontWeight: 700,
    fontSize: 13,
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: 12,
    border: "1px solid #d5e3de",
    borderRadius: 9,
    background: "#fff",
    fontSize: 14,
  },
  textarea: {
    width: "100%",
    minHeight: 110,
    boxSizing: "border-box",
    padding: 12,
    border: "1px solid #d5e3de",
    borderRadius: 9,
    resize: "vertical",
    fontFamily: "inherit",
    fontSize: 14,
    lineHeight: 1.6,
  },
  primaryButton: {
    marginTop: 12,
    padding: "11px 16px",
    border: "none",
    borderRadius: 9,
    background: "#13866b",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },
  secondaryButton: {
    marginTop: 12,
    padding: "10px 15px",
    border: "1px solid #cbded6",
    borderRadius: 9,
    background: "#f5faf8",
    color: "#185d4d",
    fontWeight: 700,
    cursor: "pointer",
  },
  list: {
    paddingLeft: 22,
    lineHeight: 1.9,
  },
  notice: {
    marginTop: 16,
    padding: 13,
    borderRadius: 9,
    background: "#fff8e8",
    color: "#775b20",
    fontSize: 13,
    lineHeight: 1.6,
  },
  result: {
    marginTop: 16,
    padding: 15,
    borderRadius: 10,
    background: "#effaf5",
    border: "1px solid #cdeadd",
    lineHeight: 1.6,
  },
  error: {
    color: "#b42318",
    fontWeight: 600,
  },
  success: {
    color: "#13866b",
    fontWeight: 700,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
    gap: 10,
  },
  statCard: {
    padding: 13,
    borderRadius: 10,
    background: "#f1f8f5",
    overflowWrap: "anywhere",
  },
  experimentGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
    gap: 14,
  },
  experimentCard: {
    padding: 16,
    border: "1px solid #e0ebe7",
    borderRadius: 12,
    background: "#fbfefd",
  },
  badge: {
    display: "inline-block",
    padding: "5px 9px",
    borderRadius: 20,
    background: "#e4f5ee",
    color: "#14745c",
    fontSize: 11,
    fontWeight: 800,
    textTransform: "capitalize",
  },
  row: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 12,
  },
  progressTrack: {
    height: 8,
    borderRadius: 10,
    background: "#e4eee9",
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: 10,
    background: "#159777",
    transition: "width 0.2s ease",
  },
  stepCard: {
    margin: "18px 0",
    padding: 18,
    borderRadius: 12,
    background: "#eff8f4",
    lineHeight: 1.7,
  },
  observationCard: {
    marginTop: 10,
    padding: 12,
    borderRadius: 9,
    background: "#f5f9f7",
    lineHeight: 1.5,
  },
  questionCard: {
    marginBottom: 20,
    paddingBottom: 16,
    borderBottom: "1px solid #e5eeea",
  },
  optionButton: {
    display: "block",
    width: "100%",
    marginTop: 8,
    padding: 11,
    border: "1px solid #dce8e3",
    borderRadius: 8,
    background: "#fff",
    color: "#24483f",
    textAlign: "left",
    cursor: "pointer",
  },
  selectedOption: {
    border: "2px solid #159777",
    background: "#effaf6",
  },
  correctOption: {
    border: "2px solid #159777",
    background: "#e4f8ed",
  },
  feedback: {
    marginTop: 10,
    padding: 12,
    borderRadius: 8,
    background: "#f0f8f4",
    fontSize: 13,
    lineHeight: 1.6,
  },
};