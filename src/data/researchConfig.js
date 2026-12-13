import {
  LayoutDashboard,
  FolderOpen,
  Lightbulb,
  FileText,
  BookOpen,
  FlaskConical,
  BarChart3,
  PenTool,
  Quote,
  Folder,
  Brain,
  ShieldCheck
} from "lucide-react";

export const RESEARCH_NAVIGATION = [
  {
    id: "overview",
    label: "Research Dashboard",
    description: "Your central research workspace.",
    icon: LayoutDashboard,
    group: "Workspace"
  },
  {
    id: "projects",
    label: "My Research Projects",
    description: "Create and manage research projects.",
    icon: FolderOpen,
    group: "Workspace"
  },
  {
    id: "topics",
    label: "Topic Discovery",
    description: "Discover and develop research topics.",
    icon: Lightbulb,
    group: "Research Development"
  },
  {
    id: "proposal",
    label: "Proposal Builder",
    description: "Develop structured research proposals.",
    icon: FileText,
    group: "Research Development"
  },
  {
    id: "literature",
    label: "Literature Review",
    description: "Explore and organise scientific literature.",
    icon: BookOpen,
    group: "Research Development"
  },
  {
    id: "methodology",
    label: "Research Methodology",
    description: "Design scientific investigations.",
    icon: FlaskConical,
    group: "Research Development"
  },
  {
    id: "analysis",
    label: "Data Analysis",
    description: "Analyse and interpret research data.",
    icon: BarChart3,
    group: "Research Tools"
  },
  {
    id: "writing",
    label: "Scientific Writing",
    description: "Write and organise academic documents.",
    icon: PenTool,
    group: "Research Tools"
  },
  {
    id: "citations",
    label: "References & Citations",
    description: "Organise academic references.",
    icon: Quote,
    group: "Research Tools"
  },
  {
    id: "documents",
    label: "Research Documents",
    description: "Manage research files and datasets.",
    icon: Folder,
    group: "Research Tools"
  },
  {
    id: "assistant",
    label: "Research AI",
    description: "Get AI-assisted scientific research guidance.",
    icon: Brain,
    group: "Intelligence"
  },
  {
    id: "ethics",
    label: "Research Ethics",
    description: "Understand responsible scientific research.",
    icon: ShieldCheck,
    group: "Intelligence"
  }
];

export const RESEARCH_STATISTICS = [
  {
    id: "total",
    label: "Total Projects",
    description: "All your research projects."
  },
  {
    id: "active",
    label: "Active Projects",
    description: "Projects currently in progress."
  },
  {
    id: "completed",
    label: "Completed Projects",
    description: "Projects you have completed."
  },
  {
    id: "saved",
    label: "Saved Research",
    description: "Your saved research materials."
  }
];

export const RESEARCH_LEVELS = [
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

export const RESEARCH_DISCIPLINES = [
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

export const RESEARCH_PROJECT_STATUSES = [
  "Planning",
  "In Progress",
  "Under Review",
  "Completed",
  "On Hold"
];