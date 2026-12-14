import React, {
  Suspense,
  lazy,
  useEffect,
  useState,
} from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";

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
  Menu,
  X,
  ChevronRight,
  Trophy,
  Bell,
  UserRound,
  Settings,
  ShieldCheck,
  Globe,
  BellRing,
} from "lucide-react";

import FloatingAIDock from "./components/FloatingAIDock.jsx";
import BIOVERSEAIController from "./components/BIOVERSEAIController.jsx";
import AppStyles from "./components/AppStyles.jsx";

import NotificationBell from "./components/NotificationBell.jsx";

import { supabase } from "./lib/supabaseClient.js";


// ==========================================
// LAZY COMPONENT IMPORTS
// ==========================================

const Dashboard = lazy(() =>
  import("./components/Dashboard.jsx")
);

const DisciplinesCentre = lazy(() =>
  import("./components/DisciplinesCentre.jsx")
);

const CoursesCentre = lazy(() =>
  import("./components/CoursesCentre.jsx")
);

const LearningCentre = lazy(() =>
  import("./components/LearningCentre.jsx")
);

const LaboratoryCentre = lazy(() =>
  import("./components/LaboratoryCentre.jsx")
);

const SampleIdentificationCentre = lazy(() =>
  import("./components/SampleIdentificationCentre.jsx")
);

const AssessmentCentre = lazy(() =>
  import("./components/AssessmentCentre.jsx")
);

const ScienceToolsCentre = lazy(() =>
  import("./components/ScienceToolsCentre.jsx")
);

const ResearchCentre = lazy(() =>
  import("./components/ResearchCentre.jsx")
);

const ResearchAIController = lazy(() =>
  import("./components/research/ResearchAIController.jsx")
);

const InteractiveScienceHub = lazy(() =>
  import("./components/InteractiveScienceHub.jsx")
);

const LifeSimulatorWorld = lazy(() =>
  import("./components/life-simulator/LifeSimulatorWorld.jsx")
);

const VirtualLabHub = lazy(() =>
  import("./components/VirtualLabHub.jsx")
);

const ScientificLibraryHome = lazy(() =>
  import("./components/scientific-library/ScientificLibraryHome.jsx")
);

const AchievementCentre = lazy(() =>
  import("./components/AchievementCentre.jsx")
);

const ProfileCentre = lazy(() =>
  import("./components/ProfileCentre.jsx")
);

const NotificationsCentre = lazy(() =>
  import("./components/NotificationsCentre.jsx")
);

const SettingsCentre = lazy(() =>
  import("./components/SettingsCentre.jsx")
);

const CertificateVerificationPage = lazy(() =>
  import("./components/CertificateVerificationPage.jsx")
);


// ==========================================
// COMPLETE SIDEBAR NAVIGATION
// ==========================================

const navigation = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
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
    label: "Learning Centre",
    path: "/learning",
    icon: GraduationCap,
  },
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
    label: "Assessment Centre",
    path: "/assessments",
    icon: ClipboardCheck,
  },
  {
    label: "Science Tools",
    path: "/science-tools",
    icon: Calculator,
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
  {
    label: "Virtual Laboratory",
    path: "/virtual-lab",
    icon: Microscope,
  },
  {
    label: "Scientific Library",
    path: "/library",
    icon: Library,
  },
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
];


// ==========================================
// PAGE ROUTES
// ==========================================

const routePages = [
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/disciplines",
    Component: DisciplinesCentre,
  },
  {
    path: "/courses",
    Component: CoursesCentre,
  },
  {
    path: "/learning",
    Component: LearningCentre,
  },
  {
    path: "/laboratory",
    Component: LaboratoryCentre,
  },
  {
    path: "/identification",
    Component: SampleIdentificationCentre,
  },
  {
    path: "/assessments",
    Component: AssessmentCentre,
  },
  {
    path: "/science-tools",
    Component: ScienceToolsCentre,
  },
  {
    path: "/research",
    Component: ResearchCentre,
  },
  {
    path: "/research-ai",
    Component: ResearchAIController,
  },
  {
    path: "/science-hub",
    Component: InteractiveScienceHub,
  },
  {
    path: "/life-simulator",
    Component: LifeSimulatorWorld,
  },
  {
    path: "/virtual-lab",
    Component: VirtualLabHub,
  },
  {
    path: "/library",
    Component: ScientificLibraryHome,
  },
  {
    path: "/bioverse-ai",
    Component: BIOVERSEAIController,
  },
  {
    path: "/achievements",
    Component: AchievementCentre,
  },
  {
    path: "/profile",
    Component: ProfileCentre,
  },
  {
    path: "/notifications",
    Component: NotificationsCentre,
  },
  {
    path: "/settings",
    Component: SettingsCentre,
  },
  {
    path: "/verify-certificate",
    Component: CertificateVerificationPage,
  },

  // ADMIN-ONLY PAGES

  {
    path: "/admin",
    title: "Admin Dashboard",
    roadmap: true,
    adminOnly: true,
  },
  {
    path: "/admin/notifications",
    title: "Admin Notification Management",
    roadmap: true,
    adminOnly: true,
  },
];
// ==========================================
// LOADING SCREEN
// ==========================================

function AppLoading() {
  return (
    <div className="bv-app-loading">
      <div className="bv-loading-spinner" />
      <p>Preparing your BIOVERSE workspace...</p>
    </div>
  );
}


// ==========================================
// NOT FOUND PAGE
// ==========================================

function NotFound() {
  return (
    <div className="bv-not-found">
      <div className="bv-not-found-icon">
        <Search size={30} />
      </div>

      <h2>Page not found</h2>

      <p>
        The requested page is not available in this
        BIOVERSE workspace.
      </p>

      <NavLink to="/dashboard">
        Return to Dashboard
      </NavLink>
    </div>
  );
}


// ==========================================
// ROADMAP PAGE PLACEHOLDER
// ==========================================

function RoadmapPage({ title }) {
  return (
    <section className="bv-not-found">
      <div className="bv-not-found-icon">
        <Sparkles size={30} />
      </div>

      <h2>{title}</h2>

      <p>
        This destination is reserved in the BIOVERSE
        development roadmap. Its dedicated page will
        be developed in a later phase.
      </p>

      <NavLink to="/dashboard">
        Return to Dashboard
      </NavLink>
    </section>
  );
}


// ==========================================
// SIDEBAR
// ==========================================

function Sidebar({
  mobileOpen,
  closeSidebar,
  isAdmin,
}) {
  const visibleNavigation = navigation.filter(
    (item) => !item.adminOnly || isAdmin
  );

  return (
    <>
      {mobileOpen && (
        <div
          className="bv-sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={`bv-sidebar ${
          mobileOpen ? "bv-sidebar-open" : ""
        }`}
      >
        <div className="bv-sidebar-header">
          <NavLink
            to="/dashboard"
            className="bv-brand"
            onClick={closeSidebar}
          >
            <div className="bv-brand-icon">
              <Atom size={25} />
            </div>

            <div>
              <strong>BIOVERSE</strong>
              <span>
                Explore Life. Understand Science.
              </span>
            </div>
          </NavLink>

          <button
            type="button"
            className="bv-sidebar-close"
            onClick={closeSidebar}
            aria-label="Close navigation"
          >
            <X size={21} />
          </button>
        </div>

        <nav className="bv-sidebar-nav">
          <p className="bv-sidebar-section-title">
            WORKSPACE
          </p>

          {visibleNavigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/dashboard"}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `bv-sidebar-link ${
                    isActive ? "active" : ""
                  }`
                }
              >
                <Icon size={19} />

                <span>{item.label}</span>

                <ChevronRight
                  size={15}
                  className="bv-sidebar-chevron"
                />
              </NavLink>
            );
          })}
        </nav>

        <div className="bv-sidebar-footer">
          <span>BIOVERSE</span>
          <small>
            Life Sciences Learning Platform
          </small>
        </div>
      </aside>
    </>
  );
}


// ==========================================
// TOPBAR
// ==========================================

function Topbar({
  openSidebar,
  isAdmin,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const currentPage = navigation.find(
    (item) => item.path === location.pathname
  );

  const handleSignOut = async () => {
    if (!supabase) {
      navigate("/login");
      return;
    }

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error(
        "Sign-out error:",
        error.message
      );
      return;
    }

    navigate("/login");
  };

  return (
    <header className="bv-topbar">
      <div className="bv-topbar-left">
        <button
          type="button"
          className="bv-menu-button"
          onClick={openSidebar}
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        <div className="bv-topbar-heading">
          <span>YOUR WORKSPACE</span>

          <h1>
            {currentPage?.label || "BIOVERSE"}
          </h1>
        </div>
      </div>

      <div className="bv-topbar-actions">
        {isAdmin && (
          <span className="bv-admin-badge">
            <ShieldCheck size={14} />
            Admin
          </span>
        )}

        {/* NOTIFICATION ACCESS */}

        <NotificationBell />

        {/* PROFILE ACCESS */}

        <button
          type="button"
          className="bv-profile-shortcut"
          onClick={() => navigate("/profile")}
          aria-label="Open my profile"
          title="My Profile"
        >
          <UserRound size={20} />
        </button>

        <button
          type="button"
          className="bv-signout-button"
          onClick={handleSignOut}
        >
          Sign out
        </button>
      </div>
    </header>
  );
}


// ==========================================
// DASHBOARD LAYOUT
// ==========================================

function DashboardLayout({
  children,
  isAdmin,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeSidebar = () => {
    setMobileOpen(false);
  };

  return (
    <div className="bv-app-shell">
      <Sidebar
        mobileOpen={mobileOpen}
        closeSidebar={closeSidebar}
        isAdmin={isAdmin}
      />

      <div className="bv-main-area">
        <Topbar
          openSidebar={() => setMobileOpen(true)}
          isAdmin={isAdmin}
        />

        <main className="bv-page-content">
          <Suspense fallback={<AppLoading />}>
            {children}
          </Suspense>
        </main>
      </div>

      <FloatingAIDock
        title="BIOVERSE AI"
        subtitle="Your Life Sciences companion"
      >
        <BIOVERSEAIController />
      </FloatingAIDock>
    </div>
  );
}


// ==========================================
// DASHBOARD PAGE
// ==========================================

function DashboardPage() {
  return <Dashboard />;
}


// ==========================================
// ADMIN ROLE VERIFICATION
// ==========================================

async function verifyAdminRole(userId) {
  if (!supabase || !userId) {
    return false;
  }

  try {
    const { data, error } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .maybeSingle();

    if (error) {
      console.error(
        "Admin role verification failed:",
        error.message
      );

      return false;
    }

    return data?.role === "admin";
  } catch (error) {
    console.error(
      "Unexpected role verification error:",
      error
    );

    return false;
  }
}
// ==========================================
// APPLICATION ROUTES
// ==========================================

function AppRoutes() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [roleChecking, setRoleChecking] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setIsAdmin(false);
      setRoleChecking(false);
      return;
    }

    let mounted = true;

    const checkUserRole = async (user) => {
      if (!mounted) return;

      if (!user) {
        setIsAdmin(false);
        setRoleChecking(false);
        return;
      }

      setRoleChecking(true);

      const adminStatus = await verifyAdminRole(user.id);

      if (mounted) {
        setIsAdmin(adminStatus);
        setRoleChecking(false);
      }
    };

    const initializeRole = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) {
        console.error(
          "Authentication check failed:",
          error.message
        );

        if (mounted) {
          setIsAdmin(false);
          setRoleChecking(false);
        }

        return;
      }

      await checkUserRole(user);
    };

    initializeRole();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        checkUserRole(session?.user || null);
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (roleChecking) {
    return <AppLoading />;
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate
            to="/dashboard"
            replace
          />
        }
      />

      {routePages.map((page) => {
        const {
          path,
          Component,
          title,
          roadmap,
          adminOnly,
        } = page;

        if (adminOnly && !isAdmin) {
          return (
            <Route
              key={path}
              path={path}
              element={
                <Navigate
                  to="/dashboard"
                  replace
                />
              }
            />
          );
        }

        return (
          <Route
            key={path}
            path={path}
            element={
              <DashboardLayout isAdmin={isAdmin}>
                {roadmap ? (
                  <RoadmapPage title={title} />
                ) : path === "/dashboard" ? (
                  <DashboardPage />
                ) : (
                  <Component />
                )}
              </DashboardLayout>
            }
          />
        );
      })}

      <Route
        path="*"
        element={
          <DashboardLayout isAdmin={isAdmin}>
            <NotFound />
          </DashboardLayout>
        }
      />
    </Routes>
  );
}


// ==========================================
// MAIN APP
// ==========================================

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <AppStyles />
    </BrowserRouter>
  );
}

export default App;