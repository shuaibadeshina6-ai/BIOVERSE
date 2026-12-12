import React, {
  useEffect,
  useMemo,
  useState,
  lazy,
  Suspense,
} from "react";

import {
  BookOpen,
  GraduationCap,
  CheckCircle2,
  Sparkles,
  Search,
  FileText,
  Trash2,
  ClipboardList,
  AlertTriangle,
  Microscope,
  ListChecks,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  RefreshCw,
  X,
  Check,
  AlertCircle,
  Eye,
  Clock,
} from "lucide-react";

import {
  lessonCatalogue,
  LESSON_CATALOGUE_STATS,
  loadLessonCatalogue,
} from "../data/lessonCatalogue.js";

import {
  getLessonDrafts,
  deleteLessonDraft,
} from "../data/lessonGenerationService.js";

import {
  generateCurriculumLesson,
  GENERATION_STATES,
} from "../data/lessonGenerationWorkflow.js";

const LessonGenerationQueue = lazy(
  () => import("./LessonGenerationQueue.jsx")
);

const PAGE_SIZE = 20;

const normalize = (value = "") =>
  String(value ?? "").trim().toLowerCase();

const sectionTitles = {
  learningObjectives: "Learning Objectives",
  keyConcepts: "Key Concepts",
  detailedExplanation: "Detailed Explanation",
  scientificMechanisms: "Scientific Mechanisms",
  equationsAndFormulas: "Equations and Formulas",
  scientificExamples: "Scientific Examples",
  realWorldApplications: "Real-world Applications",
  diagramsAndIllustrations: "Diagrams and Illustrations",
  commonMisconceptions: "Common Misconceptions",
  revisionQuestions: "Revision Questions",
  lessonSummary: "Lesson Summary",
  references: "References",
  advancedResearchMethods: "Advanced Research Methods",
  criticalLiteratureAnalysis: "Critical Literature Analysis",
  researchDesign: "Research Design",
  scientificArgumentation: "Scientific Argumentation",
  researchEthics: "Research Ethics",
  originalResearchDevelopment: "Original Research Development",
};

const renderContent = (value) => {
  if (Array.isArray(value)) {
    return (
      <ul>
        {value.map((item, index) => (
          <li key={index}>
            {typeof item === "string"
              ? item
              : item?.title
                ? `${item.title}: ${item.content || item.description || ""}`
                : item?.content ||
                  item?.description ||
                  JSON.stringify(item)}
          </li>
        ))}
      </ul>
    );
  }

  if (typeof value === "string") {
    return <p>{value}</p>;
  }

  return null;
};

const renderLessonContent = (lesson) => {
  const content = lesson?.content || lesson || {};

  const excluded = [
    "id",
    "title",
    "courseCode",
    "courseTitle",
    "discipline",
    "academicLevel",
    "status",
    "validation",
    "createdAt",
    "updatedAt",
    "content",
  ];

  return Object.entries(content)
    .filter(([key, value]) =>
      !excluded.includes(key) &&
      (Array.isArray(value)
        ? value.length > 0
        : typeof value === "string" && value.trim())
    )
    .map(([key, value]) => (
      <section className="lgm-content-section" key={key}>
        <h3>
          {sectionTitles[key] ||
            key.replace(/([A-Z])/g, " $1")}
        </h3>
        {renderContent(value)}
      </section>
    ));
};

export default function LessonGenerationManager() {
  const [activeTab, setActiveTab] = useState("curriculum");
  const [catalogueVersion, setCatalogueVersion] = useState(0);

  const [loading, setLoading] = useState(
    !LESSON_CATALOGUE_STATS.complete
  );

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [discipline, setDiscipline] = useState("All Disciplines");
  const [level, setLevel] = useState("All Levels");
  const [course, setCourse] = useState("All Courses");
  const [page, setPage] = useState(1);

  const [drafts, setDrafts] = useState([]);
  const [draftsLoading, setDraftsLoading] = useState(false);
  const [draftError, setDraftError] = useState("");

  const [generating, setGenerating] = useState(false);
  const [generationTopic, setGenerationTopic] = useState(null);
  const [generationState, setGenerationState] = useState(null);
  const [generationMessage, setGenerationMessage] = useState("");
  const [generationError, setGenerationError] = useState("");

  const [generatedLesson, setGeneratedLesson] = useState(null);
  const [selectedDraft, setSelectedDraft] = useState(null);
  const [deletingDraft, setDeletingDraft] = useState(null);

  useEffect(() => {
    const refresh = () => {
      setCatalogueVersion((version) => version + 1);
      setLoading(LESSON_CATALOGUE_STATS.loading);
    };

    window.addEventListener(
      "bioverse:catalogue-updated",
      refresh
    );

    loadLessonCatalogue()
      .then(() => {
        setLoading(false);
        setError("");
        refresh();
      })
      .catch((loadError) => {
        setLoading(false);
        setError(
          loadError.message ||
          "Curriculum loading failed."
        );
      });

    return () => {
      window.removeEventListener(
        "bioverse:catalogue-updated",
        refresh
      );
    };
  }, []);

  const refreshDrafts = async () => {
    setDraftsLoading(true);
    setDraftError("");

    try {
      const saved = await getLessonDrafts({
        status: [
          "draft",
          "pending_review",
          "approved",
          "rejected",
          "published",
        ],
        limit: 100,
      });

      setDrafts(saved || []);
    } catch (loadError) {
      setDraftError(
        loadError.message ||
        "Unable to load saved lessons."
      );
    } finally {
      setDraftsLoading(false);
    }
  };

  useEffect(() => {
    refreshDrafts();
  }, []);

  const disciplines = useMemo(
    () => [
      "All Disciplines",
      ...new Set(
        lessonCatalogue
          .map((item) => item.discipline)
          .filter(Boolean)
      ),
    ],
    [catalogueVersion]
  );

  const levels = useMemo(
    () => [
      "All Levels",
      ...new Set(
        lessonCatalogue
          .map((item) => item.academicLevel)
          .filter(Boolean)
      ),
    ],
    [catalogueVersion]
  );

  const courses = useMemo(
    () => [
      "All Courses",
      ...new Set(
        lessonCatalogue
          .map((item) => item.courseCode)
          .filter(Boolean)
      ),
    ],
    [catalogueVersion]
  );

  const filteredLessons = useMemo(() => {
    const term = normalize(search);

    return lessonCatalogue.filter((lesson) => {
      const matchesSearch =
        !term ||
        normalize(lesson.title).includes(term) ||
        normalize(lesson.courseCode).includes(term) ||
        normalize(lesson.courseTitle).includes(term) ||
        normalize(lesson.discipline).includes(term);

      return (
        matchesSearch &&
        (discipline === "All Disciplines" ||
          lesson.discipline === discipline) &&
        (level === "All Levels" ||
          lesson.academicLevel === level) &&
        (course === "All Courses" ||
          lesson.courseCode === course)
      );
    });
  }, [
    search,
    discipline,
    level,
    course,
    catalogueVersion,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredLessons.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const visibleLessons = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;

    return filteredLessons.slice(
      start,
      start + PAGE_SIZE
    );
  }, [filteredLessons, currentPage]);

  const startGeneration = async (lesson) => {
    if (generating) return;

    setGenerationTopic(lesson);
    setGenerationState(GENERATION_STATES.PREPARING);
    setGenerationMessage("Preparing your curriculum topic...");
    setGenerationError("");
    setGeneratedLesson(null);
    setGenerating(true);

    const result = await generateCurriculumLesson({
      blueprint: lesson,

      onProgress: (progress) => {
        setGenerationState(progress.state);
        setGenerationMessage(progress.message);
      },
    });

    setGenerating(false);

    if (result.status === GENERATION_STATES.FAILED) {
      setGenerationState(GENERATION_STATES.FAILED);
      setGenerationError(
        result.error || "Lesson generation failed."
      );
      setGenerationMessage("Generation unsuccessful.");
      return;
    }

    setGenerationState(GENERATION_STATES.COMPLETE);
    setGenerationMessage(
      "Your lesson has been generated and saved."
    );

    setGeneratedLesson(result.lesson);

    await refreshDrafts();
  };

  const closeGeneration = () => {
    if (generating) return;

    setGenerationTopic(null);
    setGenerationState(null);
    setGenerationMessage("");
    setGenerationError("");
    setGeneratedLesson(null);
  };

  const removeDraft = async (id) => {
    if (!window.confirm("Delete this lesson draft?")) {
      return;
    }

    setDeletingDraft(id);

    try {
      await deleteLessonDraft(id);
      await refreshDrafts();

      if (selectedDraft?.id === id) {
        setSelectedDraft(null);
      }
    } catch (deleteError) {
      window.alert(
        deleteError.message ||
        "Unable to delete this lesson."
      );
    } finally {
      setDeletingDraft(null);
    }
  };

  const stats = [
    {
      label: "Courses",
      value: LESSON_CATALOGUE_STATS.totalCourses,
      icon: GraduationCap,
    },
    {
      label: "Curriculum topics",
      value: LESSON_CATALOGUE_STATS.totalLessons,
      icon: BookOpen,
    },
    {
      label: "Detailed lessons",
      value: LESSON_CATALOGUE_STATS.detailedLessons,
      icon: CheckCircle2,
    },
    {
      label: "Awaiting generation",
      value: LESSON_CATALOGUE_STATS.blueprintLessons,
      icon: Sparkles,
    },
  ];

  const progressSteps = [
    {
      state: GENERATION_STATES.PREPARING,
      label: "Preparing curriculum topic",
    },
    {
      state: GENERATION_STATES.GENERATING,
      label: "Generating with Gemini AI",
    },
    {
      state: GENERATION_STATES.VALIDATING,
      label: "Validating academic content",
    },
    {
      state: GENERATION_STATES.SAVING,
      label: "Saving lesson to Supabase",
    },
    {
      state: GENERATION_STATES.COMPLETE,
      label: "Lesson successfully saved",
    },
  ];
  return (
    <div className="lesson-generation-manager">
      <style>{`
        .lesson-generation-manager {
          color:#173b32;
          padding:8px 0 40px;
        }

        .lgm-hero {
          padding:23px;
          margin-bottom:18px;
          color:white;
          background:linear-gradient(135deg,#105c43,#16835d);
          border-radius:15px;
        }

        .lgm-hero h1 {
          margin:12px 0;
          font-size:clamp(22px,4vw,30px);
        }

        .lgm-hero p {
          font-size:12px;
          line-height:1.8;
        }

        .lgm-eyebrow {
          font-size:10px;
          font-weight:800;
          letter-spacing:1.3px;
        }

        .lgm-stats {
          display:grid;
          grid-template-columns:repeat(2,minmax(0,1fr));
          gap:9px;
          margin-bottom:18px;
        }

        .lgm-stat {
          display:flex;
          align-items:center;
          gap:10px;
          padding:12px;
          background:white;
          border:1px solid #e1ebe5;
          border-radius:11px;
        }

        .lgm-stat-icon {
          display:grid;
          place-items:center;
          width:35px;
          height:35px;
          flex-shrink:0;
          color:#16835d;
          background:#eaf5ed;
          border-radius:9px;
        }

        .lgm-stat span {
          display:block;
          color:#82948a;
          font-size:9px;
        }

        .lgm-stat strong {
          display:block;
          margin-top:4px;
          font-size:17px;
        }

        .lgm-tabs {
          display:flex;
          flex-wrap:wrap;
          gap:7px;
          margin-bottom:17px;
        }

        .lgm-tab {
          display:flex;
          align-items:center;
          gap:6px;
          padding:9px 11px;
          color:#71867a;
          background:white;
          border:1px solid #e1ebe5;
          border-radius:9px;
          font-size:10px;
          font-weight:700;
          cursor:pointer;
        }

        .lgm-tab.active {
          color:white;
          background:#16835d;
          border-color:#16835d;
        }

        .lgm-filters {
          display:flex;
          flex-wrap:wrap;
          gap:8px;
          margin-bottom:16px;
        }

        .lgm-search {
          display:flex;
          align-items:center;
          gap:8px;
          flex:1;
          min-width:170px;
          padding:10px;
          background:white;
          border:1px solid #dce8e1;
          border-radius:9px;
        }

        .lgm-search input {
          width:100%;
          min-width:0;
          border:0;
          outline:0;
          background:transparent;
          font-size:11px;
        }

        .lgm-filters select {
          max-width:100%;
          padding:9px;
          background:white;
          border:1px solid #dce8e1;
          border-radius:9px;
          font-size:10px;
        }

        .lgm-section-heading {
          display:flex;
          justify-content:space-between;
          gap:10px;
          margin:18px 0 11px;
        }

        .lgm-section-heading h2 {
          font-size:15px;
          margin:0;
        }

        .lgm-section-heading span {
          color:#82948a;
          font-size:10px;
        }

        .lgm-list {
          display:grid;
          gap:9px;
        }

        .lgm-item {
          display:flex;
          align-items:center;
          gap:11px;
          padding:12px;
          background:white;
          border:1px solid #e1ebe5;
          border-radius:11px;
        }

        .lgm-item-icon {
          display:grid;
          place-items:center;
          width:38px;
          height:38px;
          flex-shrink:0;
          color:#16835d;
          background:#eaf5ed;
          border-radius:9px;
        }

        .lgm-item-info {
          flex:1;
          min-width:0;
        }

        .lgm-item-info h3 {
          font-size:11px;
          line-height:1.5;
          margin:0;
        }

        .lgm-item-info p {
          margin-top:4px;
          color:#82948a;
          font-size:9px;
          line-height:1.6;
        }

        .lgm-badges {
          display:flex;
          flex-wrap:wrap;
          gap:5px;
          margin-top:6px;
        }

        .lgm-badge {
          padding:4px 6px;
          color:#557064;
          background:#f0f6f2;
          border-radius:20px;
          font-size:8px;
        }

        .lgm-badge.complete {
          color:#16835d;
          background:#e7f5ec;
        }

        .lgm-action {
          display:flex;
          align-items:center;
          justify-content:center;
          gap:5px;
          padding:9px 11px;
          color:white;
          background:#16835d;
          border:0;
          border-radius:8px;
          font-size:9px;
          font-weight:700;
          cursor:pointer;
          flex-shrink:0;
        }

        .lgm-action:disabled {
          opacity:.5;
          cursor:not-allowed;
        }

        .lgm-pagination {
          display:flex;
          justify-content:center;
          align-items:center;
          gap:13px;
          padding:17px 0;
          font-size:10px;
        }

        .lgm-pagination button {
          display:flex;
          align-items:center;
          gap:5px;
          padding:8px 10px;
          color:#16835d;
          background:white;
          border:1px solid #dce8e1;
          border-radius:8px;
          font-size:10px;
          cursor:pointer;
        }

        .lgm-pagination button:disabled {
          opacity:.35;
        }

        .lgm-empty {
          padding:30px 14px;
          text-align:center;
          color:#82948a;
          background:white;
          border:1px dashed #d2e1d7;
          border-radius:12px;
        }

        .lgm-empty p {
          font-size:11px;
          line-height:1.7;
          margin-top:9px;
        }

        .lgm-overlay {
          position:fixed;
          inset:0;
          z-index:1200;
          display:grid;
          place-items:center;
          padding:12px;
          background:rgba(10,30,22,.72);
        }

        .lgm-modal {
          width:min(100%,850px);
          max-height:92vh;
          overflow-y:auto;
          padding:20px;
          background:white;
          border-radius:15px;
          color:#173b32;
        }

        .lgm-modal-header {
          display:flex;
          justify-content:space-between;
          align-items:flex-start;
          gap:12px;
          margin-bottom:17px;
        }

        .lgm-close {
          display:grid;
          place-items:center;
          width:34px;
          height:34px;
          flex-shrink:0;
          color:#557064;
          background:#edf5ef;
          border:0;
          border-radius:50%;
          cursor:pointer;
        }

        .lgm-progress {
          display:grid;
          gap:12px;
          padding:17px;
          margin:16px 0;
          background:#f5faf6;
          border:1px solid #e1ebe5;
          border-radius:12px;
        }

        .lgm-progress-row {
          display:flex;
          align-items:center;
          gap:10px;
          color:#82948a;
          font-size:11px;
        }

        .lgm-progress-row.done {
          color:#16835d;
          font-weight:700;
        }

        .lgm-progress-row.current {
          color:#173b32;
          font-weight:800;
        }

        .lgm-progress-icon {
          display:grid;
          place-items:center;
          width:25px;
          height:25px;
          flex-shrink:0;
          background:#e8f0ea;
          border-radius:50%;
        }

        .lgm-notice {
          padding:13px;
          margin:13px 0;
          color:#557064;
          background:#f1f8f2;
          border:1px solid #dcebe0;
          border-radius:10px;
          font-size:11px;
          line-height:1.7;
        }

        .lgm-error {
          padding:13px;
          margin:13px 0;
          color:#a33d3d;
          background:#fff0f0;
          border:1px solid #f2d1d1;
          border-radius:10px;
          font-size:11px;
          line-height:1.7;
        }

        .lgm-content {
          display:grid;
          gap:13px;
          margin-top:17px;
        }

        .lgm-content-section {
          padding:14px;
          background:#f7faf8;
          border:1px solid #e1ebe5;
          border-radius:10px;
        }

        .lgm-content-section h3 {
          margin-bottom:9px;
          color:#16835d;
          font-size:13px;
        }

        .lgm-content-section p,
        .lgm-content-section li {
          color:#52695d;
          font-size:11px;
          line-height:1.8;
        }

        .lgm-content-section ul {
          padding-left:19px;
        }

        .lgm-status {
          display:inline-flex;
          align-items:center;
          gap:6px;
          padding:6px 9px;
          color:#946b23;
          background:#fff7e8;
          border-radius:20px;
          font-size:9px;
          font-weight:800;
        }

        @media(max-width:600px) {
          .lgm-item {
            align-items:flex-start;
            flex-wrap:wrap;
          }

          .lgm-item-info {
            min-width:calc(100% - 52px);
          }

          .lgm-action {
            margin-left:49px;
          }
        }
      `}</style>

      <header className="lgm-hero">
        <div className="lgm-eyebrow">
          BIOVERSE ACADEMIC CONTENT SYSTEM
        </div>

        <h1>Lesson Generation Manager</h1>

        <p>
          Select any approved curriculum topic to generate
          a complete academic lesson using BIOVERSE AI.
          Generated lessons are saved as drafts and undergo
          academic review before publication.
        </p>
      </header>

      <div className="lgm-stats">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <article className="lgm-stat" key={item.label}>
              <div className="lgm-stat-icon">
                <Icon size={18} />
              </div>

              <div>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            </article>
          );
        })}
      </div>

      {loading && (
        <div className="lgm-empty">
          <LoaderCircle size={23} />
          <p>
            Loading curriculum:{" "}
            {LESSON_CATALOGUE_STATS.loadedDisciplines} of{" "}
            {LESSON_CATALOGUE_STATS.totalDisciplines} disciplines.
          </p>
        </div>
      )}

      {error && (
        <div className="lgm-error">
          <p>{error}</p>

          <button
            className="lgm-action"
            onClick={() => {
              setError("");
              setLoading(true);

              loadLessonCatalogue()
                .then(() => setLoading(false))
                .catch((loadError) => {
                  setLoading(false);
                  setError(loadError.message);
                });
            }}
          >
            <RefreshCw size={13} />
            Retry loading
          </button>
        </div>
      )}

      <nav className="lgm-tabs">
        <button
          className={`lgm-tab ${
            activeTab === "curriculum" ? "active" : ""
          }`}
          onClick={() => setActiveTab("curriculum")}
        >
          <BookOpen size={13} />
          Curriculum
        </button>

        <button
          className={`lgm-tab ${
            activeTab === "queue" ? "active" : ""
          }`}
          onClick={() => setActiveTab("queue")}
        >
          <ListChecks size={13} />
          Generation Queue
        </button>

        <button
          className={`lgm-tab ${
            activeTab === "drafts" ? "active" : ""
          }`}
          onClick={() => {
            refreshDrafts();
            setActiveTab("drafts");
          }}
        >
          <FileText size={13} />
          Drafts ({drafts.length})
        </button>

        <button
          className={`lgm-tab ${
            activeTab === "audit" ? "active" : ""
          }`}
          onClick={() => setActiveTab("audit")}
        >
          <ClipboardList size={13} />
          Audit
        </button>
      </nav>

      {activeTab === "curriculum" && (
        <>
          <div className="lgm-filters">
            <label className="lgm-search">
              <Search size={15} />

              <input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search curriculum..."
              />
            </label>

            <select
              value={discipline}
              onChange={(event) => {
                setDiscipline(event.target.value);
                setPage(1);
              }}
            >
              {disciplines.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <select
              value={level}
              onChange={(event) => {
                setLevel(event.target.value);
                setPage(1);
              }}
            >
              {levels.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <select
              value={course}
              onChange={(event) => {
                setCourse(event.target.value);
                setPage(1);
              }}
            >
              {courses.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="lgm-section-heading">
            <h2>Approved curriculum topics</h2>
            <span>{filteredLessons.length} topics</span>
          </div>

          <div className="lgm-list">
            {visibleLessons.map((lesson) => (
              <article className="lgm-item" key={lesson.id}>
                <div className="lgm-item-icon">
                  <Microscope size={18} />
                </div>

                <div className="lgm-item-info">
                  <h3>{lesson.title}</h3>

                  <p>
                    {lesson.courseCode} · {lesson.courseTitle}
                  </p>

                  <div className="lgm-badges">
                    <span className="lgm-badge">
                      {lesson.discipline}
                    </span>

                    <span className="lgm-badge">
                      {lesson.academicLevel}
                    </span>

                    <span
                      className={`lgm-badge ${
                        lesson.isDetailed ? "complete" : ""
                      }`}
                    >
                      {lesson.isDetailed
                        ? "Detailed lesson"
                        : "Ready for generation"}
                    </span>
                  </div>
                </div>

                <button
                  className="lgm-action"
                  disabled={generating || lesson.isDetailed}
                  onClick={() => startGeneration(lesson)}
                >
                  <Sparkles size={12} />
                  {lesson.isDetailed
                    ? "Already detailed"
                    : generating
                      ? "Generating..."
                      : "Generate"}
                </button>
              </article>
            ))}

            {!visibleLessons.length && (
              <div className="lgm-empty">
                {loading
                  ? "Curriculum topics are loading..."
                  : "No matching curriculum topics found."}
              </div>
            )}
          </div>

          <div className="lgm-pagination">
            <button
              disabled={currentPage <= 1}
              onClick={() =>
                setPage((value) => Math.max(1, value - 1))
              }
            >
              <ChevronLeft size={13} />
              Previous
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() =>
                setPage((value) =>
                  Math.min(totalPages, value + 1)
                )
              }
            >
              Next
              <ChevronRight size={13} />
            </button>
          </div>
        </>
      )}

      {activeTab === "queue" && (
        <Suspense
          fallback={
            <div className="lgm-empty">
              <LoaderCircle size={22} />
              Loading generation queue...
            </div>
          }
        >
          <LessonGenerationQueue />
        </Suspense>
      )}

      {activeTab === "drafts" && (
        <div>
          <div className="lgm-section-heading">
            <h2>Saved lessons</h2>
            <span>{drafts.length} records</span>
          </div>

          {draftsLoading && (
            <div className="lgm-empty">
              <LoaderCircle size={22} />
              <p>Loading saved lessons...</p>
            </div>
          )}

          {draftError && (
            <div className="lgm-error">
              {draftError}
              <button
                className="lgm-action"
                onClick={refreshDrafts}
              >
                <RefreshCw size={13} />
                Retry
              </button>
            </div>
          )}

          {!draftsLoading && drafts.length > 0 && (
            <div className="lgm-list">
              {drafts.map((draft) => (
                <article className="lgm-item" key={draft.id}>
                  <div className="lgm-item-icon">
                    <FileText size={18} />
                  </div>

                  <div className="lgm-item-info">
                    <h3>{draft.title}</h3>

                    <p>
                      {draft.courseCode} · {draft.academicLevel}
                      <br />
                      Status: {draft.status}
                    </p>
                  </div>

                  <button
                    className="lgm-action"
                    onClick={() => setSelectedDraft(draft)}
                  >
                    <Eye size={12} />
                    View
                  </button>

                  {draft.status === "draft" && (
                    <button
                      className="lgm-action"
                      disabled={deletingDraft === draft.id}
                      onClick={() => removeDraft(draft.id)}
                    >
                      {deletingDraft === draft.id ? (
                        <LoaderCircle size={12} />
                      ) : (
                        <Trash2 size={12} />
                      )}
                      Delete
                    </button>
                  )}
                </article>
              ))}
            </div>
          )}

          {!draftsLoading &&
            !draftError &&
            drafts.length === 0 && (
              <div className="lgm-empty">
                <FileText size={25} />
                <p>No generated lesson drafts saved yet.</p>
              </div>
            )}
        </div>
      )}

      {activeTab === "audit" && (
        <div className="lgm-empty">
          <ClipboardList size={27} />

          <h3>Curriculum coverage overview</h3>

          <p>
            Total courses: {LESSON_CATALOGUE_STATS.totalCourses}
          </p>

          <p>
            Total topics: {LESSON_CATALOGUE_STATS.totalLessons}
          </p>

          <p>
            Detailed lessons: {LESSON_CATALOGUE_STATS.detailedLessons}
          </p>

          <p>
            Blueprints awaiting generation:{" "}
            {LESSON_CATALOGUE_STATS.blueprintLessons}
          </p>

          <div style={{ marginTop: 14, fontSize: 11 }}>
       