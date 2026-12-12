import React, { useState } from "react";

import {
  askVirtualLabAI,
  explainVirtualExperiment,
  analyseVirtualLabResults,
  interpretVirtualLabObservations,
  troubleshootVirtualExperiment,
  checkVirtualLabSafety,
  generateVirtualLabReport,
} from "../data/virtualLabAI.js";

import AIResponseRenderer from "./AIResponseRenderer.jsx";

import {
  Bot,
  Send,
  Sparkles,
  ShieldCheck,
  FileText,
  FlaskConical,
  Lightbulb,
  Microscope,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

const tasks = [
  {
    id: "explain",
    label: "Explain Experiment",
    icon: Lightbulb,
  },
  {
    id: "analyse",
    label: "Analyse Results",
    icon: FlaskConical,
  },
  {
    id: "interpret",
    label: "Interpret Observations",
    icon: Microscope,
  },
  {
    id: "troubleshoot",
    label: "Troubleshoot",
    icon: AlertCircle,
  },
  {
    id: "safety",
    label: "Laboratory Safety",
    icon: ShieldCheck,
  },
  {
    id: "report",
    label: "Generate Report",
    icon: FileText,
  },
];

export default function VirtualLabAIAssistant({
  experiment,
  inputs = {},
  result = null,
}) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTask, setActiveTask] = useState("assistant");
  const [notes, setNotes] = useState("");

  const observations = result?.observations || [];

  const context = {
    experiment,
    inputs,
    result,
    observations,
    notes,
  };

  const runTask = async (task) => {
    if (!experiment || loading) return;

    setLoading(true);
    setError("");
    setAnswer(null);
    setActiveTask(task);

    try {
      let response;

      switch (task) {
        case "explain":
          response = await explainVirtualExperiment(
            experiment,
            inputs
          );
          break;

        case "analyse":
          if (!result?.success) {
            throw new Error(
              "Run a successful simulation before requesting result analysis."
            );
          }

          response = await analyseVirtualLabResults(
            experiment,
            result,
            observations
          );
          break;

        case "interpret":
          if (!observations.length) {
            throw new Error(
              "This experiment has no generated observations to interpret yet."
            );
          }

          response = await interpretVirtualLabObservations(
            experiment,
            observations
          );
          break;

        case "troubleshoot":
          response = await troubleshootVirtualExperiment(
            experiment,
            question.trim() ||
              "Identify possible experimental problems and explain how to investigate them.",
            inputs,
            result
          );
          break;

        case "safety":
          response = await checkVirtualLabSafety(
            experiment,
            question.trim()
          );
          break;

        case "report":
          if (!result?.success) {
            throw new Error(
              "Run a successful simulation before generating a laboratory report."
            );
          }

          response = await generateVirtualLabReport(
            experiment,
            result,
            observations,
            [],
            notes
          );
          break;

        default:
          response = await askVirtualLabAI(
            question.trim(),
            context
          );
      }

      setAnswer(response);
    } catch (err) {
      setError(
        err.message ||
          "The Virtual Lab AI could not complete this request."
      );
    } finally {
      setLoading(false);
    }
  };

  const styles = `
    .vl-ai {
      margin-top: 22px;
      padding: 20px;
      border: 1px solid #dcebe1;
      border-radius: 15px;
      background: white;
      color: #173b32;
    }

    .vl-ai-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 15px;
    }

    .vl-ai-icon {
      width: 43px;
      height: 43px;
      border-radius: 12px;
      background: #e6f5eb;
      color: #16835d;
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }

    .vl-ai-header h3 {
      margin: 0 0 5px;
      font-size: 15px;
    }

    .vl-ai-header p {
      margin: 0;
      font-size: 11px;
      color: #809287;
    }

    .vl-ai-task-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(135px, 1fr));
      gap: 9px;
      margin: 17px 0;
    }

    .vl-ai-task {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 11px;
      border: 1px solid #e0ebe4;
      border-radius: 9px;
      background: #fbfdfb;
      color: #527362;
      font-size: 10px;
      font-weight: 800;
      cursor: pointer;
      text-align: left;
    }

    .vl-ai-task:hover,
    .vl-ai-task.active {
      background: #eaf6ee;
      border-color: #16835d;
      color: #126b4b;
    }

    .vl-ai-input {
      width: 100%;
      box-sizing: border-box;
      min-height: 85px;
      padding: 12px;
      border: 1px solid #dce8e1;
      border-radius: 10px;
      resize: vertical;
      font: inherit;
      font-size: 12px;
      outline: none;
      color: #173b32;
      background: white;
    }

    .vl-ai-input:focus {
      border-color: #16835d;
    }

    .vl-ai-label {
      display: block;
      margin: 13px 0 7px;
      font-size: 11px;
      font-weight: 800;
      color: #557064;
    }

    .vl-ai-send {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      padding: 13px;
      margin-top: 12px;
      border: none;
      border-radius: 9px;
      background: #16835d;
      color: white;
      font-size: 11px;
      font-weight: 800;
      cursor: pointer;
    }

    .vl-ai-send:disabled {
      opacity: .6;
      cursor: not-allowed;
    }

    .vl-ai-answer {
      margin-top: 17px;
      padding: 17px;
      border: 1px solid #d6eadd;
      border-radius: 12px;
      background: #f0f8f2;
      font-size: 12px;
      line-height: 1.9;
      color: #355b46;
      overflow-wrap: anywhere;
    }

    .vl-ai-answer h4 {
      margin: 0 0 10px;
      color: #176b49;
      font-size: 13px;
    }

    .vl-ai-error {
      margin-top: 13px;
      padding: 12px;
      background: #fff1ed;
      border: 1px solid #f0d7ce;
      color: #a34a34;
      border-radius: 9px;
      font-size: 11px;
      line-height: 1.7;
    }

    .vl-ai-notice {
      margin-top: 12px;
      padding: 11px;
      border-radius: 9px;
      background: #fff8e9;
      color: #80652f;
      font-size: 10px;
      line-height: 1.7;
    }

    .vl-ai-meta {
      margin-top: 10px;
      color: #809287;
      font-size: 9px;
    }

    @media(max-width: 500px) {
      .vl-ai {
        padding: 14px;
      }

      .vl-ai-task-grid {
        grid-template-columns: 1fr 1fr;
      }
    }
  `;

  return (
    <section className="vl-ai">
      <style>{styles}</style>

      <div className="vl-ai-header">
        <div className="vl-ai-icon">
          <Bot size={23} />
        </div>

        <div>
          <h3>BIOVERSE AI Laboratory Assistant</h3>
          <p>
            Intelligent scientific guidance for your experiment.
          </p>
        </div>
      </div>

      <div className="vl-ai-task-grid">
        {tasks.map((task) => {
          const Icon = task.icon;

          return (
            <button
              type="button"
              key={task.id}
              className={`vl-ai-task ${
                activeTask === task.id ? "active" : ""
              }`}
              onClick={() => runTask(task.id)}
              disabled={loading}
            >
              <Icon size={15} />
              {task.label}
            </button>
          );
        })}
      </div>

      <label className="vl-ai-label">
        Ask your laboratory assistant
      </label>

      <textarea
        className="vl-ai-input"
        placeholder="Ask about scientific principles, calculations, observations or experimental problems..."
        value={question}
        onChange={(event) =>
          setQuestion(event.target.value)
        }
      />

      <label className="vl-ai-label">
        Additional laboratory notes (optional)
      </label>

      <textarea
        className="vl-ai-input"
        placeholder="Add your observations, measurements or other experimental notes..."
        value={notes}
        onChange={(event) =>
          setNotes(event.target.value)
        }
      />

      <button
        type="button"
        className="vl-ai-send"
        onClick={() => runTask("assistant")}
        disabled={loading || !question.trim()}
      >
        {loading ? (
          <>
            <LoaderCircle size={16} />
            Analysing...
          </>
        ) : (
          <>
            <Send size={15} />
            Ask BIOVERSE AI
          </>
        )}
      </button>

      {error && (
        <div className="vl-ai-error">
          {error}
        </div>
      )}

      {answer && (
        <div className="vl-ai-answer">
          <h4>
            <Sparkles
              size={15}
              style={{
                display: "inline",
                verticalAlign: "middle",
                marginRight: 6,
              }}
            />
            BIOVERSE AI Response
          </h4>

          <AIResponseRenderer
            content={answer.answer}
          />

          {answer.safetyNotice && (
            <div className="vl-ai-notice">
              <ShieldCheck
                size={14}
                style={{
                  display: "inline",
                  verticalAlign: "middle",
                  marginRight: 5,
                }}
              />

              {answer.safetyNotice}
              {" "}Scientific conclusions require human verification.
            </div>
          )}

          <div className="vl-ai-meta">
            Provider: {answer.provider || "BIOVERSE AI"}
            {" · "}
            Model: {answer.model || "Default model"}
          </div>
        </div>
      )}
    </section>
  );
}