import React,{ useEffect, useMemo, useState } from "react";
import { askResearchAssistant } from "../lib/bioverseAI.js";
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bookmark,
  Brain,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clipboard,
  ClipboardList,
  Clock,
  Copy,
  Download,
  Edit3,
  FileText,
  Filter,
  FlaskConical,
  Folder,
  FolderOpen,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  List,
  Menu,
  MessageSquare,
  Microscope,
  Plus,
  Save,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
  Upload,
  Users,
  X,
  Quote,
  Globe,
  PenTool,
  Award,
  Layers,
  BarChart3,
  Heart,
  AlertCircle,
  FilePlus2,
  History,
  ChevronUp,
  ExternalLink,
  RefreshCw
} from "lucide-react";

const RESEARCH_SECTIONS = [
  { id: "overview", label: "Overview", icon: Activity },
  { id: "projects", label: "My Projects", icon: FolderOpen },
  { id: "topics", label: "Topic Explorer", icon: Lightbulb },
  { id: "methodology", label: "Methodology", icon: FlaskConical },
  { id: "literature", label: "Literature Review", icon: BookOpen },
  { id: "proposal", label: "Proposal Builder", icon: FileText },
  { id: "writing", label: "Scientific Writing", icon: PenTool },
  { id: "assistant", label: "AI Research Assistant", icon: Brain },
  { id: "citations", label: "Citations", icon: Quote },
  { id: "ethics", label: "Research Ethics", icon: ShieldCheck }
];

const DISCIPLINES = [
  "Biology",
  "Biochemistry",
  "Microbiology",
  "Botany",
  "Zoology",
  "Anatomy",
  "Physiology",
  "Genetics",
  "Molecular Biology",
  "Cell Biology",
  "Ecology",
  "Evolutionary Biology",
  "Neuroscience",
  "Immunology",
  "Parasitology",
  "Virology",
  "Mycology",
  "Biotechnology",
  "Pharmacology",
  "Biomedical Science",
  "Marine Biology",
  "Environmental Biology",
  "Bioinformatics"
];

const RESEARCH_LEVELS = [
  "100 Level",
  "200 Level",
  "300 Level",
  "400 Level",
  "500 Level",
  "Postgraduate",
  "Masters",
  "PhD",
  "Independent Research"
];

const PROJECT_STATUSES = [
  "Planning",
  "In Progress",
  "Under Review",
  "Completed",
  "On Hold"
];

const DEFAULT_PROJECTS = [];

const DEFAULT_TOPICS = [
  {
    title: "Antibiotic Resistance in Bacterial Populations",
    discipline: "Microbiology",
    level: "Undergraduate",
    description:
      "Investigating the emergence, spread and mechanisms of antimicrobial resistance.",
    keywords: ["Antibiotics", "Resistance", "Bacteria"],
    question:
      "What factors contribute to antibiotic resistance among bacterial populations?"
  },
  {
    title: "Oxidative Stress and Cellular Damage",
    discipline: "Biochemistry",
    level: "Undergraduate",
    description:
      "Exploring how reactive oxygen species affect cellular structures and functions.",
    keywords: ["Oxidative stress", "Cells", "Metabolism"],
    question:
      "How does oxidative stress influence cellular integrity and metabolic activity?"
  },
  {
    title: "Plant Responses to Environmental Stress",
    discipline: "Botany",
    level: "Undergraduate",
    description:
      "Examining plant adaptation to drought, salinity and changing environmental conditions.",
    keywords: ["Plant physiology", "Drought", "Adaptation"],
    question:
      "Which physiological mechanisms help plants survive environmental stress?"
  },
  {
    title: "Genetic Variation and Inherited Traits",
    discipline: "Biology",
    level: "Undergraduate",
    description:
      "Studying genetic variation and its relationship with inherited characteristics.",
    keywords: ["Genetics", "Inheritance", "Variation"],
    question:
      "How does genetic variation influence the inheritance of observable traits?"
  },
  {
    title: "Biodiversity and Ecosystem Stability",
    discipline: "Ecology",
    level: "Undergraduate",
    description:
      "Investigating relationships between biodiversity and ecosystem resilience.",
    keywords: ["Biodiversity", "Ecology", "Conservation"],
    question:
      "How does biodiversity contribute to ecosystem stability?"
  },
  {
    title: "Molecular Detection of Infectious Agents",
    discipline: "Molecular Biology",
    level: "Postgraduate",
    description:
      "Exploring molecular approaches for detecting and identifying infectious organisms.",
    keywords: ["PCR", "Molecular diagnosis", "Pathogens"],
    question:
      "How can molecular techniques improve the detection of infectious agents?"
  }
];

const METHODOLOGY_GUIDES = [
  {
    title: "Experimental Research",
    category: "Research Design",
    description:
      "Tests hypotheses through controlled manipulation of variables.",
    steps: [
      "Identify the research problem.",
      "Develop a testable hypothesis.",
      "Identify independent and dependent variables.",
      "Design controlled experiments.",
      "Collect and analyse observations.",
      "Interpret findings and report limitations."
    ]
  },
  {
    title: "Descriptive Research",
    category: "Research Design",
    description:
      "Describes characteristics, patterns or conditions within a population.",
    steps: [
      "Define the population or subject.",
      "Establish the research objectives.",
      "Choose suitable observation methods.",
      "Collect relevant data.",
      "Organise and summarise findings.",
      "Present the results objectively."
    ]
  },
  {
    title: "Survey Research",
    category: "Data Collection",
    description:
      "Collects information from participants using structured questions.",
    steps: [
      "Define the target population.",
      "Choose a sampling approach.",
      "Design clear survey questions.",
      "Pilot-test the questionnaire.",
      "Collect responses ethically.",
      "Analyse and interpret the data."
    ]
  },
  {
    title: "Comparative Research",
    category: "Research Design",
    description:
      "Compares two or more groups, conditions or biological systems.",
    steps: [
      "Define the groups being compared.",
      "Identify relevant comparison variables.",
      "Establish consistent measurement criteria.",
      "Collect comparable observations.",
      "Analyse similarities and differences.",
      "Discuss possible explanations."
    ]
  },
  {
    title: "Literature-Based Research",
    category: "Evidence Review",
    description:
      "Synthesises existing scientific evidence to answer a research question.",
    steps: [
      "Define a focused research question.",
      "Identify relevant academic databases.",
      "Develop search terms and inclusion criteria.",
      "Screen relevant publications.",
      "Evaluate evidence quality.",
      "Synthesize findings and identify research gaps."
    ]
  }
];

const DEFAULT_ETHICS = [
  {
    title: "Informed Consent",
    description:
      "Participants should understand the purpose, procedures, risks and voluntary nature of a study.",
    importance: "Protects participant autonomy and informed decision-making."
  },
  {
    title: "Confidentiality",
    description:
      "Personal and identifiable information must be protected and handled responsibly.",
    importance: "Protects privacy and maintains participant trust."
  },
  {
    title: "Animal Welfare",
    description:
      "Animal research must follow approved ethical standards and welfare requirements.",
    importance: "Promotes humane treatment and responsible scientific practice."
  },
  {
    title: "Research Integrity",
    description:
      "Researchers must avoid fabrication, falsification, plagiarism and misleading reporting.",
    importance: "Maintains the reliability and credibility of scientific knowledge."
  },
  {
    title: "Biosafety",
    description:
      "Biological materials must be handled according to appropriate safety procedures.",
    importance: "Reduces risks to researchers, communities and the environment."
  }
];

const STORAGE_KEY = "bioverse_research_centre_v1";
export default function ResearchCentre() {
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notification, setNotification] = useState("");

  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [literature, setLiterature] = useState([]);
  const [citations, setCitations] = useState([]);
  const [savedTopics, setSavedTopics] = useState([]);
  const [notes, setNotes] = useState([]);
  const [writingDocuments, setWritingDocuments] = useState([]);

  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);

  const [projectFormOpen, setProjectFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const [topicFilter, setTopicFilter] = useState("All");
  const [literatureSearch, setLiteratureSearch] = useState("");
  const [assistantQuestion, setAssistantQuestion] = useState("");
  const [assistantHistory, setAssistantHistory] = useState([]);
  const [assistantLoading, setAssistantLoading] = useState(false);

  const [proposal, setProposal] = useState({
    title: "",
    background: "",
    problem: "",
    aim: "",
    objectives: "",
    researchQuestions: "",
    hypothesis: "",
    methodology: "",
    significance: "",
    references: ""
  });

  const [writingType, setWritingType] = useState("Abstract");
  const [writingContent, setWritingContent] = useState("");

  const [citationForm, setCitationForm] = useState({
    author: "",
    year: "",
    title: "",
    journal: "",
    volume: "",
    issue: "",
    pages: "",
    doi: ""
  });

  const [projectForm, setProjectForm] = useState({
    title: "",
    discipline: "Microbiology",
    level: "100 Level",
    status: "Planning",
    description: "",
    researchQuestion: "",
    objectives: "",
    deadline: ""
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const data = JSON.parse(saved);

        setProjects(data.projects || []);
        setLiterature(data.literature || []);
        setCitations(data.citations || []);
        setSavedTopics(data.savedTopics || []);
        setNotes(data.notes || []);
        setWritingDocuments(data.writingDocuments || []);
        setAssistantHistory(data.assistantHistory || []);
      }
    } catch (error) {
      console.error("Research Centre storage error:", error);
    }
  }, []);

  useEffect(() => {
    const data = {
      projects,
      literature,
      citations,
      savedTopics,
      notes,
      writingDocuments,
      assistantHistory
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error("Unable to save Research Centre data:", error);
    }
  }, [
    projects,
    literature,
    citations,
    savedTopics,
    notes,
    writingDocuments,
    assistantHistory
  ]);

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => setNotification(""), 3000);

    return () => clearTimeout(timer);
  }, [notification]);

  const notify = (message) => {
    setNotification(message);
  };

  const formatDate = (date = new Date()) => {
    return new Date(date).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

  const createId = () => {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  };
  const updateProjectField = (field, value) => {
    setProjectForm((previous) => ({
      ...previous,
      [field]: value
    }));
  };

  const resetProjectForm = () => {
    setProjectForm({
      title: "",
      discipline: "Microbiology",
      level: "100 Level",
      status: "Planning",
      description: "",
      researchQuestion: "",
      objectives: "",
      deadline: ""
    });

    setEditingProject(null);
    setProjectFormOpen(false);
  };

  const saveProject = (event) => {
    event.preventDefault();

    if (!projectForm.title.trim()) {
      notify("Please enter a project title.");
      return;
    }

    const projectData = {
      ...projectForm,
      id: editingProject?.id || createId(),
      updatedAt: new Date().toISOString(),
      createdAt: editingProject?.createdAt || new Date().toISOString()
    };

    if (editingProject) {
      setProjects((previous) =>
        previous.map((project) =>
          project.id === editingProject.id ? projectData : project
        )
      );

      notify("Research project updated successfully.");
    } else {
      setProjects((previous) => [projectData, ...previous]);

      notify("Research project created successfully.");
    }

    resetProjectForm();
  };

  const editProject = (project) => {
    setEditingProject(project);

    setProjectForm({
      title: project.title || "",
      discipline: project.discipline || "Microbiology",
      level: project.level || "100 Level",
      status: project.status || "Planning",
      description: project.description || "",
      researchQuestion: project.researchQuestion || "",
      objectives: project.objectives || "",
      deadline: project.deadline || ""
    });

    setProjectFormOpen(true);
    setSelectedProject(null);
  };

  const deleteProject = (projectId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this research project?"
    );

    if (!confirmed) return;

    setProjects((previous) =>
      previous.filter((project) => project.id !== projectId)
    );

    if (selectedProject?.id === projectId) {
      setSelectedProject(null);
    }

    notify("Project deleted.");
  };

  const changeProjectStatus = (projectId, status) => {
    setProjects((previous) =>
      previous.map((project) =>
        project.id === projectId
          ? { ...project, status, updatedAt: new Date().toISOString() }
          : project
      )
    );

    notify("Project status updated.");
  };

  const toggleSavedTopic = (topic) => {
    const exists = savedTopics.some(
      (saved) => saved.title === topic.title
    );

    if (exists) {
      setSavedTopics((previous) =>
        previous.filter((saved) => saved.title !== topic.title)
      );

      notify("Topic removed from saved topics.");
    } else {
      setSavedTopics((previous) => [
        { ...topic, savedAt: new Date().toISOString() },
        ...previous
      ]);

      notify("Topic saved to your research collection.");
    }
  };

  const isTopicSaved = (topic) => {
    return savedTopics.some((saved) => saved.title === topic.title);
  };
  const addLiterature = (event) => {
    event.preventDefault();

    const title = literatureSearch.trim();

    if (!title) {
      notify("Enter a publication title or source.");
      return;
    }

    setLiterature((previous) => [
      {
        id: createId(),
        title,
        author: "",
        year: "",
        source: "",
        notes: "",
        addedAt: new Date().toISOString()
      },
      ...previous
    ]);

    setLiteratureSearch("");
    notify("Literature source added.");
  };

  const updateLiterature = (id, field, value) => {
    setLiterature((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const deleteLiterature = (id) => {
    setLiterature((previous) =>
      previous.filter((item) => item.id !== id)
    );

    notify("Literature source removed.");
  };

  const addNote = (title, content) => {
    if (!content.trim()) {
      notify("Write something before saving your note.");
      return;
    }

    setNotes((previous) => [
      {
        id: createId(),
        title: title || "Research Note",
        content,
        createdAt: new Date().toISOString()
      },
      ...previous
    ]);

    notify("Research note saved.");
  };

  const deleteNote = (id) => {
    setNotes((previous) =>
      previous.filter((note) => note.id !== id)
    );

    notify("Research note deleted.");
  };

  const addWritingDocument = () => {
    if (!writingContent.trim()) {
      notify("Enter some content before saving.");
      return;
    }

    setWritingDocuments((previous) => [
      {
        id: createId(),
        type: writingType,
        content: writingContent,
        createdAt: new Date().toISOString()
      },
      ...previous
    ]);

    setWritingContent("");
    notify(`${writingType} saved successfully.`);
  };

  const deleteWritingDocument = (id) => {
    setWritingDocuments((previous) =>
      previous.filter((document) => document.id !== id)
    );

    notify("Document deleted.");
  };
  const addCitation = (event) => {
    event.preventDefault();

    if (!citationForm.author.trim() || !citationForm.title.trim()) {
      notify("Author and title are required.");
      return;
    }

    setCitations((previous) => [
      {
        ...citationForm,
        id: createId(),
        createdAt: new Date().toISOString()
      },
      ...previous
    ]);

    setCitationForm({
      author: "",
      year: "",
      title: "",
      journal: "",
      volume: "",
      issue: "",
      pages: "",
      doi: ""
    });

    notify("Reference added to your collection.");
  };

  const deleteCitation = (id) => {
    setCitations((previous) =>
      previous.filter((citation) => citation.id !== id)
    );

    notify("Reference deleted.");
  };

  const filteredTopics = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return DEFAULT_TOPICS.filter((topic) => {
      const matchesDiscipline =
        topicFilter === "All" || topic.discipline === topicFilter;

      const matchesSearch =
        !query ||
        topic.title.toLowerCase().includes(query) ||
        topic.description.toLowerCase().includes(query) ||
        topic.discipline.toLowerCase().includes(query) ||
        topic.keywords.some((keyword) =>
          keyword.toLowerCase().includes(query)
        );

      return matchesDiscipline && matchesSearch;
    });
  }, [searchQuery, topicFilter]);

  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  const activeProjects = projects.filter(
    (project) => project.status === "In Progress"
  ).length;

  const projectProgress = projects.length
    ? Math.round((completedProjects / projects.length) * 100)
    : 0;

  const getCitationText = (citation) => {
    const author = citation.author.trim();
    const year = citation.year || "n.d.";
    const title = citation.title.trim();
    const journal = citation.journal.trim();

    let reference = `${author} (${year}). ${title}.`;

    if (journal) {
      reference += ` ${journal}`;
    }

    if (citation.volume) {
      reference += `, ${citation.volume}`;
    }

    if (citation.issue) {
      reference += `(${citation.issue})`;
    }

    if (citation.pages) {
      reference += `, ${citation.pages}`;
    }

    if (citation.doi) {
      reference += `. https://doi.org/${citation.doi.replace(
        /^https?:\/\/doi\.org\//,
        ""
      )}`;
    }

    return reference;
  };

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      notify("Copied to clipboard.");
    } catch (error) {
      notify("Clipboard access is unavailable on this device.");
    }
  };

  const downloadText = (filename, content) => {
    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = filename;
    anchor.click();

    URL.revokeObjectURL(url);
    notify("Your file has been prepared.");
  };

  const exportProposal = () => {
    const content = Object.entries(proposal)
      .map(([key, value]) => {
        const heading = key
          .replace(/([A-Z])/g, " $1")
          .replace(/^./, (character) => character.toUpperCase());

        return `${heading}\n${value || "Not provided"}\n`;
      })
      .join("\n");

    downloadText("BIOVERSE-Research-Proposal.txt", content);
  };
  const renderOverview = () => (
    <div className="space-y-7">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 to-teal-800 p-6 text-white sm:p-9">
        <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-100">
              Scientific Research Workspace
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
              Transform questions into discoveries.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-emerald-50/80">
              Organise your research, explore scientific ideas, develop
              proposals and build evidence-based projects across the life
              sciences.
            </p>

            <button
              onClick={() => {
                setProjectFormOpen(true);
                setEditingProject(null);
                setActiveSection("projects");
              }}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-950 transition hover:bg-emerald-50"
            >
              <Plus size={18} />
              Start a Research Project
            </button>
          </div>

          <div className="hidden h-36 w-36 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 lg:flex">
            <Microscope size={76} strokeWidth={1.2} />
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h3 className="text-lg font-bold text-slate-900">
            Research at a glance
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            A summary of your research workspace.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            {
              label: "Total Projects",
              value: projects.length,
              icon: FolderOpen
            },
            {
              label: "Active Projects",
              value: activeProjects,
              icon: Activity
            },
            {
              label: "Completed",
              value: completedProjects,
              icon: CheckCircle2
            },
            {
              label: "Saved Topics",
              value: savedTopics.length,
              icon: Bookmark
            }
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500 sm:text-sm">
                    {stat.label}
                  </span>

                  <Icon
                    size={19}
                    className="shrink-0 text-emerald-700"
                  />
                </div>

                <p className="mt-4 text-3xl font-extrabold text-slate-950">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-slate-900">
                Research progress
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Your project completion overview.
              </p>
            </div>

            <TrendingUp size={21} className="text-emerald-700" />
          </div>

          <div className="mt-7">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-slate-600">
                Completed projects
              </span>

              <span className="font-bold text-emerald-800">
                {projectProgress}%
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                style={{ width: `${projectProgress}%` }}
              />
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-emerald-50 p-4">
              <BookOpen size={19} className="text-emerald-700" />

              <p className="mt-3 text-xs text-emerald-800">
                Literature Sources
              </p>

              <p className="mt-1 text-2xl font-bold text-emerald-950">
                {literature.length}
              </p>
            </div>

            <div className="rounded-xl bg-sky-50 p-4">
              <Quote size={19} className="text-sky-700" />

              <p className="mt-3 text-xs text-sky-800">
                References Saved
              </p>

              <p className="mt-1 text-2xl font-bold text-sky-950">
                {citations.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-2">
          <h3 className="font-bold text-slate-900">
            Quick access
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Jump directly into a research activity.
          </p>

          <div className="mt-5 space-y-2">
            {[
              ["Explore Topics", "topics", Lightbulb],
              ["Build a Proposal", "proposal", FileText],
              ["Review Literature", "literature", BookOpen],
              ["Research Assistant", "assistant", Brain]
            ].map(([label, section, Icon]) => (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className="flex w-full items-center justify-between rounded-xl border border-slate-100 px-3 py-3 text-left transition hover:border-emerald-200 hover:bg-emerald-50"
              >
                <span className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                  <Icon size={18} className="text-emerald-700" />
                  {label}
                </span>

                <ChevronRight size={17} className="text-slate-400" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-900">
              Recent research projects
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Your latest research activities.
            </p>
          </div>

          <button
            onClick={() => setActiveSection("projects")}
            className="text-sm font-bold text-emerald-800 hover:text-emerald-950"
          >
            View all projects
          </button>
        </div>

        {projects.length === 0 ? (
          <div className="py-12 text-center">
            <FolderOpen
              size={38}
              className="mx-auto text-slate-300"
            />

            <p className="mt-4 font-semibold text-slate-700">
              Your research journey starts here.
            </p>

            <p className="mt-2 text-sm text-slate-500">
              Create a project to begin organising your scientific work.
            </p>

            <button
              onClick={() => {
                setProjectFormOpen(true);
                setActiveSection("projects");
              }}
              className="mt-5 rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-950"
            >
              Create your first project
            </button>
          </div>
        ) : (
          <div className="mt-5 divide-y divide-slate-100">
            {projects.slice(0, 5).map((project) => (
              <button
                key={project.id}
                onClick={() => {
                  setSelectedProject(project);
                  setActiveSection("projects");
                }}
                className="flex w-full flex-wrap items-center justify-between gap-3 py-4 text-left"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {project.title}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {project.discipline} · {project.level}
                  </p>
                </div>

                <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">
                  {project.status}
                </span>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
       );
  const renderProjectForm = () => (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            {editingProject ? "Edit Research Project" : "Create Research Project"}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Define your research direction and organise your work.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setProjectFormOpen(false);
            setEditingProject(null);
          }}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
        >
          <X size={20} />
        </button>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();

          const formData = new FormData(event.currentTarget);

          const projectData = {
            title: String(formData.get("title") || "").trim(),
            discipline: String(formData.get("discipline") || ""),
            level: String(formData.get("level") || ""),
            researchQuestion: String(
              formData.get("researchQuestion") || ""
            ).trim(),
            description: String(formData.get("description") || "").trim(),
            status: String(formData.get("status") || "In Progress")
          };

          if (!projectData.title) {
            notify("Enter a project title.");
            return;
          }

          if (editingProject) {
            updateProject(editingProject.id, projectData);
          } else {
            addProject(projectData);
          }

          setProjectFormOpen(false);
          setEditingProject(null);
        }}
        className="space-y-5"
      >
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Project title
          </label>
          <input
            name="title"
            required
            defaultValue={editingProject?.title || ""}
            placeholder="e.g. Antibiotic resistance in bacterial isolates"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-600"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Discipline
            </label>
            <select
              name="discipline"
              defaultValue={editingProject?.discipline || DISCIPLINES[0]}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
            >
              {DISCIPLINES.map((discipline) => (
                <option key={discipline} value={discipline}>
                  {discipline}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Academic level
            </label>
            <select
              name="level"
              defaultValue={editingProject?.level || RESEARCH_LEVELS[0]}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
            >
              {RESEARCH_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Research question
          </label>
          <textarea
            name="researchQuestion"
            rows={3}
            defaultValue={editingProject?.researchQuestion || ""}
            placeholder="What scientific question will this project investigate?"
            className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-600"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Project description
          </label>
          <textarea
            name="description"
            rows={4}
            defaultValue={editingProject?.description || ""}
            placeholder="Describe the background, purpose and expected direction of your research."
            className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-600"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Project status
          </label>
          <select
            name="status"
            defaultValue={editingProject?.status || "In Progress"}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
          >
            {PROJECT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="rounded-xl bg-emerald-800 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-900"
          >
            <Save size={16} className="mr-2 inline" />
            {editingProject ? "Save Changes" : "Create Project"}
          </button>

          <button
            type="button"
            onClick={() => {
              setProjectFormOpen(false);
              setEditingProject(null);
            }}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
  const renderProjects = () => (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            My Research Projects
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Create, manage and monitor your scientific investigations.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingProject(null);
            setProjectFormOpen(true);
          }}
          className="rounded-xl bg-emerald-800 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-900"
        >
          <Plus size={17} className="mr-2 inline" />
          New Project
        </button>
      </section>

      {projectFormOpen && renderProjectForm()}

      {projects.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
          <FolderOpen size={42} className="mx-auto text-slate-300" />
          <h3 className="mt-4 font-bold text-slate-800">
            No research projects yet
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            Start your first project to organise research questions,
            methodology, literature and scientific writing.
          </p>
          <button
            onClick={() => setProjectFormOpen(true)}
            className="mt-5 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white"
          >
            Create First Project
          </button>
        </section>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-300 hover:shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                    {project.discipline}
                  </span>
                  <h3 className="mt-2 break-words text-lg font-bold text-slate-900">
                    {project.title}
                  </h3>
                </div>

                <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-800">
                  {project.status}
                </span>
              </div>

              <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                {project.description || "No project description provided."}
              </p>

              {project.researchQuestion && (
                <div className="mt-4 rounded-xl bg-slate-50 p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                    Research question
                  </p>
                  <p className="mt-1 text-sm text-slate-700">
                    {project.researchQuestion}
                  </p>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <span className="text-xs text-slate-500">
                  {project.level}
                </span>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      setEditingProject(project);
                      setProjectFormOpen(true);
                    }}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    <Edit3 size={14} className="mr-1 inline" />
                    Edit
                  </button>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                  >
                    View Details
                  </button>

                  <button
                    onClick={() => {
                      if (window.confirm("Delete this research project?")) {
                        deleteProject(project.id);
                      }
                    }}
                    className="rounded-lg px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={14} className="inline" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedProject && (
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                Selected project
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900">
                {selectedProject.title}
              </h3>
            </div>

            <button
              onClick={() => setSelectedProject(null)}
              className="rounded-lg p-2 text-slate-500 hover:bg-white"
            >
              <X size={18} />
            </button>
          </div>

          <p className="mt-3 text-sm leading-6 text-slate-700">
            {selectedProject.description || "No description available."}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => setActiveSection("proposal")}
              className="rounded-lg bg-emerald-800 px-4 py-2 text-xs font-semibold text-white"
            >
              Open Proposal Builder
            </button>
            <button
              onClick={() => setActiveSection("assistant")}
              className="rounded-lg border border-emerald-200 bg-white px-4 py-2 text-xs font-semibold text-emerald-800"
            >
              Ask Research Assistant
            </button>
          </div>
        </section>
      )}
    </div>
  );
  const renderTopics = () => (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-bold text-slate-900">
          Research Topic Explorer
        </h2>
        <p className="mt-1 text-sm leading-6 text-slate-500">
          Explore research directions and identify questions worth
          investigating across the life sciences.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search research topics..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-emerald-600"
            />
          </div>

          <select
            value={topicFilter}
            onChange={(event) => setTopicFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
          >
            <option value="All">All disciplines</option>
            {DISCIPLINES.map((discipline) => (
              <option key={discipline} value={discipline}>
                {discipline}
              </option>
            ))}
          </select>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {filteredTopics.map((topic) => {
          const saved = isTopicSaved(topic.id);

          return (
            <article
              key={topic.id}
              className="rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                  {topic.discipline}
                </span>

                <button
                  onClick={() => toggleSavedTopic(topic)}
                  aria-label={saved ? "Remove saved topic" : "Save topic"}
                  className={`rounded-lg p-2 ${
                    saved
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-slate-50 text-slate-400 hover:text-emerald-700"
                  }`}
                >
                  <Bookmark size={17} />
                </button>
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-900">
                {topic.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {topic.description}
              </p>

              {topic.researchQuestion && (
                <div className="mt-4 rounded-xl bg-slate-50 p-3">
                  <p className="text-xs font-bold text-slate-500">
                    POSSIBLE RESEARCH QUESTION
                  </p>
                  <p className="mt-1 text-sm text-slate-700">
                    {topic.researchQuestion}
                  </p>
                </div>
              )}

              <button
                onClick={() => {
                  setSelectedTopic(topic);
                  setProposal((previous) => ({
                    ...previous,
                    title: previous.title || topic.title,
                    researchQuestions:
                      previous.researchQuestions ||
                      topic.researchQuestion ||
                      ""
                  }));
                  setActiveSection("proposal");
                }}
                className="mt-4 text-sm font-bold text-emerald-800 hover:text-emerald-950"
              >
                Develop this topic <ArrowRight size={15} className="ml-1 inline" />
              </button>
            </article>
          );
        })}
      </div>

      {filteredTopics.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <Search size={30} className="mx-auto text-slate-300" />
          <p className="mt-3 font-semibold text-slate-700">
            No matching topics found
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try another search term or discipline.
          </p>
        </div>
      )}

      {savedTopics.length > 0 && (
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <h3 className="font-bold text-emerald-950">
            Your saved topics
          </h3>
          <p className="mt-1 text-sm text-emerald-800">
            {savedTopics.length} topic(s) saved for later exploration.
          </p>
        </section>
      )}
    </div>
  );
    const sendAssistantQuestion = async (event) => {
    event.preventDefault();

    const question = assistantQuestion.trim();

    if (!question) {
      notify("Enter a research question first.");
      return;
    }

    if (assistantLoading) return;

    setAssistantLoading(true);

    try {
      const result = await askResearchAssistant(question, {
        platform: "BIOVERSE Research Centre",
        projects: projects.map((project) => ({
          title: project.title,
          discipline: project.discipline,
          researchQuestion: project.researchQuestion
        }))
      });

      setAssistantHistory((previous) => [
        {
          id: createId(),
          question,
          answer: result.answer,
          provider: result.provider || "Google Gemini",
          createdAt: result.generatedAt || new Date().toISOString()
        },
        ...previous
      ]);

      setAssistantQuestion("");
      notify("Research guidance generated successfully.");
    } catch (error) {
      console.error("Research Assistant error:", error);
      notify(error.message || "Unable to contact BIOVERSE AI.");
    } finally {
      setAssistantLoading(false);
    }
  };

  const renderAssistant = () => (
    <div className="space-y-6">
      <section className="rounded-2xl bg-gradient-to-br from-emerald-950 to-teal-800 p-6 text-white">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white/10 p-3">
            <Brain size={30} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">
              BIOVERSE AI Research Assistant
            </h2>
            <p className="mt-1 text-sm text-emerald-100">
              Powered by Google Gemini
            </p>
          </div>
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-7 text-emerald-100/90">
          Explore scientific questions, develop research ideas, understand
          methodologies, interpret findings and improve your academic writing
          with an AI research companion.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {["Research planning", "Scientific explanations", "Methodology guidance", "Literature review"].map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-slate-900">
            Ask a Research Question
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Be specific and provide enough context for useful guidance.
          </p>
        </div>

        <form onSubmit={sendAssistantQuestion} className="space-y-4">
          <textarea
            value={assistantQuestion}
            onChange={(event) => setAssistantQuestion(event.target.value)}
            rows={5}
            maxLength={5000}
            placeholder="Example: Explain how to investigate antibiotic resistance in bacterial isolates and suggest an appropriate research methodology."
            className="w-full rounded-xl border border-slate-200 p-4 text-sm leading-6 outline-none focus:border-emerald-600"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-400">
              {assistantQuestion.length}/5000 characters
            </span>

            <button
              type="submit"
              disabled={assistantLoading || !assistantQuestion.trim()}
              className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {assistantLoading ? (
                <>
                  <RefreshCw size={16} className="mr-2 inline animate-spin" />
                  Gemini is thinking...
                </>
              ) : (
                <>
                  <Send size={16} className="mr-2 inline" />
                  Generate Research Guidance
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-slate-900">
            Research Conversation History
          </h3>

          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            {assistantHistory.length} responses
          </span>
        </div>

        {assistantHistory.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <MessageSquare size={34} className="mx-auto text-slate-300" />
            <p className="mt-3 font-semibold text-slate-700">
              Your research conversations will appear here.
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Ask your first question to get started.
            </p>
          </div>
        ) : (
          assistantHistory.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-emerald-700">
                  YOUR QUESTION
                </span>
                <span className="text-xs text-slate-400">
                  {formatDate(item.createdAt)}
                </span>
              </div>

              <p className="mt-2 text-sm font-semibold leading-6 text-slate-900">
                {item.question}
              </p>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                  <Sparkles size={15} />
                  BIOVERSE AI · {item.provider || "Google Gemini"}
                </div>

                <div className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700">
                  {item.answer}
                </div>

                <button
                  type="button"
                  onClick={() => copyText(item.answer)}
                  className="mt-4 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <Copy size={14} className="mr-2 inline" />
                  Copy Response
                </button>
              </div>
            </article>
          ))
        )}
      </section>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm leading-6 text-amber-900">
          AI-generated research guidance should be checked against credible
          scientific literature, institutional requirements and qualified
          academic supervision. Always verify references and scientific claims.
        </p>
      </div>
    </div>
  );

  const renderCitations = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Citation and Referencing Tools
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Organise references and prepare academic citations.
        </p>
      </div>

      <div className="rounded-2xl bg-emerald-950 p-6 text-white">
        <Quote size={30} />
        <h3 className="mt-4 text-xl font-bold">
          Give Credit to Scientific Evidence
        </h3>
        <p className="mt-2 text-sm leading-6 text-emerald-100/80">
          Maintain a reference collection and generate APA-style
          reference entries from publication details.
        </p>
      </div>

      <form
        onSubmit={addCitation}
        className="rounded-2xl border border-slate-200 bg-white p-5"
      >
        <h3 className="font-bold text-slate-900">Add a Reference</h3>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            ["author", "Author(s)", "e.g. Smith, J. A."],
            ["year", "Publication Year", "e.g. 2025"],
            ["title", "Publication Title", "Article or book title"],
            ["journal", "Journal / Publisher", "Publication source"],
            ["volume", "Volume", "e.g. 12"],
            ["issue", "Issue", "e.g. 3"],
            ["pages", "Page Range", "e.g. 45-58"],
            ["doi", "DOI", "e.g. 10.xxxx/example"]
          ].map(([field, label, placeholder]) => (
            <label key={field}>
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
              </span>
              <input
                value={citationForm[field]}
                onChange={(event) =>
                  setCitationForm((previous) => ({
                    ...previous,
                    [field]: event.target.value
                  }))
                }
                placeholder={placeholder}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
              />
            </label>
          ))}
        </div>

        <button
          type="submit"
          className="mt-5 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white"
        >
          <Plus size={16} className="mr-2 inline" />
          Save Reference
        </button>
      </form>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-bold text-slate-900">Saved References</h3>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            {citations.length} References
          </span>
        </div>

        {citations.length === 0 ? (
          <div className="py-10 text-center">
            <BookOpen size={36} className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm text-slate-500">
              Your saved academic references will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {citations.map((citation) => (
              <div
                key={citation.id}
                className="rounded-xl border border-slate-100 bg-slate-50 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="font-semibold text-slate-900">
                      {citation.title}
                    </h4>
                    <p className="mt-1 text-sm text-slate-600">
                      {citation.author} ({citation.year || "n.d."}).
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      {citation.journal}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => copyText(getCitationText(citation))}
                      className="rounded-lg bg-white p-2 text-emerald-700"
                    >
                      <Copy size={17} />
                    </button>
                    <button
                      onClick={() => deleteCitation(citation.id)}
                      className="rounded-lg bg-white p-2 text-red-500"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>

                <div className="mt-4 rounded-lg border border-slate-200 bg-white p-3">
                  <p className="text-[10px] font-bold uppercase text-slate-400">
                    APA-style reference
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    {getCitationText(citation)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderEthics = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Research Ethics and Integrity
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Understand the ethical responsibilities behind credible scientific research.
        </p>
      </div>

      <div className="rounded-2xl bg-gradient-to-br from-emerald-950 to-teal-800 p-6 text-white">
        <ShieldCheck size={34} />
        <h3 className="mt-4 text-2xl font-bold">
          Responsible Science. Reliable Discoveries.
        </h3>
        <p className="mt-3 text-sm leading-7 text-emerald-100/80">
          Scientific progress must be built on honesty, accountability,
          respect for life and responsible treatment of evidence.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {DEFAULT_ETHICS.map((item, index) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck size={22} className="text-emerald-700" />
              <h3 className="font-bold text-slate-900">
                {item.title}
              </h3>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-600">
              {item.description}
            </p>

            <div className="mt-4 rounded-xl bg-emerald-50 p-3">
              <p className="text-xs font-bold text-emerald-900">
                WHY IT MATTERS
              </p>
              <p className="mt-1 text-sm leading-6 text-emerald-800">
                {item.importance}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
        <h3 className="font-bold text-red-950">
          Research Misconduct: What to Avoid
        </h3>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            ["Fabrication", "Inventing data, observations or research results."],
            ["Falsification", "Manipulating research materials, methods or data."],
            ["Plagiarism", "Using another person's work without proper acknowledgement."],
            ["Misrepresentation", "Presenting evidence or findings misleadingly."]
          ].map(([title, detail]) => (
            <div key={title} className="rounded-xl bg-white p-4">
              <h4 className="font-bold text-red-900">{title}</h4>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <h3 className="font-bold text-amber-950">
          Institutional Approval and Safety
        </h3>
        <p className="mt-2 text-sm leading-6 text-amber-900">
          Human-participant studies, animal research, clinical investigations
          and work involving potentially hazardous biological materials may
          require formal ethical approval, supervision, risk assessment and
          biosafety authorisation. Obtain all necessary permissions before
          conducting such research.
        </p>
      </div>
    </div>
  );
  const renderActiveSection = () => {
    switch (activeSection) {
      case "overview":
        return renderOverview();
      case "projects":
        return renderProjects();
      case "topics":
        return renderTopics();
      case "methodology":
        return renderMethodology();
      case "literature":
        return renderLiterature();
      case "proposal":
        return renderProposal();
      case "writing":
        return renderWriting();
      case "assistant":
        return renderAssistant();
      case "citations":
        return renderCitations();
      case "ethics":
        return renderEthics();
      default:
        return renderOverview();
    }
  };

  const activeSectionDetails = RESEARCH_SECTIONS.find(
    (section) => section.id === activeSection
  );

  return (
    <div className="relative w-full min-w-0 bg-slate-50 text-slate-900">

      {notification && (
        <div className="fixed right-4 top-4 z-[100] flex max-w-sm items-center gap-3 rounded-xl bg-emerald-950 px-5 py-4 text-sm font-medium text-white shadow-xl">
          <CheckCircle2 size={19} className="shrink-0 text-emerald-300" />
          <span className="flex-1">{notification}</span>
          <button onClick={() => setNotification("")}>
            <X size={17} />
          </button>
        </div>
      )}

      <header className="relative z-30 border-b border-slate-200 bg-white p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-900 text-white">
              <Microscope size={24} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold text-emerald-950">
                Research Centre
              </h1>
              <p className="text-xs text-slate-500">
                BIOVERSE Scientific Workspace
              </p>
            </div>
          </div>

          <div className="relative">
            <button
              onClick={() => setSidebarOpen((previous) => !previous)}
              aria-expanded={sidebarOpen}
              aria-label="Open research sections"
              className="flex items-center gap-2 rounded-xl bg-emerald-900 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-950"
            >
              <Menu size={19} />
              Research Sections
              <ChevronDown
                size={17}
                className={`transition-transform ${
                  sidebarOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {sidebarOpen && (
              <>
                <button
                  className="fixed inset-0 z-40 cursor-default"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close research menu"
                />

                <div className="absolute right-0 top-full z-50 mt-2 w-[min(320px,calc(100vw-40px))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
                  <div className="border-b border-slate-100 bg-emerald-50 px-4 py-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                      Research Navigation
                    </p>
                    <p className="mt-1 text-[11px] text-emerald-700">
                      Select a section to continue.
                    </p>
                  </div>

                  <div className="max-h-[65vh] overflow-y-auto p-2">
                    {RESEARCH_SECTIONS.map((section) => {
                      const Icon = section.icon;
                      const isActive = activeSection === section.id;

                      return (
                        <button
                          key={section.id}
                          onClick={() => {
                            setActiveSection(section.id);
                            setSidebarOpen(false);
                          }}
                          className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${
                            isActive
                              ? "bg-emerald-900 text-white"
                              : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-900"
                          }`}
                        >
                          <Icon size={19} className="shrink-0" />
                          <span className="flex-1">
                            {section.label}
                          </span>
                          {isActive && <Check size={17} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
              BIOVERSE / LIFE SCIENCES
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-slate-950">
              {activeSectionDetails?.label || "Research Centre"}
            </h2>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
            <Clock size={15} />
            {formatDate()}
          </div>
        </div>
      </header>

      <main className="w-full min-w-0">
        <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
          {renderActiveSection()}
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white px-5 py-6 text-center">
        <p className="text-xs text-slate-500">
          BIOVERSE Research Centre · Explore Life. Understand Science.
        </p>
        <p className="mt-1 text-[10px] text-slate-400">
          Scientific learning, responsible investigation and academic development.
        </p>
      </footer>
    </div>
  );
}