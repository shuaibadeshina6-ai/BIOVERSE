import React,{ useEffect, useMemo, useState } from "react";
import AIResponseRenderer from "./AIResponseRenderer.jsx";

import {
  Search,
  Microscope,
  FlaskConical,
  Database,
  ClipboardList,
  History,
  Trash2,
  RefreshCw,
  BookOpen,
  AlertTriangle,
  CheckCircle2,
  Info,
  Dna,
  Filter,
  Save,
  Eye,
  Upload,
  Image as ImageIcon,
  X,
  Sparkles,
} from "lucide-react";

import {
  IDENTIFICATION_DISCIPLINES,
  IDENTIFICATION_METHODS,
} from "../data/sampleIdentificationCatalogue.js";

import {
  SAMPLE_SPECIMENS,
  searchSampleSpecimens,
} from "../data/sampleIdentificationSpecimens.js";

import {
  identifySample,
  saveIdentificationRecord,
  getIdentificationHistory,
  deleteIdentificationRecord,
  clearIdentificationHistory,
  getIdentificationEngineInfo,
} from "../data/sampleIdentificationEngine.js";

import {
  identifySampleWithAI,
} from "../data/sampleIdentificationAI.js";

const styles = {
  page: {
    width: "100%",
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "20px",
    color: "var(--text-primary, #172b35)",
  },
  heading: {
    fontSize: "clamp(23px, 4vw, 32px)",
    fontWeight: 800,
    margin: "0 0 8px",
  },
  subtitle: {
    color: "var(--text-secondary, #64748b)",
    lineHeight: 1.6,
    marginBottom: "20px",
  },
  notice: {
    padding: "14px",
    borderRadius: "12px",
    background: "#fff7e6",
    border: "1px solid #f3d28b",
    color: "#805b12",
    marginBottom: "18px",
    lineHeight: 1.6,
    fontSize: "13px",
  },
  tabs: {
    display: "flex",
    gap: "8px",
    overflowX: "auto",
    paddingBottom: "12px",
    marginBottom: "16px",
  },
  tab: {
    border: "1px solid var(--border-color, #dce5e9)",
    background: "var(--card-bg, #fff)",
    color: "var(--text-primary, #172b35)",
    padding: "11px 14px",
    borderRadius: "10px",
    whiteSpace: "nowrap",
    cursor: "pointer",
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    gap: "7px",
  },
  activeTab: {
    background: "#087f70",
    color: "#fff",
    borderColor: "#087f70",
  },
  card: {
    background: "var(--card-bg, #fff)",
    border: "1px solid var(--border-color, #e1e8eb)",
    borderRadius: "15px",
    padding: "18px",
    marginBottom: "16px",
  },
  sectionTitle: {
    fontSize: "18px",
    fontWeight: 800,
    margin: "0 0 14px",
  },
  label: {
    display: "block",
    fontSize: "13px",
    fontWeight: 700,
    marginBottom: "7px",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px",
    borderRadius: "9px",
    border: "1px solid var(--border-color, #d5dfe3)",
    background: "var(--input-bg, #fff)",
    color: "var(--text-primary, #172b35)",
    marginBottom: "14px",
    outline: "none",
  },
  textarea: {
    width: "100%",
    minHeight: "105px",
    resize: "vertical",
    boxSizing: "border-box",
    padding: "12px",
    borderRadius: "9px",
    border: "1px solid var(--border-color, #d5dfe3)",
    background: "var(--input-bg, #fff)",
    color: "var(--text-primary, #172b35)",
    marginBottom: "14px",
    outline: "none",
  },
  button: {
    border: "none",
    borderRadius: "9px",
    padding: "12px 16px",
    background: "#087f70",
    color: "#fff",
    fontWeight: 800,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },
  secondaryButton: {
    border: "1px solid var(--border-color, #d5dfe3)",
    borderRadius: "9px",
    padding: "11px 14px",
    background: "var(--card-bg, #fff)",
    color: "var(--text-primary, #172b35)",
    fontWeight: 700,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
    gap: "13px",
  },
  smallText: {
    fontSize: "12px",
    color: "var(--text-secondary, #64748b)",
    lineHeight: 1.5,
  },
  badge: {
    display: "inline-block",
    padding: "5px 9px",
    borderRadius: "20px",
    background: "#e5f5f1",
    color: "#087f70",
    fontSize: "11px",
    fontWeight: 800,
    margin: "3px",
  },
  divider: {
    border: 0,
    borderTop: "1px solid var(--border-color, #e5e9eb)",
    margin: "16px 0",
  },
};

const METHODS_FALLBACK = [
  "visual",
  "microscopy",
  "morphological",
  "biochemical",
  "molecular",
  "immunological",
  "computational",
  "histological",
];

const EVIDENCE_OPTIONS = [
  "Visual appearance",
  "Microscopic observation",
  "Morphological features",
  "Biochemical test",
  "Culture result",
  "Staining result",
  "Molecular result",
  "DNA/RNA sequence",
  "Immunological test",
  "Histological observation",
  "Measurement data",
  "Image evidence",
  "Other evidence",
];

const TABS = [
  { id: "identify", label: "Identify Sample", icon: Microscope },
  { id: "results", label: "Results", icon: ClipboardList },
  { id: "catalogue", label: "Reference Catalogue", icon: Database },
  { id: "history", label: "History", icon: History },
  { id: "engine", label: "Engine Information", icon: Info },
];

function methodIdsForDiscipline(discipline) {
  const raw = discipline?.methods || [];
  const combined = raw.join(" ").toLowerCase();

  const patterns = {
    visual: /visual|photograph|macroscopic|appearance/,
    microscopy: /microscop|micrograph|light microscope/,
    morphological: /morpholog|structur|anatom/,
    biochemical: /biochem|enzyme|metabolic|stain|culture/,
    molecular: /molecular|dna|rna|sequence|genetic|pcr/,
    immunological: /immun|antigen|antibody|serolog/,
    computational: /comput|bioinformatic|database|dataset/,
    histological: /histolog|tissue/,
  };

  const available = IDENTIFICATION_METHODS.filter((method) =>
    raw.includes(method.id) || patterns[method.id]?.test(combined)
  );

  return available.length
    ? available
    : IDENTIFICATION_METHODS.filter((method) =>
        METHODS_FALLBACK.includes(method.id)
      );
}

function formatBytes(bytes) {
  if (!bytes) return "0 KB";
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function safeDate(value) {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleString();
}

function SectionTitle({ title, description }) {
  return (
    <div style={{ marginBottom: "15px" }}>
      <h3 style={styles.sectionTitle}>{title}</h3>
      {description && <p style={styles.smallText}>{description}</p>}
    </div>
  );
}

function EmptyState({ title, description }) {
  return (
    <div style={{ ...styles.card, textAlign: "center", padding: "30px" }}>
      <Database
        size={30}
        style={{ color: "#087f70", marginBottom: "10px" }}
      />
      <h3 style={{ margin: "0 0 8px" }}>{title}</h3>
      <p style={styles.smallText}>{description}</p>
    </div>
  );
}

function ReportList({ title, items }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <div style={{ marginTop: "12px" }}>
      <strong style={{ fontSize: "13px" }}>{title}</strong>
      <ul style={styles.smallText}>
        {items.map((item, index) => (
          <li key={index}>
            {typeof item === "string" ? (
              <AIResponseRenderer content={item} />
            ) : (
              JSON.stringify(item)
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SampleIdentificationCentre() {
  const [activeTab, setActiveTab] = useState("identify");

  const [disciplineId, setDisciplineId] = useState(
    IDENTIFICATION_DISCIPLINES?.[0]?.id || ""
  );

  const [sampleName, setSampleName] = useState("");
  const [category, setCategory] = useState("");
  const [specimenType, setSpecimenType] = useState("");
  const [method, setMethod] = useState("");
  const [observations, setObservations] = useState("");
  const [measurements, setMeasurements] = useState("");
  const [testResults, setTestResults] = useState("");
  const [sequenceData, setSequenceData] = useState("");
  const [dataset, setDataset] = useState("");
  const [selectedEvidence, setSelectedEvidence] = useState([]);

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [results, setResults] = useState(null);
  const [history, setHistory] = useState([]);
  const [catalogueSearch, setCatalogueSearch] = useState("");
  const [catalogueDiscipline, setCatalogueDiscipline] = useState("all");
  const [catalogueCategory, setCatalogueCategory] = useState("all");

  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [isIdentifying, setIsIdentifying] = useState(false);
  const [analysisMode, setAnalysisMode] = useState("idle");

  const selectedDiscipline = useMemo(
    () =>
      IDENTIFICATION_DISCIPLINES.find(
        (item) => item.id === disciplineId
      ),
    [disciplineId]
  );

  const availableMethods = useMemo(
    () => methodIdsForDiscipline(selectedDiscipline),
    [selectedDiscipline]
  );

  const availableCategories = selectedDiscipline?.categories || [];

  useEffect(() => {
    if (!method || !availableMethods.some((item) => item.id === method)) {
      setMethod(availableMethods[0]?.id || "");
    }
  }, [disciplineId, availableMethods, method]);

  useEffect(() => {
    if (!disciplineId && IDENTIFICATION_DISCIPLINES.length) {
      setDisciplineId(IDENTIFICATION_DISCIPLINES[0].id);
    }
  }, [disciplineId]);

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  useEffect(() => {
    loadHistory();
  }, []);

  function loadHistory() {
    try {
      const records = getIdentificationHistory();
      setHistory(Array.isArray(records) ? records : []);
    } catch {
      setHistory([]);
    }
  }

  function toggleEvidence(item) {
    setSelectedEvidence((current) =>
      current.includes(item)
        ? current.filter((value) => value !== item)
        : [...current, item]
    );
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Choose a JPG, PNG or WEBP image.");
      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("The image must not exceed 10 MB.");
      event.target.value = "";
      return;
    }

    setError("");
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));

    setSelectedEvidence((current) =>
      current.includes("Image evidence")
        ? current
        : [...current, "Image evidence"]
    );
  }

  function removeImage() {
    setImageFile(null);
    setImagePreview("");

    setSelectedEvidence((current) =>
      current.filter((item) => item !== "Image evidence")
    );
  }

  function resetForm() {
    setSampleName("");
    setCategory("");
    setSpecimenType("");
    setMethod("");
    setObservations("");
    setMeasurements("");
    setTestResults("");
    setSequenceData("");
    setDataset("");
    setSelectedEvidence([]);
    setImageFile(null);
    setImagePreview("");
    setResults(null);
    setNotice("");
    setError("");
    setAnalysisMode("idle");
  }

  async function handleIdentify(event) {
    event.preventDefault();

    setError("");
    setNotice("");
    setResults(null);
    setAnalysisMode("running");

    if (!disciplineId) {
      setError("Select a discipline first.");
      setAnalysisMode("idle");
      return;
    }

    if (
      !sampleName.trim() &&
      !specimenType.trim() &&
      !observations.trim() &&
      !measurements.trim() &&
      !testResults.trim() &&
      !sequenceData.trim() &&
      !dataset.trim() &&
      !imageFile
    ) {
      setError(
        "Enter sample information or provide evidence before continuing."
      );
      setAnalysisMode("idle");
      return;
    }

    const input = {
      disciplineId,
      discipline: selectedDiscipline?.name || "",
      sampleName: sampleName.trim(),
      category,
      specimenType: specimenType.trim(),
      method,
      observations: observations.trim(),
      measurements: measurements.trim(),
      testResults: testResults.trim(),
      sequenceData: sequenceData.trim(),
      dataset: dataset.trim(),
      evidence: selectedEvidence,
      image: imageFile
        ? {
            name: imageFile.name,
            type: imageFile.type,
            size: imageFile.size,
          }
        : null,
      imageProvided: Boolean(imageFile),
    };

    setIsIdentifying(true);

    let aiResponse = null;
    let localResponse = null;
    let aiError = null;

    try {
      try {
        aiResponse = await identifySampleWithAI(input, imageFile);
      } catch (err) {
        aiError = err;
      }

      try {
        localResponse = identifySample(input);
      } catch {
        localResponse = null;
      }      if (!aiResponse && !localResponse) {
        throw new Error(
          aiError?.message ||
          "Both AI analysis and reference matching were unsuccessful."
        );
      }

      const localCandidates = Array.isArray(localResponse?.candidates)
        ? localResponse.candidates
        : [];

      const aiCandidates = Array.isArray(aiResponse?.candidates)
        ? aiResponse.candidates
        : [];

      const combinedCandidates = [
        ...aiCandidates,
        ...localCandidates.filter(
          (local) =>
            !aiCandidates.some(
              (ai) =>
                String(ai.name || "").toLowerCase() ===
                String(local.name || "").toLowerCase()
            )
        ),
      ];

      const finalResults = {
        success: true,
        status: aiResponse
          ? "ai-analysis-completed"
          : localResponse?.status || "reference-analysis-completed",
        message: aiResponse
          ? aiResponse.message
          : "AI was unavailable. Local reference matching was completed instead.",
        input,
        candidates: combinedCandidates,
        aiReport: aiResponse?.aiReport || null,
        provider: aiResponse?.provider || null,
        model: aiResponse?.model || null,
        requiresHumanReview: true,
        automatedImageAnalysis: Boolean(
          aiResponse?.automatedImageAnalysis
        ),
        aiAvailable: Boolean(aiResponse),
        aiError: aiError?.message || null,
        localReferenceCount: localCandidates.length,
        generatedAt: new Date().toISOString(),
      };

      setResults(finalResults);
      setActiveTab("results");

      if (aiResponse) {
        setAnalysisMode("ai-completed");
        setNotice(
          "AI analysis completed. Review the findings and reference matches before drawing a scientific conclusion."
        );
      } else {
        setAnalysisMode("fallback");
        setNotice(
          "AI analysis could not be completed. The local reference engine supplied the available matches."
        );
      }
    } catch (err) {
      setError(
        err?.message ||
        "An unexpected error occurred while identifying the sample."
      );
      setAnalysisMode("failed");
    } finally {
      setIsIdentifying(false);
    }
  }

  function handleSaveResult() {
    if (!results?.input) {
      setError("There is no identification result to save.");
      return;
    }

    try {
      const response = saveIdentificationRecord({
        ...results.input,
        candidates: results.candidates || [],
        status: results.status || "completed",
        message: results.message || "",
        savedAt: new Date().toISOString(),
      });

      if (response?.success === false) {
        setError(
          response.message || "Could not save this record."
        );
        return;
      }

      setNotice(
        response?.message ||
        "Identification record saved successfully."
      );

      setError("");
      loadHistory();
    } catch (err) {
      setError(err?.message || "Unable to save this record.");
    }
  }

  function handleDeleteRecord(id) {
    if (!window.confirm("Delete this identification record?")) return;

    try {
      deleteIdentificationRecord(id);
      loadHistory();
      setNotice("Record deleted.");
    } catch {
      setError("Unable to delete this record.");
    }
  }

  function handleClearHistory() {
    if (!history.length) return;

    if (!window.confirm("Clear all identification history?")) return;

    try {
      clearIdentificationHistory();
      setHistory([]);
      setNotice("Identification history cleared.");
    } catch {
      setError("Unable to clear identification history.");
    }
  }

  function openHistoryRecord(record) {
    const input = record.input || record;

    setDisciplineId(input.disciplineId || disciplineId);
    setSampleName(input.sampleName || "");
    setCategory(input.category || "");
    setSpecimenType(input.specimenType || "");
    setMethod(input.method || "");
    setObservations(input.observations || "");
    setMeasurements(input.measurements || "");
    setTestResults(input.testResults || "");
    setSequenceData(input.sequenceData || "");
    setDataset(input.dataset || "");
    setSelectedEvidence(input.evidence || []);

    setImageFile(null);
    setImagePreview("");

    setResults({
      success: true,
      input,
      candidates: record.candidates || [],
      status: record.status || "saved",
      message: record.message || "",
      aiReport: record.aiReport || null,
      provider: record.provider || null,
      model: record.model || null,
      aiAvailable: Boolean(record.aiReport),
    });

    setActiveTab("results");

    if (input.imageProvided || input.image) {
      setNotice(
        "This saved record contains image metadata only. Re-upload the original image if you want to analyse it again."
      );
    } else {
      setNotice("Saved identification record loaded.");
    }
  }

  const catalogueRecords = useMemo(() => {
    let records = [];

    try {
      records = searchSampleSpecimens(catalogueSearch) || [];
    } catch {
      records = SAMPLE_SPECIMENS || [];
    }

    if (!Array.isArray(records)) {
      records = SAMPLE_SPECIMENS || [];
    }

    return records.filter((item) => {
      const matchesDiscipline =
        catalogueDiscipline === "all" ||
        item.disciplineId === catalogueDiscipline;

      const matchesCategory =
        catalogueCategory === "all" ||
        item.category === catalogueCategory;

      return matchesDiscipline && matchesCategory;
    });
  }, [catalogueSearch, catalogueDiscipline, catalogueCategory]);

  const catalogueCategories = useMemo(() => {
    const values = catalogueRecords
      .map((item) => item.category)
      .filter(Boolean);

    return [...new Set(values)];
  }, [catalogueRecords]);

  const candidateList = Array.isArray(results?.candidates)
    ? results.candidates
    : [];

  return (
    <div style={styles.page}>
      <div>
        <h1 style={styles.heading}>
          Sample Identification Centre
        </h1>

        <p style={styles.subtitle}>
          Explore, examine and compare biological specimens,
          laboratory evidence, scientific observations and biological
          datasets across the BIOVERSE disciplines.
        </p>
      </div>

      <div
        style={{
          ...styles.card,
          background: "#e9f8f2",
          borderColor: "#b8e4d3",
          color: "#17664f",
        }}
      >
        <Sparkles
          size={17}
          style={{ verticalAlign: "middle", marginRight: "7px" }}
        />
        <strong>AI-powered scientific investigation</strong>
        <p style={{ ...styles.smallText, color: "#17664f" }}>
          The centre can analyse submitted scientific evidence and
          supported images using the BIOVERSE AI identification service.
          Its findings are suggestions that require scientific review.
        </p>
      </div>

      {notice && (
        <div
          style={{
            ...styles.card,
            background: "#e9f8f2",
            color: "#17664f",
            borderColor: "#b8e4d3",
          }}
        >
          <CheckCircle2
            size={16}
            style={{ verticalAlign: "middle", marginRight: "7px" }}
          />
          {notice}
        </div>
      )}

      {error && (
        <div
          style={{
            ...styles.card,
            background: "#fff0ef",
            color: "#a52b25",
            borderColor: "#f0c4c0",
          }}
        >
          <AlertTriangle
            size={16}
            style={{ verticalAlign: "middle", marginRight: "7px" }}
          />
          {error}
        </div>
      )}

      <div style={styles.tabs}>
        {TABS.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setError("");
              }}
              style={{
                ...styles.tab,
                ...(activeTab === tab.id ? styles.activeTab : {}),
              }}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "identify" && (
        <form onSubmit={handleIdentify}>
          <div style={styles.card}>
            <SectionTitle
              title="1. Select scientific discipline"
              description="Choose the discipline that best matches the specimen or scientific data you want to investigate."
            />

            <label style={styles.label}>Discipline</label>

            <select
              style={styles.input}
              value={disciplineId}
              onChange={(event) => {
                setDisciplineId(event.target.value);
                setCategory("");
                setMethod("");
              }}
            >
              {IDENTIFICATION_DISCIPLINES.map((discipline) => (
                <option key={discipline.id} value={discipline.id}>
                  {discipline.name}
                </option>
              ))}
            </select>

            {selectedDiscipline?.description && (
              <p style={styles.smallText}>
                {selectedDiscipline.description}
              </p>
            )}

            {selectedDiscipline?.group && (
              <span style={styles.badge}>
                {selectedDiscipline.group}
              </span>
            )}
          </div>

          <div style={styles.card}>
            <SectionTitle
              title="2. Sample information"
              description="Provide the available details about the specimen."
            />

            <label style={styles.label}>Sample name</label>

            <input
              style={styles.input}
              value={sampleName}
              onChange={(event) => setSampleName(event.target.value)}
              placeholder="e.g. Unknown bacterial isolate"
            />

            <label style={styles.label}>Sample category</label>

            <select
              style={styles.input}
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="">Select category</option>

              {availableCategories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <label style={styles.label}>Specimen type</label>

            <input
              style={styles.input}
              value={specimenType}
              onChange={(event) => setSpecimenType(event.target.value)}
              placeholder="e.g. Bacterium, leaf, tissue, protein..."
            />

            <label style={styles.label}>Identification method</label>

            <select
              style={styles.input}
              value={method}
              onChange={(event) => setMethod(event.target.value)}
            >
              <option value="">Choose method</option>

              {availableMethods.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div style={styles.card}>
            <SectionTitle
              title="3. Scientific evidence"
              description="Provide observations, laboratory findings, measurements or biological data. Detailed evidence helps the AI produce a more useful analysis."
            />

            <label style={styles.label}>Observations</label>

            <textarea
              style={styles.textarea}
              value={observations}
              onChange={(event) => setObservations(event.target.value)}
              placeholder="Describe visible features, colour, shape, texture, movement, structures or other observations..."
            />

            <label style={styles.label}>Measurements</label>

            <textarea
              style={styles.textarea}
              value={measurements}
              onChange={(event) => setMeasurements(event.target.value)}
              placeholder="Enter dimensions, mass, concentration, temperature, counts or other measurements..."
            />

            <label style={styles.label}>
              Laboratory test results
            </label>

            <textarea
              style={styles.textarea}
              value={testResults}
              onChange={(event) => setTestResults(event.target.value)}
              placeholder="Enter staining, biochemical, culture, immunological or other test findings..."
            />

            <label style={styles.label}>
              DNA / RNA sequence information
            </label>

            <textarea
              style={styles.textarea}
              value={sequenceData}
              onChange={(event) => setSequenceData(event.target.value)}
              placeholder="Enter available sequence information or molecular markers..."
            />

            <label style={styles.label}>
              Dataset or computational information
            </label>

            <textarea
              style={styles.textarea}
              value={dataset}
              onChange={(event) => setDataset(event.target.value)}
              placeholder="Describe the dataset, biological markers, computational results or relevant data..."
            />
          </div>

          <div style={styles.card}>
            <SectionTitle
              title="4. Image evidence"
              description="Upload a photograph or scientific image. The AI service will receive the actual image for visual analysis."
            />

            <label
              htmlFor="bioverse-identification-image"
              style={{
                ...styles.secondaryButton,
                padding: "14px",
                justifyContent: "center",
                width: "100%",
                boxSizing: "border-box",
                cursor: "pointer",
              }}
            >
              <Upload size={18} />
              Choose image from device
            </label>

            <input
              id="bioverse-identification-image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              style={{ display: "none" }}
            />

            <p style={styles.smallText}>
              Supported formats: JPG, PNG and WEBP. Maximum file size:
              10 MB.
            </p>

            {imagePreview && imageFile && (
              <div
                style={{
                  border: "1px solid var(--border-color, #dce5e9)",
                  borderRadius: "12px",
                  padding: "12px",
                  marginTop: "14px",
                }}
              >
                <img
                  src={imagePreview}
                  alt="Uploaded scientific evidence preview"
                  style={{
                    width: "100%",
                    maxHeight: "320px",
                    objectFit: "contain",
                    borderRadius: "9px",
                    background: "#f1f5f5",
                  }}
                />

                <div style={{ marginTop: "12px" }}>
                  <strong style={{ fontSize: "13px" }}>
                    {imageFile.name}
                  </strong>

                  <p style={styles.smallText}>
                    {imageFile.type} · {formatBytes(imageFile.size)}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >                    <label
                      htmlFor="bioverse-identification-image"
                      style={styles.secondaryButton}
                    >
                      <RefreshCw size={15} />
                      Replace image
                    </label>

                    <button
                      type="button"
                      onClick={removeImage}
                      style={{
                        ...styles.secondaryButton,
                        color: "#b42318",
                      }}
                    >
                      <X size={15} />
                      Remove image
                    </button>
                  </div>
                </div>
              </div>
            )}

            {!imagePreview && (
              <div
                style={{
                  marginTop: "14px",
                  padding: "22px",
                  textAlign: "center",
                  border: "1px dashed var(--border-color, #cbd5da)",
                  borderRadius: "12px",
                }}
              >
                <ImageIcon
                  size={28}
                  style={{ color: "#087f70" }}
                />
                <p style={styles.smallText}>
                  No image uploaded yet.
                </p>
              </div>
            )}
          </div>

          <div style={styles.card}>
            <SectionTitle
              title="5. Evidence types"
              description="Select the evidence you have supplied."
            />

            <div style={styles.grid}>
              {EVIDENCE_OPTIONS.map((item) => (
                <label
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px",
                    border: "1px solid var(--border-color, #e1e8eb)",
                    borderRadius: "9px",
                    fontSize: "12px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={selectedEvidence.includes(item)}
                    onChange={() => toggleEvidence(item)}
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>

          <div
            style={{
              ...styles.card,
              background: "#f0faf7",
              borderColor: "#c5e8dc",
            }}
          >
            <strong style={{ color: "#087f70" }}>
              <Sparkles
                size={16}
                style={{ verticalAlign: "middle", marginRight: "6px" }}
              />
              AI analysis workflow
            </strong>

            <p style={styles.smallText}>
              BIOVERSE will analyse the submitted evidence, examine
              supported images, generate possible identifications and
              explain the scientific reasoning. The local reference
              catalogue will also be used for comparison.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              marginBottom: "20px",
            }}
          >
            <button
              type="submit"
              disabled={isIdentifying}
              style={{
                ...styles.button,
                opacity: isIdentifying ? 0.6 : 1,
              }}
            >
              <Sparkles size={17} />
              {isIdentifying
                ? "AI is analysing evidence..."
                : "Analyse Sample with AI"}
            </button>

            <button
              type="button"
              onClick={resetForm}
              style={styles.secondaryButton}
            >
              <RefreshCw size={16} />
              Reset Form
            </button>
          </div>
        </form>
      )}

      {activeTab === "results" && (
        <div>
          {!results ? (
            <EmptyState
              title="No identification results yet"
              description="Submit a sample from the Identify Sample workspace to see AI findings and candidate matches here."
            />
          ) : (
            <>
              <div style={styles.card}>
                <SectionTitle
                  title="Identification summary"
                  description="Review the evidence and identification candidates returned by the BIOVERSE analysis workflow."
                />

                <div style={styles.grid}>
                  <div>
                    <p style={styles.smallText}>Sample</p>
                    <strong>
                      {results.input?.sampleName ||
                        results.input?.specimenType ||
                        "Unnamed sample"}
                    </strong>
                  </div>

                  <div>
                    <p style={styles.smallText}>Discipline</p>
                    <strong>
                      {results.input?.discipline ||
                        IDENTIFICATION_DISCIPLINES.find(
                          (item) =>
                            item.id === results.input?.disciplineId
                        )?.name ||
                        "Not specified"}
                    </strong>
                  </div>

                  <div>
                    <p style={styles.smallText}>Candidates found</p>
                    <strong>{candidateList.length}</strong>
                  </div>

                  <div>
                    <p style={styles.smallText}>Analysis status</p>
                    <strong>{results.status || "Completed"}</strong>
                  </div>
                </div>

                <hr style={styles.divider} />

                <p style={styles.smallText}>
                  {results.message ||
                    "Compare each candidate against the supplied evidence before drawing a conclusion."}
                </p>

                {results.aiAvailable ? (
                  <span style={styles.badge}>
                    AI analysis completed
                  </span>
                ) : (
                  <span
                    style={{
                      ...styles.badge,
                      background: "#fff0dc",
                      color: "#9a5b0b",
                    }}
                  >
                    Local reference fallback
                  </span>
                )}

                {results.provider && (
                  <p style={styles.smallText}>
                    AI provider: {results.provider}
                    {results.model ? ` · ${results.model}` : ""}
                  </p>
                )}

                {results.input?.imageProvided && (
                  <p style={styles.smallText}>
                    <ImageIcon
                      size={14}
                      style={{ verticalAlign: "middle" }}
                    />{" "}
                    Image evidence was supplied.
                    {results.automatedImageAnalysis
                      ? " The image was sent for AI analysis."
                      : " Automated image analysis was not completed."}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleSaveResult}
                  style={styles.button}
                >
                  <Save size={16} />
                  Save Identification Record
                </button>
              </div>

              {results.aiReport && (
                <div
                  style={{
                    ...styles.card,
                    border: "1px solid #b8e4d3",
                  }}
                >
                  <SectionTitle
                    title="BIOVERSE AI Scientific Report"
                    description="AI-generated interpretation of the submitted evidence. Findings must be independently reviewed."
                  />

                  {results.aiReport.imageAssessment && (
                    <div
                      style={{
                        padding: "13px",
                        borderRadius: "10px",
                        background: "#f0faf7",
                        marginBottom: "14px",
                      }}
                    >
                      <strong>Image assessment</strong>

                      <div style={styles.smallText}>
                        <AIResponseRenderer
                          content={
                            results.aiReport.imageAssessment.description ||
                            "No image description was returned."
                          }
                        />
                      </div>

                      <p style={styles.smallText}>
                        Image usable:{" "}
                        {results.aiReport.imageAssessment.usable
                          ? "Yes"
                          : "No / uncertain"}
                      </p>

                      <ReportList
                        title="Image quality limitations"
                        items={
                          results.aiReport.imageAssessment
                            .qualityLimitations
                        }
                      />
                    </div>
                  )}

                  <ReportList
                    title="Observed scientific features"
                    items={results.aiReport.observedFeatures}
                  />

                  <div style={{ marginTop: "18px" }}>
                    <strong>Scientific explanation</strong>

                    <div style={{ lineHeight: 1.7, fontSize: "13px" }}>
                      <AIResponseRenderer
                        content={
                          results.aiReport.scientificExplanation ||
                          "No extended scientific explanation was provided."
                        }
                      />
                    </div>
                  </div>

                  <div style={{ marginTop: "18px" }}>
                    <strong>AI conclusion</strong>

                    <div style={{ lineHeight: 1.7, fontSize: "13px" }}>
                      <AIResponseRenderer
                        content={
                          results.aiReport.conclusion ||
                          "The AI did not provide a definitive conclusion."
                        }
                      />
                    </div>
                  </div>

                  <ReportList
                    title="Recommended scientific methods"
                    items={results.aiReport.recommendedMethods}
                  />

                  <ReportList
                    title="Additional evidence needed"
                    items={results.aiReport.additionalEvidenceNeeded}
                  />

                  <ReportList
                    title="Scientific limitations"
                    items={results.aiReport.limitations}
                  />

                  <div
                    style={{
                      marginTop: "18px",
                      padding: "12px",
                      borderRadius: "9px",
                      background: "#fff7e6",
                      color: "#805b12",
                    }}
                  >
                    <strong style={{ fontSize: "12px" }}>
                      Human scientific review required
                    </strong>

                    <p style={{ ...styles.smallText, color: "#805b12" }}>
                      AI-generated findings are not confirmed
                      identifications. Use validated laboratory methods,
                      appropriate references and qualified scientific
                      judgement before accepting a conclusion.
                    </p>
                  </div>
                </div>
              )}

              {Array.isArray(results.aiReport?.candidates) &&
                results.aiReport.candidates.length > 0 && (
                  <div style={styles.card}>
                    <SectionTitle
                      title="AI identification candidates"
                      description="Possible identifications proposed by the AI model."
                    />

                    {results.aiReport.candidates.map(
                      (candidate, index) => (
                        <div
                          key={`${candidate.name}-${index}`}
                          style={{
                            padding: "14px 0",
                            borderBottom:
                              "1px solid var(--border-color, #e5e9eb)",
                          }}
                        >
                          <h3 style={{ margin: "0 0 8px" }}>
                            {candidate.name ||
                              "Unidentified candidate"}
                          </h3>

                          <span style={styles.badge}>
                            {candidate.confidence || "Uncertain"} confidence
                          </span>

                          <span style={styles.badge}>
                            {candidate.classification ||
                              "Classification unavailable"}
                          </span>

                          {candidate.explanation && (
                            <div
                              style={{
                                fontSize: "13px",
                                lineHeight: 1.6,
                              }}
                            >
                              <AIResponseRenderer
                                content={candidate.explanation}
                              />
                            </div>
                          )}

                          <ReportList
                            title="Supporting evidence"
                            items={candidate.supportingEvidence}
                          />

                          <ReportList
                            title="Contradicting evidence"
                            items={candidate.contradictingEvidence}
                          />
                        </div>
                      )
                    )}
                  </div>
                )}

              {candidateList.length === 0 ? (
                <EmptyState
                  title="No matching references found"
                  description="Try adding more detailed observations, laboratory findings or measurements, then run the identification again."
                />
              ) : (
                <div>
                  <SectionTitle
                    title="Reference catalogue matches"
                    description="These candidates come from the local BIOVERSE reference catalogue. Their numerical scores are matching scores, not probabilities of scientific certainty."
                  />

                  {candidateList.map((candidate, index) => {
                    const isAI =
                      candidate.source === "Gemini AI" ||
                      String(candidate.specimenId || "").startsWith(
                        "ai-candidate-"
                      );

                    const numericScore = Number(
                      candidate.score ?? candidate.confidence
                    );

                    const score = Number.isFinite(numericScore)
                      ? Math.max(0, Math.min(100, numericScore))
                      : null;

                    return (
                      <div
                        key={
                          candidate.specimenId ||
                          candidate.id ||
                          `${candidate.name}-${index}`
                        }
                        style={styles.card}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            flexWrap: "wrap",
                            gap: "10px",
                          }}
                        >
                          <div>
                            <span style={styles.badge}>
                              Candidate {index + 1}
                            </span>

                            <h3 style={{ margin: "10px 0 5px" }}>
                              {candidate.name || "Unnamed candidate"}
                            </h3>

                            <p style={styles.smallText}>
                              {candidate.category || "Uncategorised"}
                              {" · "}
                              {candidate.specimenType ||
                                "Specimen type unspecified"}
                            </p>
                          </div>

                          <div style={{ minWidth: "95px" }}>
                            {isAI ? (
                              <>
                                <strong
                                  style={{
                                    fontSize: "16px",
                                    color: "#087f70",
                                  }}
                                >
                                  {candidate.confidenceLabel ||
                                    candidate.confidence ||
                                    "Uncertain"}
                                </strong>
                                <p style={styles.smallText}>
                                  AI confidence
                                </p>
                              </>
                            ) : (
                              <>
                                <strong
                                  style={{
                                    fontSize: "22px",
                                    color: "#087f70",
                                  }}
                                >
                                  {score === null
                                    ? "—"
                                    : `${score.toFixed(0)}%`}
                                </strong>
                                <p style={styles.smallText}>
                                  Reference match score
                                </p>
                              </>
                            )}
                          </div>
                        </div>

                        {score !== null && !isAI && (
                          <div
                            style={{
                              width: "100%",
                              height: "8px",
                              background: "#e5eeee",
                              borderRadius: "10px",
                              overflow: "hidden",
                              margin: "12px 0",
                            }}
                          >
                            <div
                              style={{
                                width: `${score}%`,
                                height: "100%",
                                background: "#087f70",
                                borderRadius: "10px",
                              }}
                            />
                          </div>
                        )}

                        {candidate.description && (
                          <p
                            style={{
                              lineHeight: 1.6,
                              fontSize: "13px",
                            }}
                          >
                            {candidate.description}
                          </p>
                        )}

                        {candidate.reasons?.length > 0 && (
                          <div>                            <strong style={{ fontSize: "13px" }}>
                              Supporting evidence
                            </strong>

                            <ul style={styles.smallText}>
                              {candidate.reasons.map((reason, i) => (
                                <li key={i}>
                                  <AIResponseRenderer content={reason} />
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {candidate.warnings?.length > 0 && (
                          <div
                            style={{
                              background: "#fff7e6",
                              padding: "10px",
                              borderRadius: "8px",
                              marginTop: "10px",
                            }}
                          >
                            <strong style={{ fontSize: "12px" }}>
                              Limitations and warnings
                            </strong>

                            <ul style={styles.smallText}>
                              {candidate.warnings.map((warning, i) => (
                                <li key={i}>
                                  <AIResponseRenderer content={warning} />
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {candidate.source && (
                          <p style={styles.smallText}>
                            Source: {candidate.source}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {activeTab === "catalogue" && (
        <div style={styles.card}>
          <SectionTitle
            title="Scientific Reference Catalogue"
            description="Browse available reference specimens and scientific records."
          />

          <label style={styles.label}>Search references</label>

          <div style={{ position: "relative" }}>
            <Search
              size={17}
              style={{
                position: "absolute",
                left: "12px",
                top: "13px",
                color: "#87949a",
              }}
            />

            <input
              style={{ ...styles.input, paddingLeft: "38px" }}
              value={catalogueSearch}
              onChange={(event) => setCatalogueSearch(event.target.value)}
              placeholder="Search specimens, features or scientific terms..."
            />
          </div>

          <div style={styles.grid}>
            <div>
              <label style={styles.label}>Discipline filter</label>

              <select
                style={styles.input}
                value={catalogueDiscipline}
                onChange={(event) => {
                  setCatalogueDiscipline(event.target.value);
                  setCatalogueCategory("all");
                }}
              >
                <option value="all">All disciplines</option>

                {IDENTIFICATION_DISCIPLINES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={styles.label}>Category filter</label>

              <select
                style={styles.input}
                value={catalogueCategory}
                onChange={(event) =>
                  setCatalogueCategory(event.target.value)
                }
              >
                <option value="all">All categories</option>

                {catalogueCategories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p style={styles.smallText}>
            {catalogueRecords.length} reference record(s) found.
          </p>

          {catalogueRecords.length === 0 ? (
            <EmptyState
              title="No reference records found"
              description="Try a different search term or remove one of the filters."
            />
          ) : (
            catalogueRecords.map((item, index) => (
              <div
                key={item.id || index}
                style={{
                  padding: "14px 0",
                  borderBottom:
                    "1px solid var(--border-color, #e5e9eb)",
                }}
              >
                <h3 style={{ margin: "0 0 7px", fontSize: "16px" }}>
                  {item.name || "Unnamed reference"}
                </h3>

                <div>
                  <span style={styles.badge}>
                    {item.category || "Uncategorised"}
                  </span>

                  <span style={styles.badge}>
                    {item.specimenType || "Specimen"}
                  </span>
                </div>

                <p style={styles.smallText}>
                  {item.description || "No description available."}
                </p>

                {item.identifyingFeatures?.length > 0 && (
                  <div>
                    <strong style={{ fontSize: "12px" }}>
                      Identifying features
                    </strong>

                    <ul style={styles.smallText}>
                      {item.identifyingFeatures.map((feature, i) => (
                        <li key={i}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {item.methods?.length > 0 && (
                  <p style={styles.smallText}>
                    Methods: {item.methods.join(", ")}
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === "history" && (
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "10px",
              marginBottom: "15px",
            }}
          >
            <div>
              <h2 style={{ margin: "0 0 5px" }}>
                Identification History
              </h2>

              <p style={styles.smallText}>
                Previously saved sample investigations.
              </p>
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <button
                type="button"
                onClick={loadHistory}
                style={styles.secondaryButton}
              >
                <RefreshCw size={15} />
                Refresh
              </button>

              <button
                type="button"
                onClick={handleClearHistory}
                style={{
                  ...styles.secondaryButton,
                  color: "#b42318",
                }}
                disabled={!history.length}
              >
                <Trash2 size={15} />
                Clear all
              </button>
            </div>
          </div>

          {history.length === 0 ? (
            <EmptyState
              title="No saved investigations"
              description="When you save an identification result, it will appear here."
            />
          ) : (
            history.map((record, index) => {
              const input = record.input || record;

              const recordId =
                record.id ||
                record.recordId ||
                record.savedAt ||
                index;

              return (
                <div key={recordId} style={styles.card}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: "12px",
                      flexWrap: "wrap",
                    }}
                  >
                    <div>
                      <h3 style={{ margin: "0 0 7px" }}>
                        {input.sampleName ||
                          input.specimenType ||
                          "Unnamed investigation"}
                      </h3>

                      <p style={styles.smallText}>
                        {input.discipline ||
                          IDENTIFICATION_DISCIPLINES.find(
                            (item) => item.id === input.disciplineId
                          )?.name ||
                          "Discipline unavailable"}
                      </p>

                      <p style={styles.smallText}>
                        {safeDate(
                          record.savedAt ||
                          record.createdAt ||
                          record.date
                        )}
                      </p>
                    </div>

                    <span style={styles.badge}>
                      {record.status || "Saved"}
                    </span>
                  </div>

                  <p style={styles.smallText}>
                    {input.observations
                      ? input.observations.slice(0, 180)
                      : "No observation summary available."}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      flexWrap: "wrap",
                    }}
                  >
                    <button
                      type="button"
                      style={styles.button}
                      onClick={() => openHistoryRecord(record)}
                    >
                      <Eye size={15} />
                      View record
                    </button>

                    <button
                      type="button"
                      style={{
                        ...styles.secondaryButton,
                        color: "#b42318",
                      }}
                      onClick={() => handleDeleteRecord(record.id)}
                      disabled={!record.id}
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {activeTab === "engine" && (
        <div>
          <div style={styles.card}>
            <SectionTitle
              title="Identification Engine"
              description="Technical overview of the BIOVERSE sample identification system."
            />

            {(() => {
              let info = null;

              try {
                info = getIdentificationEngineInfo();
              } catch {
                info = null;
              }

              return (
                <>
                  {info && typeof info === "object" ? (
                    <div>
                      {Object.entries(info).map(([key, value]) => (
                        <div
                          key={key}
                          style={{
                            padding: "10px 0",
                            borderBottom:
                              "1px solid var(--border-color, #e5e9eb)",
                          }}
                        >
                          <strong style={{ fontSize: "13px" }}>
                            {key.replace(/([A-Z])/g, " $1")}
                          </strong>

                          <p style={styles.smallText}>
                            {typeof value === "object"
                              ? JSON.stringify(value)
                              : String(value)}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={styles.smallText}>
                      Engine information is not currently available.
                    </p>
                  )}
                </>
              );
            })()}
          </div>

          <div style={styles.card}>
            <SectionTitle title="Supported disciplines" />

            <div style={styles.grid}>
              {IDENTIFICATION_DISCIPLINES.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: "13px",
                    border: "1px solid var(--border-color, #e1e8eb)",
                    borderRadius: "10px",
                  }}
                >
                  <strong>{item.name}</strong>

                  <p style={styles.smallText}>
                    {item.group || "Life Science"}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.card}>
            <SectionTitle title="Available identification methods" />

            <div style={styles.grid}>
              {IDENTIFICATION_METHODS.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: "13px",
                    border: "1px solid var(--border-color, #e1e8eb)",
                    borderRadius: "10px",
                  }}
                >
                  <strong>{item.name}</strong>

                  <p style={styles.smallText}>
                    {item.description ||
                      "Scientific identification method."}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.card}>
            <SectionTitle title="AI and identification capabilities" />

            <div style={{ lineHeight: 1.8, fontSize: "13px" }}>
              <p>
                <CheckCircle2
                  size={15}
                  style={{
                    color: "#087f70",
                    verticalAlign: "middle",
                  }}
                />{" "}
                AI-assisted scientific evidence interpretation.
              </p>

              <p>
                <CheckCircle2
                  size={15}
                  style={{
                    color: "#087f70",
                    verticalAlign: "middle",
                  }}
                />{" "}
                Supported image analysis through the Gemini model.
              </p>

              <p>
                <CheckCircle2
                  size={15}
                  style={{
                    color: "#087f70",
                    verticalAlign: "middle",
                  }}
                />{" "}
                Multidisciplinary reference catalogue matching.
              </p>

              <p>
                <CheckCircle2
                  size={15}
                  style={{
                    color: "#087f70",
                    verticalAlign: "middle",
                  }}
                />{" "}
                Scientific explanations and recommended methods.
              </p>

              <p>
                <CheckCircle2
                  size={15}
                  style={{
                    color: "#087f70",
                    verticalAlign: "middle",
                  }}
                />{" "}
                Saved investigation history.
              </p>

              <hr style={styles.divider} />

              <p>
                <AlertTriangle
                  size={15}
                  style={{
                    color: "#b7791f",
                    verticalAlign: "middle",
                  }}
                />{" "}
                AI suggestions are not definitive scientific
                identifications.
              </p>

              <p>
                <AlertTriangle
                  size={15}
                  style={{
                    color: "#b7791f",
                    verticalAlign: "middle",
                  }}
                />{" "}
                DNA sequence analysis still requires dedicated
                validated molecular analysis workflows.
              </p>

              <p>
                <AlertTriangle
                  size={15}
                  style={{
                    color: "#b7791f",
                    verticalAlign: "middle",
                  }}
                />{" "}
                Laboratory confirmation requires actual laboratory
                procedures and validated results.
              </p>

              <p>
                <AlertTriangle
                  size={15}
                  style={{
                    color: "#b7791f",
                    verticalAlign: "middle",
                  }}
                />{" "}
                This educational tool must not replace professional
                medical diagnosis or laboratory confirmation.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}