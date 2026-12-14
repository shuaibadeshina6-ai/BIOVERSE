import {
  LayoutDashboard,
  Atom,
  BookOpen,
  GraduationCap,
  Microscope,
  FlaskConical,
  Dna,
  ClipboardCheck,
  Calculator,
  Search,
  Library,
  Sparkles,
  Trophy,
  Bell,
  UserRound,
  Settings,
  ShieldCheck,
  Globe,
  BellRing,
} from "lucide-react";

export const navigationSections = [
  {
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
        icon: GraduationCap,
      },
    ],
  },

  {
    title: "EXPLORE SCIENCE",
    items: [
      {
        label: "Disciplines",
        path: "/disciplines",
        icon: Atom,
      },
      {
        label: "Courses",
        path: "/courses",
        icon: BookOpen,
      },
      {
        label: "Scientific Library",
        path: "/library",
        icon: Library,
      },
    ],
  },

  {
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
        icon: Search,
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
        icon: FlaskConical,
      },
      {
        label: "Research AI",
        path: "/research-ai",
        icon: Sparkles,
      },
    ],
  },

  {
    title: "SCIENCE EXPERIENCES",
    items: [
      {
        label: "Interactive Science Hub",
        path: "/science-hub",
        icon: Dna,
      },
      {
        label: "Life Simulator",
        path: "/life-simulator",
        icon: Globe,
      },
    ],
  },

  {
    title: "PERSONAL SPACE",
    items: [
      {
        label: "BIOVERSE AI",
        path: "/bioverse-ai",
        icon: Sparkles,
      },
      {
        label: "Achievement Centre",
        path: "/achievements",
        icon: Trophy,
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
        label: "Admin Notification Management",
        path: "/admin/notifications",
        icon: BellRing,
        adminOnly: true,
      },
    ],
  },
];