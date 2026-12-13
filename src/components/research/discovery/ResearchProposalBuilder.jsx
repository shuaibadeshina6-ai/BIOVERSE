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
  FileCheck2
} from "lucide-react";

import {
  RESEARCH_DISCIPLINES,
  RESEARCH_LEVELS
} from "../../../data/researchConfig";

import "./research-proposal-builder.css";

const STORAGE_KEY = "bioverse_research_proposal_draft_v1";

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

function loadDraft() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return EMPTY_PROPOSAL;

    return {
      ...EMPTY_PROPOSAL,
      ...JSON.parse(saved)
    };
  } catch {
    return EMPTY_PROPOSAL;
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
  const [proposal, setProposal] = useState(loadDraft);
  const [notice, setNotice] = useState("");
  const [lastSaved, setLastSaved] = useState("");
  const [saving, setSaving] = useState(false);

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

  function saveDraft() {
    setSaving(true);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          ...proposal,
          updatedAt: new Date().toISOString()
        })
      );

      const time = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      });

      setLastSaved(time);
      setNotice("Proposal draft saved on this device.");
    } catch {
      setNotice(
        "Unable to save the draft. Check your device storage."
      );
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            ...proposal,
            updatedAt: new Date().toISOString()
          })
        );

        setLastSaved(
          new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
          })
        );
      } catch {
        setNotice("Automatic saving failed. Try saving manually.");
      }
    }, 900);

    return () => window.clearTimeout(timer);
  }, [proposal]);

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

  function clearDraft() {
    const confirmed = window.confirm(
      "Clear this proposal draft? This action cannot be undone."
    );

    if (!confirmed) return;

    setProposal(EMPTY_PROPOSAL);

    try {
      localStorage.removeItem(STORAGE_KEY);
      setLastSaved("");
      setNotice("Proposal draft cleared.");
    } catch {
      setNotice("Unable to clear the saved draft.");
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
              disabled={saving}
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
        >
          <RotateCcw size={17} />
          Clear Draft
        </button>

        <button
          type="button"
          className="rpb-save-button"
          onClick={saveDraft}
        >
          <Save size={17} />
          Save Proposal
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
        Your draft is currently stored locally on this device.
        It is not yet synchronised across devices or accounts.
      </p>
    </main>
  );
}