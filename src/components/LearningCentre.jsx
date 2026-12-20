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
  AlertTriangle,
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

import AIResponseRenderer from "./AIResponseRenderer.jsx";
import LessonVisualRenderer from "./LessonVisualRenderer.jsx";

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

const formatStatus = (status = "draft") =>
  String(status)
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const renderContent = (value) => {
  if (Array.isArray(value)) {
    return (
      <div className="lgm-rendered-content">
        {value.map((item, index) => (
          <div key={index} className="lgm-rendered-item">
            {item && typeof item === "object" &&
            ["image", "labelled", "diagram", "flowchart", "cycle", "comparison", "scientific"].includes(item.type) ? (
              <LessonVisualRenderer visual={item} />
            ) : typeof item === "string" ? (
              <AIResponseRenderer content={item} />
            ) : item?.title ? (
              <>
                <strong>{item.title}</strong>
                <AIResponseRenderer content={item.content || item.description || ""} />
              </>
            ) : (
              <AIResponseRenderer content={item?.content || item?.description || JSON.stringify(item)} />
            )}
          </div>
        ))}
      </div>
    );
  }

  if (value && typeof value === "object" &&
      ["image", "labelled", "diagram", "flowchart", "cycle", "comparison", "scientific"].includes(value.type)) {
    return <LessonVisualRenderer visual={value} />;
  }

  if (typeof value === "string" || (value && typeof value === "object")) {
    return <AIResponseRenderer content={value} />;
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
    "course_code",
    "course_title",
    "discipline",
    "academicLevel",
    "academic_level",
    "status",
    "validation",
    "validation_report",
    "createdAt",
    "updatedAt",
    "created_at",
    "updated_at",
    "content",
  ];

  return Object.entries(content)
    .filter(([key, value]) =>
      !excluded.includes(key) &&
      (Array.isArray(value)
        ? value.length > 0
        : typeof value === "string"
          ? Boolean(value.trim())
          : value !== null && value !== undefined)
    )
    .map(([key, value]) => (
      <section
        className="lgm-content-section"
        key={key}
      >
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
  const [selectedCurriculumLesson, setSelectedCurriculumLesson] = useState(null);
  const [deletingDraft, setDeletingDraft] = useState(null);

  useEffect(() => {
    let mounted = true;

    const refresh = () => {
      if (!mounted) return;

      setCatalogueVersion((version) => version + 1);
      setLoading(LESSON_CATALOGUE_STATS.loading);
    };

    window.addEventListener(
      "bioverse:catalogue-updated",
      refresh
    );

    loadLessonCatalogue()
      .then(() => {
        if (!mounted) return;

        setLoading(false);
        setError("");
        refresh();
      })
      .catch((loadError) => {
        if (!mounted) return;

        setLoading(false);
        setError(
          loadError.message ||
          "Curriculum loading failed."
        );
      });

    return () => {
      mounted = false;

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

      setDrafts(Array.isArray(saved) ? saved : []);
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
    if (generating || !lesson || lesson.isDetailed) {
      return;
    }

    setGenerationTopic(lesson);
    setGenerationState(GENERATION_STATES.PREPARING);
    setGenerationMessage(
      "Preparing your curriculum topic..."
    );
    setGenerationError("");
    setGeneratedLesson(null);
    setGenerating(true);

    try {
      const result = await generateCurriculumLesson({
        blueprint: lesson,

        onProgress: (progress) => {
          setGenerationState(progress.state);
          setGenerationMessage(progress.message);
        },
      });

      if (
        result.status === GENERATION_STATES.FAILED
      ) {
        setGenerationState(GENERATION_STATES.FAILED);
        setGenerationError(
          result.error ||
          "Lesson generation failed."
        );
        setGenerationMessage(
          "Generation unsuccessful."
        );
        return;
      }

      setGenerationState(GENERATION_STATES.COMPLETE);
      setGenerationMessage(
        "Your lesson has been generated and saved."
      );

      setGeneratedLesson(result.lesson);

      await refreshDrafts();
    } catch (generationFailure) {
      setGenerationState(GENERATION_STATES.FAILED);
      setGenerationError(
        generationFailure.message ||
        "An unexpected generation error occurred."
      );
      setGenerationMessage(
        "Generation unsuccessful."
      );
    } finally {
      setGenerating(false);
    }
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
    if (!id || deletingDraft) return;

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
          align-items:center;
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
          width:100%;
          padding:12px;
          text-align:left;
          color:inherit;
          background:white;
          border:1px solid #e1ebe5;
          border-radius:11px;
        }

        .lgm-item.topic-ready {
          cursor:pointer;
          transition:border-color .2s,transform .2s;
        }

        .lgm-item.topic-ready:hover {
          border-color:#16835d;
          transform:translateY(-1px);
        }

        .lgm-item.topic-disabled {
          opacity:.75;
          cursor:default;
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

        .lgm-action.secondary {
          color:#16835d;
          background:#eaf5ed;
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

        .lgm-modal-header h2 {
          margin:0 0 7px;
          font-size:18px;
        }

        .lgm-modal-header p {
          color:#82948a;
          font-size:10px;
          line-height:1.7;
        }

        .lgm-close {
          display:grid;
          place-items:center;
          width:34px;
          height:34px;
          flex-shrink:0;
          color:#557064;          background:#edf5ef;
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

        .lgm-content-section pre {
          overflow-x:auto;
          white-space:pre-wrap;
          color:#52695d;
          font-size:10px;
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

        .lgm-draft-card {
          display:flex;
          align-items:center;
          gap:12px;
          padding:13px;
          background:white;
          border:1px solid #e1ebe5;
          border-radius:11px;
        }

        .lgm-draft-info {
          flex:1;
          min-width:0;
        }

        .lgm-draft-info h3 {
          margin:0;
          font-size:12px;
          line-height:1.5;
        }

        .lgm-draft-info p {
          margin-top:5px;
          color:#82948a;
          font-size:10px;
          line-height:1.6;
        }

        .lgm-draft-actions {
          display:flex;
          flex-wrap:wrap;
          gap:6px;
        }

        @media(max-width:600px) {
          .lgm-item {
            align-items:flex-start;
          }

          .lgm-item-info {
            min-width:0;
          }

          .lgm-item .lgm-action {
            font-size:8px;
            padding:8px;
          }

          .lgm-draft-card {
            align-items:flex-start;
            flex-wrap:wrap;
          }

          .lgm-draft-actions {
            width:100%;
            padding-left:49px;
          }
        }
      `}</style>

      <header className="lgm-hero">
        <div className="lgm-eyebrow">
          BIOVERSE ACADEMIC CONTENT SYSTEM
        </div>

        <h1>Lesson Generation Manager</h1>

        <p>
          Select any curriculum topic to generate a complete
          academic lesson using BIOVERSE AI. Generated lessons
          are saved as drafts and undergo academic review
          before publication.
        </p>
      </header>

      <div className="lgm-stats">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <article
              className="lgm-stat"
              key={item.label}
            >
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
                .then(() => {
                  setLoading(false);
                  setCatalogueVersion((version) => version + 1);
                })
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
          Saved Lessons ({drafts.length})
        </button>

        <button
          className={`lgm-tab ${
            activeTab === "audit" ? "active" : ""
          }`}
          onClick={() => setActiveTab("audit")}
        >
          <ClipboardList size={13} />
          Overview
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
            <h2>Curriculum Topics</h2>
            <span>
              {filteredLessons.length} topics found
            </span>
          </div>

          <div className="lgm-notice">
            <Sparkles
              size={14}
              style={{
                display: "inline",
                verticalAlign: "middle",
                marginRight: 6,
              }}
            />
            Tap any topic marked "Ready to generate" to
            start AI lesson generation immediately. Existing
            detailed lessons are available for preview.
          </div>

          <div className="lgm-list">
            {visibleLessons.length > 0 ? (
              visibleLessons.map((lesson) => {
                const isDetailed = Boolean(lesson.isDetailed);

                return (
                  <button
                    type="button"
                    className={`lgm-item ${
                      isDetailed
                        ? "topic-disabled"
                        : "topic-ready"
                    }`}
                    key={lesson.id}
                    onClick={() => {
                      if (generating) return;

                      if (isDetailed) {
                        setSelectedCurriculumLesson(lesson);
                        return;
                      }

                      startGeneration(lesson);
                    }}
                    disabled={generating}
                  >
                    <div className="lgm-item-icon">
                      {isDetailed ? (
                        <CheckCircle2 size={18} />
                      ) : (
                        <Microscope size={18} />
                      )}
                    </div>

                    <div className="lgm-item-info">
                      <h3>{lesson.title}</h3>

                      <p>
                        {lesson.courseCode} · {lesson.courseTitle}
                        <br />
                        {lesson.discipline} · {lesson.academicLevel}
                        <br />
                        Module: {lesson.moduleTitle}
                      </p>

                      <div className="lgm-badges">
                        <span
                          className={`lgm-badge ${
                            isDetailed ? "complete" : ""
                          }`}
                        >
                          {isDetailed
                            ? "Detailed lesson available"
                            : "Ready to generate"}
                        </span>

                        {lesson.duration && (
                          <span className="lgm-badge">
                            {lesson.duration}
                          </span>
                        )}
                      </div>
                    </div>

                    {isDetailed ? (
                      <span className="lgm-action secondary">
                        <Eye size={12} />
                        View
                      </span>
                    ) : (
                      <span className="lgm-action">
                        <Sparkles size={12} />
                        Generate
                      </span>
                    )}
                  </button>
                );
              })
            ) : (
              <div className="lgm-empty">
                <Search size={25} />
                <p>
                  No curriculum topics match your search.
                </p>
              </div>
            )}
          </div>

          {totalPages > 1 && (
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
          )}
        </>
      )}

      {activeTab === "queue" && (
        <Suspense
          fallback={
            <div className="lgm-empty">
              <LoaderCircle size={22} />
              <p>Loading generation queue...</p>
            </div>
          }
        >
          <LessonGenerationQueue />
        </Suspense>
      )}
      {activeTab === "drafts" && (
        <section>
          <div className="lgm-section-heading">
            <h2>Saved Generated Lessons</h2>

            <button
              className="lgm-action secondary"
              onClick={refreshDrafts}
              disabled={draftsLoading}
            >
              <RefreshCw size={12} />
              Refresh
            </button>
          </div>

          <div className="lgm-notice">
            Generated lessons are saved in Supabase.
            They remain drafts or pending review until an
            authorised academic reviewer approves them.
            Only approved lessons can be published.
          </div>

          {draftsLoading && (
            <div className="lgm-empty">
              <LoaderCircle size={22} />
              <p>Loading saved lessons...</p>
            </div>
          )}

          {draftError && (
            <div className="lgm-error">
              <AlertCircle
                size={15}
                style={{
                  display: "inline",
                  marginRight: 6,
                }}
              />
              {draftError}
            </div>
          )}

          {!draftsLoading && drafts.length === 0 && !draftError && (
            <div className="lgm-empty">
              <FileText size={26} />
              <p>
                No generated lessons are available yet.
                Generate a curriculum topic to get started.
              </p>
            </div>
          )}

          <div className="lgm-list">
            {drafts.map((draft) => (
              <article
                className="lgm-draft-card"
                key={draft.id}
              >
                <div className="lgm-item-icon">
                  <BookOpen size={18} />
                </div>

                <div className="lgm-draft-info">
                  <h3>{draft.title}</h3>

                  <p>
                    {draft.courseCode} · {draft.courseTitle}
                    <br />
                    {draft.discipline} · {draft.academicLevel}
                    <br />
                    Status: {formatStatus(draft.status)}
                  </p>

                  <span className="lgm-status">
                    <Clock size={11} />
                    {formatStatus(draft.status)}
                  </span>
                </div>

                <div className="lgm-draft-actions">
                  <button
                    className="lgm-action secondary"
                    onClick={() => setSelectedDraft(draft)}
                  >
                    <Eye size={12} />
                    Preview
                  </button>

                  {draft.status === "draft" && (
                    <button
                      className="lgm-action"
                      onClick={() => removeDraft(draft.id)}
                      disabled={deletingDraft === draft.id}
                    >
                      {deletingDraft === draft.id ? (
                        <LoaderCircle size={12} />
                      ) : (
                        <Trash2 size={12} />
                      )}
                      Delete
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {activeTab === "audit" && (
        <section>
          <div className="lgm-section-heading">
            <h2>Generation Overview</h2>
          </div>

          <div className="lgm-notice">
            This overview summarises the curriculum catalogue
            and saved lesson records currently available to
            your signed-in account.
          </div>

          <div className="lgm-stats">
            <article className="lgm-stat">
              <div className="lgm-stat-icon">
                <BookOpen size={18} />
              </div>
              <div>
                <span>Total curriculum topics</span>
                <strong>{LESSON_CATALOGUE_STATS.totalLessons}</strong>
              </div>
            </article>

            <article className="lgm-stat">
              <div className="lgm-stat-icon">
                <CheckCircle2 size={18} />
              </div>
              <div>
                <span>Existing detailed lessons</span>
                <strong>{LESSON_CATALOGUE_STATS.detailedLessons}</strong>
              </div>
            </article>

            <article className="lgm-stat">
              <div className="lgm-stat-icon">
                <Sparkles size={18} />
              </div>
              <div>
                <span>Topics awaiting generation</span>
                <strong>{LESSON_CATALOGUE_STATS.blueprintLessons}</strong>
              </div>
            </article>

            <article className="lgm-stat">
              <div className="lgm-stat-icon">
                <FileText size={18} />
              </div>
              <div>
                <span>Saved lessons visible</span>
                <strong>{drafts.length}</strong>
              </div>
            </article>
          </div>

          <div className="lgm-section-heading">
            <h2>Saved Lesson Status</h2>
          </div>

          {[
            "draft",
            "pending_review",
            "approved",
            "rejected",
            "published",
          ].map((status) => (
            <div
              className="lgm-draft-card"
              key={status}
              style={{ marginBottom: 8 }}
            >
              <div className="lgm-item-icon">
                <ClipboardList size={17} />
              </div>

              <div className="lgm-draft-info">
                <h3>{formatStatus(status)}</h3>
                <p>
                  {drafts.filter(
                    (draft) => draft.status === status
                  ).length}{" "}
                  visible lesson(s)
                </p>
              </div>
            </div>
          ))}
        </section>
      )}

      {generationTopic && (
        <div className="lgm-overlay">
          <section
            className="lgm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lgm-generation-title"
          >
            <div className="lgm-modal-header">
              <div>
                <h2 id="lgm-generation-title">
                  {generatedLesson
                    ? "Lesson Generated Successfully"
                    : generationState === GENERATION_STATES.FAILED
                      ? "Generation Failed"
                      : "Generating Academic Lesson"}
                </h2>

                <p>
                  {generationTopic.title}
                  <br />
                  {generationTopic.courseCode} ·{" "}
                  {generationTopic.academicLevel}
                </p>
              </div>

              <button
                className="lgm-close"
                onClick={closeGeneration}
                disabled={generating}
                aria-label="Close generation window"
              >
                <X size={17} />
              </button>
            </div>

            {generating && (
              <div className="lgm-progress">
                {progressSteps.map((step, index) => {
                  const currentIndex = progressSteps.findIndex(
                    (item) => item.state === generationState
                  );

                  const isDone =
                    currentIndex > index ||
                    generationState === GENERATION_STATES.COMPLETE;

                  const isCurrent =
                    step.state === generationState;

                  return (
                    <div
                      className={`lgm-progress-row ${
                        isDone ? "done" : ""
                      } ${isCurrent ? "current" : ""}`}
                      key={step.state}
                    >
                      <div className="lgm-progress-icon">
                        {isDone ? (
                          <Check size={14} />
                        ) : isCurrent ? (
                          <LoaderCircle
                            size={14}
                            className="lgm-spin"
                          />
                        ) : (
                          <span>{index + 1}</span>
                        )}
                      </div>

                      {step.label}
                    </div>
                  );
                })}
              </div>
            )}

            <p
              className="lgm-notice"
              aria-live="polite"
            >
              {generationMessage}
            </p>

            {generationError && (
              <div className="lgm-error">
                <AlertTriangle
                  size={15}
                  style={{
                    display: "inline",
                    marginRight: 6,
                  }}
                />
                {generationError}
              </div>
            )}

            {generationState === GENERATION_STATES.FAILED && (
              <button
                className="lgm-action"
                onClick={() => startGeneration(generationTopic)}
                disabled={generating}
              >
                <RefreshCw size={13} />
                Try again
              </button>
            )}

            {generatedLesson && (
              <>
                <div className="lgm-notice">
                  <CheckCircle2
                    size={15}
                    style={{
                      display: "inline",
                      marginRight: 6,
                    }}
                  />
                  The lesson has been saved to Supabase.
                  It is awaiting academic review and has not
                  been published.
                </div>

                <div className="lgm-section-heading">
                  <h2>Generated Lesson Preview</h2>
                  <span>
                    {generatedLesson.status || "draft"}
                  </span>
                </div>

                <div className="lgm-content">
                  {renderLessonContent(generatedLesson)}
                </div>
              </>
            )}

            {!generating && !generatedLesson && !generationError && (
              <div className="lgm-empty">
                <p>
                  Select a curriculum topic to begin
                  generating its lesson.
                </p>
              </div>
            )}

            {!generating && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginTop: 18,
                }}
              >
                <button
                  className="lgm-action secondary"
                  onClick={closeGeneration}
                >
                  Close
                </button>
              </div>
            )}
          </section>
        </div>
      )}

      {selectedDraft && (
        <div className="lgm-overlay">
          <section
            className="lgm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lgm-draft-title"
          >
            <div className="lgm-modal-header">
              <div>
                <h2 id="lgm-draft-title">
                  {selectedDraft.title}
                </h2>

                <p>
                  {selectedDraft.courseCode} ·{" "}
                  {selectedDraft.academicLevel}
                </p>

                <span className="lgm-status">
                  {formatStatus(selectedDraft.status)}
                </span>
              </div>

              <button
                className="lgm-close"
                onClick={() => setSelectedDraft(null)}
                aria-label="Close lesson preview"
              >
                <X size={17} />
              </button>
            </div>

            <div className="lgm-content">
              {renderLessonContent(selectedDraft)}
            </div>

            <div className="lgm-notice">
              This lesson's current status is{" "}
              <strong>
                {formatStatus(selectedDraft.status)}
              </strong>
              . Only an authorised reviewer can approve
              a lesson for publication.
            </div>
          </section>
        </div>
      )}

      {selectedCurriculumLesson && (
        <div className="lgm-overlay">
          <section
            className="lgm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lgm-existing-title"
          >
            <div className="lgm-modal-header">
              <div>
                <h2 id="lgm-existing-title">
                  {selectedCurriculumLesson.title}
                </h2>

                <p>
                  {selectedCurriculumLesson.courseCode} ·{" "}
                  {selectedCurriculumLesson.academicLevel}
                </p>
              </div>

              <button
                className="lgm-close"
                onClick={() => setSelectedCurriculumLesson(null)}
                aria-label="Close lesson preview"
              >
                <X size={17} />
              </button>
            </div>

            <div className="lgm-content">
              {renderLessonContent(selectedCurriculumLesson)}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}