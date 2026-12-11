import React, { useMemo, useState } from "react";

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


const COLORS = {
  primary: "#16835d",
  primaryDark: "#116647",
  primaryLight: "#e8f5ed",
  background: "#f5f8f6",
  surface: "#ffffff",
  text: "#243c31",
  muted: "#82948a",
  border: "#e2ebe5",
  danger: "#c74646",
  warning: "#a66b19",
  blue: "#3978b9",
};

const buttonBase = {
  border: "none",
  borderRadius: 9,
  padding: "11px 15px",
  fontSize: 12,
  fontWeight: 700,
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 7,
};

const inputBase = {
  width: "100%",
  boxSizing: "border-box",
  padding: "12px",
  borderRadius: 9,
  border: `1px solid ${COLORS.border}`,
  background: "#fff",
  color: COLORS.text,
  fontSize: 13,
  outlineColor: COLORS.primary,
};

const cardStyle = {
  background: COLORS.surface,
  border: `1px solid ${COLORS.border}`,
  borderRadius: 14,
  padding: 18,
  marginBottom: 15,
  boxShadow: "0 3px 12px rgba(30,70,45,0.035)",
};


function SectionTitle({ title, subtitle, icon: Icon }) {
  return (
    <div style={{ marginBottom: 17 }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: 9,
        marginBottom: 5,
      }}>
        {Icon && <Icon size={18} color={COLORS.primary} />}

        <h3 style={{
          margin: 0,
          fontSize: 15,
          color: COLORS.text,
        }}>
          {title}
        </h3>
      </div>

      {subtitle && (
        <p style={{
          margin: 0,
          fontSize: 11,
          color: COLORS.muted,
          lineHeight: 1.6,
        }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}


function Field({ label, children, hint }) {
  return (
    <div style={{ marginBottom: 15 }}>
      <label style={{
        display: "block",
        fontSize: 12,
        fontWeight: 700,
        marginBottom: 7,
        color: COLORS.text,
      }}>
        {label}
      </label>

      {children}

      {hint && (
        <div style={{
          fontSize: 10,
          color: COLORS.muted,
          marginTop: 5,
        }}>
          {hint}
        </div>
      )}
    </div>
  );
}


function Badge({ children, color = COLORS.primary }) {
  return (
    <span style={{
      display: "inline-flex",
      alignItems: "center",
      padding: "5px 9px",
      borderRadius: 20,
      background: `${color}15`,
      color,
      fontSize: 10,
      fontWeight: 800,
      textTransform: "uppercase",
      letterSpacing: ".3px",
    }}>
      {children}
    </span>
  );
}


function ConfidenceBadge({ confidence }) {
  const settings = {
    high: { label: "High similarity", color: "#16835d" },
    moderate: { label: "Moderate similarity", color: "#b47a20" },
    low: { label: "Low similarity", color: "#bd6b32" },
    unconfirmed: { label: "Unconfirmed", color: "#89958d" },
  };

  const item = settings[confidence] || settings.unconfirmed;

  return <Badge color={item.color}>{item.label}</Badge>;
}


function EmptyState({
  title,
  description,
  icon: Icon = Search,
}) {
  return (
    <div style={{
      padding: 35,
      textAlign: "center",
      color: COLORS.muted,
    }}>
      <Icon size={32} style={{ opacity: 0.5 }} />

      <h3 style={{
        fontSize: 14,
        color: COLORS.text,
        margin: "12px 0 5px",
      }}>
        {title}
      </h3>

      <p style={{
        fontSize: 12,
        lineHeight: 1.7,
        maxWidth: 360,
        margin: "auto",
      }}>
        {description}
      </p>
    </div>
  );
}


function TabButton({ active, onClick, icon: Icon, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        ...buttonBase,
        background: active ? COLORS.primary : "#fff",
        color: active ? "#fff" : COLORS.muted,
        border: `1px solid ${
          active ? COLORS.primary : COLORS.border
        }`,
        flex: "1 1 auto",
      }}
    >
      <Icon size={15} />
      {children}
    </button>
  );
}


function CandidateCard({ candidate, index }) {
  return (
    <div style={{
      border: `1px solid ${COLORS.border}`,
      borderRadius: 12,
      padding: 15,
      marginBottom: 12,
      background: "#fff",
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 10,
        flexWrap: "wrap",
      }}>
        <div>
          <div style={{
            color: COLORS.primary,
            fontSize: 10,
            fontWeight: 800,
          }}>
            REFERENCE MATCH #{index + 1}
          </div>

          <h3 style={{
            fontSize: 16,
            margin: "6px 0",
            color: COLORS.text,
          }}>
            {candidate.name}
          </h3>

          <div style={{
            fontSize: 11,
            color: COLORS.muted,
          }}>
            {candidate.category} · {candidate.specimenType}
          </div>
        </div>

        <ConfidenceBadge confidence={candidate.confidence} />
      </div>

      <div style={{
        height: 8,
        borderRadius: 10,
        background: "#edf2ef",
        margin: "15px 0 7px",
        overflow: "hidden",
      }}>
        <div style={{
          height: "100%",
          width: `${candidate.score}%`,
          background: COLORS.primary,
          borderRadius: 10,
        }} />
      </div>

      <div style={{
        fontSize: 10,
        color: COLORS.muted,
        marginBottom: 12,
      }}>
        Similarity score: {candidate.score}/100
        {" "}— not a probability of correct identification.
      </div>

      <p style={{
        fontSize: 12,
        lineHeight: 1.7,
        color: COLORS.text,
      }}>
        {candidate.description}
      </p>

      {candidate.reasons?.length > 0 && (
        <div style={{
          background: COLORS.primaryLight,
          padding: 12,
          borderRadius: 9,
          marginTop: 12,
        }}>
          <strong style={{
            fontSize: 11,
            color: COLORS.primaryDark,
          }}>
            Matching evidence
          </strong>

          {candidate.reasons.map((reason, index) => (
            <div key={index} style={{
              display: "flex",
              gap: 7,
              fontSize: 11,
              marginTop: 7,
              lineHeight: 1.5,
              color: COLORS.text,
            }}>
              <CheckCircle2
                size={13}
                color={COLORS.primary}
                style={{ flexShrink: 0 }}
              />
              {reason}
            </div>
          ))}
        </div>
      )}

      {candidate.warnings?.filter(Boolean).length > 0 && (
        <div style={{
          background: "#fff7eb",
          border: "1px solid #f2e4c8",
          padding: 12,
          borderRadius: 9,
          marginTop: 10,
        }}>
          <strong style={{
            fontSize: 11,
            color: COLORS.warning,
          }}>
            Scientific limitations
          </strong>

          {candidate.warnings.filter(Boolean).map(
            (warning, index) => (
              <p key={index} style={{
                fontSize: 11,
                lineHeight: 1.6,
                margin: "6px 0 0",
                color: "#795c31",
              }}>
                {warning}
              </p>
            )
          )}
        </div>
      )}
    </div>
  );
}


export default function SampleIdentificationCentre() {
  const [activeTab, setActiveTab] = useState("identify");

  const [disciplineId, setDisciplineId] = useState("");
  const [category, setCategory] = useState("");
  const [sampleName, setSampleName] = useState("");
  const [specimenType, setSpecimenType] = useState("");

  const [observations, setObservations] = useState("");
  const [features, setFeatures] = useState("");
  const [testResults, setTestResults] = useState("");
  const [measurements, setMeasurements] = useState("");
  const [notes, setNotes] = useState("");

  const [selectedMethods, setSelectedMethods] = useState([]);
  const [selectedEvidence, setSelectedEvidence] = useState([]);

  const [results, setResults] = useState(null);

  const [history, setHistory] = useState(() =>
    getIdentificationHistory()
  );

  const [catalogueSearch, setCatalogueSearch] = useState("");
  const [catalogueDiscipline, setCatalogueDiscipline] = useState("");

  const [showAllCandidates, setShowAllCandidates] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const selectedDiscipline = useMemo(
    () => IDENTIFICATION_DISCIPLINES.find(
      (item) => item.id === disciplineId
    ) || null,
    [disciplineId]
  );

  const availableCategories =
    selectedDiscipline?.categories || [];

  const availableMethods =
    selectedDiscipline?.methods || [];

  const catalogueResults = useMemo(
    () => searchSampleSpecimens(catalogueSearch),
    [catalogueSearch]
  );

  const filteredCatalogue = useMemo(() => {
    if (!catalogueDiscipline) return catalogueResults;

    return catalogueResults.filter(
      (item) => item.disciplineId === catalogueDiscipline
    );
  }, [catalogueResults, catalogueDiscipline]);

  const engineInfo = useMemo(
    () => getIdentificationEngineInfo(),
    []
  );

  const disciplineName = (id) =>
    IDENTIFICATION_DISCIPLINES.find(
      (item) => item.id === id
    )?.name || id;

  function notify(message) {
    setNotice(message);
    setError("");
    window.setTimeout(() => setNotice(""), 3500);
  }

  function toggleSelection(value, selected, setter) {
    setter(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value]
    );
  }

  function handleDisciplineChange(value) {
    setDisciplineId(value);
    setCategory("");
    setSelectedMethods([]);
    setResults(null);
    setError("");
  }

  function resetForm() {
    setDisciplineId("");
    setCategory("");
    setSampleName("");
    setSpecimenType("");
    setObservations("");
    setFeatures("");
    setTestResults("");
    setMeasurements("");
    setNotes("");
    setSelectedMethods([]);
    setSelectedEvidence([]);
    setResults(null);
    setError("");
    setNotice("");
  }

  function handleIdentify() {
    setError("");
    setNotice("");

    const input = {
      disciplineId,
      category,
      sampleName,
      specimenType,

      observations: observations
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),

      identifyingFeatures: features
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),

      testResults: testResults
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),

      measurements: measurements
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),

      methods: selectedMethods,
      evidenceTypes: selectedEvidence,
      notes,
    };

    const response = identifySample(input);

    if (!response.success) {
      setError(
        response.errors?.join(" ") ||
        "The submitted information could not be processed."
      );
      return;
    }

    setResults(response);
    setShowAllCandidates(false);
    setActiveTab("results");
  }

  function handleSaveRecord() {
    if (!results?.success) {
      setError("There is no identification result to save.");
      return;
    }

    const response = saveIdentificationRecord(results.input);

    if (!response.success) {
      setError(
        response.message ||
        "The identification record could not be saved."
      );
      return;
    }

    setHistory(getIdentificationHistory());
    notify("Identification record saved successfully.");
  }

  function handleDeleteRecord(id) {
    const deleted = deleteIdentificationRecord(id);

    if (!deleted) {
      setError("The record could not be deleted.");
      return;
    }

    setHistory(getIdentificationHistory());
    notify("Identification record deleted.");
  }

  function handleClearHistory() {
    if (!history.length) return;

    const confirmed = window.confirm(
      "Delete all saved identification records from this browser?"
    );

    if (!confirmed) return;

    const cleared = clearIdentificationHistory();

    if (cleared) {
      setHistory([]);
      notify("Identification history cleared.");
    } else {
      setError("History could not be cleared.");
    }
  }

  function loadReference(item) {
    setDisciplineId(item.disciplineId);
    setCategory(item.category);
    setSampleName(item.name);
    setSpecimenType(item.specimenType);

    setFeatures(
      Array.isArray(item.identifyingFeatures)
        ? item.identifyingFeatures.join("\n")
        : ""
    );

    setSelectedMethods(
      Array.isArray(item.methods) ? item.methods : []
    );

    setResults(null);
    setError("");
    setActiveTab("identify");

    notify(`${item.name} loaded as a reference example.`);
  }

  function openSavedRecord(record) {
    if (!record?.input) return;

    const input = record.input;

    setDisciplineId(input.disciplineId || "");
    setCategory(input.category || "");
    setSampleName(input.sampleName || "");
    setSpecimenType(input.specimenType || "");

    setObservations(
      Array.isArray(input.observations)
        ? input.observations.join("\n")
        : ""
    );

    setFeatures(
      Array.isArray(input.identifyingFeatures)
        ? input.identifyingFeatures.join("\n")
        : ""
    );

    setTestResults(
      Array.isArray(input.testResults)
        ? input.testResults.join("\n")
        : ""
    );

    setMeasurements(
      Array.isArray(input.measurements)
        ? input.measurements.join("\n")
        : ""
    );

    setSelectedMethods(input.methods || []);
    setSelectedEvidence(input.evidenceTypes || []);
    setNotes(input.notes || "");

    const response = identifySample(input);

    if (response.success) {
      setResults(response);
      setActiveTab("results");
    } else {
      setError("This saved record could not be reopened.");
    }
  }

  return (
    <div style={{
      minHeight: "100%",
      background: COLORS.background,
      padding: "18px",
      color: COLORS.text,
      boxSizing: "border-box",
    }}>
      {/* HEADER */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 15,
        marginBottom: 20,
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 9,
        }}>
          <div style={{
            width: 42,
            height: 42,
            borderRadius: 12,
            background: COLORS.primaryLight,
            display: "grid",
            placeItems: "center",
          }}>
            <Microscope size={22} color={COLORS.primary} />
          </div>

          <div>
            <h1 style={{
              fontSize: 22,
              margin: 0,
              color: COLORS.text,
            }}>
              Sample Identification Centre
            </h1>

            <p style={{
              fontSize: 11,
              color: COLORS.muted,
              margin: "5px 0 0",
            }}>
              Explore, examine and compare scientific samples
              across 14 life-science disciplines.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={resetForm}
          style={{
            ...buttonBase,
            background: "#fff",
            color: COLORS.text,
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <RefreshCw size={14} />
          Reset workspace
        </button>
      </div>


      {/* STATISTICS */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(135px, 1fr))",
        gap: 10,
        marginBottom: 18,
      }}>
        {[
          {
            label: "Disciplines",
            value: IDENTIFICATION_DISCIPLINES.length,
            icon: BookOpen,
          },
          {
            label: "Methods",
            value: IDENTIFICATION_METHODS.length,
            icon: Microscope,
          },
          {
            label: "Reference records",
            value: SAMPLE_SPECIMENS.length,
            icon: Database,
          },
          {
            label: "Saved records",
            value: history.length,
            icon: ClipboardList,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.label} style={{
              ...cardStyle,
              margin: 0,
              padding: 14,
              display: "flex",
              alignItems: "center",
              gap: 11,
            }}>
              <div style={{
                width: 35,
                height: 35,
                borderRadius: 10,
                background: COLORS.primaryLight,
                display: "grid",
                placeItems: "center",
                flexShrink: 0,
              }}>
                <Icon size={17} color={COLORS.primary} />
              </div>

              <div>
                <div style={{
                  fontSize: 19,
                  fontWeight: 800,
                  color: COLORS.text,
                }}>
                  {item.value}
                </div>

                <div style={{
                  fontSize: 10,
                  color: COLORS.muted,
                }}>
                  {item.label}
                </div>
              </div>
            </div>
          );
        })}
      </div>


      {/* NOTIFICATIONS */}
      {notice && (
        <div style={{
          padding: 12,
          background: "#eaf7ef",
          border: "1px solid #cce9d5",
          borderRadius: 9,
          color: COLORS.primaryDark,
          fontSize: 12,
          marginBottom: 12,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}>
          <CheckCircle2 size={16} />
          {notice}
        </div>
      )}

      {error && (
        <div style={{
          padding: 12,
          background: "#fff0f0",
          border: "1px solid #f1d0d0",
          borderRadius: 9,
          color: COLORS.danger,
          fontSize: 12,
          marginBottom: 12,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}>
          <AlertTriangle size={16} />
          {error}
        </div>
      )}


      {/* NAVIGATION */}
      <div style={{
        display: "flex",
        gap: 8,
        flexWrap: "wrap",
        marginBottom: 18,
      }}>
        <TabButton
          active={activeTab === "identify"}
          onClick={() => setActiveTab("identify")}
          icon={Microscope}
        >
          Identify Sample
        </TabButton>

        <TabButton
          active={activeTab === "results"}
          onClick={() => setActiveTab("results")}
          icon={ClipboardList}
        >
          Results
        </TabButton>

        <TabButton
          active={activeTab === "catalogue"}
          onClick={() => setActiveTab("catalogue")}
          icon={Database}
        >
          Reference Catalogue
        </TabButton>

        <TabButton
          active={activeTab === "history"}
          onClick={() => {
            setHistory(getIdentificationHistory());
            setActiveTab("history");
          }}
          icon={History}
        >
          History
        </TabButton>

        <TabButton
          active={activeTab === "about"}
          onClick={() => setActiveTab("about")}
          icon={Info}
        >
          Engine Information
        </TabButton>
      </div>


      {/* IDENTIFICATION WORKSPACE */}
      {activeTab === "identify" && (
        <>
          <div style={cardStyle}>
            <SectionTitle
              title="Start a new identification"
              subtitle="Choose the scientific discipline and describe the sample or data you want to examine."
              icon={Search}
            />

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 15,
            }}>
              <Field label="Scientific discipline">
                <select
                  value={disciplineId}
                  onChange={(event) =>
                    handleDisciplineChange(event.target.value)
                  }
                  style={inputBase}
                >
                  <option value="">Select a discipline</option>

                  {IDENTIFICATION_DISCIPLINES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Sample category">
                <select
                  value={category}
                  onChange={(event) => {
                    setCategory(event.target.value);
                    setResults(null);
                  }}
                  style={inputBase}
                  disabled={!disciplineId}
                >
                  <option value="">Select a category</option>

                  {availableCategories.map((item) => (
                    <option
                      key={typeof item === "string" ? item : item.id}
                      value={typeof item === "string" ? item : item.id}
                    >
                      {typeof item === "string" ? item : item.name}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Sample or data name">
                <input
                  value={sampleName}
                  onChange={(event) => setSampleName(event.target.value)}
                  placeholder="e.g. Unknown bacterial isolate"
                  style={inputBase}
                />
              </Field>

              <Field label="Sample type">
                <input
                  value={specimenType}
                  onChange={(event) => setSpecimenType(event.target.value)}
                  placeholder="e.g. Tissue, culture, sequence, dataset"
                  style={inputBase}
                />
              </Field>
            </div>
          </div>


          <div style={cardStyle}>
            <SectionTitle
              title="Identification methods"
              subtitle="Select the methods used or planned for examining the sample."
              icon={FlaskConical}
            />

            {!disciplineId ? (
              <EmptyState
                title="Choose a discipline first"
                description="Available identification methods will appear after you select a discipline."
                icon={Filter}
              />
            ) : (
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                gap: 9,
              }}>
                {IDENTIFICATION_METHODS
                  .filter((method) =>
                    availableMethods.includes(method.id)
                  )
                  .map((method) => {
                    const active = selectedMethods.includes(method.id);

                    return (
                      <button
                        type="button"
                        key={method.id}
                        onClick={() =>
                          toggleSelection(
                            method.id,
                            selectedMethods,
                            setSelectedMethods
                          )
                        }
                        style={{
                          textAlign: "left",
                          border: `1px solid ${
                            active ? COLORS.primary : COLORS.border
                          }`,
                          background: active
                            ? COLORS.primaryLight
                            : "#fff",
                          borderRadius: 10,
                          padding: 12,
                          cursor: "pointer",
                        }}
                      >
                        <div style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 8,
                        }}>
                          <strong style={{
                            fontSize: 12,
                            color: COLORS.text,
                          }}>
                            {method.name}
                          </strong>

                          {active && (
                            <CheckCircle2
                              size={15}
                              color={COLORS.primary}
                            />
                          )}
                        </div>

                        <p style={{
                          fontSize: 10,
                          color: COLORS.muted,
                          lineHeight: 1.5,
                          margin: "7px 0 0",
                        }}>
                          {method.description}
                        </p>
                      </button>
                    );
                  })}
              </div>
            )}
          </div>


          <div style={cardStyle}>
            <SectionTitle
              title="Evidence and observations"
              subtitle="Enter actual observations, measurements and laboratory findings. Use separate lines for separate observations."
              icon={ClipboardList}
            />

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 15,
            }}>
              <Field
                label="General observations"
                hint="Describe what you observed during examination."
              >
                <textarea
                  value={observations}
                  onChange={(event) => setObservations(event.target.value)}
                  placeholder="Enter observations..."
                  rows={5}
                  style={{
                    ...inputBase,
                    resize: "vertical",
                  }}
                />
              </Field>

              <Field
                label="Identifying features"
                hint="Record structural, morphological or distinguishing features."
              >
                <textarea
                  value={features}
                  onChange={(event) => setFeatures(event.target.value)}
                  placeholder="Enter identifying features..."
                  rows={5}
                  style={{
                    ...inputBase,
                    resize: "vertical",
                  }}
                />
              </Field>

              <Field
                label="Test results"
                hint="Enter biochemical, immunological or other test findings."
              >
                <textarea
                  value={testResults}
                  onChange={(event) => setTestResults(event.target.value)}
                  placeholder="Enter test results..."
                  rows={5}
                  style={{
                    ...inputBase,
                    resize: "vertical",
                  }}
                />
              </Field>

              <Field
                label="Measurements and data"
                hint="Enter numerical measurements, markers or relevant data."
              >
                <textarea
                  value={measurements}
                  onChange={(event) => setMeasurements(event.target.value)}
                  placeholder="Enter measurements or data..."
                  rows={5}
                  style={{
                    ...inputBase,
                    resize: "vertical",
                  }}
                />
              </Field>
            </div>

            <Field
              label="Additional scientific notes"
              hint="Include sample source, preparation details or other useful context."
            >
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Additional notes..."
                rows={3}
                style={{
                  ...inputBase,
                  resize: "vertical",
                }}
              />
            </Field>
          </div>
          <div style={cardStyle}>
            <SectionTitle
              title="Evidence types"
              subtitle="Select the evidence available for this identification."
              icon={Database}
            />

            <div style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
            }}>
              {[
                "Visual observation",
                "Microscopy",
                "Morphological features",
                "Biochemical tests",
                "Molecular evidence",
                "Immunological tests",
                "Histological examination",
                "Computational data",
                "Measurements",
                "Literature reference",
              ].map((item) => {
                const active = selectedEvidence.includes(item);

                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() =>
                      toggleSelection(
                        item,
                        selectedEvidence,
                        setSelectedEvidence
                      )
                    }
                    style={{
                      ...buttonBase,
                      padding: "8px 11px",
                      fontSize: 10,
                      background: active
                        ? COLORS.primaryLight
                        : "#fff",
                      color: active
                        ? COLORS.primaryDark
                        : COLORS.muted,
                      border: `1px solid ${
                        active ? COLORS.primary : COLORS.border
                      }`,
                    }}
                  >
                    {active && <CheckCircle2 size={12} />}
                    {item}
                  </button>
                );
              })}
            </div>
          </div>


          <div style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
            flexWrap: "wrap",
            marginBottom: 18,
          }}>
            <button
              type="button"
              onClick={resetForm}
              style={{
                ...buttonBase,
                background: "#fff",
                color: COLORS.text,
                border: `1px solid ${COLORS.border}`,
              }}
            >
              Clear form
            </button>

            <button
              type="button"
              onClick={handleIdentify}
              style={{
                ...buttonBase,
                background: COLORS.primary,
                color: "#fff",
                padding: "13px 20px",
              }}
            >
              <Search size={15} />
              Analyse submitted evidence
            </button>
          </div>


          <div style={{
            padding: 13,
            borderRadius: 10,
            background: "#fff7eb",
            border: "1px solid #f0e2c7",
            display: "flex",
            gap: 9,
            alignItems: "flex-start",
            marginBottom: 18,
          }}>
            <AlertTriangle
              size={17}
              color={COLORS.warning}
              style={{ flexShrink: 0 }}
            />

            <p style={{
              margin: 0,
              fontSize: 11,
              color: "#795c31",
              lineHeight: 1.7,
            }}>
              This workspace compares submitted text evidence with
              available reference records. It does not currently
              perform automatic image recognition, laboratory testing,
              DNA sequencing or clinical diagnosis. Confirm important
              findings with validated scientific methods.
            </p>
          </div>
        </>
      )}


      {/* RESULTS */}
      {activeTab === "results" && (
        <div style={cardStyle}>
          <SectionTitle
            title="Identification results"
            subtitle="Review possible reference matches and the evidence supporting them."
            icon={ClipboardList}
          />

          {!results ? (
            <EmptyState
              title="No identification results yet"
              description="Submit sample details and evidence in the Identify Sample workspace to see possible reference matches."
              icon={Search}
            />
          ) : (
            <>
              <div style={{
                padding: 15,
                borderRadius: 10,
                background: COLORS.primaryLight,
                marginBottom: 16,
              }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  flexWrap: "wrap",
                }}>
                  <div>
                    <div style={{
                      fontSize: 10,
                      color: COLORS.primaryDark,
                      fontWeight: 800,
                      letterSpacing: ".4px",
                    }}>
                      ANALYSIS SUMMARY
                    </div>

                    <h3 style={{
                      fontSize: 17,
                      margin: "6px 0",
                      color: COLORS.text,
                    }}>
                      {results.input?.sampleName || "Unnamed sample"}
                    </h3>

                    <div style={{
                      fontSize: 11,
                      color: COLORS.muted,
                    }}>
                      {disciplineName(results.input?.disciplineId)}
                      {" · "}
                      {results.input?.category || "Category not specified"}
                    </div>
                  </div>

                  <Badge color={COLORS.primary}>
                    {results.status || "Analysis complete"}
                  </Badge>
                </div>

                <p style={{
                  fontSize: 12,
                  lineHeight: 1.7,
                  color: COLORS.text,
                  margin: "12px 0 0",
                }}>
                  {results.message ||
                    "The submitted evidence has been compared with available reference records."}
                </p>
              </div>


              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(125px, 1fr))",
                gap: 9,
                marginBottom: 18,
              }}>
                <div style={{
                  background: "#f7faf8",
                  borderRadius: 9,
                  padding: 12,
                }}>
                  <div style={{
                    fontSize: 19,
                    fontWeight: 800,
                    color: COLORS.text,
                  }}>
                    {results.totalCandidates ??
                      results.candidates?.length ??
                      0}
                  </div>

                  <div style={{
                    fontSize: 10,
                    color: COLORS.muted,
                  }}>
                    Reference matches
                  </div>
                </div>

                <div style={{
                  background: "#f7faf8",
                  borderRadius: 9,
                  padding: 12,
                }}>
                  <div style={{
                    fontSize: 19,
                    fontWeight: 800,
                    color: COLORS.text,
                  }}>
                    {results.candidates?.[0]?.score ?? 0}
                  </div>

                  <div style={{
                    fontSize: 10,
                    color: COLORS.muted,
                  }}>
                    Top similarity score
                  </div>
                </div>

                <div style={{
                  background: "#f7faf8",
                  borderRadius: 9,
                  padding: 12,
                }}>
                  <div style={{
                    fontSize: 19,
                    fontWeight: 800,
                    color: COLORS.text,
                  }}>
                    {results.candidates?.length || 0}
                  </div>

                  <div style={{
                    fontSize: 10,
                    color: COLORS.muted,
                  }}>
                    Candidates returned
                  </div>
                </div>
              </div>


              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 10,
                marginBottom: 13,
              }}>
                <h3 style={{
                  margin: 0,
                  fontSize: 14,
                  color: COLORS.text,
                }}>
                  Possible reference matches
                </h3>

                <div style={{
                  display: "flex",
                  gap: 8,
                  flexWrap: "wrap",
                }}>
                  <button
                    type="button"
                    onClick={handleSaveRecord}
                    style={{
                      ...buttonBase,
                      background: COLORS.primary,
                      color: "#fff",
                    }}
                  >
                    <Save size={13} />
                    Save record
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("identify")}
                    style={{
                      ...buttonBase,
                      background: "#fff",
                      color: COLORS.text,
                      border: `1px solid ${COLORS.border}`,
                    }}
                  >
                    Edit evidence
                  </button>
                </div>
              </div>


              {results.candidates?.length > 0 ? (
                <>
                  {(showAllCandidates
                    ? results.candidates
                    : results.candidates.slice(0, 3)
                  ).map((candidate, index) => (
                    <CandidateCard
                      key={candidate.specimenId || candidate.id || index}
                      candidate={candidate}
                      index={index}
                    />
                  ))}

                  {results.candidates.length > 3 && (
                    <button
                      type="button"
                      onClick={() =>
                        setShowAllCandidates((current) => !current)
                      }
                      style={{
                        ...buttonBase,
                        width: "100%",
                        background: "#f2f7f4",
                        color: COLORS.primaryDark,
                        border: `1px solid ${COLORS.border}`,
                        marginTop: 5,
                      }}
                    >
                      {showAllCandidates
                        ? "Show fewer matches"
                        : `Show all ${results.candidates.length} matches`}
                    </button>
                  )}
                </>
              ) : (
                <EmptyState
                  title="No close reference match found"
                  description="The current reference catalogue may not contain this sample. Add more observations or use additional validated tests before drawing a conclusion."
                  icon={Search}
                />
              )}


              <div style={{
                marginTop: 17,
                padding: 13,
                borderRadius: 9,
                background: "#fff7eb",
                border: "1px solid #f0e2c7",
                display: "flex",
                gap: 9,
                alignItems: "flex-start",
              }}>
                <Info
                  size={16}
                  color={COLORS.warning}
                  style={{ flexShrink: 0 }}
                />

                <p style={{
                  margin: 0,
                  fontSize: 11,
                  lineHeight: 1.7,
                  color: "#795c31",
                }}>
                  Similarity scores indicate how closely the entered
                  evidence matches catalogue descriptions. They are
                  not statistical probabilities and do not establish
                  a definitive scientific identity.
                </p>
              </div>
            </>
          )}
        </div>
      )}
      {/* REFERENCE CATALOGUE */}
      {activeTab === "catalogue" && (
        <div style={cardStyle}>
          <SectionTitle
            title="Scientific Reference Catalogue"
            subtitle="Browse available sample records and use them as reference examples when examining unknown samples."
            icon={Database}
          />

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: 12,
            marginBottom: 17,
          }}>
            <Field label="Search reference records">
              <div style={{ position: "relative" }}>
                <Search
                  size={15}
                  color={COLORS.muted}
                  style={{
                    position: "absolute",
                    left: 11,
                    top: 13,
                  }}
                />

                <input
                  value={catalogueSearch}
                  onChange={(event) =>
                    setCatalogueSearch(event.target.value)
                  }
                  placeholder="Search samples, features..."
                  style={{
                    ...inputBase,
                    paddingLeft: 35,
                  }}
                />
              </div>
            </Field>

            <Field label="Filter by discipline">
              <select
                value={catalogueDiscipline}
                onChange={(event) =>
                  setCatalogueDiscipline(event.target.value)
                }
                style={inputBase}
              >
                <option value="">All 14 disciplines</option>

                {IDENTIFICATION_DISCIPLINES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </Field>
          </div>


          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 10,
            flexWrap: "wrap",
            marginBottom: 14,
          }}>
            <Badge color={COLORS.blue}>
              {filteredCatalogue.length} reference records
            </Badge>

            <button
              type="button"
              onClick={() => {
                setCatalogueSearch("");
                setCatalogueDiscipline("");
              }}
              style={{
                ...buttonBase,
                background: "#fff",
                color: COLORS.muted,
                border: `1px solid ${COLORS.border}`,
                padding: "8px 11px",
              }}
            >
              <RefreshCw size={12} />
              Clear filters
            </button>
          </div>


          {filteredCatalogue.length === 0 ? (
            <EmptyState
              title="No matching reference records"
              description="Try another search term or change the discipline filter. The reference catalogue can be expanded with additional verified records."
              icon={Database}
            />
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(245px, 1fr))",
              gap: 12,
            }}>
              {filteredCatalogue.map((item) => (
                <div
                  key={item.id}
                  style={{
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 12,
                    padding: 14,
                    background: "#fff",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 8,
                  }}>
                    <Badge color={COLORS.primary}>
                      {disciplineName(item.disciplineId)}
                    </Badge>

                    <Eye size={15} color={COLORS.muted} />
                  </div>

                  <h3 style={{
                    fontSize: 14,
                    color: COLORS.text,
                    margin: "12px 0 5px",
                  }}>
                    {item.name}
                  </h3>

                  <div style={{
                    fontSize: 10,
                    color: COLORS.muted,
                    marginBottom: 9,
                  }}>
                    {item.category} · {item.specimenType}
                  </div>

                  <p style={{
                    fontSize: 11,
                    lineHeight: 1.65,
                    color: COLORS.muted,
                    flex: 1,
                  }}>
                    {item.description}
                  </p>

                  {Array.isArray(item.identifyingFeatures) &&
                    item.identifyingFeatures.length > 0 && (
                      <div style={{
                        background: "#f5f8f6",
                        padding: 10,
                        borderRadius: 8,
                        marginBottom: 12,
                      }}>
                        <strong style={{
                          fontSize: 10,
                          color: COLORS.text,
                        }}>
                          Identifying features
                        </strong>

                        {item.identifyingFeatures.slice(0, 3).map(
                          (feature, index) => (
                            <div
                              key={index}
                              style={{
                                fontSize: 10,
                                color: COLORS.muted,
                                marginTop: 6,
                                lineHeight: 1.5,
                              }}
                            >
                              • {feature}
                            </div>
                          )
                        )}
                      </div>
                    )}

                  <button
                    type="button"
                    onClick={() => loadReference(item)}
                    style={{
                      ...buttonBase,
                      background: COLORS.primary,
                      color: "#fff",
                      width: "100%",
                    }}
                  >
                    <Microscope size={13} />
                    Use as reference
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}


      {/* IDENTIFICATION HISTORY */}
      {activeTab === "history" && (
        <div style={cardStyle}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 17,
          }}>
            <SectionTitle
              title="Identification History"
              subtitle="Review identification records saved in this browser."
              icon={History}
            />

            {history.length > 0 && (
              <button
                type="button"
                onClick={handleClearHistory}
                style={{
                  ...buttonBase,
                  background: "#fff0f0",
                  color: COLORS.danger,
                  border: "1px solid #f1d0d0",
                }}
              >
                <Trash2 size={13} />
                Clear history
              </button>
            )}
          </div>


          {history.length === 0 ? (
            <EmptyState
              title="No saved records yet"
              description="After analysing a sample, use the Save Record button to keep its evidence and results in your identification history."
              icon={History}
            />
          ) : (
            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}>
              {history.map((record, index) => (
                <div
                  key={record.id || index}
                  style={{
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 11,
                    padding: 14,
                    background: "#fff",
                  }}
                >
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: 10,
                  }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        margin: "0 0 6px",
                        fontSize: 14,
                        color: COLORS.text,
                      }}>
                        {record.input?.sampleName ||
                          record.sampleName ||
                          "Unnamed sample"}
                      </h3>

                      <div style={{
                        fontSize: 10,
                        color: COLORS.muted,
                        lineHeight: 1.7,
                      }}>
                        {disciplineName(
                          record.input?.disciplineId ||
                          record.disciplineId
                        )}
                        {" · "}
                        {record.input?.category ||
                          record.category ||
                          "Uncategorised"}
                      </div>

                      <div style={{
                        fontSize: 10,
                        color: COLORS.muted,
                        marginTop: 5,
                      }}>
                        {record.createdAt
                          ? new Date(record.createdAt).toLocaleString()
                          : "Saved record"}
                      </div>
                    </div>

                    <Badge color={COLORS.primary}>
                      {record.status || "Saved"}
                    </Badge>
                  </div>

                  <div style={{
                    display: "flex",
                    gap: 8,
                    flexWrap: "wrap",
                    marginTop: 13,
                  }}>
                    <button
                      type="button"
                      onClick={() => openSavedRecord(record)}
                      style={{
                        ...buttonBase,
                        background: COLORS.primary,
                        color: "#fff",
                        padding: "8px 11px",
                      }}
                    >
                      <Eye size={12} />
                      Reopen record
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleDeleteRecord(record.id)
                      }
                      style={{
                        ...buttonBase,
                        background: "#fff0f0",
                        color: COLORS.danger,
                        border: "1px solid #f1d0d0",
                        padding: "8px 11px",
                      }}
                    >
                      <Trash2 size={12} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}


      {/* ENGINE INFORMATION */}
      {activeTab === "about" && (
        <>
          <div style={cardStyle}>
            <SectionTitle
              title="Identification Engine"
              subtitle="Technical overview of the current Sample Identification Centre."
              icon={Dna}
            />

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
              gap: 12,
            }}>
              {[
                {
                  label: "Engine",
                  value: engineInfo.name || "BIOVERSE Identification Engine",
                },
                {
                  label: "Version",
                  value: engineInfo.version || "Development",
                },
                {
                  label: "Disciplines",
                  value: IDENTIFICATION_DISCIPLINES.length,
                },
                {
                  label: "Identification methods",
                  value: IDENTIFICATION_METHODS.length,
                },
                {
                  label: "Reference records",
                  value: SAMPLE_SPECIMENS.length,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    padding: 13,
                    borderRadius: 10,
                    background: "#f5f8f6",
                  }}
                >
                  <div style={{
                    fontSize: 10,
                    color: COLORS.muted,
                    marginBottom: 6,
                  }}>
                    {item.label}
                  </div>

                  <strong style={{
                    fontSize: 14,
                    color: COLORS.text,
                  }}>
                    {item.value}
                  </strong>
                </div>
              ))}
            </div>
          </div>


          <div style={cardStyle}>
            <SectionTitle
              title="Supported disciplines"
              subtitle="The centre covers five primary disciplines and nine subdisciplines."
              icon={BookOpen}
            />

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: 10,
            }}>
              {IDENTIFICATION_DISCIPLINES.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: 12,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 9,
                  }}
                >
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 8,
                    alignItems: "center",
                  }}>
                    <strong style={{
                      fontSize: 12,
                      color: COLORS.text,
                    }}>
                      {item.name}
                    </strong>

                    <Badge color={
                      item.group === "Primary Discipline"
                        ? COLORS.primary
                        : COLORS.blue
                    }>
                      {item.group === "Primary Discipline"
                        ? "Primary"
                        : "Subdiscipline"}
                    </Badge>
                  </div>

                  <p style={{
                    fontSize: 10,
                    color: COLORS.muted,
                    lineHeight: 1.6,
                    margin: "8px 0 0",
                  }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>


          <div style={cardStyle}>
            <SectionTitle
              title="Scientific methods"
              subtitle="Identification approaches available in the catalogue."
              icon={FlaskConical}
            />

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 10,
            }}>
              {IDENTIFICATION_METHODS.map((method) => (
                <div
                  key={method.id}
                  style={{
                    padding: 12,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 9,
                  }}
                >
                  <strong style={{
                    fontSize: 12,
                    color: COLORS.text,
                  }}>
                    {method.name}
                  </strong>

                  <p style={{
                    fontSize: 10,
                    color: COLORS.muted,
                    lineHeight: 1.6,
                    margin: "6px 0 0",
                  }}>
                    {method.description}
                  </p>
                </div>
              ))}
            </div>
          </div>


          <div style={{
            ...cardStyle,
            background: "#fff7eb",
            border: "1px solid #f0e2c7",
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 10,
            }}>
              <AlertTriangle
                size={18}
                color={COLORS.warning}
              />

              <strong style={{
                fontSize: 13,
                color: "#795c31",
              }}>
                Current capabilities and limitations
              </strong>
            </div>

            <ul style={{
              paddingLeft: 19,
              margin: 0,
              fontSize: 11,
              lineHeight: 1.9,
              color: "#795c31",
            }}>
              {(engineInfo.limitations || [
                "Identification currently depends on submitted text evidence and available reference records.",
                "Automatic image recognition is not connected.",
                "DNA sequencing and sequence alignment are not performed by this interface.",
                "Computational and laboratory results must be generated using appropriate external or validated scientific tools.",
                "A catalogue match is an educational reference, not definitive proof of identity.",
                "Clinical and diagnostic decisions require qualified professional assessment.",
              ]).map((limitation, index) => (
                <li key={index}>{limitation}</li>
              ))}
            </ul>
          </div>
        </>
      )}


      {/* FOOTER */}
      <div style={{
        padding: "18px 5px 8px",
        textAlign: "center",
        color: COLORS.muted,
        fontSize: 10,
        lineHeight: 1.8,
      }}>
        <strong style={{ color: COLORS.primary }}>
          BIOVERSE
        </strong>
        {" "}· Sample Identification Centre

        <br />

        Explore Life. Understand Science.

        <br />

        Educational scientific support — always verify important
        findings with appropriate methods.
      </div>
    </div>
  );
}