import React,{ useMemo, useState } from "react";
import AIResponseRenderer from "./AIResponseRenderer.jsx";
import {
  Calculator,
  FlaskConical,
  Microscope,
  Dna,
  TestTube,
  GitBranch,
  Leaf,
  Search,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  BrainCircuit,
  Send,
  X,
  Copy,
  Check,
  RefreshCw,
  BookOpen,
  Activity,
  Beaker,
  ChevronRight,
  MessageCircle,
  Atom,
} from "lucide-react";

import {
  scienceToolCategories,
  scienceToolsCatalogue,
} from "../data/scienceToolsCatalogue.js";

import {
  calculateScientificTool,
} from "../data/scienceCalculations.js";

import {
  supabase,
  isSupabaseConfigured,
} from "../lib/supabaseClient.js";

const categoryIcons = {
  Calculator,
  FlaskConical,
  Microscope,
  Dna,
  TestTube,
  GitBranch,
  Leaf,
};

const categoryColors = {
  blue: "#2563eb",
  green: "#16a36a",
  purple: "#8b5cf6",
  teal: "#0d9488",
  orange: "#ea580c",
  pink: "#db2777",
  emerald: "#059669",
};

const formatLabel = (value) =>
  String(value)
    .replace(/([A-Z])/g, " $1")
    .replace(/[-_]/g, " ")
    .replace(/^./, (character) => character.toUpperCase());

const formatValue = (value) => {
  if (value === null || value === undefined) return "—";

  if (typeof value === "number") {
    return Number(value.toPrecision(8)).toString();
  }

  if (typeof value === "object") {
    return JSON.stringify(value, null, 2);
  }

  return String(value);
};

function ResultValue({ value }) {
  if (Array.isArray(value)) {
    return (
      <div className="science-result-list">
        {value.map((item, index) => (
          <div key={index} className="science-result-row">
            <span>Item {index + 1}</span>
            <strong>{formatValue(item)}</strong>
          </div>
        ))}
      </div>
    );
  }

  if (value && typeof value === "object") {
    return (
      <div className="science-result-object">
        {Object.entries(value).map(([key, item]) => (
          <div key={key} className="science-result-row">
            <span>{formatLabel(key)}</span>
            <strong>
              {typeof item === "object"
                ? JSON.stringify(item)
                : formatValue(item)}
            </strong>
          </div>
        ))}
      </div>
    );
  }

  return <strong>{formatValue(value)}</strong>;
}

function ScienceToolsCentre() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedTool, setSelectedTool] = useState(null);
  const [search, setSearch] = useState("");
  const [formValues, setFormValues] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantInput, setAssistantInput] = useState("");
  const [assistantLoading, setAssistantLoading] = useState(false);
  const [assistantError, setAssistantError] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Welcome to the BIOVERSE Science Assistant. I can help explain scientific formulas, guide calculations, interpret results and clarify scientific concepts. Select a calculator or ask me a question.",
    },
  ]);

  const availableTools = useMemo(() => {
    const query = search.trim().toLowerCase();

    return scienceToolsCatalogue.filter((tool) => {
      const matchesCategory =
        activeCategory === "all" ||
        tool.category === activeCategory;

      const matchesSearch =
        !query ||
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.id.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const selectedCategory = scienceToolCategories.find(
    (category) => category.id === activeCategory
  );

  const openTool = (tool) => {
    setSelectedTool(tool);
    setFormValues({});
    setResult(null);
    setError("");
  };

  const closeTool = () => {
    setSelectedTool(null);
    setFormValues({});
    setResult(null);
    setError("");
  };

  const updateField = (name, value) => {
    setFormValues((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const runCalculation = (event) => {
    event.preventDefault();

    if (!selectedTool) return;

    try {
      setError("");

      const calculationResult = calculateScientificTool(
        selectedTool.id,
        formValues
      );

      setResult(calculationResult);
    } catch (calculationError) {
      setResult(null);
      setError(
        calculationError.message ||
          "Unable to complete this calculation."
      );
    }
  };

  const copyResult = async () => {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(
        JSON.stringify(result, null, 2)
      );

      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Unable to copy the result on this device.");
    }
  };

  const resetCalculation = () => {
    setFormValues({});
    setResult(null);
    setError("");
  };
  const askAssistant = async (event) => {
    event?.preventDefault();

    const question = assistantInput.trim();

    if (!question || assistantLoading) return;

    setAssistantError("");

    const nextMessages = [
      ...messages,
      {
        role: "user",
        content: question,
      },
    ];

    setMessages(nextMessages);
    setAssistantInput("");
    setAssistantLoading(true);

    try {
      if (!isSupabaseConfigured || !supabase) {
        throw new Error(
          "BIOVERSE AI is unavailable because Supabase is not configured."
        );
      }

      const context = {
        selectedTool: selectedTool
          ? {
              name: selectedTool.name,
              description: selectedTool.description,
              formula: selectedTool.formula,
              inputs: formValues,
              result,
            }
          : null,
        platform: "BIOVERSE Science Tools Centre",
        purpose:
          "Explain scientific concepts, guide calculations and interpret scientific results.",
      };

      const { data, error: functionError } =
        await supabase.functions.invoke("bioverse-ai", {
          body: {
            action: "science_assistant",
            message: question,
            context,
          },
        });

      if (functionError) {
        throw new Error(
          functionError.message ||
            "The Science Assistant could not process your request."
        );
      }

      if (!data || data.success === false) {
        throw new Error(
          data?.error ||
            data?.message ||
            "The AI assistant returned an invalid response."
        );
      }

      const answer =
        data.answer ||
        data.response ||
        data.message ||
        data.reply;

      if (!answer) {
        throw new Error(
          "The AI assistant returned no readable answer."
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: answer,
        },
      ]);
    } catch (assistantError) {
      setAssistantError(
        assistantError.message ||
          "Unable to contact the Science Assistant."
      );
    } finally {
      setAssistantLoading(false);
    }
  };

  const quickQuestions = [
    "Explain how to solve a scientific calculation step by step.",
    "What is the difference between molarity and molality?",
    "Explain the meaning of standard deviation.",
    "How do I interpret a pH value?",
  ];

  return (
    <div className="science-tools-page">
      <style>{`
        .science-tools-page {
          --science-green: #12845c;
          --science-dark: #173e30;
          --science-muted: #75877d;
          --science-border: #e3ece6;
          color: #243d31;
          width: 100%;
          padding: 8px 0 40px;
        }

        .science-tools-page * {
          box-sizing: border-box;
        }

        .science-hero {
          background: linear-gradient(125deg, #103d2d, #176b4c 65%, #23936a);
          border-radius: 22px;
          padding: 30px;
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
          position: relative;
          overflow: hidden;
        }

        .science-hero::after {
          content: "";
          position: absolute;
          width: 220px;
          height: 220px;
          border: 1px solid rgba(255,255,255,.13);
          border-radius: 50%;
          right: 5%;
          top: -110px;
          box-shadow: 0 0 0 30px rgba(255,255,255,.035),
                      0 0 0 60px rgba(255,255,255,.025);
        }

        .science-hero-content {
          position: relative;
          z-index: 1;
          max-width: 650px;
        }

        .science-eyebrow {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
          color: #a9e6c8;
          margin-bottom: 12px;
        }

        .science-hero h1 {
          margin: 0 0 10px;
          font-size: clamp(25px, 4vw, 36px);
          color: white;
          font-weight: 800;
        }

        .science-hero p {
          margin: 0;
          color: #d4eee0;
          font-size: 13px;
          line-height: 1.8;
          max-width: 550px;
        }

        .science-hero-icon {
          width: 100px;
          height: 100px;
          border-radius: 24px;
          background: rgba(255,255,255,.12);
          display: grid;
          place-items: center;
          flex-shrink: 0;
          position: relative;
          z-index: 1;
        }

        .science-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin: 25px 0 15px;
        }

        .science-section-heading h2 {
          margin: 0;
          font-size: 19px;
          color: #214a37;
        }

        .science-section-heading p {
          margin: 5px 0 0;
          color: var(--science-muted);
          font-size: 12px;
        }

        .science-category-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
          gap: 13px;
        }

        .science-category-card {
          border: 1px solid var(--science-border);
          background: white;
          border-radius: 15px;
          padding: 17px;
          text-align: left;
          cursor: pointer;
          transition: .2s ease;
          min-height: 130px;
        }

        .science-category-card:hover {
          border-color: #70b99a;
          transform: translateY(-2px);
          box-shadow: 0 8px 22px rgba(25,80,53,.07);
        }

        .science-category-card.active {
          border: 2px solid #18875d;
          background: #f0faf4;
        }

        .science-category-icon {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border-radius: 11px;
          margin-bottom: 12px;
        }

        .science-category-card strong {
          display: block;
          color: #244b39;
          font-size: 12px;
          margin-bottom: 5px;
        }

        .science-category-card small {
          color: #829187;
          font-size: 10px;
          line-height: 1.5;
          display: block;
        }

        .science-toolbar {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 20px 0;
          flex-wrap: wrap;
        }

        .science-search {
          flex: 1;
          min-width: 220px;
          display: flex;
          align-items: center;
          gap: 10px;
          border: 1px solid var(--science-border);
          background: white;
          border-radius: 12px;
          padding: 0 14px;
          min-height: 46px;
          color: #84958a;
        }

        .science-search input {
          width: 100%;
          border: none;
          outline: none;
          background: transparent;
          color: #294637;
          font-size: 13px;
          min-width: 0;
        }

        .science-ai-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #eaf7ef;
          border: 1px solid #cde9d8;
          color: #14754e;
          border-radius: 12px;
          padding: 12px 16px;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          min-height: 46px;
        }

        .science-ai-button:hover {
          background: #dff2e6;
        }

        .science-tool-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 14px;
        }

        .science-tool-card {
          background: white;
          border: 1px solid var(--science-border);
          border-radius: 15px;
          padding: 18px;
          display: flex;
          flex-direction: column;
          min-height: 190px;
        }

        .science-tool-card:hover {
          border-color: #9bcbb0;
          box-shadow: 0 8px 25px rgba(25,80,53,.06);
        }

        .science-tool-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }

        .science-tool-card-icon {
          width: 37px;
          height: 37px;
          border-radius: 10px;
          background: #eaf6ee;
          color: #16865b;
          display: grid;
          place-items: center;
        }

        .science-tool-card h3 {
          margin: 0 0 7px;
          color: #264a38;
          font-size: 14px;
        }

        .science-tool-card p {
          color: #84938a;
          font-size: 11px;
          line-height: 1.7;
          margin: 0 0 14px;
          flex: 1;
        }

        .science-tool-formula {
          background: #f3f8f4;
          border-radius: 8px;
          padding: 9px;
          color: #277452;
          font-size: 11px;
          font-weight: 700;
          margin-bottom: 13px;
          overflow-wrap: anywhere;
        }

        .science-open-tool {
          border: none;
          border-radius: 9px;
          background: #167b54;
          color: white;
          padding: 10px;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 7px;
        }

        .science-open-tool:hover {
          background: #105f40;
        }

        .science-empty-state {
          background: white;
          border: 1px dashed #cbded1;
          border-radius: 15px;
          padding: 35px 20px;
          text-align: center;
          color: #84958a;
          font-size: 13px;
        }
      `}</style>
      <style>{`
        .science-calculator-panel {
          background: white;
          border: 1px solid var(--science-border);
          border-radius: 18px;
          padding: 23px;
          margin-bottom: 25px;
        }

        .science-back-button {
          border: none;
          background: #edf6f0;
          color: #23734f;
          padding: 9px 12px;
          border-radius: 9px;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
          margin-bottom: 18px;
        }

        .science-calculator-panel h2 {
          color: #214a37;
          margin: 0 0 7px;
          font-size: 21px;
        }

        .science-calculator-description {
          color: #829187;
          font-size: 12px;
          line-height: 1.7;
          margin: 0 0 18px;
        }

        .science-formula-box {
          padding: 13px 15px;
          background: #edf7f0;
          color: #216b49;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 800;
          margin-bottom: 20px;
          overflow-wrap: anywhere;
        }

        .science-form-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
          gap: 15px;
        }

        .science-form-field label {
          display: block;
          font-size: 11px;
          color: #526d5d;
          font-weight: 800;
          margin-bottom: 7px;
        }

        .science-form-field input,
        .science-form-field select {
          width: 100%;
          min-height: 45px;
          padding: 11px 12px;
          border: 1px solid #dce9df;
          border-radius: 9px;
          background: #fff;
          color: #264a38;
          font-size: 13px;
          outline: none;
        }

        .science-form-field input:focus,
        .science-form-field select:focus {
          border-color: #2b9b6b;
          box-shadow: 0 0 0 3px rgba(43,155,107,.1);
        }

        .science-field-unit {
          color: #8a9a90;
          font-size: 10px;
          margin-top: 5px;
        }

        .science-form-actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 20px;
        }

        .science-primary-action,
        .science-secondary-action {
          border: none;
          border-radius: 9px;
          padding: 12px 17px;
          font-size: 12px;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .science-primary-action {
          background: #167b54;
          color: white;
        }

        .science-secondary-action {
          background: #edf4ef;
          color: #48715a;
        }

        .science-error {
          background: #fff0ef;
          color: #b43b32;
          border: 1px solid #f4d3d0;
          border-radius: 10px;
          padding: 12px;
          margin-top: 15px;
          font-size: 12px;
        }

        .science-result-panel {
          margin-top: 22px;
          padding: 18px;
          background: #f1faf4;
          border: 1px solid #d4ebdb;
          border-radius: 13px;
        }

        .science-result-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 13px;
        }

        .science-result-heading h3 {
          color: #1e714b;
          margin: 0;
          font-size: 15px;
        }

        .science-result-object {
          display: grid;
          gap: 8px;
        }

        .science-result-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
          padding: 10px;
          background: white;
          border-radius: 8px;
          font-size: 11px;
        }

        .science-result-row span {
          color: #72877a;
        }

        .science-result-row strong {
          color: #24583d;
          text-align: right;
          overflow-wrap: anywhere;
        }

        .science-result-list {
          display: grid;
          gap: 8px;
        }

        .science-ai-panel {
          background: white;
          border: 1px solid #dcebe0;
          border-radius: 17px;
          overflow: hidden;
          margin-top: 25px;
        }

        .science-ai-header {
          background: linear-gradient(110deg, #143e30, #187b55);
          color: white;
          padding: 17px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .science-ai-header-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(255,255,255,.15);
          display: grid;
          place-items: center;
        }

        .science-ai-header h3 {
          margin: 0 0 4px;
          color: white;
          font-size: 14px;
        }

        .science-ai-header p {
          margin: 0;
          color: #d5eee0;
          font-size: 10px;
        }

        .science-ai-body {
          padding: 17px;
        }

        .science-ai-messages {
          display: grid;
          gap: 12px;
          max-height: 340px;
          overflow-y: auto;
          margin-bottom: 14px;
        }

        .science-ai-message {
          padding: 12px 14px;
          border-radius: 12px;
          font-size: 12px;
          line-height: 1.75;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .science-ai-message.assistant {
          background: #eff7f1;
          color: #345b43;
          border-bottom-left-radius: 3px;
          justify-self: start;
          max-width: 92%;
        }

        .science-ai-message.user {
          background: #167b54;
          color: white;
          border-bottom-right-radius: 3px;
          justify-self: end;
          max-width: 92%;
        }
        .science-ai-quick-questions {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-bottom: 13px;
        }

        .science-ai-quick-questions button {
          border: 1px solid #dcebe0;
          border-radius: 20px;
          background: #fff;
          color: #4e765b;
          padding: 7px 10px;
          font-size: 10px;
          cursor: pointer;
        }

        .science-ai-input-row {
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .science-ai-input-row input {
          flex: 1;
          min-width: 0;
          border: 1px solid #dce9df;
          border-radius: 10px;
          padding: 12px;
          font-size: 12px;
          outline: none;
        }

        .science-ai-input-row button {
          width: 43px;
          height: 43px;
          border: none;
          border-radius: 10px;
          background: #167b54;
          color: white;
          display: grid;
          place-items: center;
          cursor: pointer;
          flex-shrink: 0;
        }

        .science-ai-error {
          color: #b43b32;
          font-size: 11px;
          margin: 10px 0;
          line-height: 1.6;
        }

        @media (max-width: 650px) {
          .science-hero {
            padding: 22px 18px;
          }

          .science-hero-icon {
            width: 65px;
            height: 65px;
          }

          .science-hero-icon svg {
            width: 35px;
          }

          .science-category-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .science-category-card {
            padding: 13px;
            min-height: 125px;
          }

          .science-category-card strong {
            font-size: 11px;
          }

          .science-toolbar {
            align-items: stretch;
          }

          .science-search {
            min-width: 100%;
          }

          .science-ai-button {
            width: 100%;
          }

          .science-calculator-panel {
            padding: 17px;
          }
        }

        @media (max-width: 380px) {
          .science-category-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {selectedTool ? (
        <section className="science-calculator-panel">
          <button
            className="science-back-button"
            onClick={closeTool}
          >
            <ArrowLeft size={15} />
            Back to Science Tools
          </button>

          <div className="science-eyebrow">
            SCIENTIFIC CALCULATION WORKSPACE
          </div>

          <h2>{selectedTool.name}</h2>

          <p className="science-calculator-description">
            {selectedTool.description}
          </p>

          <div className="science-formula-box">
            Formula: {selectedTool.formula}
          </div>
          <form onSubmit={runCalculation}>
            <div className="science-form-grid">
              {selectedTool.inputs.map((field) => (
                <div
                  className="science-form-field"
                  key={field.name}
                >
                  <label htmlFor={`science-${field.name}`}>
                    {field.label}
                  </label>

                  {field.type === "select" ? (
                    <select
                      id={`science-${field.name}`}
                      value={
                        formValues[field.name] ??
                        field.options?.[0] ??
                        ""
                      }
                      onChange={(event) =>
                        updateField(field.name, event.target.value)
                      }
                    >
                      {(field.options || []).map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={`science-${field.name}`}
                      type={field.type || "text"}
                      step={
                        field.type === "number"
                          ? "any"
                          : undefined
                      }
                      placeholder={
                        field.placeholder ||
                        `Enter ${field.label.toLowerCase()}`
                      }
                      value={formValues[field.name] ?? ""}
                      onChange={(event) =>
                        updateField(field.name, event.target.value)
                      }
                      required
                    />
                  )}

                  {field.unit && (
                    <div className="science-field-unit">
                      Unit: {field.unit}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="science-form-actions">
              <button
                type="submit"
                className="science-primary-action"
              >
                <Calculator size={16} />
                Calculate Result
              </button>

              <button
                type="button"
                className="science-secondary-action"
                onClick={resetCalculation}
              >
                <RefreshCw size={15} />
                Reset
              </button>
            </div>
          </form>

          {error && (
            <div className="science-error">
              {error}
            </div>
          )}

          {result && (
            <div className="science-result-panel">
              <div className="science-result-heading">
                <h3>
                  <Activity
                    size={17}
                    style={{
                      display: "inline",
                      verticalAlign: "middle",
                      marginRight: 7,
                    }}
                  />
                  Calculation Result
                </h3>

                <button
                  type="button"
                  className="science-secondary-action"
                  onClick={copyResult}
                >
                  {copied ? (
                    <Check size={14} />
                  ) : (
                    <Copy size={14} />
                  )}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <ResultValue value={result} />

              <button
                type="button"
                className="science-ai-button"
                style={{ marginTop: 15 }}
                onClick={() => {
                  setAssistantOpen(true);
                  setAssistantInput(
                    `Explain the result of my ${selectedTool.name} calculation. My inputs were ${JSON.stringify(formValues)} and the result was ${JSON.stringify(result)}. Explain the formula and interpret the result step by step.`
                  );
                }}
              >
                <Sparkles size={15} />
                Ask AI to Explain This Result
              </button>
            </div>
          )}
        </section>
      ) : (
        <>
          <section className="science-hero">
            <div className="science-hero-content">
              <div className="science-eyebrow">
                BIOVERSE SCIENCE WORKSPACE
              </div>

              <h1>Science Tools Centre</h1>

              <p>
                Explore scientific calculators, molecular analysis,
                statistical utilities and laboratory tools designed
                to support accurate scientific learning and research.
              </p>
            </div>

            <div className="science-hero-icon">
              <Atom size={55} />
            </div>
          </section>

          <div className="science-section-heading">
            <div>
              <h2>Explore Scientific Categories</h2>
              <p>
                Choose a scientific field to explore its available tools.
              </p>
            </div>
          </div>

          <div className="science-category-grid">
            <button
              className={`science-category-card ${
                activeCategory === "all" ? "active" : ""
              }`}
              onClick={() => setActiveCategory("all")}
            >
              <div
                className="science-category-icon"
                style={{
                  background: "#eaf6ee",
                  color: "#16865b",
                }}
              >
                <Atom size={20} />
              </div>

              <strong>All Tools</strong>
              <small>
                Explore all currently available scientific tools.
              </small>
            </button>

            {scienceToolCategories.map((category) => {
              const Icon =
                categoryIcons[category.icon] || Calculator;

              const color =
                categoryColors[category.color] || "#16865b";

              const count = scienceToolsCatalogue.filter(
                (tool) => tool.category === category.id
              ).length;

              return (
                <button
                  key={category.id}
                  className={`science-category-card ${
                    activeCategory === category.id ? "active" : ""
                  }`}
                  onClick={() =>
                    setActiveCategory(category.id)
                  }
                >
                  <div
                    className="science-category-icon"
                    style={{
                      background: `${color}15`,
                      color,
                    }}
                  >
                    <Icon size={20} />
                  </div>

                  <strong>{category.name}</strong>

                  <small>
                    {count} available{" "}
                    {count === 1 ? "tool" : "tools"}
                  </small>
                </button>
              );
            })}
          </div>

          <div className="science-section-heading">
            <div>
              <h2>
                {selectedCategory?.name || "Available Scientific Tools"}
              </h2>

              <p>
                Select a tool to open its calculation workspace.
              </p>
            </div>
          </div>

          <div className="science-toolbar">
            <div className="science-search">
              <Search size={17} />

              <input
                type="search"
                placeholder="Search scientific tools..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <button
              className="science-ai-button"
              onClick={() =>
                setAssistantOpen((previous) => !previous)
              }
            >
              <BrainCircuit size={17} />
              {assistantOpen
                ? "Close AI Assistant"
                : "Open AI Assistant"}
            </button>
          </div>

          {availableTools.length > 0 ? (
            <div className="science-tool-grid">
              {availableTools.map((tool) => (
                <article
                  className="science-tool-card"
                  key={tool.id}
                >
                  <div className="science-tool-card-top">
                    <div className="science-tool-card-icon">
                      <Calculator size={19} />
                    </div>

                    <ChevronRight
                      size={17}
                      color="#9aada0"
                    />
                  </div>

                  <h3>{tool.name}</h3>

                  <p>{tool.description}</p>

                  <div className="science-tool-formula">
                    {tool.formula}
                  </div>

                  <button
                    className="science-open-tool"
                    onClick={() => openTool(tool)}
                  >
                    Open Calculator
                    <ArrowRight size={14} />
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="science-empty-state">
              <Search
                size={30}
                style={{ marginBottom: 10 }}
              />

              <p>
                No currently available calculator matches this search.
              </p>
            </div>
          )}
        </>
      )}

      {assistantOpen && (
        <section className="science-ai-panel">
          <div className="science-ai-header">
            <div className="science-ai-header-icon">
              <BrainCircuit size={22} />
            </div>

            <div>
              <h3>BIOVERSE Science Assistant</h3>
              <p>
                AI-powered scientific learning and calculation guidance
              </p>
            </div>

            <button
              onClick={() => setAssistantOpen(false)}
              aria-label="Close AI assistant"
              style={{
                marginLeft: "auto",
                background: "transparent",
                border: "none",
                color: "white",
                cursor: "pointer",
              }}
            >
              <X size={19} />
            </button>
          </div>

          <div className="science-ai-body">
            <div className="science-ai-messages">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`science-ai-message ${message.role}`}
                >
                  {message.role === "assistant" ? (
                    <AIResponseRenderer content={message.content} />
                  ) : (
                    message.content
                  )}
                </div>
              ))}

              {assistantLoading && (
                <div className="science-ai-message assistant">
                  BIOVERSE AI is thinking...
                </div>
              )}
            </div>

            {messages.length <= 1 && (
              <div className="science-ai-quick-questions">
                {quickQuestions.map((question) => (
                  <button
                    key={question}
                    onClick={() => setAssistantInput(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            {assistantError && (
              <div className="science-ai-error">
                {assistantError}
              </div>
            )}

            <form
              className="science-ai-input-row"
              onSubmit={askAssistant}
            >
              <input
                type="text"
                placeholder="Ask a scientific question..."
                value={assistantInput}
                onChange={(event) =>
                  setAssistantInput(event.target.value)
                }
                disabled={assistantLoading}
              />

              <button
                type="submit"
                disabled={
                  assistantLoading ||
                  !assistantInput.trim()
                }
                aria-label="Send question"
              >
                <Send size={17} />
              </button>
            </form>

            <p
              style={{
                color: "#91a097",
                fontSize: 10,
                lineHeight: 1.6,
                margin: "12px 0 0",
              }}
            >
              AI-generated explanations are educational assistance.
              Verify important scientific calculations and laboratory
              decisions against authoritative sources.
            </p>
          </div>
        </section>
      )}

      <div
        style={{
          marginTop: 25,
          padding: 16,
          background: "#eff7f1",
          borderRadius: 13,
          display: "flex",
          gap: 12,
          alignItems: "flex-start",
        }}
      >
        <BookOpen
          size={19}
          color="#26764e"
          style={{ flexShrink: 0 }}
        />

        <div>
          <strong
            style={{
              display: "block",
              color: "#286343",
              fontSize: 12,
              marginBottom: 5,
            }}
          >
            Scientific Accuracy
          </strong>

          <span
            style={{
              color: "#708779",
              fontSize: 11,
              lineHeight: 1.7,
            }}
          >
            Always use consistent measurement units and appropriate
            significant figures. Computational results should be
            interpreted within the scientific context of the experiment.
          </span>
        </div>
      </div>
    </div>
  );
}

export default ScienceToolsCentre;