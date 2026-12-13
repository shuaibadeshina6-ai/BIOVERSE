import { useEffect, useMemo, useRef, useState } from "react";
import {
  PenTool,
  FolderOpen,
  ShieldCheck,
  Target,
  FileText,
  Upload,
  Download,
  Trash2,
  Save,
  Search,
  Plus,
  X,
  CheckCircle2,
  Clock,
  BookOpen,
  ClipboardCheck,
  AlertTriangle,
  File,
  CalendarDays,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

import "../research-writing-files-ethics.css";
const STORAGE = {
  writing: "bioverse_research_writing_v1",
  files: "bioverse_research_files_v1",
  milestones: "bioverse_research_milestones_v1",
  ethics: "bioverse_research_ethics_v1",
};

const TABS = [
  { id: "writing", label: "Scientific Writing", icon: PenTool },
  { id: "files", label: "Research Files", icon: FolderOpen },
  { id: "progress", label: "Progress Tracking", icon: Target },
  { id: "ethics", label: "Research Ethics", icon: ShieldCheck },
];

const WRITING_TEMPLATES = [
  {
    id: "chapter-one",
    name: "Chapter One",
    description: "Introduction to a research study.",
    content:
      "CHAPTER ONE\nINTRODUCTION\n\n1.1 Background of the Study\n\nIntroduce your research area, explain the scientific context and discuss relevant existing knowledge.\n\n1.2 Statement of the Problem\n\nDescribe the specific problem your research intends to investigate.\n\n1.3 Aim and Objectives\n\nState the overall aim and list the specific objectives.\n\n1.4 Research Questions\n\nList the questions your investigation will answer.\n\n1.5 Significance of the Study\n\nExplain the academic and practical importance of the research.\n\n1.6 Scope of the Study\n\nDefine the boundaries and coverage of the investigation.",
  },
  {
    id: "abstract",
    name: "Research Abstract",
    description: "A structured scientific abstract.",
    content:
      "ABSTRACT\n\nBackground:\nIntroduce the research problem briefly.\n\nAim:\nState the purpose of the study.\n\nMethods:\nDescribe the research design, samples, procedures and analysis.\n\nResults:\nSummarise the major findings.\n\nConclusion:\nState the main conclusion and its significance.\n\nKeywords:\nList relevant scientific keywords.",
  },
  {
    id: "methodology",
    name: "Methodology Chapter",
    description: "Research design and procedures.",
    content:
      "CHAPTER THREE\nMATERIALS AND METHODS\n\n3.1 Research Design\n\nDescribe the design selected for the investigation.\n\n3.2 Study Area\n\nDescribe the location or environment of the study.\n\n3.3 Study Population or Samples\n\nIdentify the population, specimens or experimental materials.\n\n3.4 Materials and Equipment\n\nList relevant materials and equipment.\n\n3.5 Experimental Procedures\n\nExplain the procedures in sufficient detail for reproducibility.\n\n3.6 Data Analysis\n\nDescribe the analytical methods and statistical procedures.",
  },
  {
    id: "literature",
    name: "Literature Review",
    description: "Organise and discuss scientific literature.",
    content:
      "CHAPTER TWO\nLITERATURE REVIEW\n\n2.1 Introduction\n\nIntroduce the subject and scope of the review.\n\n2.2 Conceptual Review\n\nExplain the major concepts relevant to the research.\n\n2.3 Theoretical Review\n\nDiscuss relevant scientific theories or frameworks.\n\n2.4 Empirical Review\n\nDiscuss findings from previous studies.\n\n2.5 Research Gap\n\nIdentify what remains unknown or insufficiently investigated.\n\n2.6 Summary\n\nSummarise the major insights from the reviewed literature.",
  },
  {
    id: "discussion",
    name: "Discussion of Findings",
    description: "Interpret and discuss research results.",
    content:
      "CHAPTER FOUR\nRESULTS AND DISCUSSION\n\n4.1 Presentation of Results\n\nPresent your actual findings using appropriate tables, figures or descriptions.\n\n4.2 Interpretation\n\nExplain what the results indicate.\n\n4.3 Comparison with Previous Studies\n\nCompare your findings with verified published research.\n\n4.4 Scientific Implications\n\nDiscuss the meaning and implications of the findings.",
  },
];

const ETHICS_CHECKLIST = [
  {
    id: "approval",
    title: "Institutional approval",
    description:
      "Obtain the necessary institutional or ethics committee approval before beginning regulated research.",
  },
  {
    id: "consent",
    title: "Informed consent",
    description:
      "Ensure participants understand the study and voluntarily agree to participate where applicable.",
  },
  {
    id: "privacy",
    title: "Privacy and confidentiality",
    description:
      "Protect personal information and apply appropriate data security measures.",
  },
  {
    id: "animal",
    title: "Animal welfare",
    description:
      "Follow applicable animal welfare requirements and approved procedures when using animals.",
  },
  {
    id: "biosafety",
    title: "Biosafety",
    description:
      "Apply suitable containment, protective equipment, risk assessment and laboratory safety procedures.",
  },
  {
    id: "integrity",
    title: "Research integrity",
    description:
      "Avoid fabrication, falsification, plagiarism and misleading presentation of results.",
  },
  {
    id: "authorship",
    title: "Authorship and acknowledgement",
    description:
      "Credit genuine contributions and acknowledge sources appropriately.",
  },
  {
    id: "data",
    title: "Responsible data management",
    description:
      "Maintain accurate records and protect research data against loss or unauthorised access.",
  },
];

const DEFAULT_MILESTONES = [
  {
    id: "topic",
    title: "Research topic selection",
    description: "Identify and refine the research topic.",
    status: "Completed",
    deadline: "",
  },
  {
    id: "proposal",
    title: "Research proposal",
    description: "Develop and submit the research proposal.",
    status: "In Progress",
    deadline: "",
  },
  {
    id: "literature",
    title: "Literature review",
    description: "Review and organise relevant literature.",
    status: "Not Started",
    deadline: "",
  },
  {
    id: "methodology",
    title: "Research methodology",
    description: "Finalise the research design and procedures.",
    status: "Not Started",
    deadline: "",
  },
  {
    id: "collection",
    title: "Data collection",
    description: "Conduct approved data collection activities.",
    status: "Not Started",
    deadline: "",
  },
  {
    id: "analysis",
    title: "Data analysis",
    description: "Analyse and interpret the collected data.",
    status: "Not Started",
    deadline: "",
  },
  {
    id: "writing",
    title: "Final research writing",
    description: "Complete the research document.",
    status: "Not Started",
    deadline: "",
  },
  {
    id: "submission",
    title: "Final submission",
    description: "Review and submit the completed research.",
    status: "Not Started",
    deadline: "",
  },
];

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function downloadText(filename, content) {
  const blob = new Blob([content], {
    type: "text/plain;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

function formatSize(bytes) {
  if (!bytes) return "0 KB";

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ResearchWritingFilesEthics() {
  const [activeTab, setActiveTab] = useState("writing");
  const [notice, setNotice] = useState("");

  // Scientific writing
  const [documentTitle, setDocumentTitle] = useState("");
  const [documentType, setDocumentType] = useState("Research Document");
  const [documentContent, setDocumentContent] = useState("");
  const [lastSaved, setLastSaved] = useState("");

  // Research files
  const [files, setFiles] = useState(() =>
    readStorage(STORAGE.files, [])
  );
  const [fileSearch, setFileSearch] = useState("");
  const fileInput = useRef(null);
  const [selectedFiles, setSelectedFiles] = useState([]);

  // Progress tracking
  const [milestones, setMilestones] = useState(() =>
    readStorage(STORAGE.milestones, DEFAULT_MILESTONES)
  );
  const [showMilestoneForm, setShowMilestoneForm] = useState(false);
  const [newMilestone, setNewMilestone] = useState({
    title: "",
    description: "",
    deadline: "",
  });

  // Ethics
  const [ethics, setEthics] = useState(() =>
    readStorage(STORAGE.ethics, [])
  );

  const [ethicsNotes, setEthicsNotes] = useState("");

  useEffect(() => {
    const saved = readStorage(STORAGE.writing, null);

    if (saved) {
      setDocumentTitle(saved.title || "");
      setDocumentType(saved.type || "Research Document");
      setDocumentContent(saved.content || "");
      setLastSaved(saved.updatedAt || "");
    }
  }, []);

  useEffect(() => {
    saveStorage(STORAGE.files, files);
  }, [files]);

  useEffect(() => {
    saveStorage(STORAGE.milestones, milestones);
  }, [milestones]);

  useEffect(() => {
    saveStorage(STORAGE.ethics, ethics);
  }, [ethics]);

  const filteredFiles = useMemo(() => {
    const query = fileSearch.toLowerCase().trim();

    if (!query) return files;

    return files.filter((file) =>
      file.name.toLowerCase().includes(query)
    );
  }, [files, fileSearch]);

  const completedMilestones = milestones.filter(
    (item) => item.status === "Completed"
  ).length;

  const progress = milestones.length
    ? Math.round(
        (completedMilestones / milestones.length) * 100
      )
    : 0;

  const completedEthics = ethics.length;

  function showMessage(message) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3500);
  }

  function saveDocument() {
    const saved = saveStorage(STORAGE.writing, {
      title: documentTitle,
      type: documentType,
      content: documentContent,
      updatedAt: new Date().toISOString(),
    });

    if (saved) {
      setLastSaved(new Date().toISOString());
      showMessage("Writing draft saved on this device.");
    } else {
      showMessage("Unable to save. Check your device storage.");
    }
  }

  function loadTemplate(template) {
    const confirmed =
      !documentContent.trim() ||
      window.confirm("Replace your current document with this template?");

    if (!confirmed) return;

    setDocumentTitle(template.name);
    setDocumentType(template.name);
    setDocumentContent(template.content);
    showMessage(`${template.name} template loaded.`);
  }

  function exportDocument() {
    if (!documentContent.trim()) {
      showMessage("Write something before exporting.");
      return;
    }

    const content = [
      documentTitle || "BIOVERSE Research Document",
      "=".repeat(45),
      `Document type: ${documentType}`,
      `Exported: ${new Date().toLocaleString()}`,
      "",
      documentContent,
    ].join("\n");

    downloadText(
      `${(documentTitle || "BIOVERSE-Research-Document")
        .replace(/[^a-z0-9-_ ]/gi, "")
        .trim()
        .replace(/\s+/g, "-")}.txt`,
      content
    );

    showMessage("Document exported successfully.");
  }

  function clearDocument() {
    if (!window.confirm("Clear the current writing document?")) return;

    setDocumentTitle("");
    setDocumentType("Research Document");
    setDocumentContent("");
    setLastSaved("");

    localStorage.removeItem(STORAGE.writing);
    showMessage("Writing document cleared.");
  }

  function addFiles(event) {
    const incoming = Array.from(event.target.files || []);

    if (!incoming.length) return;

    const newItems = incoming.map((file) => ({
      id: crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`,
      name: file.name,
      size: file.size,
      type: file.type || "Unknown file type",
      addedAt: new Date().toISOString(),
    }));

    setFiles((previous) => [...newItems, ...previous]);

    setSelectedFiles((previous) => [
      ...previous,
      ...incoming,
    ]);

    showMessage(
      `${incoming.length} file record(s) added.`
    );

    event.target.value = "";
  }

  function removeFile(id) {
    setFiles((previous) =>
      previous.filter((file) => file.id !== id)
    );

    showMessage("File record removed.");
  }

  function addMilestone(event) {
    event.preventDefault();

    if (!newMilestone.title.trim()) return;

    setMilestones((previous) => [
      ...previous,
      {
        id: `${Date.now()}`,
        ...newMilestone,
        status: "Not Started",
      },
    ]);

    setNewMilestone({
      title: "",
      description: "",
      deadline: "",
    });

    setShowMilestoneForm(false);
    showMessage("Research milestone added.");
  }

  function updateMilestone(id, status) {
    setMilestones((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  }

  function deleteMilestone(id) {
    setMilestones((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }

  function toggleEthics(id) {
    setEthics((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function exportProgress() {
    const content = [
      "BIOVERSE RESEARCH PROGRESS REPORT",
      "=================================",
      `Generated: ${new Date().toLocaleString()}`,
      `Overall progress: ${progress}%`,
      "",
      ...milestones.map(
        (item) =>
          `${item.title}\nStatus: ${item.status}\nDeadline: ${
            item.deadline || "Not set"
          }\n`
      ),
    ].join("\n");

    downloadText("BIOVERSE-Research-Progress.txt", content);
  }

  function exportEthics() {
    const content = [
      "BIOVERSE RESEARCH ETHICS REVIEW",
      "===============================",
      `Generated: ${new Date().toLocaleString()}`,
      "",
      ...ETHICS_CHECKLIST.map(
        (item) =>
          `${ethics.includes(item.id) ? "[X]" : "[ ]"} ${item.title}\n${item.description}`
      ),
      "",
      "Research Ethics Notes:",
      ethicsNotes || "No additional notes.",
    ].join("\n\n");

    downloadText("BIOVERSE-Research-Ethics-Checklist.txt", content);
  }

  return (
    <main className="rwfe-page">
      <style>{`
        .rwfe-page {
          color: var(--text-primary, #172b36);
          width: 100%;
          max-width: 1250px;
          margin: 0 auto;
          padding: 20px;
          font-family: inherit;
        }
        .rwfe-hero {
          padding: 28px;
          border-radius: 22px;
          background: linear-gradient(120deg,#e8f7f2,#eff8fb);
          border: 1px solid #d8eee7;
          margin-bottom: 22px;
        }
        .rwfe-eyebrow {
          color: #16866c;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }
        .rwfe-hero h1 {
          font-size: clamp(25px,4vw,36px);
          margin: 10px 0;
          color: #173c3a;
        }
        .rwfe-hero p {
          color: #56716f;
          max-width: 720px;
          line-height: 1.7;
          margin: 0;
        }
        .rwfe-tabs {
          display: flex;
          gap: 9px;
          overflow-x: auto;
          padding: 4px 2px 14px;
          margin-bottom: 18px;
        }
        .rwfe-tab {
          border: 1px solid #dce8e6;
          background: white;
          color: #50656a;
          border-radius: 12px;
          padding: 12px 15px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          white-space: nowrap;
          font-weight: 700;
          cursor: pointer;
        }
        .rwfe-tab.active {
          background: #087e68;
          border-color: #087e68;
          color: white;
        }
        .rwfe-panel {
          background: white;
          border: 1px solid #e1eae8;
          border-radius: 18px;
          padding: 23px;
          box-shadow: 0 5px 22px rgba(25,65,55,.04);
          margin-bottom: 20px;
        }
        .rwfe-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 14px;
          margin-bottom: 20px;
        }
        .rwfe-heading h2 {
          font-size: 22px;
          margin: 0 0 7px;
        }
        .rwfe-heading p {
          color: #718187;
          margin: 0;
          line-height: 1.6;
          font-size: 14px;
        }
        .rwfe-button {
          border: 0;
          border-radius: 10px;
          background: #087e68;
          color: white;
          padding: 11px 15px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
        }
        .rwfe-button.secondary {
          background: #edf5f2;
          color: #087e68;
          border: 1px solid #d7eae3;
        }
        .rwfe-button.danger {
          background: #fff0ef;
          color: #b7443c;
        }
        .rwfe-button:disabled {
          opacity: .5;
          cursor: not-allowed;
        }
        .rwfe-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }
        .rwfe-input, .rwfe-select, .rwfe-textarea {
          width: 100%;
          border: 1px solid #dce6e5;
          background: #fbfdfd;
          color: #20363c;
          border-radius: 10px;
          padding: 12px 13px;
          font: inherit;
          outline: none;
          box-sizing: border-box;
        }
        .rwfe-input:focus, .rwfe-select:focus, .rwfe-textarea:focus {
          border-color: #159879;
          box-shadow: 0 0 0 3px rgba(21,152,121,.1);
        }
        .rwfe-textarea {
          min-height: 300px;
          resize: vertical;
          line-height: 1.8;
        }
        .rwfe-label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #40565b;
          margin-bottom: 8px;
        }
        .rwfe-field {
          margin-bottom: 16px;
        }
        .rwfe-grid {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 14px;
        }
        .rwfe-template-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit,minmax(190px,1fr));
          gap: 12px;
          margin-bottom: 22px;
        }
        .rwfe-template {
          border: 1px solid #e0eae7;
          background: #fbfdfc;
          border-radius: 13px;
          padding: 15px;
          text-align: left;
          cursor: pointer;
          color: inherit;
        }
        .rwfe-template:hover {
          border-color: #159879;
          background: #f2faf6;
        }
        .rwfe-template strong {
          display: block;
          margin: 9px 0 5px;
        }
        .rwfe-template span {
          color: #78888b;
          font-size: 12px;
          line-height: 1.5;
        }
        .rwfe-muted {
          color: #829095;
          font-size: 12px;
        }
        .rwfe-file-list, .rwfe-milestone-list {
          display: grid;
          gap: 10px;
        }
        .rwfe-file, .rwfe-milestone {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 14px;
          border: 1px solid #e5ecea;
          border-radius: 12px;
          min-width: 0;
        }
        .rwfe-file-icon {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          border-radius: 11px;
          background: #edf7f3;
          color: #148268;
          flex-shrink: 0;
        }
        .rwfe-file-info, .rwfe-milestone-info {
          flex: 1;
                    min-width: 0;
        }
        .rwfe-file-info strong, .rwfe-milestone-info strong {
          display: block;
          overflow-wrap: anywhere;
          margin-bottom: 4px;
        }
        .rwfe-file-info span, .rwfe-milestone-info span {
          color: #7a898d;
          font-size: 12px;
        }
        .rwfe-empty {
          padding: 35px 15px;
          text-align: center;
          color: #849397;
          border: 1px dashed #dce7e4;
          border-radius: 13px;
        }
        .rwfe-progress-track {
          height: 12px;
          background: #eaf1ef;
          border-radius: 20px;
          overflow: hidden;
          margin: 13px 0;
        }
        .rwfe-progress-fill {
          height: 100%;
          background: linear-gradient(90deg,#0c9674,#50c69a);
          border-radius: 20px;
          transition: width .3s ease;
        }
        .rwfe-progress-summary {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }
        .rwfe-progress-summary strong {
          font-size: 28px;
          color: #087e68;
        }
        .rwfe-status {
          min-width: 125px;
          max-width: 155px;
          padding: 8px;
          border: 1px solid #dce7e4;
          border-radius: 9px;
          background: white;
          font: inherit;
          font-size: 12px;
        }
        .rwfe-ethics-item {
          display: flex;
          gap: 13px;
          padding: 16px 0;
          border-bottom: 1px solid #edf1f0;
          align-items: flex-start;
        }
        .rwfe-ethics-item input {
          width: 18px;
          height: 18px;
          accent-color: #087e68;
          margin-top: 2px;
          flex-shrink: 0;
        }
        .rwfe-ethics-item strong {
          display: block;
          margin-bottom: 5px;
        }
        .rwfe-ethics-item p {
          color: #718187;
          font-size: 13px;
          line-height: 1.6;
          margin: 0;
        }
        .rwfe-warning {
          background: #fff9e9;
          border: 1px solid #f2e4bd;
          color: #795b1f;
          border-radius: 12px;
          padding: 14px;
          display: flex;
          gap: 10px;
          line-height: 1.6;
          font-size: 13px;
          margin-bottom: 17px;
        }
        .rwfe-notice {
          position: fixed;
          bottom: 22px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 9999;
          background: #173d37;
          color: white;
          border-radius: 12px;
          padding: 12px 18px;
          box-shadow: 0 8px 30px rgba(0,0,0,.18);
          font-size: 13px;
          max-width: calc(100vw - 30px);
        }
        .rwfe-divider {
          height: 1px;
          background: #edf1f0;
          margin: 20px 0;
        }
        @media(max-width:650px) {
          .rwfe-page { padding: 12px; }
          .rwfe-hero { padding: 21px 18px; }
          .rwfe-panel { padding: 17px; }
          .rwfe-heading { flex-direction: column; }
          .rwfe-grid { grid-template-columns: 1fr; }
          .rwfe-file, .rwfe-milestone {
            align-items: flex-start;
            flex-wrap: wrap;
          }
          .rwfe-status { max-width: 100%; width: 100%; }
          .rwfe-actions { width: 100%; }
          .rwfe-actions .rwfe-button { flex: 1; }
          .rwfe-textarea { min-height: 260px; }
        }
      `}</style>

      <section className="rwfe-hero">
        <span className="rwfe-eyebrow">
          BIOVERSE · RESEARCH DEVELOPMENT
        </span>

        <h1>Scientific Writing & Research Management</h1>

        <p>
          Write scientific documents, organise research materials,
          monitor project milestones and maintain responsible
          research practices in one workspace.
        </p>
      </section>

      <nav className="rwfe-tabs">
        {TABS.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              className={`rwfe-tab ${
                activeTab === tab.id ? "active" : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={17} />
              {tab.label}
            </button>
          );
        })}
      </nav>

      {activeTab === "writing" && (
        <section className="rwfe-panel">
          <div className="rwfe-heading">
            <div>
              <h2>Scientific Writing Workspace</h2>
              <p>
                Develop academic documents using structured
                scientific writing templates.
              </p>
            </div>

            <div className="rwfe-actions">
              <button
                className="rwfe-button secondary"
                onClick={saveDocument}
              >
                <Save size={16} />
                Save Draft
              </button>

              <button
                className="rwfe-button"
                onClick={exportDocument}
              >
                <Download size={16} />
                Export
              </button>
            </div>
          </div>

          <h3>Writing templates</h3>

          <div className="rwfe-template-grid">
            {WRITING_TEMPLATES.map((template) => (
              <button
                key={template.id}
                className="rwfe-template"
                onClick={() => loadTemplate(template)}
              >
                <FileText size={21} />
                <strong>{template.name}</strong>
                <span>{template.description}</span>
              </button>
            ))}
          </div>

          <div className="rwfe-divider" />

          <div className="rwfe-grid">
            <div className="rwfe-field">
              <label className="rwfe-label">
                Document title
              </label>
              <input
                className="rwfe-input"
                value={documentTitle}
                onChange={(event) =>
                  setDocumentTitle(event.target.value)
                }
                placeholder="Enter document title"
              />
            </div>

            <div className="rwfe-field">
              <label className="rwfe-label">
                Document category
              </label>
              <select
                className="rwfe-select"
                value={documentType}
                onChange={(event) =>
                  setDocumentType(event.target.value)
                }
              >
                <option>Research Document</option>
                <option>Research Proposal</option>
                <option>Literature Review</option>
                <option>Research Abstract</option>
                <option>Laboratory Report</option>
                <option>Research Chapter</option>
                <option>Scientific Article</option>
                <option>Project Report</option>
              </select>
            </div>
          </div>

          <div className="rwfe-field">
            <label className="rwfe-label">
              Document content
            </label>

            <textarea
              className="rwfe-textarea"
              value={documentContent}
              onChange={(event) =>
                setDocumentContent(event.target.value)
              }
              placeholder="Start writing your scientific document here..."
            />
          </div>

          <div className="rwfe-heading">
            <span className="rwfe-muted">
              {documentContent.length} characters ·{" "}
              {documentContent.trim()
                ? documentContent.trim().split(/\s+/).length
                : 0}{" "}
              words
              {lastSaved &&
                ` · Last saved ${new Date(lastSaved).toLocaleString()}`}
            </span>

            <div className="rwfe-actions">
              <button
                className="rwfe-button secondary"
                onClick={clearDocument}
              >
                <RefreshCw size={15} />
                Clear
              </button>

              <button
                className="rwfe-button"
                onClick={saveDocument}
              >
                <Save size={15} />
                Save
              </button>
            </div>
          </div>
        </section>
      )}

      {activeTab === "files" && (
        <section className="rwfe-panel">
          <div className="rwfe-heading">
            <div>
              <h2>Research File Management</h2>
              <p>
                Keep an organised register of research documents,
                datasets, laboratory records and supporting files.
              </p>
            </div>

            <button
              className="rwfe-button"
              onClick={() => fileInput.current?.click()}
            >
              <Upload size={17} />
              Add Files
            </button>

            <input
              ref={fileInput}
              type="file"
              multiple
              hidden
              onChange={addFiles}
            />
          </div>

          <div className="rwfe-warning">
            <AlertTriangle size={19} />
            <span>
              This version records file names and metadata in your
              browser. It does not upload file contents to BIOVERSE
              cloud storage. Keep your original files safely stored
              on your device.
            </span>
          </div>

          <div className="rwfe-field">
            <label className="rwfe-label">
              Search research files
            </label>

            <input
              className="rwfe-input"
              value={fileSearch}
              onChange={(event) =>
                setFileSearch(event.target.value)
              }
              placeholder="Search by filename..."
            />
          </div>

          <div className="rwfe-progress-summary">
            <div>
              <span className="rwfe-muted">
                Registered research files
              </span>
              <h3>{files.length} files</h3>
            </div>

            <FileText size={28} color="#148268" />
          </div>

          <div className="rwfe-divider" />

          {filteredFiles.length === 0 ? (
            <div className="rwfe-empty">
              <FolderOpen size={32} />
              <p>
                {files.length
                  ? "No files match your search."
                  : "No research files registered yet. Add files to start organising your research materials."}
              </p>
            </div>
          ) : (
            <div className="rwfe-file-list">
              {filteredFiles.map((file) => (
                <article className="rwfe-file" key={file.id}>
                  <div className="rwfe-file-icon">
                    <File size={21} />
                  </div>

                  <div className="rwfe-file-info">
                    <strong>{file.name}</strong>
                    <span>
                      {formatSize(file.size)} · {file.type} · Added{" "}
                      {new Date(file.addedAt).toLocaleDateString()}
                    </span>
                  </div>

                  <button
                    className="rwfe-button danger"
                    onClick={() => removeFile(file.id)}
                    aria-label={`Remove ${file.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </article>
              ))}
            </div>
          )}

          <div className="rwfe-divider" />

          <div className="rwfe-actions">
            <button
              className="rwfe-button secondary"
              onClick={() => {
                const content = files
                  .map(
                    (file) =>
                      `${file.name}\nSize: ${formatSize(file.size)}\nType: ${file.type}\nAdded: ${file.addedAt}`
                  )
                  .join("\n\n");

                downloadText(
                  "BIOVERSE-Research-File-Register.txt",
                  content || "No files registered."
                );
              }}
            >
              <Download size={16} />
              Export File Register
            </button>
          </div>
        </section>
      )}

      {activeTab === "progress" && (
        <section className="rwfe-panel">
          <div className="rwfe-heading">
            <div>
              <h2>Research Progress Tracker</h2>
              <p>
                Monitor research milestones and keep track of
                your project development.
              </p>
            </div>

            <div className="rwfe-actions">
              <button
                className="rwfe-button secondary"
                onClick={exportProgress}
              >
                <Download size={16} />
                Export
              </button>

              <button
                className="rwfe-button"
                onClick={() => setShowMilestoneForm(true)}
              >
                <Plus size={16} />
                Add Milestone
              </button>
            </div>
          </div>

          <div className="rwfe-progress-summary">
            <div>
              <span className="rwfe-muted">
                Overall milestone completion
              </span>
              <strong>{progress}%</strong>
            </div>

            <span>
              {completedMilestones} of {milestones.length} completed
            </span>
          </div>

          <div className="rwfe-progress-track">
            <div
              className="rwfe-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          {showMilestoneForm && (
            <form
              className="rwfe-panel"
              onSubmit={addMilestone}
            >
              <div className="rwfe-heading">
                <h3>New Research Milestone</h3>

                <button
                  type="button"
                  className="rwfe-button danger"
                  onClick={() => setShowMilestoneForm(false)}
                >
                  <X size={16} />
                </button>
              </div>

              <div className="rwfe-field">
                <label className="rwfe-label">
                  Milestone title *
                </label>
                <input
                  required
                  className="rwfe-input"
                  value={newMilestone.title}
                  onChange={(event) =>
                    setNewMilestone((previous) => ({
                      ...previous,
                      title: event.target.value,
                    }))
                  }
                  placeholder="e.g. Complete laboratory experiments"
                />
              </div>

              <div className="rwfe-field">
                <label className="rwfe-label">
                  Description
                </label>
                <input
                  className="rwfe-input"
                  value={newMilestone.description}
                  onChange={(event) =>
                    setNewMilestone((previous) => ({
                      ...previous,
                      description: event.target.value,
                    }))
                  }
                  placeholder="Describe the milestone"
                />
              </div>

              <div className="rwfe-field">
                <label className="rwfe-label">
                  Target date
                </label>
                <input
                  type="date"
                  className="rwfe-input"
                  value={newMilestone.deadline}
                  onChange={(event) =>
                    setNewMilestone((previous) => ({
                      ...previous,
                      deadline: event.target.value,
                    }))
                  }
                />
              </div>

              <button className="rwfe-button" type="submit">
                <Save size={16} />
                Save Milestone
              </button>
            </form>
          )}

          <div className="rwfe-milestone-list">
            {milestones.map((item) => (
              <article className="rwfe-milestone" key={item.id}>
                <div className="rwfe-file-icon">
                  {item.status === "Completed" ? (
                    <CheckCircle2 size={21} />
                  ) : (
                    <Clock size={21} />
                  )}
                </div>

                <div className="rwfe-milestone-info">
                  <strong>{item.title}</strong>
                  <span>
                    {item.description || "No description"}
                    {item.deadline &&
                      ` · Due ${new Date(
                        `${item.deadline}T00:00:00`
                      ).toLocaleDateString()}`}
                  </span>
                </div>

                <select
                  className="rwfe-status"
                  value={item.status}
                  onChange={(event) =>
                    updateMilestone(item.id, event.target.value)
                  }
                  aria-label={`Update ${item.title} status`}
                >
                  <option>Not Started</option>
                  <option>In Progress</option>
                  <option>Under Review</option>
                  <option>Completed</option>
                  <option>On Hold</option>
                </select>

                <button
                  className="rwfe-button danger"
                  onClick={() => deleteMilestone(item.id)}
                  aria-label={`Delete ${item.title}`}
                >
                  <Trash2 size={15} />
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      {activeTab === "ethics" && (
        <section className="rwfe-panel">
          <div className="rwfe-heading">
            <div>
              <h2>Research Ethics & Integrity</h2>
              <p>
                Review responsible research practices before,
                during and after scientific investigations.
              </p>
            </div>

            <button
              className="rwfe-button secondary"
              onClick={exportEthics}
            >
              <Download size={16} />
              Export Checklist
            </button>
          </div>

          <div className="rwfe-warning">
            <AlertTriangle size={20} />
            <span>
              This checklist is educational guidance, not formal
              ethics approval or legal advice. Follow your
              institution's requirements and applicable regulations.
              Human participants, animals, biological materials and
              hazardous agents may require specific approvals.
            </span>
          </div>

          <div className="rwfe-progress-summary">
            <div>
              <span className="rwfe-muted">
                Checklist reviewed
              </span>
              <strong>
                {completedEthics}/{ETHICS_CHECKLIST.length}
              </strong>
            </div>

            <ClipboardCheck size={30} color="#148268" />
          </div>

          <div className="rwfe-progress-track">
            <div
              className="rwfe-progress-fill"
              style={{
                width: `${
                  (completedEthics / ETHICS_CHECKLIST.length) * 100
                }%`,
              }}
            />
          </div>

          {ETHICS_CHECKLIST.map((item) => (
            <label className="rwfe-ethics-item" key={item.id}>
              <input
                type="checkbox"
                checked={ethics.includes(item.id)}
                                onChange={() => toggleEthics(item.id)}
              />

              <span>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
              </span>
            </label>
          ))}

          <div className="rwfe-divider" />

          <div className="rwfe-field">
            <label className="rwfe-label">
              Additional research ethics notes
            </label>

            <textarea
              className="rwfe-textarea"
              style={{ minHeight: 130 }}
              value={ethicsNotes}
              onChange={(event) =>
                setEthicsNotes(event.target.value)
              }
              placeholder="Record ethics requirements, approval references, risk assessments or institutional guidance..."
            />
          </div>

          <button
            className="rwfe-button"
            onClick={() => {
              const saved = saveStorage(
                `${STORAGE.ethics}_notes`,
                ethicsNotes
              );

              showMessage(
                saved
                  ? "Ethics notes saved."
                  : "Unable to save ethics notes."
              );
            }}
          >
            <Save size={16} />
            Save Ethics Notes
          </button>
        </section>
      )}

      <footer
        className="rwfe-muted"
        style={{ padding: "12px 3px" }}
      >
        BIOVERSE Research Centre · Write responsibly. Organise
        carefully. Investigate ethically.
      </footer>

      {notice && (
        <div className="rwfe-notice" role="status">
          {notice}
        </div>
      )}
    </main>
  );
}