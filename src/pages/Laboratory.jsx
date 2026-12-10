import React, { useState } from "react";

const experiments = [
  {
    id: "microscope",
    title: "Introduction to Light Microscopy",
    category: "Microbiology",
    level: "Beginner",
    duration: "20 minutes",
    objectives: [
      "Identify the major parts of a light microscope.",
      "Understand total magnification.",
      "Practise basic focusing concepts.",
    ],
    procedure: [
      "Identify the eyepiece, objective lenses, stage and light source.",
      "Select an objective lens.",
      "Calculate total magnification.",
      "Observe the specimen using virtual viewing controls.",
      "Record visible structures.",
    ],
    questions: [
      {
        question: "Which component holds the objective lenses?",
        options: ["Revolving nosepiece", "Eyepiece", "Stage", "Condenser"],
        answer: 0,
        explanation: "The revolving nosepiece holds the objective lenses.",
      },
      {
        question: "How is total magnification calculated?",
        options: [
          "Eyepiece + objective",
          "Eyepiece × objective",
          "Objective ÷ eyepiece",
          "Eyepiece − objective",
        ],
        answer: 1,
        explanation: "Multiply eyepiece magnification by objective magnification.",
      },
    ],
  },
  {
    id: "gram-staining",
    title: "Understanding Gram Staining",
    category: "Microbiology",
    level: "Intermediate",
    duration: "25 minutes",
    objectives: [
      "Understand differential staining.",
      "Distinguish Gram-positive and Gram-negative outcomes.",
      "Explain the role of the bacterial cell wall.",
    ],
    procedure: [
      "Review the principle of differential staining.",
      "Study the role of each staining reagent.",
      "Examine simulated Gram-positive and Gram-negative images.",
      "Compare the staining characteristics.",
      "Record the differences.",
    ],
    questions: [
      {
        question: "Which colour is commonly associated with Gram-positive bacteria?",
        options: ["Pink", "Purple", "Green", "Yellow"],
        answer: 1,
        explanation: "Gram-positive bacteria typically retain the crystal violet-iodine complex.",
      },
      {
        question: "Which structure contributes to Gram-staining differences?",
        options: ["Ribosome", "Cell wall", "Flagellum", "Nucleoid"],
        answer: 1,
        explanation: "Cell-wall structure contributes to staining behaviour.",
      },
    ],
  },
  {
    id: "osmosis",
    title: "Investigating Osmosis",
    category: "Cell Biology",
    level: "Beginner",
    duration: "20 minutes",
    objectives: [
      "Explain osmosis.",
      "Compare hypotonic, isotonic and hypertonic conditions.",
      "Predict water movement across a membrane.",
    ],
    procedure: [
      "Review selectively permeable membranes.",
      "Select a surrounding solution concentration.",
      "Observe the predicted direction of water movement.",
      "Compare different solution conditions.",
      "Record the changes.",
    ],
    questions: [
      {
        question: "Osmosis involves the movement of:",
        options: [
          "Water across a selectively permeable membrane",
          "Proteins through a cell wall",
          "Ribosomes between cells",
          "DNA through a membrane",
        ],
        answer: 0,
        explanation: "Osmosis is the net movement of water across a selectively permeable membrane.",
      },
      {
        question: "What happens to an animal cell in a strongly hypertonic solution?",
        options: ["It swells", "It shrinks", "It divides", "It becomes a plant cell"],
        answer: 1,
        explanation: "Water moves out of the cell, causing it to shrink.",
      },
    ],
  },
  {
    id: "enzyme",
    title: "Investigating Enzyme Activity",
    category: "Biochemistry",
    level: "Intermediate",
    duration: "25 minutes",
    objectives: [
      "Explain enzyme-substrate interactions.",
      "Understand temperature effects on enzyme activity.",
      "Interpret simple enzyme activity data.",
    ],
    procedure: [
      "Review enzyme structure and function.",
      "Select a temperature.",
      "Observe the predicted change in enzyme activity.",
      "Repeat using different temperatures.",
      "Compare and interpret the results.",
    ],
    questions: [
      {
        question: "What is the primary role of an enzyme?",
        options: [
          "Increase activation energy",
          "Lower activation energy",
          "Destroy substrates",
          "Stop chemical reactions",
        ],
        answer: 1,
        explanation: "Enzymes lower activation energy and increase reaction rate.",
      },
      {
        question: "What can extreme temperatures do to an enzyme?",
        options: [
          "Make it immortal",
          "Denature its structure",
          "Turn it into DNA",
          "Create new cells",
        ],
        answer: 1,
        explanation: "Extreme temperatures can disrupt an enzyme's structure and function.",
      },
    ],
  },
];

const styles = {
  page: {
    color: "#20372f",
    width: "100%",
    fontFamily: "inherit",
  },
  muted: {
    color: "#718078",
    lineHeight: 1.6,
  },
  card: {
    background: "#ffffff",
    border: "1px solid #e0eae4",
    borderRadius: "14px",
    padding: "20px",
    marginBottom: "16px",
  },
  button: {
    border: "none",
    borderRadius: "9px",
    padding: "12px 16px",
    background: "#176b50",
    color: "#ffffff",
    fontWeight: 700,
    cursor: "pointer",
  },
  secondary: {
    border: "1px solid #cbded3",
    borderRadius: "9px",
    padding: "11px 15px",
    background: "#ffffff",
    color: "#176b50",
    fontWeight: 700,
    cursor: "pointer",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px",
    border: "1px solid #cbded3",
    borderRadius: "8px",
    margin: "8px 0 14px",
    fontSize: "14px",
  },
};

function Button({ children, onClick, secondary = false, disabled = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={{
        ...(secondary ? styles.secondary : styles.button),
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
        marginRight: "8px",
        marginTop: "8px",
      }}
    >
      {children}
    </button>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <label style={{ display: "block", fontWeight: 700, marginTop: "12px" }}>
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        style={styles.input}
      />
    </label>
  );
}

function saveLocal(key, record) {
  const existing = JSON.parse(localStorage.getItem(key) || "[]");
  localStorage.setItem(key, JSON.stringify([record, ...existing]));
}

function ExamineWorkspace() {
  const [category, setCategory] = useState("Bacteria");
  const [specimen, setSpecimen] = useState("");
  const [observations, setObservations] = useState("");
  const [saved, setSaved] = useState(false);

  const guidance = {
    Bacteria: [
      "Observe cell shape and arrangement.",
      "Consider Gram-staining characteristics.",
      "Record colony morphology.",
      "Use confirmatory laboratory methods.",
    ],
    Fungi: [
      "Observe hyphae and spores.",
      "Record colony appearance.",
      "Compare microscopic structures.",
    ],
    Plants: [
      "Observe leaf arrangement and venation.",
      "Record flower and stem characteristics.",
      "Compare with botanical references.",
    ],
    Animals: [
      "Observe body symmetry and structure.",
      "Record appendages and segmentation.",
      "Compare with zoological references.",
    ],
    Tissues: [
      "Observe tissue organisation.",
      "Consider staining and magnification.",
      "Compare with histology references.",
    ],
    Other: [
      "Describe the visible specimen.",
      "Record distinguishing characteristics.",
      "Compare with reliable scientific references.",
    ],
  };

  function saveObservation() {
    if (!specimen.trim() || !observations.trim()) return;

    try {
      saveLocal("bioverse_lab_observations", {
        category,
        specimen,
        observations,
        date: new Date().toISOString(),
      });
      setSaved(true);
    } catch {
      alert("Could not save this observation on this device.");
    }
  }

  return (
    <div style={styles.card}>
      <h2>Examine & Identify</h2>
      <p style={styles.muted}>
        Examine specimens, record visible characteristics and organise
        scientific observations. This is an educational guidance workspace,
        not automated image identification.
      </p>

      <label style={{ display: "block", fontWeight: 700 }}>
        Specimen category
        <select
          value={category}
          onChange={(event) => {
            setCategory(event.target.value);
            setSaved(false);
          }}
          style={styles.input}
        >
          {Object.keys(guidance).map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>

      <Field
        label="Specimen name or label"
        value={specimen}
        onChange={(value) => {
          setSpecimen(value);
          setSaved(false);
        }}
        placeholder="e.g. Onion epidermal cells"
      />

      <h3>Observation guidance</h3>
      <ul>
        {guidance[category].map((item) => (
          <li key={item} style={{ marginBottom: "8px" }}>{item}</li>
        ))}
      </ul>

      <label style={{ display: "block", fontWeight: 700 }}>
        Your observations
        <textarea
          value={observations}
          onChange={(event) => {
            setObservations(event.target.value);
            setSaved(false);
          }}
          placeholder="Describe the specimen's visible features..."
          rows={5}
          style={{ ...styles.input, resize: "vertical" }}
        />
      </label>

      <Button
        onClick={saveObservation}
        disabled={!specimen.trim() || !observations.trim()}
      >
        Save Observation
      </Button>

      {saved && (
        <p style={{ color: "#176b50", fontWeight: 700 }}>
          Observation saved on this device.
        </p>
      )}
    </div>
  );
}function MixPrepareWorkspace() {
  const [mixtureName, setMixtureName] = useState("");
  const [component, setComponent] = useState("");
  const [volume, setVolume] = useState("");
  const [components, setComponents] = useState([]);
  const [saved, setSaved] = useState(false);

  const totalVolume = components.reduce(
    (total, item) => total + item.volume,
    0
  );

  function addComponent() {
    const amount = Number(volume);

    if (!component.trim() || !Number.isFinite(amount) || amount <= 0) {
      alert("Enter a component name and a valid positive volume.");
      return;
    }

    setComponents((previous) => [
      ...previous,
      {
        id: `${Date.now()}-${previous.length}`,
        name: component.trim(),
        volume: amount,
      },
    ]);

    setComponent("");
    setVolume("");
    setSaved(false);
  }

  function removeComponent(id) {
    setComponents((previous) => previous.filter((item) => item.id !== id));
    setSaved(false);
  }

  function saveMixture() {
    if (!mixtureName.trim() || components.length === 0) return;

    try {
      saveLocal("bioverse_lab_mixtures", {
        name: mixtureName,
        components,
        totalVolume,
        date: new Date().toISOString(),
      });
      setSaved(true);
    } catch {
      alert("Could not save this preparation.");
    }
  }

  function resetMixture() {
    setMixtureName("");
    setComponent("");
    setVolume("");
    setComponents([]);
    setSaved(false);
  }

  return (
    <div style={styles.card}>
      <h2>Mix & Prepare</h2>
      <p style={styles.muted}>
        Build a virtual preparation record by adding components and their
        volumes. This workspace records your plan; it does not operate
        physical laboratory equipment.
      </p>

      <Field
        label="Preparation name"
        value={mixtureName}
        onChange={setMixtureName}
        placeholder="e.g. Prepared saline solution"
      />

      <Field
        label="Component name"
        value={component}
        onChange={setComponent}
        placeholder="e.g. Distilled water"
      />

      <Field
        label="Volume (mL)"
        type="number"
        value={volume}
        onChange={setVolume}
        placeholder="Enter volume"
      />

      <Button onClick={addComponent}>Add Component</Button>

      <h3>Preparation components</h3>

      {components.length === 0 ? (
        <p style={styles.muted}>No components added yet.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th align="left">Component</th>
                <th align="left">Volume (mL)</th>
                <th align="left">Action</th>
              </tr>
            </thead>
            <tbody>
              {components.map((item) => (
                <tr key={item.id}>
                  <td style={{ padding: "10px 4px" }}>{item.name}</td>
                  <td>{item.volume}</td>
                  <td>
                    <Button
                      secondary
                      onClick={() => removeComponent(item.id)}
                    >
                      Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div style={{ marginTop: "18px", padding: "14px", background: "#eef7f1", borderRadius: "10px" }}>
        <strong>Total preparation volume: </strong>
        {totalVolume.toFixed(2)} mL
      </div>

      <Button
        onClick={saveMixture}
        disabled={!mixtureName.trim() || components.length === 0}
      >
        Save Preparation
      </Button>

      <Button secondary onClick={resetMixture}>
        Reset Preparation
      </Button>

      {saved && (
        <p style={{ color: "#176b50", fontWeight: 700 }}>
          Preparation saved on this device.
        </p>
      )}
    </div>
  );
}

function ExperimentWorkspace() {
  const [selected, setSelected] = useState(null);
  const [step, setStep] = useState(0);
  const [observation, setObservation] = useState("");
  const [observations, setObservations] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  function startExperiment(experiment) {
    setSelected(experiment);
    setStep(0);
    setObservation("");
    setObservations([]);
    setAnswers({});
    setResult(null);
  }

  function recordObservation() {
    if (!observation.trim()) return;

    setObservations((previous) => [
      ...previous,
      { step: step + 1, text: observation.trim() },
    ]);

    setObservation("");
  }

  function submitAssessment() {
    const correct = selected.questions.filter(
      (question, index) => answers[index] === question.answer
    ).length;

    setResult({
      correct,
      total: selected.questions.length,
      score: Math.round((correct / selected.questions.length) * 100),
    });
  }

  if (!selected) {
    return (
      <div style={styles.card}>
        <h2>Experiment Workspace</h2>
        <p style={styles.muted}>
          Select an experiment to begin its objectives, procedure,
          observations and assessment.
        </p>

        {experiments.map((experiment) => (
          <div
            key={experiment.id}
            style={{
              border: "1px solid #e0eae4",
              borderRadius: "10px",
              padding: "15px",
              marginTop: "12px",
            }}
          >
            <h3>{experiment.title}</h3>
            <p style={styles.muted}>
              {experiment.category} · {experiment.level} · {experiment.duration}
            </p>
            <Button onClick={() => startExperiment(experiment)}>
              Start Experiment
            </Button>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={styles.card}>
      <Button secondary onClick={() => setSelected(null)}>
        Back to Experiments
      </Button>

      <h2>{selected.title}</h2>

      <h3>Learning objectives</h3>
      <ul>
        {selected.objectives.map((item) => <li key={item}>{item}</li>)}
      </ul>

      <h3>Experimental procedure</h3>

      <div style={{ background: "#eef7f1", padding: "16px", borderRadius: "10px" }}>
        <p style={{ fontWeight: 700 }}>
          Step {step + 1} of {selected.procedure.length}
        </p>
        <p>{selected.procedure[step]}</p>
      </div>

      <Button
        secondary
        disabled={step === 0}
        onClick={() => setStep((previous) => previous - 1)}
      >
        Previous Step
      </Button>

      <Button
        disabled={step === selected.procedure.length - 1}
        onClick={() => setStep((previous) => previous + 1)}
      >
        Next Step
      </Button>

      <h3>Record experimental observation</h3>

      <textarea
        value={observation}
        onChange={(event) => setObservation(event.target.value)}
        rows={4}
        placeholder="Write what you observed during this step..."
        style={{ ...styles.input, resize: "vertical" }}
      />

      <Button onClick={recordObservation} disabled={!observation.trim()}>
        Save Observation
      </Button>

      {observations.length > 0 && (
        <>
          <h3>Observation notebook</h3>
          {observations.map((item, index) => (
            <div key={index} style={{ padding: "10px", borderBottom: "1px solid #e0eae4" }}>
              <strong>Step {item.step}</strong>
              <p>{item.text}</p>
            </div>
          ))}
        </>
      )}

      <h3>Experiment assessment</h3>

      {selected.questions.map((question, index) => (
        <div key={index} style={{ marginBottom: "20px" }}>
          <strong>{index + 1}. {question.question}</strong>

          {question.options.map((option, optionIndex) => (
            <label
              key={optionIndex}
              style={{ display: "block", margin: "10px 0" }}
            >
              <input
                type="radio"
                name={`question-${selected.id}-${index}`}
                checked={answers[index] === optionIndex}
                onChange={() =>
                  setAnswers((previous) => ({
                    ...previous,
                    [index]: optionIndex,
                  }))
                }
              />{" "}
              {option}
            </label>
          ))}
        </div>
      ))}

      <Button
        onClick={submitAssessment}
        disabled={Object.keys(answers).length !== selected.questions.length}
      >
        Submit Assessment
      </Button>

      {result && (
        <div style={{ ...styles.card, background: "#eef7f1", marginTop: "18px" }}>
          <h3>Assessment Result</h3>
          <p>Correct answers: {result.correct}/{result.total}</p>
          <p>Score: {result.score}%</p>

          {selected.questions.map((question, index) => (
            <div key={index}>
              <p>
                <strong>{answers[index] === question.answer ? "Correct" : "Incorrect"}:</strong>{" "}
                {question.explanation}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function DataAnalysisWorkspace() {
  const [rawData, setRawData] = useState("12, 15, 18, 20, 25");
  const [result, setResult] = useState(null);

  function analyseData() {
    const values = rawData
      .split(/[\s,;]+/)
      .filter(Boolean)
      .map(Number);

    if (
      values.length < 2 ||
      values.some((value) => !Number.isFinite(value))
    ) {
      alert("Enter at least two valid numerical values separated by commas.");
      return;
    }

    const sorted = [...values].sort((a, b) => a - b);
    const count = values.length;
    const sum = values.reduce((total, value) => total + value, 0);
    const mean = sum / count;

    const median =
      count % 2 === 0
        ? (sorted[count / 2 - 1] + sorted[count / 2]) / 2
        : sorted[Math.floor(count / 2)];

    const variance =
      values.reduce((total, value) => total + (value - mean) ** 2, 0) / count;

    setResult({
      count,
      sum,
      mean,
      median,
      minimum: sorted[0],
      maximum: sorted[count - 1],
      range: sorted[count - 1] - sorted[0],
      standardDeviation: Math.sqrt(variance),
    });
  }

  return (
    <div style={styles.card}>
      <h2>Data Analysis Workspace</h2>

      <p style={styles.muted}>
        Enter experimental numerical observations to calculate descriptive
        statistics. Standard deviation here is the population standard deviation.
      </p>

      <label style={{ display: "block", fontWeight: 700 }}>
        Experimental data
        <textarea
          rows={5}
          value={rawData}
          onChange={(event) => {
            setRawData(event.target.value);
            setResult(null);
          }}
          placeholder="Enter values separated by commas..."
          style={{ ...styles.input, resize: "vertical" }}
        />
      </label>

      <Button onClick={analyseData}>Analyse Data</Button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>Analysis Results</h3>

          {[
            ["Number of observations", result.count],
            ["Sum", result.sum.toFixed(4)],
            ["Mean", result.mean.toFixed(4)],
            ["Median", result.median.toFixed(4)],
            ["Minimum", result.minimum],
            ["Maximum", result.maximum],
            ["Range", result.range.toFixed(4)],
            ["Population standard deviation", result.standardDeviation.toFixed(4)],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "12px",
                padding: "12px 5px",
                borderBottom: "1px solid #e0eae4",
              }}
            >
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}

          <p style={styles.muted}>
            These are descriptive statistics. They do not establish
            statistical significance or prove a scientific hypothesis.
          </p>
        </div>
      )}
    </div>
  );
}

export default function Laboratory() {
  const [activeTab, setActiveTab] = useState("Examine & Identify");

  const workspaces = {
    "Examine & Identify": <ExamineWorkspace />,
    "Mix & Prepare": <MixPrepareWorkspace />,
    Experiment: <ExperimentWorkspace />,
    "Data Analysis": <DataAnalysisWorkspace />,
  };

  return (
    <div style={styles.page}>
      <div>
        <h1 style={{ fontSize: "28px", fontWeight: 800 }}>
          Virtual Laboratory
        </h1>

        <p style={styles.muted}>
          Explore scientific procedures, prepare virtual mixtures,
          conduct guided experiments and analyse experimental data.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "9px",
          margin: "24px 0",
        }}
      >
        {Object.keys(workspaces).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            style={{
              ...(activeTab === tab ? styles.button : styles.secondary),
              margin: 0,
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div>
        {workspaces[activeTab]}
      </div>
    </div>
  );
}