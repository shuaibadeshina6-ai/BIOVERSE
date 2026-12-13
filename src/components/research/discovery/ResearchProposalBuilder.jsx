import { useEffect, useMemo, useState } from "react";
import {
  FileText,
  Save,
  Download,
  RotateCcw,
  CheckCircle2,
  Clock,
  BookOpen,
  Target,
  FlaskConical,
  Lightbulb,
  FileCheck2,
  Cloud,
  CloudCheck
} from "lucide-react";

import {
  RESEARCH_DISCIPLINES,
  RESEARCH_LEVELS
} from "../../../data/researchConfig";

import {
  getWorkspaceRecords,
  saveWorkspaceRecord,
  deleteWorkspaceRecord
} from "../../../services/researchWorkspaceService";

import "./research-proposal-builder.css";

const STORAGE_KEY = "bioverse_research_proposal_draft_v1";
const RECORD_TYPE = "proposal";
const PROPOSAL_ID = "main-proposal-draft";

const EMPTY_PROPOSAL = {
  title: "",
  discipline: "Microbiology",
  level: "100 Level",
  background: "",
  problem: "",
  aim: "",
  objectives: "",
  researchQuestions: "",
  hypothesis: "",
  methodology: "",
  significance: "",
  scope: "",
  limitations: "",
  references: ""
};

const SECTIONS = [
  {
    id: "background",
    title: "Background of the Study",
    description: "Introduce the research area and explain its scientific context.",
    placeholder: "Explain the scientific background of your research topic. Introduce the subject, relevant concepts and existing knowledge."
  },
  {
    id: "problem",
    title: "Statement of the Problem",
    description: "Identify the specific problem your research intends to address.",
    placeholder: "Describe the problem, what is currently unknown, and why it requires investigation."
  },
  {
    id: "aim",
    title: "Aim of the Study",
    description: "State the overall purpose of the proposed research.",
    placeholder: "The aim of this study is to..."
  },
  {
    id: "objectives",
    title: "Research Objectives",
    description: "List the specific outcomes your research intends to achieve.",
    placeholder: "1. To determine...\n2. To investigate...\n3. To evaluate..."
  },
  {
    id: "researchQuestions",
    title: "Research Questions",
    description: "Write the questions your investigation will answer.",
    placeholder: "1. What is...?\n2. How does...?\n3. To what extent...?"
  },
  {
    id: "hypothesis",
    title: "Research Hypothesis",
    description: "State a testable prediction where appropriate.",
    placeholder: "Null hypothesis (H₀): ...\nAlternative hypothesis (H₁): ..."
  },
  {
    id: "methodology",
    title: "Research Methodology",
    description: "Explain the research design, materials, procedures and analysis.",
    placeholder: "Research design:\nStudy area:\nStudy population or samples:\nSampling technique:\nMaterials and equipment:\nExperimental or data collection procedures:\nData analysis:"
  },
  {
    id: "significance",
    title: "Significance of the Study",
    description: "Explain the potential academic and practical value of the research.",
    placeholder: "Explain who may benefit from this research and how its findings could contribute to scientific knowledge or practice."
  },
  {
    id: "scope",
    title: "Scope of the Study",
    description: "Define the boundaries and coverage of your investigation.",
    placeholder: "Describe the subject, location, population, variables and period covered by the study."
  },
  {
    id: "limitations",
    title: "Limitations of the Study",
    description: "Identify foreseeable constraints and limitations.",
    placeholder: "Describe possible limitations involving time, resources, sample size, equipment or access to data."
  },
  {
    id: "references",
    title: "References",
    description: "Record the sources that support your proposal.",
    placeholder: "Enter your references using the citation style required by your department.\n\nOnly include sources you have actually consulted and verified."
  }
];

function loadLocalDraft() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return null;

    return {
      ...EMPTY_PROPOSAL,
      ...JSON.parse(saved)
    };
  } catch {
    return null;
  }
}

function ProposalField({
  section,
  value,
  onChange
}) {
  return (
    <section
      className="rpb-field-card"
      id={`proposal-${section.id}`}
    >
      <div className="rpb-field-heading">
        <div>
          <h3>{section.title}</h3>
          <p>{section.description}</p>
        </div>

        {value.trim() && (
          <CheckCircle2
            size={19}
            className="rpb-field-complete"
          />
        )}
      </div>

      <textarea
        value={value}
        onChange={(event) =>
          onChange(section.id, event.target.value)
        }
        placeholder={section.placeholder}
        rows={section.id === "methodology" ? 9 : 6}
      />

      <div className="rpb-field-footer">
        <span>{value.trim().length} characters</span>
        <span>
          {value.trim() ? "Draft entered" : "Not completed"}
        </span>
      </div>
    </section>
  );
}

export default function ResearchProposalBuilder({
  initialTopic = null,
  onClearTopic
}) {
  const [proposal, setProposal] = useState(EMPTY_PROPOSAL);
  const [notice, setNotice] = useState("");
  const [lastSaved, setLastSaved] = useState("");
  const [saving, setSaving] = useState(false);
  const [cloudReady, setCloudReady] = useState(false);
  const [cloudSaving, setCloudSaving] = useState(false);
  const [cloudStatus, setCloudStatus] = useState(
    "Connecting to research storage..."
  );

  // Load the user's proposal from Supabase.
  // If no cloud proposal exists, recover the local draft.

  useEffect(() => {
    let active = true;

    async function loadProposal() {
      try {
        const records = await getWorkspaceRecords(RECORD_TYPE);

        if (!active) return;

        const cloudProposal = records.find(
          (record) => record.id === PROPOSAL_ID
        );

        if (cloudProposal) {
          setProposal({
            ...EMPTY_PROPOSAL,
            ...cloudProposal
          });

          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(cloudProposal)
          );

          setCloudStatus("Cloud proposal loaded");
          setNotice("Your saved proposal was recovered from BIOVERSE.");
        } else {
          const localDraft = loadLocalDraft();

          if (localDraft) {
            setProposal(localDraft);

            setCloudStatus("Local draft recovered");

            // Preserve the recovered draft in the cloud.
            const hasContent = Object.entries(localDraft).some(
              ([key, value]) =>
                key !== "discipline" &&
                key !== "level" &&
                String(value || "").trim()
            );

            if (hasContent) {
              try {
                await saveWorkspaceRecord(
                  RECORD_TYPE,
                  {
                    ...localDraft,
                    id: PROPOSAL_ID,
                    updatedAt: new Date().toISOString()
                  }
                );

                if (!active) return;

                setCloudStatus("Local draft synchronised");
                setNotice(
                  "Your existing draft has been transferred to BIOVERSE cloud storage."
                );
              } catch {
                if (!active) return;

                setCloudStatus("Local draft only");
                setNotice(
                  "Your draft was recovered, but cloud synchronisation needs attention."
                );
              }
            } else {
              setCloudStatus("Cloud storage ready");
            }
          } else {
            setProposal(EMPTY_PROPOSAL);
            setCloudStatus("Cloud storage ready");
          }
        }
      } catch (error) {
        console.error("Research proposal loading error:", error);

        if (!active) return;

        const localDraft = loadLocalDraft();

        setProposal(localDraft || EMPTY_PROPOSAL);
        setCloudStatus("Offline or cloud connection unavailable");

        setNotice(
          "Unable to connect to cloud storage. Your local draft is still available."
        );
      } finally {
        if (active) {
          setCloudReady(true);
        }
      }
    }

    loadProposal();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!initialTopic) return;

    setProposal((previous) => ({
      ...previous,
      title: previous.title || initialTopic.title || "",
      discipline: initialTopic.discipline || previous.discipline,
      background:
        previous.background ||
        initialTopic.description ||
        "",
      researchQuestions:
        previous.researchQuestions ||
        initialTopic.researchQuestion ||
        ""
    }));
  }, [initialTopic]);

  const completedSections = useMemo(() => {
    return SECTIONS.filter((section) =>
      String(proposal[section.id] || "").trim()
    ).length;
  }, [proposal]);

  const completion = Math.round(
    (completedSections / SECTIONS.length) * 100
  );

  function updateField(field, value) {
    setProposal((previous) => ({
      ...previous,
      [field]: value
    }));
  }

  function storeLocally(data) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...data,
        updatedAt: new Date().toISOString()
      })
    );
  }

  async function saveDraft() {
    setSaving(true);

    const updatedProposal = {
      ...proposal,
      id: PROPOSAL_ID,
      updatedAt: new Date().toISOString()
    };

    try {
      storeLocally(updatedProposal);
    } catch {
      setNotice("Unable to save the local draft.");
      setSaving(false);
      return;
    }

    try {
      setCloudSaving(true);

      await saveWorkspaceRecord(
        RECORD_TYPE,
        updatedProposal
      );

      const time = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      });

      setLastSaved(time);
      setCloudStatus("Saved to BIOVERSE cloud");
      setNotice(
        "Your research proposal has been saved to your BIOVERSE account."
      );
    } catch (error) {
      console.error("Proposal cloud save error:", error);

      setCloudStatus("Local copy saved");
      setNotice(
        "Your draft is saved on this device, but cloud saving failed. Check your connection and sign-in."
      );
    } finally {
      setSaving(false);
      setCloudSaving(false);
    }
  }

  // Automatically save locally and synchronise to Supabase.

  useEffect(() => {
    if (!cloudReady) return;

    const timer = window.setTimeout(async () => {
      const updatedProposal = {
        ...proposal,
        id: PROPOSAL_ID,
        updatedAt: new Date().toISOString()
      };

      try {
        storeLocally(updatedProposal);
      } catch {
        setNotice("Automatic local saving failed.");
        return;
      }

      try {
        setCloudSaving(true);

        await saveWorkspaceRecord(
          RECORD_TYPE,
          updatedProposal
        );

        setCloudStatus("Automatically saved to cloud");

        setLastSaved(
          new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
          })
        );
      } catch (error) {
        console.error("Automatic proposal sync error:", error);

        setCloudStatus("Local copy saved");
      } finally {
        setCloudSaving(false);
      }
    }, 1500);

    return () => window.clearTimeout(timer);
  }, [proposal, cloudReady]);

  function exportProposal() {
    const content = [
      "BIOVERSE — RESEARCH PROPOSAL",
      "================================",
      "",
      `Research Title: ${proposal.title || "Not provided"}`,
      `Discipline: ${proposal.discipline}`,
      `Academic Level: ${proposal.level}`,
      "",
      ...SECTIONS.flatMap((section) => [
        section.title.toUpperCase(),
        "-".repeat(section.title.length),
        proposal[section.id]?.trim() || "Not provided",
        ""
      ])
    ].join("\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "BIOVERSE-Research-Proposal.txt";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    setNotice("Your proposal document has been exported.");
  }

  async function clearDraft() {
    const confirmed = window.confirm(
      "Clear this proposal draft from this device and your BIOVERSE cloud account? This action cannot be undone."
    );

    if (!confirmed) return;

    setSaving(true);

    try {
      await deleteWorkspaceRecord(
        RECORD_TYPE,
        PROPOSAL_ID
      );

      localStorage.removeItem(STORAGE_KEY);

      setProposal(EMPTY_PROPOSAL);
      setLastSaved("");
      setCloudStatus("Cloud storage ready");
      setNotice("Your proposal draft has been cleared.");
    } catch (error) {
      console.error("Proposal deletion error:", error);

      setNotice(
        "Unable to clear the cloud proposal. Please try again."
      );
    } finally {
      setSaving(false);
    }

    if (onClearTopic) onClearTopic();
  }

  return (
    <main className="research-proposal-page">
      <section className="rpb-hero">
        <div className="rpb-hero-content">
          <span className="rpb-eyebrow">
            RESEARCH DEVELOPMENT
          </span>

          <h1>Research Proposal Builder</h1>

          <p>
            Turn your research idea into a structured academic
            proposal. Develop each section, save your progress
            and export your draft when ready.
          </p>

          <div className="rpb-hero-actions">
            <button
              type="button"
              onClick={saveDraft}
              disabled={saving || !cloudReady}
            >
              <Save size={17} />
              {saving ? "Saving..." : "Save Draft"}
            </button>

            <button
              type="button"
              className="rpb-export-button"
              onClick={exportProposal}
            >
              <Download size={17} />
              Export Proposal
            </button>
          </div>
        </div>

        <div className="rpb-hero-icon">
          <FileText size={57} strokeWidth={1.3} />
        </div>
      </section>

      {notice && (
        <div className="rpb-notice" role="status">
          <CheckCircle2 size={18} />
          <span>{notice}</span>

          <button
            type="button"
            onClick={() => setNotice("")}
          >
            Dismiss
          </button>
        </div>
      )}

      <section className="rpb-progress-card">
        <div className="rpb-progress-top">
          <div>
            <span className="rpb-small-label">
              PROPOSAL DEVELOPMENT
            </span>
            <h2>Your progress</h2>
          </div>

          <strong>{completion}%</strong>
        </div>

        <div className="rpb-progress-track">
          <div
            className="rpb-progress-fill"
            style={{ width: `${completion}%` }}
          />
        </div>

        <div className="rpb-progress-bottom">
          <span>
            {completedSections} of {SECTIONS.length} sections started
          </span>

          <span>
            <Clock size={14} />
            {lastSaved
              ? `Last saved ${lastSaved}`
              : "Draft workspace"}
          </span>
        </div>
      </section>

      <div className="rpb-notice" role="status">
        {cloudSaving ? (
          <Cloud size={18} />
        ) : (
          <CloudCheck size={18} />
        )}

        <span>
          {cloudSaving
            ? "Synchronising your proposal..."
            : cloudStatus}
        </span>
      </div>

      <section className="rpb-introduction">
        <div className="rpb-section-icon">
          <BookOpen size={22} />
        </div>

        <div>
          <h2>Proposal Information</h2>
          <p>
            Begin with your research title and academic details.
          </p>
        </div>
      </section>

      <section className="rpb-field-card rpb-basic-information">
        <label>
          <span>Research Title</span>

          <input
            type="text"
            value={proposal.title}
            onChange={(event) =>
              updateField("title", event.target.value)
            }
            placeholder="Enter your proposed research title"
          />
        </label>

        <div className="rpb-select-grid">
          <label>
            <span>Research Discipline</span>

            <select
              value={proposal.discipline}
              onChange={(event) =>
                updateField("discipline", event.target.value)
              }
            >
              {RESEARCH_DISCIPLINES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>Academic Level</span>

            <select
              value={proposal.level}
              onChange={(event) =>
                updateField("level", event.target.value)
              }
            >
              {RESEARCH_LEVELS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className="rpb-writing-heading">
        <div>
          <span className="rpb-small-label">
            PROPOSAL CONTENT
          </span>

          <h2>Develop your proposal</h2>

          <p>
            Complete the sections below. You can work on them
            in any order.
          </p>
        </div>

        <div className="rpb-writing-icon">
          <Target size={26} />
        </div>
      </section>

      <div className="rpb-fields-list">
        {SECTIONS.map((section) => (
          <ProposalField
            key={section.id}
            section={section}
            value={proposal[section.id] || ""}
            onChange={updateField}
          />
        ))}
      </div>

      <section className="rpb-guidance-card">
        <div className="rpb-guidance-icon">
          <Lightbulb size={22} />
        </div>

        <div>
          <h3>Academic quality reminder</h3>

          <p>
            Ensure that your research problem is clear, your
            objectives are measurable, your methodology is
            appropriate and your references are genuine.
            Follow your department's proposal guidelines.
          </p>
        </div>
      </section>

      <div className="rpb-bottom-actions">
        <button
          type="button"
          className="rpb-clear-button"
          onClick={clearDraft}
          disabled={saving}
        >
          <RotateCcw size={17} />
          Clear Draft
        </button>

        <button
          type="button"
          className="rpb-save-button"
          onClick={saveDraft}
          disabled={saving || !cloudReady}
        >
          <Save size={17} />
          {saving ? "Saving..." : "Save Proposal"}
        </button>

        <button
          type="button"
          className="rpb-export-button"
          onClick={exportProposal}
        >
          <FileCheck2 size={17} />
          Export
        </button>
      </div>

      <p className="rpb-storage-note">
        <FlaskConical size={14} />
        Your proposal is stored locally and synchronised
        with your BIOVERSE account when cloud saving is available.
      </p>
    </main>
  );
}