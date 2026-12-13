import React, { Suspense, lazy } from "react";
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
  Home,
} from "lucide-react";

import FloatingAIDock from "./components/FloatingAIDock.jsx";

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

const InteractiveScienceHub = lazy(() =>
  import("./components/InteractiveScienceHub.jsx")
);

const VirtualLabHub = lazy(() =>
  import("./components/VirtualLabHub.jsx")
);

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
    label: "Assessments",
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
    label: "Interactive Science",
    path: "/science-hub",
    icon: Dna,
  },
  {
    label: "Virtual Laboratory",
    path: "/virtual-lab",
    icon: Microscope,
  },
];

const routePages = [
  {
    path: "/dashboard",
    Component: Dashboard,
    title: "Dashboard",
  },
  {
    path: "/disciplines",
    Component: DisciplinesCentre,
    title: "Scientific Disciplines",
  },
  {
    path: "/courses",
    Component: CoursesCentre,
    title: "Courses Centre",
  },
  {
    path: "/learning",
    Component: LearningCentre,
    title: "Learning Centre",
  },
  {
    path: "/laboratory",
    Component: LaboratoryCentre,
    title: "Laboratory Centre",
  },
  {
    path: "/identification",
    Component: SampleIdentificationCentre,
    title: "Sample Identification Centre",
  },
  {
    path: "/assessments",
    Component: AssessmentCentre,
    title: "Assessment Centre",
  },
  {
    path: "/science-tools",
    Component: ScienceToolsCentre,
    title: "Science Tools Centre",
  },
  {
    path: "/research",
    Component: ResearchCentre,
    title: "Research Centre",
  },
  {
    path: "/science-hub",
    Component: InteractiveScienceHub,
    title: "Interactive Science Hub",
  },
  {
    path: "/virtual-lab",
    Component: VirtualLabHub,
    title: "Virtual Laboratory",
  },
];

function AppLoading() {
  return (
    <div className="bv-app-loading">
      <div className="bv-loading-spinner" />
      <p>Preparing your BIOVERSE workspace...</p>
    </div>
  );
}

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
function Sidebar({ mobileOpen, closeSidebar }) {
  const location = useLocation();

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          className="bv-sidebar-overlay"
          onClick={closeSidebar}
          aria-label="Close navigation"
        />
      )}

      <aside
        className={`bv-sidebar ${
          mobileOpen ? "bv-sidebar-open" : ""
        }`}
      >
        <div className="bv-sidebar-brand">
          <div className="bv-brand-symbol">
            <Dna size={25} />
          </div>

          <div>
            <h2>BIOVERSE</h2>
            <span>Explore Life. Understand Science.</span>
          </div>

          <button
            type="button"
            className="bv-sidebar-close"
            onClick={closeSidebar}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="bv-sidebar-caption">
          YOUR SCIENCE WORKSPACE
        </div>

        <nav className="bv-navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            const active =
              location.pathname === item.path;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `bv-nav-link ${
                    isActive ? "bv-nav-active" : ""
                  }`
                }
              >
                <Icon size={18} />

                <span>{item.label}</span>

                {active && (
                  <ChevronRight
                    size={16}
                    className="bv-nav-indicator"
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="bv-sidebar-bottom">
          <div className="bv-sidebar-bottom-icon">
            <Sparkles size={18} />
          </div>

          <div>
            <strong>Discover Possibilities</strong>
            <span>Learn something new every day.</span>
          </div>
        </div>
      </aside>
    </>
  );
}

function Topbar({ openSidebar }) {
  const location = useLocation();

  const currentPage = navigation.find(
    (item) => item.path === location.pathname
  );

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

        <div className="bv-breadcrumb">
          <Home size={16} />

          <ChevronRight size={14} />

          <span>
            {currentPage?.label || "BIOVERSE"}
          </span>
        </div>
      </div>

      <div className="bv-topbar-right">
        <div className="bv-platform-status">
          <span className="bv-status-dot" />
          <span>Science Workspace</span>
        </div>

        <div className="bv-topbar-brand">
          <Dna size={19} />
          <span>BIOVERSE</span>
        </div>
      </div>
    </header>
  );
}

function DashboardLayout({ children }) {
  const [mobileOpen, setMobileOpen] =
    React.useState(false);

  return (
    <div className="bv-app-shell">
      <Sidebar
        mobileOpen={mobileOpen}
        closeSidebar={() => setMobileOpen(false)}
      />

      <div className="bv-main-area">
        <Topbar
          openSidebar={() => setMobileOpen(true)}
        />

        <main className="bv-page-content">
          <Suspense fallback={<AppLoading />}>
            {children}
          </Suspense>
        </main>

        <footer className="bv-footer">
          <span>
            BIOVERSE © {new Date().getFullYear()}
          </span>

          <span>
            Explore Life. Understand Science.
          </span>
        </footer>
      </div>

      <FloatingAIDock
        title="BIOVERSE AI"
        subtitle="Your Life Sciences companion"
      />
    </div>
  );
}
function DashboardPage() {
  const navigate = useNavigate();

  function handleNavigation(destination) {
    const normalized = String(destination)
      .toLowerCase()
      .replace(/\s+/g, "-");

    const destinationMap = {
      disciplines: "/disciplines",
      courses: "/courses",
      learning: "/learning",
      laboratory: "/laboratory",
      research: "/research",
      assessments: "/assessments",
      "science-tools": "/science-tools",
      identification: "/identification",
    };

    navigate(
      destinationMap[normalized] || "/disciplines"
    );
  }

  return (
    <Dashboard navigate={handleNavigation} />
  );
}

function AppRoutes() {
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

      {routePages.map(({ path, Component }) => (
        <Route
          key={path}
          path={path}
          element={
            <DashboardLayout>
              {path === "/dashboard" ? (
                <DashboardPage />
              ) : (
                <Component />
              )}
            </DashboardLayout>
          }
        />
      ))}

      <Route
        path="*"
        element={
          <DashboardLayout>
            <NotFound />
          </DashboardLayout>
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <AppStyles />
    </BrowserRouter>
  );
}

function AppStyles() {
  return (
    <style>{`
      .bv-app-shell {
        display: flex;
        min-height: 100vh;
        background: #f5f9f7;
        color: #20352d;
        font-family: "DM Sans", sans-serif;
      }

      .bv-sidebar {
        width: 265px;
        min-width: 265px;
        height: 100vh;
        position: sticky;
        top: 0;
        display: flex;
        flex-direction: column;
        background: #123d32;
        color: white;
        padding: 23px 15px;
        z-index: 100;
        overflow-y: auto;
      }

      .bv-sidebar-brand {
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 5px 7px 25px;
        border-bottom: 1px solid rgba(255,255,255,.13);
      }

      .bv-brand-symbol {
        width: 43px;
        height: 43px;
        display: grid;
        place-items: center;
        border-radius: 12px;
        background: #287c60;
        color: white;
        flex-shrink: 0;
      }

      .bv-sidebar-brand h2 {
        font-size: 19px;
        letter-spacing: 1.5px;
        margin: 0;
      }

      .bv-sidebar-brand span {
        display: block;
        margin-top: 4px;
        font-size: 9px;
        color: #b7d4c6;
      }

      .bv-sidebar-close {
        display: none;
        margin-left: auto;
        border: 0;
        background: transparent;
        color: white;
      }

      .bv-sidebar-caption {
        margin: 25px 9px 12px;
        color: #a5c7b6;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 1px;
      }

      .bv-navigation {
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      .bv-nav-link {
        min-height: 43px;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 12px;
        border-radius: 8px;
        color: #d6e8df;
        text-decoration: none;
        font-size: 12px;
        transition: .2s ease;
      }

      .bv-nav-link:hover {
        background: rgba(255,255,255,.09);
        color: white;
      }

      .bv-nav-active {
        background: #267c5e;
        color: white;
        font-weight: 700;
      }

      .bv-nav-indicator {
        margin-left: auto;
      }

      .bv-sidebar-bottom {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: auto;
        padding: 15px 7px 5px;
        border-top: 1px solid rgba(255,255,255,.13);
      }

      .bv-sidebar-bottom-icon {
        width: 35px;
        height: 35px;
        display: grid;
        place-items: center;
        border-radius: 10px;
        background: rgba(255,255,255,.1);
      }

      .bv-sidebar-bottom strong {
        display: block;
        font-size: 11px;
      }

      .bv-sidebar-bottom span {
        display: block;
        margin-top: 4px;
        color: #b7d4c6;
        font-size: 9px;
      }

      .bv-main-area {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
      }

      .bv-topbar {
        min-height: 66px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
        padding: 12px 25px;
        background: white;
        border-bottom: 1px solid #e5eee8;
      }

      .bv-topbar-left,
      .bv-topbar-right,
      .bv-breadcrumb {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .bv-breadcrumb {
        color: #647a6d;
        font-size: 12px;
      }

      .bv-breadcrumb span {
        color: #214a39;
        font-weight: 700;
      }

      .bv-menu-button {
        display: none;
        border: 0;
        background: transparent;
        color: #214a39;
      }

      .bv-platform-status {
        display: flex;
        align-items: center;
        gap: 7px;
        color: #63796d;
        font-size: 11px;
      }

      .bv-status-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #27a36b;
      }

      .bv-topbar-brand {
        display: flex;
        align-items: center;
        gap: 6px;
        color: #247451;
        font-size: 12px;
        font-weight: 800;
        letter-spacing: .5px;
      }

      .bv-page-content {
        flex: 1;
        min-width: 0;
        padding: 25px;
        overflow-x: hidden;
      }

      .bv-footer {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        padding: 17px 25px;
        border-top: 1px solid #e5eee8;
        background: white;
        color: #7b8d83;
        font-size: 10px;
      }

      .bv-app-loading {
        min-height: 300px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 15px;
        color: #527263;
        font-size: 13px;
      }

      .bv-loading-spinner {
        width: 35px;
        height: 35px;
        border: 3px solid #dcebe2;
        border-top-color: #23845c;
        border-radius: 50%;
        animation: bv-spin .8s linear infinite;
      }

      @keyframes bv-spin {
        to { transform: rotate(360deg); }
      }

      .bv-not-found {
        max-width: 500px;
        margin: 70px auto;
        padding: 35px;
        text-align: center;
        background: white;
        border: 1px solid #e5eee8;
        border-radius: 16px;
      }

      .bv-not-found-icon {
        color: #25815c;
      }

      .bv-not-found h2 {
        color: #214a39;
      }

      .bv-not-found p {
        color: #718078;
        font-size: 13px;
      }

      .bv-not-found a {
        display: inline-block;
        margin-top: 15px;
        padding: 11px 17px;
        border-radius: 8px;
        background: #247c59;
        color: white;
        text-decoration: none;
        font-size: 12px;
      }

      .bv-sidebar-overlay {
        display: none;
      }

      @media (max-width: 850px) {
        .bv-sidebar {
          position: fixed;
          left: -280px;
          top: 0;
          height: 100dvh;
          transition: left .25s ease;
        }

        .bv-sidebar-open {
          left: 0;
        }

        .bv-sidebar-close,
        .bv-menu-button {
          display: block;
        }

        .bv-sidebar-overlay {
          display: block;
          position: fixed;
          inset: 0;
          z-index: 90;
          border: 0;
          background: rgba(0,0,0,.4);
        }

        .bv-page-content {
          padding: 17px;
        }
      }

      @media (max-width: 520px) {
        .bv-topbar {
          padding: 12px 15px;
        }

        .bv-platform-status {
          display: none;
        }

        .bv-footer {
          flex-direction: column;
          text-align: center;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .bv-loading-spinner {
          animation: none;
        }

        .bv-sidebar,
        .bv-nav-link {
          transition: none;
        }
      }
    `}</style>
  );
}

export default App;