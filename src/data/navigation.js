import {
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  Microscope,
  FlaskConical,
  ScanSearch,
  Calculator,
  ClipboardCheck,
  Library,
  BrainCircuit,
  Atom,
  Telescope,
  Lightbulb,
  Award,
  Bell,
  UserRound,
  Settings,
  ShieldCheck,
  MessageSquare,
  Users,
  BarChart3,
  FileText,
  Database,
  LifeBuoy,
  Globe,
  Dna,
} from "lucide-react";

export const navigationSections = [
  {
    id: "workspace",
    title: "WORKSPACE",
    items: [
      {
        label: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        label: "Learning Centre",
        path: "/learning",
        icon: BookOpen,
      },
    ],
  },

  {
    id: "explore",
    title: "EXPLORE SCIENCE",
    items: [
      {
        label: "Disciplines",
        path: "/disciplines",
        icon: Dna,
      },
      {
        label: "Courses",
        path: "/courses",
        icon: GraduationCap,
      },
      {
        label: "Scientific Library",
        path: "/library",
        icon: Library,
      },
    ],
  },

  {
    id: "practical",
    title: "PRACTICAL SCIENCE",
    items: [
      {
        label: "Laboratory",
        path: "/laboratory",
        icon: Microscope,
      },
      {
        label: "Sample Identification",
        path: "/identification",
        icon: ScanSearch,
      },
      {
        label: "Science Tools",
        path: "/science-tools",
        icon: Calculator,
      },
      {
        label: "Virtual Laboratory",
        path: "/virtual-lab",
        icon: FlaskConical,
      },
    ],
  },

  {
    id: "academic",
    title: "ACADEMIC CENTRE",
    items: [
      {
        label: "Assessment Centre",
        path: "/assessments",
        icon: ClipboardCheck,
      },
      {
        label: "Research Centre",
        path: "/research",
        icon: Telescope,
      },
      {
        label: "Research AI",
        path: "/research-ai",
        icon: BrainCircuit,
      },
    ],
  },

  {
    id: "experiences",
    title: "SCIENCE EXPERIENCES",
    items: [
      {
        label: "Interactive Science Hub",
        path: "/science-hub",
        icon: Atom,
      },
      {
        label: "Life Simulator",
        path: "/life-simulator",
        icon: Lightbulb,
      },
    ],
  },

  {
    id: "personal",
    title: "PERSONAL SPACE",
    items: [
      {
        label: "BIOVERSE AI",
        path: "/bioverse-ai",
        icon: BrainCircuit,
      },
      {
        label: "Achievement Centre",
        path: "/achievements",
        icon: Award,
      },
      {
        label: "Notifications",
        path: "/notifications",
        icon: Bell,
      },
      {
        label: "My Profile",
        path: "/profile",
        icon: UserRound,
      },
      {
        label: "Account Settings",
        path: "/settings",
        icon: Settings,
      },
    ],
  },

  {
    id: "administration",
    title: "ADMINISTRATION",
    adminOnly: true,
    items: [
      {
        label: "Admin Dashboard",
        path: "/admin",
        icon: ShieldCheck,
        adminOnly: true,
      },
      {
        label: "User Management",
        path: "/admin/users",
        icon: Users,
        adminOnly: true,
      },
      {
        label: "Activity & Analytics",
        path: "/admin/analytics",
        icon: BarChart3,
        adminOnly: true,
      },
      {
        label: "Content Management",
        path: "/admin/content",
        icon: FileText,
        adminOnly: true,
      },
      {
        {
  id: "administration",
  title: "ADMINISTRATION",
  adminOnly: true,
  items: [
    {
      label: "Admin Dashboard",
      path: "/admin",
      icon: ShieldCheck,
      adminOnly: true,
    },
    {
      label: "Admin Notifications",
      path: "/admin/notifications",
      icon: Bell,
      adminOnly: true,
    },
  ],
},
      {
        label: "Support Messages",
        path: "/admin/support",
        icon: MessageSquare,
        adminOnly: true,
      },
      {
        label: "Database Overview",
        path: "/admin/database",
        icon: Database,
        adminOnly: true,
      },
    ],
  },
];

export default navigationSections;