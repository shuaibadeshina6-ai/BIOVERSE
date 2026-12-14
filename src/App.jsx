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
  Search,
  Sparkles,
  Menu,
  ShieldCheck,
} from "lucide-react";

import FloatingAIDock from "./components/FloatingAIDock.jsx";
import BIOVERSEAIController from "./components/BIOVERSEAIController.jsx";
import AppStyles from "./components/AppStyles.jsx";
import GlobalSidebar from "./components/GlobalSidebar.jsx";
import NotificationBell from "./components/NotificationBell.jsx";

import { navigationSections } from "./data/navigation.js";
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

const AdminCentre = lazy(() =>
  import("./components/AdminCentre.jsx")
);


// ==========================================
// GLOBAL NAVIGATION DATA
// ==========================================

const navigation = navigationSections.flatMap(
  (section) => section.items
);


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

  // ADMINISTRATION

  {
    path: "/admin",
    Component: AdminCentre,
    adminOnly: true,
  },
  {
    path: "/admin/notifications",
    Component: AdminCentre,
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
// DASHBOARD PAGE
// ==========================================

function DashboardPage() {
  return <Dashboard />;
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
          aria-haspopup="true"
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

        <NotificationBell />

        <button
          type="button"
          className="bv-profile-shortcut"
          onClick={() => navigate("/profile")}
          aria-label="Open my profile"
          title="My Profile"
        >
          <span>
            Profile
          </span>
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

  const openSidebar = () => {
    setMobileOpen(true);
  };

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeSidebar();
      }
    };

    window.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  return (
    <div className="bv-app-shell">

      <GlobalSidebar
        mobileOpen={mobileOpen}
        closeSidebar={closeSidebar}
        isAdmin={isAdmin}
      />

      <div className="bv-main-area">

        <Topbar
          openSidebar={openSidebar}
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

      const adminStatus = await verifyAdminRole(
        user.id
      );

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
        checkUserRole(
          session?.user || null
        );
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
              <DashboardLayout
                isAdmin={isAdmin}
              >

                {path === "/dashboard" ? (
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
          <DashboardLayout
            isAdmin={isAdmin}
          >
            <NotFound />
          </DashboardLayout>
        }
      />

    </Routes>
  );
}


// ==========================================
// MAIN APPLICATION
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