import React, {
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
  Eye,
  FileText,
  Trash2,
  X,
  ClipboardList,
  AlertTriangle,
  Microscope,
  ListChecks,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
} from "lucide-react";

import {
  lessonCatalogue,
  LESSON_CATALOGUE_STATS,
} from "../data/lessonCatalogue.js";

import {
  prepareLessonGeneration,
  getLessonDrafts,
  deleteLessonDraft,
} from "../data/lessonGenerationService.js";

const LessonGenerationQueue = lazy(
  () => import("./LessonGenerationQueue.jsx")
);

const PAGE_SIZE = 20;

const normalize = (value = "") =>
  String(value ?? "").trim().toLowerCase();

export default function LessonGenerationManager() {
  const [activeTab, setActiveTab] = useState("curriculum");
  const [search, setSearch] = useState("");
  const [discipline, setDiscipline] = useState("All Disciplines");
  const [level, setLevel] = useState("All Levels");
  const [course, setCourse] = useState("All Courses");
  const [page, setPage] = useState(1);

  const [selectedLesson, setSelectedLesson] = useState(null);
  const [promptPreview, setPromptPreview] = useState("");

  const [drafts, setDrafts] = useState(() =>
    getLessonDrafts()
  );

  const refreshDrafts = () => {
    setDrafts(getLessonDrafts());
  };

  const resetPage = () => setPage(1);

  const disciplines = useMemo(
    () => [
      "All Disciplines",
      ...new Set(
        lessonCatalogue.map(item => item.discipline).filter(Boolean)
      ),
    ],
    []
  );

  const levels = useMemo(
    () => [
      "All Levels",
      ...new Set(
        lessonCatalogue.map(item => item.academicLevel).filter(Boolean)
      ),
    ],
    []
  );

  const courses = useMemo(
    () => [
      "All Courses",
      ...new Set(
        lessonCatalogue.map(item => item.courseCode).filter(Boolean)
      ),
    ],
    []
  );

  const filteredLessons = useMemo(() => {
    const term = normalize(search);

    return lessonCatalogue.filter(lesson => {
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
  }, [search, discipline, level, course]);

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

  const inspectLesson = lesson => {
    try {
      const prepared = prepareLessonGeneration(lesson);

      setPromptPreview(prepared.prompt);
      setSelectedLesson(lesson);
    } catch (error) {
      window.alert(error.message);
    }
  };

  const removeDraft = id => {
    if (!window.confirm("Delete this lesson draft?")) return;

    try {
      deleteLessonDraft(id);
      refreshDrafts();
    } catch (error) {
      window.alert(error.message);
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
      label: "Blueprints awaiting generation",
      value: LESSON_CATALOGUE_STATS.blueprintLessons,
      icon: Sparkles,
    },
  ];

  return (
    <div className="lesson-generation-manager">
      <style>{`
        .lesson-generation-manager {
          color: #173b32;
          padding: 8px 0 40px;
        }

        .lgm-hero {
          padding: 24px;
          margin-bottom: 18px;
          color: white;
          background: linear-gradient(135deg,#105c43,#16835d);
          border-radius: 16px;
        }

        .lgm-hero h1 {
          margin: 12px 0;
          font-size: clamp(22px,4vw,30px);
        }

        .lgm-hero p {
          font-size: 12px;
          line-height: 1.8;
        }

        .lgm-eyebrow {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.3px;
        }

        .lgm-stats {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 10px;
          margin-bottom: 20px;
        }

        .lgm-stat {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 13px;
          background: white;
          border: 1px solid #e1ebe5;
          border-radius: 12px;
        }

        .lgm-stat-icon {
          display: grid;
          place-items: center;
          width: 36px;
          height: 36px;
          flex-shrink: 0;
          color: #16835d;
          background: #eaf5ed;
          border-radius: 9px;
        }

        .lgm-stat span {
          display: block;
          color: #82948a;
          font-size: 10px;
        }

        .lgm-stat strong {
          display: block;
          margin-top: 4px;
          font-size: 18px;
        }

        .lgm-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-bottom: 18px;
        }

        .lgm-tab {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 10px 12px;
          color: #71867a;
          background: white;
          border: 1px solid #e1ebe5;
          border-radius: 9px;
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
        }

        .lgm-tab.active {
          color: white;
          background: #16835d;
          border-color: #16835d;
        }

        .lgm-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-bottom: 18px;
        }

        .lgm-search {
          display: flex;
          align-items: center;
          gap: 8px;
          flex: 1;
          min-width: 180px;
          padding: 11px;
          background: white;
          border: 1px solid #dce8e1;
          border-radius: 9px;
        }

        .lgm-search input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          font-size: 11px;
        }

        .lgm-filters select {
          max-width: 100%;
          padding: 10px;
          background: white;
          border: 1px solid #dce8e1;
          border-radius: 9px;
          font-size: 10px;
        }

        .lgm-section-heading {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          margin: 20px 0 12px;
        }

        .lgm-section-heading h2 {
          font-size: 16px;
        }

        .lgm-section-heading span {
          color: #82948a;
          font-size: 10px;
        }

        .lgm-list {
          display: grid;
          gap: 10px;
        }

        .lgm-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px;
          background: white;
          border: 1px solid #e1ebe5;
          border-radius: 12px;
        }

        .lgm-item-icon {
          display: grid;
          place-items: center;
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          color: #16835d;
          background: #eaf5ed;
          border-radius: 10px;
        }

        .lgm-item-info {
          flex: 1;
          min-width: 0;
        }

        .lgm-item-info h3 {
          font-size: 12px;
          line-height: 1.5;
        }

        .lgm-item-info p {
          margin-top: 4px;
          color: #82948a;
          font-size: 10px;
          line-height: 1.6;
        }

        .lgm-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
          margin-top: 7px;
        }

        .lgm-badge {
          padding: 5px 7px;
          color: #557064;
          background: #f0f6f2;
          border-radius: 20px;
          font-size: 9px;
        }

        .lgm-badge.complete {
          color: #16835d;
          background: #e7f5ec;
        }

        .lgm-action {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 9px 10px;
          color: white;
          background: #16835d;
          border: none;
          border-radius: 8px;
          font-size: 10px;
          cursor: pointer;
          flex-shrink: 0;
        }

        .lgm-pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 15px;
          padding: 18px 0;
        }

        .lgm-pagination button {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 9px 12px;
          color: #16835d;
          background: white;
          border: 1px solid #dce8e1;
          border-radius: 8px;
          font-size: 10px;
          cursor: pointer;
        }

        .lgm-pagination button:disabled {
          opacity: .35;
          cursor: not-allowed;
        }

        .lgm-empty {
          padding: 35px 15px;
          text-align: center;
          color: #82948a;
          background: white;
          border: 1px dashed #d2e1d7;
          border-radius: 12px;
        }

        @media(max-width:600px) {
          .lgm-item {
            align-items: flex-start;
            flex-wrap: wrap;
          }

          .lgm-item-info {
            min-width: calc(100% - 55px);
          }

          .lgm-action {
            margin-left: 52px;
          }
        }
      `}</style>

      <header className="lgm-hero">
        <div className="lgm-eyebrow">
          BIOVERSE ACADEMIC CONTENT SYSTEM
        </div>

        <h1>Lesson Generation Manager</h1>

        <p>
          Manage approved curriculum topics, prepare
          scientific lessons and monitor generated drafts.
          All topics follow their official academic curriculum.
        </p>
      </header>

      <div className="lgm-stats">
        {stats.map(item => {
          const Icon = item.icon;

          return (
            <article className="lgm-stat" key={item.label}>
              <div className="lgm-stat-icon">
                <Icon size={19} />
              </div>
              <div>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            </article>
          );
        })}
      </div>

      <nav className="lgm-tabs">
        <button
          className={`lgm-tab ${activeTab === "curriculum" ? "active" : ""}`}
          onClick={() => setActiveTab("curriculum")}
        >
          <BookOpen size={14} /> Curriculum
        </button>

        <button
          className={`lgm-tab ${activeTab === "queue" ? "active" : ""}`}
          onClick={() => setActiveTab("queue")}
        >
          <ListChecks size={14} /> Generation Queue
        </button>

        <button
          className={`lgm-tab ${activeTab === "drafts" ? "active" : ""}`}
          onClick={() => {
            refreshDrafts();
            setActiveTab("drafts");
          }}
        >
          <FileText size={14} /> Drafts ({drafts.length})
        </button>

        <button
          className={`lgm-tab ${activeTab === "audit" ? "active" : ""}`}
          onClick={() => setActiveTab("audit")}
        >
          <ClipboardList size={14} /> Audit
        </button>
      </nav>

      {activeTab === "curriculum" && (
        <>
          <div className="lgm-filters">
            <label className="lgm-search">
              <Search size={16} />
              <input
                value={search}
                onChange={event => {
                  setSearch(event.target.value);
                  resetPage();
                }}
                placeholder="Search curriculum..."
              />
            </label>

            <select
              value={discipline}
              onChange={event => {
                setDiscipline(event.target.value);
                resetPage();
              }}
            >
              {disciplines.map(item => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <select
              value={level}
              onChange={event => {
                setLevel(event.target.value);
                resetPage();
              }}
            >
              {levels.map(item => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <select
              value={course}
              onChange={event => {
                setCourse(event.target.value);
                resetPage();
              }}
            >
              {courses.map(item => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="lgm-section-heading">
            <h2>Approved curriculum topics</h2>
            <span>{filteredLessons.length} topics</span>
          </div>

          <div className="lgm-list">
            {visibleLessons.map(lesson => (
              <article className="lgm-item" key={lesson.id}>
                <div className="lgm-item-icon">
                  <Microscope size={19} />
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

                    <span className={`lgm-badge ${lesson.isDetailed ? "complete" : ""}`}>
                      {lesson.isDetailed ? "Detailed lesson" : "Blueprint"}
                    </span>
                  </div>
                </div>

                <button
                  className="lgm-action"
                  onClick={() => inspectLesson(lesson)}
                >
                  <Eye size={13} /> Inspect
                </button>
              </article>
            ))}

            {visibleLessons.length === 0 && (
              <div className="lgm-empty">
                No matching curriculum topics found.
              </div>
            )}
          </div>

          <div className="lgm-pagination">
            <button
              disabled={currentPage <= 1}
              onClick={() => setPage(p => Math.max(1, p - 1))}
            >
              <ChevronLeft size={14} /> Previous
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            >
              Next <ChevronRight size={14} />
            </button>
          </div>
        </>
      )}
      {activeTab === "queue" && (
        <Suspense
          fallback={
            <div className="lgm-empty">
              <LoaderCircle size={24} />
              <p>Loading generation queue...</p>
            </div>
          }
        >
          <LessonGenerationQueue />
        </Suspense>
      )}

      {activeTab === "drafts" && (
        <div>
          <div className="lgm-section-heading">
            <h2>Saved lesson drafts</h2>
            <span>{drafts.length} saved</span>
          </div>

          {drafts.length > 0 ? (
            <div className="lgm-list">
              {drafts.map(draft => (
                <article className="lgm-item" key={draft.id}>
                  <div className="lgm-item-icon">
                    <FileText size={19} />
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
                    onClick={() => removeDraft(draft.id)}
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="lgm-empty">
              <FileText size={27} />
              <p>No generated lesson drafts saved yet.</p>
            </div>
          )}
        </div>
      )}

      {activeTab === "audit" && (
        <div className="lgm-empty">
          <ClipboardList size={28} />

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
            <AlertTriangle size={16} />
            <p>
              This is a coverage overview, not a complete
              curriculum validation report.
            </p>
          </div>
        </div>
      )}

      {selectedLesson && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1100,
            display: "grid",
            placeItems: "center",
            padding: 14,
            background: "rgba(10,30,22,.65)",
          }}
          onClick={() => setSelectedLesson(null)}
        >
          <div
            style={{
              position: "relative",
              width: "min(100%,760px)",
              maxHeight: "90vh",
              overflowY: "auto",
              padding: 23,
              background: "white",
              borderRadius: 16,
              color: "#173b32",
            }}
            onClick={event => event.stopPropagation()}
          >
            <button
              onClick={() => setSelectedLesson(null)}
              style={{
                position: "absolute",
                top: 14,
                right: 14,
                border: 0,
                background: "#edf5ef",
                borderRadius: "50%",
                width: 34,
                height: 34,
              }}
            >
              <X size={17} />
            </button>

            <div className="lgm-eyebrow">
              CURRICULUM BLUEPRINT INSPECTION
            </div>

            <h2 style={{ margin: "14px 40px 10px 0" }}>
              {selectedLesson.title}
            </h2>

            <p>
              {selectedLesson.courseCode} · {selectedLesson.courseTitle}
            </p>

            <p>
              Discipline: {selectedLesson.discipline}
              <br />
              Academic level: {selectedLesson.academicLevel}
              <br />
              Module: {selectedLesson.moduleTitle}
            </p>

            <div
              style={{
                padding: 12,
                marginTop: 15,
                color: "#85652b",
                background: "#fff8e8",
                borderRadius: 9,
                fontSize: 11,
                lineHeight: 1.6,
              }}
            >
              This is a curriculum-based generation prompt.
              Actual AI generation still requires a connected
              AI provider.
            </div>

            <pre
              style={{
                maxHeight: 330,
                overflow: "auto",
                padding: 14,
                marginTop: 15,
                color: "#557064",
                background: "#f5faf6",
                borderRadius: 9,
                fontSize: 10,
                lineHeight: 1.7,
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
              }}
            >
              {promptPreview}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}