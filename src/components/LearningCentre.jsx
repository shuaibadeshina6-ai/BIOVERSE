import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  BookOpen,
  Search,
  GraduationCap,
  Clock,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Circle,
  PlayCircle,
  BookMarked,
  Target,
  X,
  Layers,
  FileText,
  Sparkles,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

import {
  lessonCatalogue,
  LESSON_CATALOGUE_STATS,
  loadLessonCatalogue,
} from "../data/lessonCatalogue.js";

const normalize = (value = "") =>
  String(value ?? "").trim().toLowerCase();

const getLessonKey = (lesson) =>
  lesson.id || `${lesson.courseCode}-${lesson.title}`;

const getObjectives = (lesson) =>
  Array.isArray(lesson.learningObjectives)
    ? lesson.learningObjectives
    : [];

const getDuration = (lesson) => {
  const duration = lesson.duration;

  if (typeof duration === "number") {
    return `${duration} minutes`;
  }

  return duration || "30–45 minutes";
};

const buildCourseGroups = () => {
  const groups = new Map();

  lessonCatalogue.forEach((lesson) => {
    if (!lesson.courseCode) return;

    if (!groups.has(lesson.courseCode)) {
      groups.set(lesson.courseCode, {
        id: lesson.courseCode,
        courseCode: lesson.courseCode,
        title: lesson.courseTitle || lesson.courseCode,
        discipline: lesson.discipline || "Life Sciences",
        level: lesson.academicLevel || "Unspecified",
        description:
          lesson.courseDescription ||
          `Explore the curriculum of ${lesson.courseTitle || lesson.courseCode}.`,
        lessons: [],
      });
    }

    groups.get(lesson.courseCode).lessons.push(lesson);
  });

  return Array.from(groups.values());
};

const getSectionContent = (lesson) => {
  const sections = [];

  const add = (heading, items, formatter) => {
    if (!Array.isArray(items) || !items.length) return;

    sections.push({
      heading,
      items: items.map(formatter),
    });
  };

  add("Detailed Explanation", lesson.detailedExplanation, (item) => ({
    heading: item.heading || item.title || "Explanation",
    text: item.content || item.explanation || item.text || "",
  }));

  add("Scientific Mechanisms", lesson.scientificMechanisms, (item) => ({
    heading: item.heading || "Scientific Mechanism",
    text: item.explanation || item.content || item.text || "",
  }));

  add("Equations and Formulas", lesson.equationsAndFormulas, (item) => ({
    heading: item.name || "Formula",
    text: [
      item.formula,
      item.example,
      item.explanation,
    ].filter(Boolean).join("\n"),
  }));

  add("Scientific Examples", lesson.scientificExamples, (item) => ({
    heading: item.example || item.title || "Example",
    text: item.explanation || item.description || "",
  }));

  add("Real-World Applications", lesson.realWorldApplications, (item) => ({
    heading: "Application",
    text: typeof item === "string"
      ? item
      : item.description || item.text || "",
  }));

  add("Diagrams and Illustrations", lesson.diagramsAndIllustrations, (item) => ({
    heading: item.title || "Illustration",
    text: item.description || item.explanation || "",
  }));

  add("Common Misconceptions", lesson.commonMisconceptions, (item) => ({
    heading: item.misconception || "Misconception",
    text: item.correction || item.explanation || "",
  }));

  add("Revision Questions", lesson.revisionQuestions, (item) => ({
    heading: item.question || "Revision Question",
    text: item.answer || "",
  }));

  add("Lesson Summary", lesson.lessonSummary, (item) => ({
    heading: "Key Point",
    text: typeof item === "string"
      ? item
      : item.text || item.content || "",
  }));

  add("References", lesson.references, (item) => ({
    heading: "Reference",
    text: typeof item === "string"
      ? item
      : item.title || item.reference || item.text || "",
  }));

  return sections;
};

export default function LearningCentre() {
  const [catalogueVersion, setCatalogueVersion] = useState(0);
  const [loading, setLoading] = useState(
    !LESSON_CATALOGUE_STATS.complete
  );
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedDiscipline, setSelectedDiscipline] =
    useState("All Disciplines");
  const [selectedLevel, setSelectedLevel] =
    useState("All Levels");

  const [activePath, setActivePath] = useState(null);
  const [activeLesson, setActiveLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([]);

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
          loadError.message || "Unable to load the curriculum."
        );
      });

    return () => {
      window.removeEventListener(
        "bioverse:catalogue-updated",
        refresh
      );
    };
  }, []);

  const learningPaths = useMemo(
    () => buildCourseGroups(),
    [catalogueVersion]
  );

  const disciplines = useMemo(
    () => [
      "All Disciplines",
      ...new Set(
        learningPaths.map((path) => path.discipline)
      ),
    ],
    [learningPaths]
  );

  const levels = useMemo(
    () => [
      "All Levels",
      ...new Set(
        learningPaths.map((path) => path.level)
      ),
    ],
    [learningPaths]
  );

  const filteredPaths = useMemo(() => {
    const term = normalize(search);

    return learningPaths.filter((path) => {
      const matchesDiscipline =
        selectedDiscipline === "All Disciplines" ||
        path.discipline === selectedDiscipline;

      const matchesLevel =
        selectedLevel === "All Levels" ||
        path.level === selectedLevel;

      const matchesSearch =
        !term ||
        normalize(path.title).includes(term) ||
        normalize(path.courseCode).includes(term) ||
        normalize(path.discipline).includes(term) ||
        normalize(path.description).includes(term) ||
        path.lessons.some((lesson) =>
          normalize(lesson.title).includes(term)
        );

      return (
        matchesDiscipline &&
        matchesLevel &&
        matchesSearch
      );
    });
  }, [
    learningPaths,
    search,
    selectedDiscipline,
    selectedLevel,
  ]);

  const getProgress = (path) => {
    if (!path.lessons.length) return 0;

    const completed = path.lessons.filter((lesson) =>
      completedLessons.includes(getLessonKey(lesson))
    ).length;

    return Math.round(
      (completed / path.lessons.length) * 100
    );
  };

  const toggleComplete = (lesson) => {
    const key = getLessonKey(lesson);

    setCompletedLessons((previous) =>
      previous.includes(key)
        ? previous.filter((item) => item !== key)
        : [...previous, key]
    );
  };

  const openPath = (path) => {
    setActivePath(path);
    setActiveLesson(0);
  };

  const currentLesson =
    activePath?.lessons?.[activeLesson] || null;

  const isDetailed = Boolean(currentLesson?.isDetailed);

  const lessonSections = currentLesson
    ? getSectionContent(currentLesson)
    : [];

  if (loading && lessonCatalogue.length === 0) {
    return (
      <section className="learning-centre">
        <div className="lc-loading">
          <LoaderCircle size={34} className="lc-spinner" />
          <h2>Preparing the Learning Centre</h2>
          <p>
            Loading curriculum disciplines and lesson topics.
            Please wait a moment.
          </p>
          <strong>
            {LESSON_CATALOGUE_STATS.loadedDisciplines} of{" "}
            {LESSON_CATALOGUE_STATS.totalDisciplines} disciplines loaded
          </strong>
        </div>
        <style>{`
          .lc-loading {
            min-height: 320px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            padding: 25px;
            color: #557064;
            background: #f5faf6;
            border-radius: 16px;
          }
          .lc-loading h2 { margin: 15px 0 8px; color: #173b32; }
          .lc-loading p { line-height: 1.7; font-size: 13px; }
          .lc-loading strong { margin-top: 15px; color: #16835d; }
          .lc-spinner { animation: lc-spin 1.2s linear infinite; color: #16835d; }
          @keyframes lc-spin { to { transform: rotate(360deg); } }
        `}</style>

        {error && (
          <button onClick={() => window.location.reload()}>
            <RefreshCw size={15} /> Retry
          </button>
        )}
      </section>
    );
  }

  return (
    <section className="learning-centre">
      <style>{`
        .learning-centre { color:#173b32; padding-bottom:40px; }
        .lc-hero { padding:26px; border-radius:18px; background:linear-gradient(120deg,#e7f5ec,#f5faf6); border:1px solid #d9ecdf; margin-bottom:22px; }
        .lc-eyebrow { color:#16835d; font-size:10px; font-weight:800; letter-spacing:1.3px; }
        .lc-hero h1 { font-size:clamp(25px,4vw,35px); margin:12px 0; }
        .lc-hero p { color:#647b6e; line-height:1.7; margin:0; }
        .lc-stats { display:flex; gap:17px; flex-wrap:wrap; margin-top:20px; }
        .lc-stat { display:flex; align-items:center; gap:7px; color:#16835d; font-size:11px; font-weight:700; }
        .lc-toolbar { display:flex; gap:10px; flex-wrap:wrap; margin-bottom:20px; }
        .lc-search { flex:1; min-width:190px; display:flex; align-items:center; gap:9px; background:white; border:1px solid #dce8e1; border-radius:10px; padding:11px 13px; }
        .lc-search input { width:100%; border:0; outline:0; background:transparent; color:#173b32; }
        .lc-select { min-width:140px; max-width:100%; border:1px solid #dce8e1; border-radius:10px; padding:11px; background:white; color:#48665a; }
        .lc-heading { display:flex; justify-content:space-between; gap:10px; margin:22px 0 14px; }
        .lc-heading h2 { font-size:17px; margin:0; }
        .lc-heading span { font-size:11px; color:#82948a; }
        .lc-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); gap:14px; }
        .lc-card { background:white; border:1px solid #e1ebe5; border-radius:15px; padding:18px; }
        .lc-card-icon { width:42px; height:42px; display:grid; place-items:center; border-radius:11px; background:#e9f5ed; color:#16835d; }
        .lc-card h3 { font-size:15px; margin:14px 0 7px; }
        .lc-card p { color:#74877d; font-size:11px; line-height:1.7; min-height:38px; }
        .lc-tags { display:flex; flex-wrap:wrap; gap:6px; margin:13px 0; }
        .lc-tag { padding:5px 8px; background:#f0f6f2; color:#557467; border-radius:18px; font-size:9px; font-weight:700; }
        .lc-progress-track { height:6px; background:#edf3ef; border-radius:10px; overflow:hidden; margin:12px 0 6px; }
        .lc-progress-fill { height:100%; background:#1b9668; }
        .lc-progress-label { display:flex; justify-content:space-between; color:#82948a; font-size:9px; }
        .lc-open { width:100%; display:flex; justify-content:center; align-items:center; gap:7px; border:0; border-radius:9px; background:#16835d; color:white; padding:11px; margin-top:15px; font-size:11px; font-weight:800; cursor:pointer; }
        .lc-empty { padding:35px 15px; text-align:center; border:1px dashed #d2e1d7; border-radius:14px; color:#82948a; }
        .lc-overlay { position:fixed; inset:0; z-index:1000; background:rgba(10,30,22,.6); display:grid; place-items:center; padding:12px; }
        .lc-panel { width:min(100%,850px); max-height:90vh; overflow-y:auto; background:white; border-radius:17px; padding:22px; position:relative; }
        .lc-close { position:absolute; top:14px; right:14px; border:0; background:#edf5ef; width:34px; height:34px; border-radius:50%; cursor:pointer; }
        .lc-panel h2 { font-size:21px; margin:12px 40px 8px 0; }
        .lc-panel-intro { color:#74877d; font-size:12px; line-height:1.7; }
        .lc-lesson-layout { display:grid; grid-template-columns:220px minmax(0,1fr); gap:18px; margin-top:20px; }
        .lc-lesson-list { border-right:1px solid #edf2ee; padding-right:10px; max-height:60vh; overflow:auto; }
        .lc-lesson-item { display:flex; gap:8px; align-items:flex-start; width:100%; text-align:left; padding:10px 8px; border:0; background:transparent; border-radius:8px; color:#60786c; font-size:10px; line-height:1.5; cursor:pointer; }
        .lc-lesson-item.active { background:#eaf5ed; color:#16835d; font-weight:800; }
        .lc-lesson-content h3 { font-size:18px; margin:10px 0 14px; }
        .lc-content-block { margin-bottom:17px; }
        .lc-content-block h4 { font-size:12px; margin:0 0 7px; color:#16835d; }
        .lc-content-block p { color:#60786c; font-size:12px; line-height:1.8; white-space:pre-line; }
        .lc-objectives,.lc-blueprint { background:#f2f8f4; border-radius:11px; padding:14px; margin:16px 0; }
        .lc-objective { display:flex; gap:8px; margin:8px 0; color:#557064; font-size:11px; }
        .lc-blueprint { border:1px dashed #c8dfd0; }
        .lc-actions { display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-top:22px; padding-top:15px; border-top:1px solid #edf2ee; }
        .lc-action { display:flex; align-items:center; gap:6px; border:1px solid #dce8e1; border-radius:8px; padding:9px 11px; background:white; color:#557064; font-size:10px; cursor:pointer; }
        .lc-action.primary { background:#16835d; color:white; border-color:#16835d; }
        .lc-action:disabled { opacity:.4; }
        @media(max-width:650px) { .lc-grid { grid-template-columns:1fr; } .lc-lesson-layout { grid-template-columns:1fr; } .lc-lesson-list { display:flex; overflow-x:auto; border:0; border-bottom:1px solid #edf2ee; padding:0 0 10px; max-height:none; } .lc-lesson-item { min-width:145px; } }
      `}</style>

      <div className="lc-hero">
        <div className="lc-eyebrow">BIOVERSE ACADEMIC LEARNING SYSTEM</div>
        <h1>Learning Centre</h1>
        <p>
          Explore structured university-level courses across
          the Life Sciences. Study curriculum-based lessons
          and track your learning progress.
        </p>

        <div className="lc-stats">
          <span className="lc-stat"><BookOpen size={15} />{LESSON_CATALOGUE_STATS.totalCourses} Courses</span>
          <span className="lc-stat"><Layers size={15} />{LESSON_CATALOGUE_STATS.totalLessons} Lessons</span>
          <span className="lc-stat"><GraduationCap size={15} />{disciplines.length - 1} Disciplines</span>
          <span className="lc-stat"><Target size={15} />{completedLessons.length} Completed</span>
        </div>
      </div>

      <div className="lc-toolbar">
        <label className="lc-search">
          <Search size={17} />
          <input
            type="search"
            placeholder="Search courses, topics or course codes..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <select
          className="lc-select"
          value={selectedDiscipline}
          onChange={(event) => setSelectedDiscipline(event.target.value)}
        >
          {disciplines.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <select
          className="lc-select"
          value={selectedLevel}
          onChange={(event) => setSelectedLevel(event.target.value)}
        >
          {levels.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="lc-heading">
        <h2>Available Courses</h2>
        <span>{filteredPaths.length} courses available</span>
      </div>

      {filteredPaths.length ? (
        <div className="lc-grid">
          {filteredPaths.map((path) => {
            const progress = getProgress(path);
            const detailedCount = path.lessons.filter(
              (lesson) => lesson.isDetailed
            ).length;

            return (
              <article className="lc-card" key={path.id}>
                <div className="lc-card-icon">
                  <BookMarked size={21} />
                </div>

                <div className="lc-tags">
                  <span className="lc-tag">{path.courseCode}</span>
                  <span className="lc-tag">{path.level}</span>
                  <span className="lc-tag">{path.discipline}</span>
                </div>

                <h3>{path.title}</h3>
                <p>{path.description}</p>

                <div className="lc-stat">
                  <Sparkles size={13} />
                  {detailedCount} detailed lessons
                </div>

                <div className="lc-progress-track">
                  <div
                    className="lc-progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="lc-progress-label">
                  <span>{progress}% completed</span>
                  <span>{path.lessons.length} lessons</span>
                </div>

                <button
                  className="lc-open"
                  onClick={() => openPath(path)}
                >
                  <PlayCircle size={15} />
                  Explore Course
                  <ChevronRight size={14} />
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="lc-empty">
          <Search size={28} />
          <h3>No courses found</h3>
          <p>Try changing your search or academic filters.</p>
        </div>
      )}

      {activePath && (
        <div
          className="lc-overlay"
          onClick={() => setActivePath(null)}
        >
          <div
            className="lc-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="lc-close"
              onClick={() => setActivePath(null)}
            >
              <X size={18} />
            </button>

            <div className="lc-eyebrow">
              {activePath.courseCode} · {activePath.level}
            </div>

            <h2>{activePath.title}</h2>
            <p className="lc-panel-intro">
              {activePath.description}
            </p>

            <div className="lc-lesson-layout">
              <aside className="lc-lesson-list">
                {activePath.lessons.map((lesson, index) => (
                  <button
                    key={getLessonKey(lesson)}
                    className={`lc-lesson-item ${
                      activeLesson === index ? "active" : ""
                    }`}
                    onClick={() => setActiveLesson(index)}
                  >
                    {completedLessons.includes(getLessonKey(lesson))
                      ? <CheckCircle2 size={14} />
                      : <Circle size={14} />}

                    <span>
                      {index + 1}. {lesson.title}
                    </span>
                  </button>
                ))}
              </aside>

              <div className="lc-lesson-content">
                {currentLesson && (
                  <>
                    <div className="lc-eyebrow">
                      LESSON {activeLesson + 1} OF {activePath.lessons.length}
                    </div>

                    <h3>{currentLesson.title}</h3>

                    <div className="lc-stat">
                      <Clock size={13} />
                      {getDuration(currentLesson)}
                    </div>

                    {getObjectives(currentLesson).length > 0 && (
                      <div className="lc-objectives">
                        <h4>Learning Objectives</h4>

                        {getObjectives(currentLesson).map(
                          (objective, index) => (
                            <div className="lc-objective" key={index}>
                              <CheckCircle2 size={14} />
                              <span>{objective}</span>
                            </div>
                          )
                        )}
                      </div>
                    )}

                    {isDetailed ? (
                      lessonSections.map((section, index) => (
                        <section key={index}>
                          <h3>{section.heading}</h3>

                          {section.items.map((item, itemIndex) => (
                            <div
                              className="lc-content-block"
                              key={itemIndex}
                            >
                              <h4>{item.heading}</h4>
                              <p>{item.text}</p>
                            </div>
                          ))}
                        </section>
                      ))
                    ) : (
                      <div className="lc-blueprint">
                        <FileText size={22} />
                        <h4>Lesson Blueprint</h4>
                        <p>
                          This topic is part of the BIOVERSE curriculum.
                          Its lesson structure has been prepared, but the
                          full teaching content has not yet been generated.
                        </p>

                        {currentLesson.description && (
                          <p>
                            <strong>Curriculum description:</strong>
                            <br />
                            {currentLesson.description}
                          </p>
                        )}

                        <span className="lc-stat">
                          <Sparkles size={13} />
                          Awaiting full lesson generation
                        </span>
                      </div>
                    )}

                    <div className="lc-actions">
                      <button
                        className="lc-action"
                        disabled={activeLesson === 0}
                        onClick={() =>
                          setActiveLesson((value) => value - 1)
                        }
                      >
                        <ChevronLeft size={14} />
                        Previous
                      </button>

                      {isDetailed && (
                        <button
                          className="lc-action primary"
                          onClick={() => toggleComplete(currentLesson)}
                        >
                          <CheckCircle2 size={14} />
                          {completedLessons.includes(
                            getLessonKey(currentLesson)
                          )
                            ? "Mark incomplete"
                            : "Mark completed"}
                        </button>
                      )}

                      <button
                        className="lc-action"
                        disabled={
                          activeLesson === activePath.lessons.length - 1
                        }
                        onClick={() =>
                          setActiveLesson((value) => value + 1)
                        }
                      >
                        Next
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}