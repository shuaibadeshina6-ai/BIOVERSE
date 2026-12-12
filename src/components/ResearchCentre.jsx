import React, { useEffect, useMemo, useState } from "react";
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
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-emerald-950 via-teal-900 to-emerald-700 p-7 text-white">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="max-w-2xl">
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wider">
              BIOVERSE RESEARCH CENTRE
            </span>
            <h2 className="mt-5 text-3xl font-bold md:text-4xl">
              Transform Questions Into Discoveries.
            </h2>
            <p className="mt-3 text-sm leading-7 text-emerald-50/80">
              Your scientific research workspace. Explore ideas, organise
              evidence, develop proposals and build research projects across
              the life sciences.
            </p>
            <button
              onClick={() => {
                setProjectFormOpen(true);
                setActiveSection("projects");
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-900 transition hover:bg-emerald-50"
            >
              <Plus size={17} />
              Start a Research Project
            </button>
          </div>

          <div className="hidden h-36 w-36 items-center justify-center rounded-full border border-white/20 bg-white/10 md:flex">
            <Microscope size={76} strokeWidth={1.2} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
            label: "Completed Projects",
            value: completedProjects,
            icon: CheckCircle2
          },
          {
            label: "Saved Topics",
            value: savedTopics.length,
            icon: Bookmark
          }
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">{stat.label}</span>
              <stat.icon size={20} className="text-emerald-700" />
            </div>
            <p className="mt-4 text-3xl font-bold text-slate-900">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Research Activity
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Your current research progress.
              </p>
            </div>
            <TrendingUp className="text-emerald-700" size={23} />
          </div>

          <div className="mt-7">
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-slate-600">Project completion</span>
              <strong className="text-emerald-800">
                {projectProgress}%
              </strong>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all"
                style={{ width: `${projectProgress}%` }}
              />
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-emerald-50 p-4">
              <p className="text-xs text-emerald-800">Literature Sources</p>
              <p className="mt-2 text-2xl font-bold text-emerald-950">
                {literature.length}
              </p>
            </div>
            <div className="rounded-xl bg-sky-50 p-4">
              <p className="text-xs text-sky-800">References Saved</p>
              <p className="mt-2 text-2xl font-bold text-sky-950">
                {citations.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-lg font-bold text-slate-900">
            Research Shortcuts
          </h3>

          <div className="mt-4 space-y-2">
            {[
              ["Explore Topics", "topics", Lightbulb],
              ["Build a Proposal", "proposal", FileText],
              ["Review Literature", "literature", BookOpen],
              ["Ask Research AI", "assistant", Brain]
            ].map(([label, section, Icon]) => (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className="flex w-full items-center justify-between rounded-xl border border-slate-100 p-3 text-left transition hover:border-emerald-200 hover:bg-emerald-50"
              >
                <span className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <Icon size={18} className="text-emerald-700" />
                  {label}
                </span>
                <ChevronRight size={17} className="text-slate-400" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Recent Research Projects
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Continue where you left off.
            </p>
          </div>
          <button
            onClick={() => setActiveSection("projects")}
            className="text-sm font-semibold text-emerald-700"
          >
            View all
          </button>
        </div>

        {projects.length === 0 ? (
          <div className="py-10 text-center">
            <FolderOpen
              size={35}
              className="mx-auto text-slate-300"
            />
            <p className="mt-3 font-semibold text-slate-700">
              No research projects yet
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Create your first project to begin.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {projects.slice(0, 5).map((project) => (
              <button
                key={project.id}
                onClick={() => {
                  setSelectedProject(project);
                  setActiveSection("projects");
                }}
                className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 p-4 text-left hover:bg-slate-50"
              >
                <div>
                  <p className="font-semibold text-slate-800">
                    {project.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {project.discipline} · {project.level}
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                  {project.status}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderProjectForm = () => (
    <form
      onSubmit={saveProject}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {editingProject ? "Edit Research Project" : "Create Research Project"}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Define your research direction and objectives.
          </p>
        </div>
        <button
          type="button"
          onClick={resetProjectForm}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
        >
          <X size={20} />
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="md:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Project Title *
          </span>
          <input
            required
            value={projectForm.title}
            onChange={(event) =>
              updateProjectField("title", event.target.value)
            }
            placeholder="Enter your research title"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
          />
        </label>

        <label>
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Discipline
          </span>
          <select
            value={projectForm.discipline}
            onChange={(event) =>
              updateProjectField("discipline", event.target.value)
            }
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
          >
            {DISCIPLINES.map((discipline) => (
              <option key={discipline}>{discipline}</option>
            ))}
          </select>
        </label>

        <label>
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Academic Level
          </span>
          <select
            value={projectForm.level}
            onChange={(event) =>
              updateProjectField("level", event.target.value)
            }
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
          >
            {RESEARCH_LEVELS.map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
        </label>

        <label>
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Project Status
          </span>
          <select
            value={projectForm.status}
            onChange={(event) =>
              updateProjectField("status", event.target.value)
            }
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
          >
            {PROJECT_STATUSES.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>

        <label>
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Target Deadline
          </span>
          <input
            type="date"
            value={projectForm.deadline}
            onChange={(event) =>
              updateProjectField("deadline", event.target.value)
            }
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
          />
        </label>

        <label className="md:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Project Description
          </span>
          <textarea
            rows={3}
            value={projectForm.description}
            onChange={(event) =>
              updateProjectField("description", event.target.value)
            }
            placeholder="Describe what your research intends to investigate..."
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
          />
        </label>

        <label className="md:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Research Question
          </span>
          <textarea
            rows={2}
            value={projectForm.researchQuestion}
            onChange={(event) =>
              updateProjectField("researchQuestion", event.target.value)
            }
            placeholder="What question will your research answer?"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
          />
        </label>

        <label className="md:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Research Objectives
          </span>
          <textarea
            rows={3}
            value={projectForm.objectives}
            onChange={(event) =>
              updateProjectField("objectives", event.target.value)
            }
            placeholder="List the major objectives of your research..."
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={resetProjectForm}
          className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
        >
          <Save size={17} />
          {editingProject ? "Update Project" : "Save Project"}
        </button>
      </div>
    </form>
  );

  const renderProjects = () => (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            My Research Projects
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Create, manage and track your scientific investigations.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingProject(null);
            setProjectFormOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white"
        >
          <Plus size={17} />
          New Project
        </button>
      </div>

      {projectFormOpen && renderProjectForm()}

      {selectedProject && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Project Details
              </span>
              <h3 className="mt-2 text-xl font-bold text-slate-900">
                {selectedProject.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {selectedProject.description || "No description provided."}
              </p>
            </div>
            <button
              onClick={() => setSelectedProject(null)}
              className="rounded-lg p-2 hover:bg-white"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-white p-4">
              <p className="text-xs text-slate-500">Research Question</p>
              <p className="mt-2 text-sm font-medium text-slate-800">
                {selectedProject.researchQuestion || "Not defined yet."}
              </p>
            </div>
            <div className="rounded-xl bg-white p-4">
              <p className="text-xs text-slate-500">Objectives</p>
              <p className="mt-2 whitespace-pre-wrap text-sm font-medium text-slate-800">
                {selectedProject.objectives || "Not defined yet."}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => editProject(selectedProject)}
              className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-emerald-800"
            >
              <Edit3 size={15} className="mr-2 inline" />
              Edit Project
            </button>
            <button
              onClick={() => deleteProject(selectedProject.id)}
              className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-red-600"
            >
              <Trash2 size={15} className="mr-2 inline" />
              Delete
            </button>
          </div>
        </div>
      )}

      {projects.length === 0 && !projectFormOpen ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <FolderOpen size={45} className="mx-auto text-slate-300" />
          <h3 className="mt-4 font-bold text-slate-800">
            Your research workspace is empty
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Start by creating your first research project.
          </p>
          <button
            onClick={() => setProjectFormOpen(true)}
            className="mt-5 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white"
          >
            Create First Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Folder size={22} />
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {project.status}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-900">
                {project.title}
              </h3>

              <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-500">
                {project.description || "No project description."}
              </p>

              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="rounded-lg bg-emerald-50 px-3 py-2 text-emerald-800">
                  {project.discipline}
                </span>
                <span className="rounded-lg bg-slate-100 px-3 py-2 text-slate-600">
                  {project.level}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-sm font-semibold text-emerald-700"
                >
                  View Details
                  <ArrowRight size={15} className="ml-1 inline" />
                </button>

                <select
                  value={project.status}
                  onChange={(event) =>
                    changeProjectStatus(project.id, event.target.value)
                  }
                  className="max-w-36 rounded-lg border border-slate-200 px-2 py-2 text-xs"
                >
                  {PROJECT_STATUSES.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
  const renderTopics = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Research Topic Explorer
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Explore scientific research ideas across life-science disciplines.
        </p>
      </div>

      <div className="rounded-2xl bg-emerald-950 p-6 text-white">
        <div className="flex items-center gap-3">
          <Lightbulb size={27} />
          <h3 className="text-lg font-bold">Find Your Research Direction</h3>
        </div>
        <p className="mt-2 text-sm leading-6 text-emerald-100/80">
          Browse research ideas, identify knowledge gaps and develop focused
          research questions. These are starting points, not claims that a
          research gap has already been established.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search topics, keywords or disciplines..."
              className="w-full rounded-xl bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none"
            />
          </div>
          <select
            value={topicFilter}
            onChange={(event) => setTopicFilter(event.target.value)}
            className="rounded-xl bg-white px-4 py-3 text-sm text-slate-800 outline-none"
          >
            <option value="All">All Disciplines</option>
            {DISCIPLINES.map((discipline) => (
              <option key={discipline}>{discipline}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-700">
          {filteredTopics.length} research ideas found
        </p>
        <span className="text-xs text-slate-500">
          {savedTopics.length} saved
        </span>
      </div>

      {filteredTopics.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
          <Search size={35} className="mx-auto text-slate-300" />
          <p className="mt-3 font-semibold text-slate-700">
            No matching topics
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try another search term or discipline.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filteredTopics.map((topic) => (
            <div
              key={topic.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
                  {topic.discipline}
                </span>
                <button
                  onClick={() => toggleSavedTopic(topic)}
                  className={`rounded-lg p-2 ${
                    isTopicSaved(topic)
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-slate-100 text-slate-500"
                  }`}
                  aria-label="Save research topic"
                >
                  <Bookmark
                    size={18}
                    fill={isTopicSaved(topic) ? "currentColor" : "none"}
                  />
                </button>
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-900">
                {topic.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {topic.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {topic.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs text-slate-600"
                  >
                    {keyword}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setSelectedTopic(topic)}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-50"
              >
                Explore Topic
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedTopic && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Topic Exploration
                </span>
                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  {selectedTopic.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedTopic(null)}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              {selectedTopic.description}
            </p>

            <div className="mt-5 rounded-xl bg-emerald-50 p-5">
              <h4 className="font-bold text-emerald-950">
                Suggested Research Question
              </h4>
              <p className="mt-2 text-sm leading-6 text-emerald-900">
                {selectedTopic.question}
              </p>
            </div>

            <div className="mt-5">
              <h4 className="font-bold text-slate-900">
                Suggested Areas to Investigate
              </h4>
              <ul className="mt-3 space-y-2">
                {selectedTopic.keywords.map((keyword) => (
                  <li
                    key={keyword}
                    className="flex items-center gap-2 text-sm text-slate-600"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-emerald-600"
                    />
                    {keyword}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => toggleSavedTopic(selectedTopic)}
                className="flex-1 rounded-xl border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-800"
              >
                <Bookmark size={16} className="mr-2 inline" />
                {isTopicSaved(selectedTopic) ? "Remove Saved Topic" : "Save Topic"}
              </button>

              <button
                onClick={() => {
                  setProjectForm({
                    ...projectForm,
                    title: selectedTopic.title,
                    discipline: selectedTopic.discipline,
                    researchQuestion: selectedTopic.question
                  });
                  setSelectedTopic(null);
                  setProjectFormOpen(true);
                  setActiveSection("projects");
                }}
                className="flex-1 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white"
              >
                Start Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderMethodology = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Research Methodology Centre
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Understand research designs, data collection and scientific
          investigation.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {METHODOLOGY_GUIDES.map((guide, index) => (
          <button
            key={guide.title}
            onClick={() => setSelectedMethod(guide)}
            className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-emerald-300 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
                {guide.category}
              </span>
              <span className="text-xs text-slate-400">
                Guide {index + 1}
              </span>
            </div>

            <h3 className="mt-4 text-lg font-bold text-slate-900">
              {guide.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {guide.description}
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-700">
              Open Methodology Guide
              <ArrowRight size={16} />
            </div>
          </button>
        ))}
      </div>

      {selectedMethod && (
        <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Methodology Guide
              </span>
              <h3 className="mt-2 text-xl font-bold text-slate-900">
                {selectedMethod.title}
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                {selectedMethod.description}
              </p>
            </div>

            <button
              onClick={() => setSelectedMethod(null)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            >
              <X size={19} />
            </button>
          </div>

          <h4 className="mt-6 font-bold text-slate-800">
            Recommended Research Workflow
          </h4>

          <div className="mt-4 space-y-3">
            {selectedMethod.steps.map((step, index) => (
              <div
                key={step}
                className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-800">
                  {index + 1}
                </span>
                <p className="pt-1 text-sm leading-6 text-slate-700">
                  {step}
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={() =>
              addNote(
                selectedMethod.title,
                selectedMethod.steps
                  .map((step, index) => `${index + 1}. ${step}`)
                  .join("\n")
              )
            }
            className="mt-5 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white"
          >
            <Save size={16} className="mr-2 inline" />
            Save as Research Note
          </button>
        </div>
      )}

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex items-start gap-3">
          <AlertCircle size={21} className="mt-0.5 text-amber-700" />
          <div>
            <h4 className="font-bold text-amber-950">
              Important Methodology Reminder
            </h4>
            <p className="mt-1 text-sm leading-6 text-amber-900">
              Your research design must match your research question,
              available resources, ethical requirements and the nature of
              the evidence you intend to collect. These guides are educational
              starting points, not substitutes for discipline-specific
              supervision or institutional approval.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
  const renderLiterature = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Literature Review Workspace
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Organise scientific publications, extract findings and build your
          evidence base.
        </p>
      </div>

      <div className="rounded-2xl bg-emerald-950 p-6 text-white">
        <BookOpen size={30} />
        <h3 className="mt-4 text-xl font-bold">
          Build Your Scientific Evidence Base
        </h3>
        <p className="mt-2 text-sm leading-6 text-emerald-100/80">
          Record publications, capture important findings and organise
          literature relevant to your research questions.
        </p>

        <form
          onSubmit={addLiterature}
          className="mt-5 flex flex-col gap-3 sm:flex-row"
        >
          <input
            value={literatureSearch}
            onChange={(event) => setLiteratureSearch(event.target.value)}
            placeholder="Enter publication title or source..."
            className="min-w-0 flex-1 rounded-xl bg-white px-4 py-3 text-sm text-slate-900 outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-emerald-950"
          >
            <Plus size={17} className="mr-2 inline" />
            Add Source
          </button>
        </form>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-slate-900">
          My Literature Collection
        </h3>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          {literature.length} Sources
        </span>
      </div>

      {literature.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <BookOpen size={38} className="mx-auto text-slate-300" />
          <h3 className="mt-3 font-bold text-slate-800">
            No literature sources yet
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Add your first publication to begin organising your literature.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {literature.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                    <FileText size={21} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-500">
                      Added {formatDate(item.addedAt)}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => deleteLiterature(item.id)}
                  className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                  aria-label="Delete literature source"
                >
                  <Trash2 size={17} />
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label>
                  <span className="mb-1 block text-xs font-semibold text-slate-600">
                    Author
                  </span>
                  <input
                    value={item.author}
                    onChange={(event) =>
                      updateLiterature(item.id, "author", event.target.value)
                    }
                    placeholder="Author or authors"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                  />
                </label>

                <label>
                  <span className="mb-1 block text-xs font-semibold text-slate-600">
                    Publication Year
                  </span>
                  <input
                    value={item.year}
                    onChange={(event) =>
                      updateLiterature(item.id, "year", event.target.value)
                    }
                    placeholder="e.g. 2025"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                  />
                </label>

                <label className="sm:col-span-2">
                  <span className="mb-1 block text-xs font-semibold text-slate-600">
                    Journal / Publication Source
                  </span>
                  <input
                    value={item.source}
                    onChange={(event) =>
                      updateLiterature(item.id, "source", event.target.value)
                    }
                    placeholder="Journal, publisher or database"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                  />
                </label>

                <label className="sm:col-span-2">
                  <span className="mb-1 block text-xs font-semibold text-slate-600">
                    Important Findings and Personal Notes
                  </span>
                  <textarea
                    rows={3}
                    value={item.notes}
                    onChange={(event) =>
                      updateLiterature(item.id, "notes", event.target.value)
                    }
                    placeholder="Record findings, methods, limitations and relevance..."
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5">
        <div className="flex items-start gap-3">
          <Globe size={22} className="mt-1 text-sky-700" />
          <div>
            <h4 className="font-bold text-sky-950">
              Finding Scientific Literature
            </h4>
            <p className="mt-2 text-sm leading-6 text-sky-900">
              Search academic resources such as PubMed, Google Scholar,
              PubMed Central and DOAJ. Verify publication details, methods,
              authorship and source credibility before using any material.
              Adding a title here does not automatically retrieve or verify
              the publication.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h4 className="font-bold text-slate-900">Research Notes</h4>

        {notes.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">
            Notes saved from methodology guides will appear here.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {notes.map((note) => (
              <div
                key={note.id}
                className="rounded-xl bg-slate-50 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <h5 className="font-semibold text-slate-800">
                    {note.title}
                  </h5>
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="text-red-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                  {note.content}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const updateProposalField = (field, value) => {
    setProposal((previous) => ({
      ...previous,
      [field]: value
    }));
  };

  const renderProposal = () => {
    const proposalFields = [
      {
        key: "title",
        label: "Research Title",
        placeholder: "Enter your proposed research title...",
        rows: 2
      },
      {
        key: "background",
        label: "Background of the Study",
        placeholder: "Introduce the scientific context and existing knowledge...",
        rows: 5
      },
      {
        key: "problem",
        label: "Statement of the Research Problem",
        placeholder: "Explain the specific problem your study intends to address...",
        rows: 4
      },
      {
        key: "aim",
        label: "Aim of the Study",
        placeholder: "State the overall purpose of the research...",
        rows: 2
      },
      {
        key: "objectives",
        label: "Research Objectives",
        placeholder: "List the specific objectives of the study...",
        rows: 4
      },
      {
        key: "researchQuestions",
        label: "Research Questions",
        placeholder: "List the questions your study will investigate...",
        rows: 4
      },
      {
        key: "hypothesis",
        label: "Research Hypothesis",
        placeholder: "State your proposed testable hypothesis, where applicable...",
        rows: 3
      },
      {
        key: "methodology",
        label: "Research Methodology",
        placeholder: "Describe the research design, study population, sampling, materials, procedures and analysis...",
        rows: 6
      },
      {
        key: "significance",
        label: "Significance of the Study",
        placeholder: "Explain the potential contribution and beneficiaries of the research...",
        rows: 4
      },
      {
        key: "references",
        label: "References",
        placeholder: "List the sources used in preparing your proposal...",
        rows: 5
      }
    ];

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Research Proposal Builder
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Develop and organise the major sections of a scientific research
            proposal.
          </p>
        </div>

        <div className="rounded-2xl bg-emerald-950 p-6 text-white">
          <div className="flex items-center gap-3">
            <FileText size={28} />
            <h3 className="text-lg font-bold">
              Your Research Proposal Workspace
            </h3>
          </div>
          <p className="mt-2 text-sm leading-6 text-emerald-100/80">
            Draft your research proposal section by section. Your work is
            automatically saved locally on this device.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              onClick={exportProposal}
              className="rounded-xl bg-white px-4 py-3 text-sm font-bold text-emerald-950"
            >
              <Download size={16} className="mr-2 inline" />
              Export Proposal
            </button>

            <button
              onClick={() =>
                setProposal({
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
                })
              }
              className="rounded-xl border border-white/30 px-4 py-3 text-sm font-semibold text-white"
            >
              <RefreshCw size={16} className="mr-2 inline" />
              Clear Draft
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Proposal Sections
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Complete the fields relevant to your institution's required
                proposal format.
              </p>
            </div>
            <FilePlus2 size={25} className="text-emerald-700" />
          </div>

          <div className="space-y-5">
            {proposalFields.map((field, index) => (
              <label key={field.key} className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-xs text-emerald-800">
                    {index + 1}
                  </span>
                  {field.label}
                </span>

                <textarea
                  rows={field.rows}
                  value={proposal[field.key]}
                  onChange={(event) =>
                    updateProposalField(field.key, event.target.value)
                  }
                  placeholder={field.placeholder}
                  className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm leading-6 outline-none focus:border-emerald-500"
                />
              </label>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-slate-100 pt-5">
            <span className="text-xs text-slate-500">
              {Object.values(proposal).filter((value) => value.trim()).length}
              /{proposalFields.length} sections started
            </span>

            <button
              onClick={exportProposal}
              className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white"
            >
              <Download size={16} className="mr-2 inline" />
              Download Draft
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h4 className="font-bold text-amber-950">
            Academic Guidance
          </h4>
          <p className="mt-2 text-sm leading-6 text-amber-900">
            Proposal structures differ between departments and institutions.
            Confirm your supervisor's requirements, citation style, ethical
            approval requirements and formatting guidelines before
            submission.
          </p>
        </div>
      </div>
    );
  };
  const renderWriting = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Scientific Writing Centre
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Develop, organise and save scientific and academic documents.
        </p>
      </div>

      <div className="rounded-2xl bg-gradient-to-br from-emerald-950 to-teal-800 p-6 text-white">
        <PenTool size={30} />
        <h3 className="mt-4 text-xl font-bold">
          Communicate Science With Clarity
        </h3>
        <p className="mt-2 text-sm leading-6 text-emerald-100/80">
          Prepare scientific abstracts, laboratory reports, research
          manuscripts, dissertations and academic summaries.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="font-bold text-slate-900">Create a Document</h3>

        <div className="mt-4">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Document Type
          </label>
          <select
            value={writingType}
            onChange={(event) => setWritingType(event.target.value)}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
          >
            {[
              "Abstract",
              "Laboratory Report",
              "Research Manuscript",
              "Dissertation",
              "Scientific Essay",
              "Research Summary",
              "Discussion Section",
              "Conclusion",
              "Introduction"
            ].map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </div>

        <label className="mt-5 block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Your Content
          </span>
          <textarea
            rows={12}
            value={writingContent}
            onChange={(event) => setWritingContent(event.target.value)}
            placeholder={`Start writing your ${writingType.toLowerCase()} here...`}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm leading-7 outline-none focus:border-emerald-500"
          />
        </label>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-500">
            {writingContent.trim()
              ? writingContent.trim().split(/\s+/).length
              : 0}{" "}
            words
          </span>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() =>
                downloadText(
                  `BIOVERSE-${writingType.replace(/\s+/g, "-")}.txt`,
                  writingContent
                )
              }
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
            >
              <Download size={16} className="mr-2 inline" />
              Export
            </button>

            <button
              onClick={addWritingDocument}
              className="rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white"
            >
              <Save size={16} className="mr-2 inline" />
              Save Document
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-bold text-slate-900">Saved Documents</h3>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            {writingDocuments.length} Documents
          </span>
        </div>

        {writingDocuments.length === 0 ? (
          <div className="py-10 text-center">
            <FileText size={35} className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm text-slate-500">
              Your saved scientific documents will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {writingDocuments.map((document) => (
              <div
                key={document.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4"
              >
                <div>
                  <p className="font-semibold text-slate-800">
                    {document.type}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {formatDate(document.createdAt)} ·{" "}
                    {document.content.trim().split(/\s+/).length} words
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setWritingType(document.type);
                      setWritingContent(document.content);
                      notify("Document loaded into the editor.");
                    }}
                    className="rounded-lg bg-white p-2 text-emerald-700"
                    aria-label="Edit document"
                  >
                    <Edit3 size={17} />
                  </button>

                  <button
                    onClick={() =>
                      downloadText(
                        `BIOVERSE-${document.type.replace(/\s+/g, "-")}.txt`,
                        document.content
                      )
                    }
                    className="rounded-lg bg-white p-2 text-slate-600"
                    aria-label="Download document"
                  >
                    <Download size={17} />
                  </button>

                  <button
                    onClick={() => deleteWritingDocument(document.id)}
                    className="rounded-lg bg-white p-2 text-red-500"
                    aria-label="Delete document"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5">
        <h4 className="font-bold text-sky-950">
          Scientific Writing Principles
        </h4>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-sky-900">
          <li>• Use precise, objective and evidence-based language.</li>
          <li>• Distinguish your findings from interpretations.</li>
          <li>• Cite all borrowed ideas and scientific evidence.</li>
          <li>• Avoid fabrication, plagiarism and unsupported conclusions.</li>
          <li>• Follow the formatting requirements of your institution or journal.</li>
        </ul>
      </div>
    </div>
  );

  const generateResearchGuidance = (question) => {
    const text = question.toLowerCase();

    let response = "";

    if (
      text.includes("topic") ||
      text.includes("research idea") ||
      text.includes("title")
    ) {
      response = `RESEARCH TOPIC DEVELOPMENT

1. Identify a broad area of interest.
2. Narrow it to a specific biological problem.
3. Identify the population, organism or system to investigate.
4. Establish what is already known from credible literature.
5. Identify an unanswered question that can realistically be investigated.

A good research title should communicate the subject, focus and scope of the investigation.

Suggested next step: Use the Topic Explorer to browse ideas and develop a focused research question.`;
    } else if (
      text.includes("hypothesis") ||
      text.includes("objective") ||
      text.includes("question")
    ) {
      response = `RESEARCH QUESTION AND HYPOTHESIS DEVELOPMENT

A strong research question should be:
• Specific and clearly defined.
• Relevant to an identifiable scientific problem.
• Researchable using available methods.
• Appropriate to your academic level and resources.

For a quantitative investigation, consider whether a testable hypothesis is appropriate.

Suggested next step: Define your variables, study population and expected relationship before writing your hypothesis.`;
    } else if (
      text.includes("method") ||
      text.includes("experiment") ||
      text.includes("sampling")
    ) {
      response = `METHODOLOGY PLANNING

Consider these essential elements:

1. Research design: Experimental, descriptive, comparative or another suitable design.
2. Study population or materials: Define what will be investigated.
3. Sampling: Explain how samples or participants will be selected.
4. Data collection: Specify the measurements and procedures.
5. Data analysis: Identify suitable analytical methods.
6. Ethics and safety: Obtain relevant approvals and follow appropriate procedures.

Your methodology must directly answer your research question. Consult your supervisor before conducting practical or human/animal research.`;
    } else if (
      text.includes("literature") ||
      text.includes("review") ||
      text.includes("journal")
    ) {
      response = `LITERATURE REVIEW GUIDANCE

1. Translate your research topic into searchable keywords.
2. Search credible scientific databases.
3. Establish inclusion and exclusion criteria.
4. Read the abstracts and methods of relevant publications.
5. Compare findings across different studies.
6. Identify agreements, disagreements and limitations.
7. Explain how the evidence relates to your research question.

Avoid simply listing publications. A good literature review synthesises and evaluates evidence.`;
    } else if (
      text.includes("abstract") ||
      text.includes("writing") ||
      text.includes("proposal")
    ) {
      response = `SCIENTIFIC WRITING GUIDANCE

A well-organised scientific document should have:

• A clear purpose and research focus.
• Relevant background information.
• Logical organisation of ideas.
• Accurate scientific terminology.
• Evidence supported by reliable sources.
• Proper citations and references.
• Clear conclusions that do not exceed the evidence.

For an abstract, follow the required word limit and include the background, aim, methods, major findings and conclusion where appropriate.`;
    } else {
      response = `RESEARCH PLANNING GUIDANCE

To approach your question systematically:

1. Define the scientific problem.
2. Identify the relevant life-science discipline.
3. Review existing scientific literature.
4. Formulate a focused research question.
5. Establish appropriate objectives.
6. Select a suitable research design.
7. Consider resources, feasibility, ethics and safety.
8. Decide how the evidence will be analysed.

Try breaking your question into a specific research problem, an objective and a method of investigation.

For more focused guidance, include your research topic, academic level and the exact challenge you are facing.`;
    }

    return response;
  };

  const sendAssistantQuestion = (event) => {
    event.preventDefault();

    const question = assistantQuestion.trim();

    if (!question) {
      notify("Enter a research question first.");
      return;
    }

    const answer = generateResearchGuidance(question);

    setAssistantHistory((previous) => [
      {
        id: createId(),
        question,
        answer,
        createdAt: new Date().toISOString()
      },
      ...previous
    ]);

    setAssistantQuestion("");
  };

  const renderAssistant = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          BIOVERSE AI Research Assistant
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Your research planning and scientific learning companion.
        </p>
      </div>

      <div className="rounded-2xl bg-gradient-to-br from-slate-950 via-emerald-950 to-teal-900 p-6 text-white">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white/10 p-3">
            <Brain size={29} />
          </div>
          <div>
            <h3 className="text-xl font-bold">
              Research Intelligence Workspace
            </h3>
            <p className="mt-1 text-xs text-emerald-100/70">
              BIOVERSE Research Guidance
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-7 text-emerald-100/80">
          Get structured guidance for research questions, topic development,
          methodology, literature reviews and scientific writing.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {[
            "Help me develop a research topic.",
            "How do I formulate a hypothesis?",
            "Explain experimental research design.",
            "How should I organise a literature review?"
          ].map((prompt) => (
            <button
              key={prompt}
              onClick={() => setAssistantQuestion(prompt)}
              className="rounded-xl border border-white/15 bg-white/10 p-3 text-left text-xs text-white transition hover:bg-white/20"
            >
              <Sparkles size={14} className="mb-2 text-emerald-300" />
              {prompt}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <form onSubmit={sendAssistantQuestion}>
          <label className="mb-2 block text-sm font-bold text-slate-800">
            Ask a Research Question
          </label>

          <textarea
            rows={4}
            value={assistantQuestion}
            onChange={(event) => setAssistantQuestion(event.target.value)}
            placeholder="Describe your research challenge or question..."
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm leading-6 outline-none focus:border-emerald-500"
          />

          <div className="mt-3 flex justify-end">
            <button
              type="submit"
              className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white"
            >
              <Send size={16} className="mr-2 inline" />
              Generate Guidance
            </button>
          </div>
        </form>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-bold text-slate-900">Research Conversations</h3>
          <button
            onClick={() => {
              setAssistantHistory([]);
              notify("Conversation history cleared.");
            }}
            className="text-xs font-semibold text-red-500"
          >
            Clear History
          </button>
        </div>

        {assistantHistory.length === 0 ? (
          <div className="py-10 text-center">
            <MessageSquare size={35} className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm text-slate-500">
              Your research guidance will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            {assistantHistory.map((item) => (
              <div key={item.id} className="space-y-3">
                <div className="rounded-xl bg-slate-100 p-4">
                  <p className="text-xs font-bold text-slate-500">
                    YOUR QUESTION
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-800">
                    {item.question}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                  <div className="flex items-center gap-2 text-emerald-900">
                    <Brain size={17} />
                    <span className="text-xs font-bold">
                      RESEARCH GUIDANCE
                    </span>
                  </div>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700">
                    {item.answer}
                  </p>

                  <button
                    onClick={() => copyText(item.answer)}
                    className="mt-3 text-xs font-semibold text-emerald-800"
                  >
                    <Copy size={14} className="mr-1 inline" />
                    Copy Guidance
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex items-start gap-3">
          <AlertCircle size={21} className="mt-1 text-amber-700" />
          <div>
            <h4 className="font-bold text-amber-950">
              AI Integration Status
            </h4>
            <p className="mt-2 text-sm leading-6 text-amber-900">
              This component currently provides built-in research planning
              guidance. It is not yet connected to a live AI model. Live
              BIOVERSE AI responses require the existing secure AI service
              integration. Always verify scientific claims against credible
              primary sources and expert supervision.
            </p>
          </div>
        </div>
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
          Maintain a reference collection and generate basic APA-style
          reference entries from the publication details you provide.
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
            ["title", "Publication Title", "Enter the article or book title"],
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
        <div className="flex flex-wrap items-center justify-between gap-3">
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
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-slate-900">
                      {citation.title}
                    </h4>

                    <p className="mt-1 text-sm text-slate-600">
                      {citation.author} ({citation.year}).
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      {citation.journal}
                      {citation.volume ? `, ${citation.volume}` : ""}
                      {citation.issue ? `(${citation.issue})` : ""}
                      {citation.pages ? `, ${citation.pages}` : ""}.
                    </p>

                    {citation.doi && (
                      <p className="mt-2 break-all text-xs text-emerald-700">
                        DOI: {citation.doi}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <button
                      onClick={() => copyText(formatCitation(citation))}
                      className="rounded-lg bg-white p-2 text-emerald-700 hover:bg-emerald-100"
                      aria-label="Copy citation"
                    >
                      <Copy size={17} />
                    </button>

                    <button
                      onClick={() => deleteCitation(citation.id)}
                      className="rounded-lg bg-white p-2 text-red-500 hover:bg-red-50"
                      aria-label="Delete reference"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>

                <div className="mt-4 rounded-lg border border-slate-200 bg-white p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    APA-style reference preview
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    {formatCitation(citation)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5">
        <h4 className="font-bold text-sky-950">
          Referencing Guidelines
        </h4>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-sky-900">
          <li>• Verify author names and publication dates.</li>
          <li>• Use the required referencing style consistently.</li>
          <li>• Include DOI information when available.</li>
          <li>• Ensure every in-text citation has a matching reference entry.</li>
          <li>• Check the original publication before citing it.</li>
        </ul>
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
          Understand the ethical responsibilities behind credible scientific
          research.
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

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {DEFAULT_ETHICS.map((item, index) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                {index === 0 ? (
                  <Users size={21} />
                ) : index === 1 ? (
                  <ShieldCheck size={21} />
                ) : index === 2 ? (
                  <Heart size={21} />
                ) : index === 3 ? (
                  <Award size={21} />
                ) : (
                  <FlaskConical size={21} />
                )}
              </div>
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

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="text-lg font-bold text-slate-900">
          Core Principles of Research Integrity
        </h3>

        <div className="mt-5 space-y-4">
          {[
            {
              title: "Honesty",
              detail:
                "Report observations, data and findings truthfully without fabrication or falsification."
            },
            {
              title: "Objectivity",
              detail:
                "Minimise bias and distinguish evidence from personal assumptions."
            },
            {
              title: "Accountability",
              detail:
                "Accept responsibility for research decisions, methods and reported conclusions."
            },
            {
              title: "Transparency",
              detail:
                "Explain research procedures, limitations and sources clearly enough for proper evaluation."
            },
            {
              title: "Respect",
              detail:
                "Respect participants, collaborators, animals, communities and the environment."
            }
          ].map((principle, index) => (
            <div
              key={principle.title}
              className="flex items-start gap-3"
            >
              <CheckCircle2
                size={20}
                className="mt-0.5 shrink-0 text-emerald-600"
              />
              <div>
                <h4 className="font-semibold text-slate-800">
                  {index + 1}. {principle.title}
                </h4>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  {principle.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
        <h3 className="font-bold text-red-950">
          Research Misconduct: What to Avoid
        </h3>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            [
              "Fabrication",
              "Inventing data, observations or research results."
            ],
            [
              "Falsification",
              "Manipulating research materials, methods or data to misrepresent findings."
            ],
            [
              "Plagiarism",
              "Presenting another person's ideas, words or work without proper acknowledgement."
            ],
            [
              "Misrepresentation",
              "Deliberately presenting evidence or research findings in a misleading way."
            ]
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
        <div className="flex items-start gap-3">
          <AlertCircle size={22} className="mt-0.5 text-amber-700" />
          <div>
            <h4 className="font-bold text-amber-950">
              Institutional Approval and Safety
            </h4>
            <p className="mt-2 text-sm leading-6 text-amber-900">
              Human-participant studies, animal research, clinical
              investigations and work involving potentially hazardous
              biological materials may require formal ethical approval,
              supervision, risk assessment and biosafety authorisation.
              Never begin such work without the required institutional
              permissions and appropriate safety arrangements.
            </p>
          </div>
        </div>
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
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {notification && (
        <div className="fixed right-4 top-4 z-[100] flex max-w-sm items-center gap-3 rounded-xl bg-emerald-950 px-5 py-4 text-sm font-medium text-white shadow-xl">
          <CheckCircle2 size={19} className="shrink-0 text-emerald-300" />
          {notification}
          <button
            onClick={() => setNotification("")}
            className="ml-2 text-white/70 hover:text-white"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {sidebarOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
        />
      )}

      <div className="flex min-h-screen">
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-20 items-center justify-between border-b border-slate-100 px-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-900 text-white">
                <Microscope size={25} />
              </div>
              <div>
                <h1 className="text-lg font-extrabold tracking-tight text-emerald-950">
                  BIOVERSE
                </h1>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-700">
                  Research Centre
                </p>
              </div>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            >
              <X size={20} />
            </button>
          </div>

          <div className="border-b border-slate-100 p-5">
            <div className="rounded-xl bg-emerald-50 p-4">
              <div className="flex items-center gap-2 text-emerald-900">
                <GraduationCap size={20} />
                <span className="text-sm font-bold">
                  Scientific Workspace
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-emerald-800">
                Explore. Investigate. Discover.
              </p>
            </div>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto p-3">
            <p className="px-3 pb-3 pt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
              Research Navigation
            </p>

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
                      ? "bg-emerald-900 text-white shadow-sm"
                      : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-900"
                  }`}
                >
                  <Icon size={19} />
                  <span className="flex-1">{section.label}</span>
                  {isActive && <ChevronRight size={16} />}
                </button>
              );
            })}
          </nav>

          <div className="border-t border-slate-100 p-4">
            <div className="rounded-xl bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-slate-700">
                <ShieldCheck size={17} />
                <span className="text-xs font-bold">
                  Research Integrity
                </span>
              </div>
              <p className="mt-2 text-[11px] leading-5 text-slate-500">
                Knowledge grows through evidence, honesty and responsible
                scientific practice.
              </p>
            </div>
            <p className="mt-4 text-center text-[10px] text-slate-400">
              BIOVERSE Research Centre
            </p>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              >
                <Menu size={22} />
              </button>

              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900">
                  {activeSectionDetails?.label || "Research Centre"}
                </p>
                <p className="hidden text-[11px] text-slate-500 sm:block">
                  BIOVERSE / Research Workspace
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveSection("overview")}
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <Activity size={15} className="mr-1 inline" />
                Overview
              </button>

              <button
                onClick={() => {
                  setProjectFormOpen(true);
                  setEditingProject(null);
                  setActiveSection("projects");
                }}
                className="rounded-lg bg-emerald-800 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-900"
              >
                <Plus size={15} className="mr-1 inline" />
                New Project
              </button>
            </div>
          </header>

          <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  BIOVERSE / LIFE SCIENCES
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-slate-950 sm:text-3xl">
                  {activeSectionDetails?.label || "Research Centre"}
                </h2>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500">
                <Clock size={15} />
                {formatDate()}
              </div>
            </div>

            {renderActiveSection()}
          </div>

          <footer className="border-t border-slate-200 bg-white px-5 py-5 text-center">
            <p className="text-xs text-slate-500">
              BIOVERSE Research Centre · Explore Life. Understand Science.
            </p>
            <p className="mt-1 text-[10px] text-slate-400">
              Scientific learning, responsible investigation and academic
              development.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}