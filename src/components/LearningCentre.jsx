import React, { useMemo, useState } from "react";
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
} from "lucide-react";

import {
  lessonCatalogue,
  LESSON_CATALOGUE_STATS,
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

const getCourseGroups = () => {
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

const learningPaths = getCourseGroups();

const getSectionContent = (lesson) => {
  const sections = [];

  const add = (heading, items, formatter) => {
    if (!Array.isArray(items) || items.length === 0) return;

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
  const [search, setSearch] = useState("");
  const [selectedDiscipline, setSelectedDiscipline] =
    useState("All Disciplines");
  const [selectedLevel, setSelectedLevel] =
    useState("All Levels");
  const [activePath, setActivePath] = useState(null);
  const [activeLesson, setActiveLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([]);

  const disciplines = useMemo(
    () => [
      "All Disciplines",
      ...new Set(learningPaths.map((path) => path.discipline)),
    ],
    []
  );

  const levels = useMemo(
    () => [
      "All Levels",
      ...new Set(learningPaths.map((path) => path.level)),
    ],
    []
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

      return matchesDiscipline && matchesLevel && matchesSearch;
    });
  }, [search, selectedDiscipline, selectedLevel]);

  const getProgress = (path) => {
    if (!path.lessons.length) return 0;

    const completed = path.lessons.filter((lesson) =>
      completedLessons.includes(getLessonKey(lesson))
    ).length;

    return Math.round((completed / path.lessons.length) * 100);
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

  const closePath = () => setActivePath(null);

  const currentLesson =
    activePath?.lessons?.[activeLesson] || null;

  const isDetailed = Boolean(currentLesson?.isDetailed);

  const lessonSections = currentLesson
    ? getSectionContent(currentLesson)
    : [];
  return (
    <section className="learning-centre">
      <style>{`
        .learning-centre {
          color: #173b32;
          padding-bottom: 40px;
        }

        .lc-hero {
          padding: 30px;
          border-radius: 20px;
          background: linear-gradient(120deg, #e7f5ec, #f5faf6);
          border: 1px solid #d9ecdf;
          margin-bottom: 25px;
        }

        .lc-eyebrow {
          color: #16835d;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .lc-hero h1 {
          font-size: clamp(27px, 4vw, 37px);
          margin: 12px 0;
        }

        .lc-hero p {
          color: #647b6e;
          line-height: 1.7;
          max-width: 650px;
          margin: 0;
        }

        .lc-stats {
          display: flex;
          gap: 22px;
          flex-wrap: wrap;
          margin-top: 22px;
        }

        .lc-stat {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #16835d;
          font-size: 12px;
          font-weight: 700;
        }

        .lc-toolbar {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 25px;
        }

        .lc-search {
          flex: 1;
          min-width: 200px;
          display: flex;
          align-items: center;
          gap: 10px;
          background: white;
          border: 1px solid #dce8e1;
          border-radius: 12px;
          padding: 12px 15px;
        }

        .lc-search input {
          width: 100%;
          border: none;
          outline: none;
          background: transparent;
          color: #173b32;
          font: inherit;
        }

        .lc-select {
          min-width: 145px;
          max-width: 100%;
          border: 1px solid #dce8e1;
          border-radius: 12px;
          padding: 12px;
          background: white;
          color: #48665a;
        }

        .lc-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin: 25px 0 16px;
        }

        .lc-heading h2 {
          font-size: 18px;
          margin: 0;
        }

        .lc-heading span {
          font-size: 12px;
          color: #82948a;
        }

        .lc-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(245px, 1fr));
          gap: 17px;
        }

        .lc-card {
          background: white;
          border: 1px solid #e1ebe5;
          border-radius: 17px;
          padding: 21px;
          transition: .2s ease;
        }

        .lc-card:hover {
          transform: translateY(-3px);
          border-color: #9bcdb0;
          box-shadow: 0 12px 25px rgba(20, 90, 60, .07);
        }

        .lc-card-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: #e9f5ed;
          color: #16835d;
        }

        .lc-card h3 {
          font-size: 16px;
          margin: 17px 0 8px;
        }

        .lc-card p {
          color: #74877d;
          font-size: 12px;
          line-height: 1.7;
          min-height: 55px;
        }

        .lc-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin: 15px 0;
        }

        .lc-tag {
          padding: 6px 9px;
          background: #f0f6f2;
          color: #557467;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 700;
        }

        .lc-status {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 10px;
          font-weight: 800;
          color: #16835d;
        }

        .lc-progress-track {
          height: 6px;
          background: #edf3ef;
          border-radius: 10px;
          overflow: hidden;
          margin: 12px 0 7px;
        }

        .lc-progress-fill {
          height: 100%;
          background: #1b9668;
          border-radius: 10px;
          transition: width .3s ease;
        }

        .lc-progress-label {
          display: flex;
          justify-content: space-between;
          color: #82948a;
          font-size: 10px;
        }

        .lc-open {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 7px;
          border: none;
          border-radius: 10px;
          background: #16835d;
          color: white;
          padding: 12px;
          margin-top: 17px;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
        }

        .lc-open:hover {
          background: #116c4c;
        }

        .lc-empty {
          padding: 45px 20px;
          text-align: center;
          border: 1px dashed #d2e1d7;
          border-radius: 16px;
          color: #82948a;
        }

        .lc-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(10, 30, 22, .58);
          display: grid;
          place-items: center;
          padding: 15px;
        }

        .lc-panel {
          width: min(100%, 850px);
          max-height: 90vh;
          overflow-y: auto;
          background: white;
          border-radius: 20px;
          padding: 25px;
          position: relative;
        }

        .lc-close {
          position: absolute;
          top: 18px;
          right: 18px;
          border: none;
          background: #edf5ef;
          width: 35px;
          height: 35px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          cursor: pointer;
        }

        .lc-panel h2 {
          font-size: 23px;
          margin: 12px 45px 8px 0;
        }

        .lc-panel-intro {
          color: #74877d;
          font-size: 12px;
          line-height: 1.7;
        }

        .lc-lesson-layout {
          display: grid;
          grid-template-columns: 230px minmax(0, 1fr);
          gap: 20px;
          margin-top: 25px;
        }

        .lc-lesson-list {
          border-right: 1px solid #edf2ee;
          padding-right: 12px;
        }

        .lc-lesson-item {
          display: flex;
          gap: 8px;
          align-items: flex-start;
          width: 100%;
          text-align: left;
          padding: 12px 9px;
          border: none;
          background: transparent;
          border-radius: 9px;
          color: #60786c;
          font-size: 11px;
          line-height: 1.5;
          cursor: pointer;
        }

        .lc-lesson-item.active {
          background: #eaf5ed;
          color: #16835d;
          font-weight: 800;
        }

        .lc-lesson-item svg {
          flex-shrink: 0;
          margin-top: 1px;
        }

        .lc-lesson-content h3 {
          font-size: 19px;
          margin: 10px 0 15px;
        }

        .lc-content-block {
          margin-bottom: 20px;
        }

        .lc-content-block h4 {
          font-size: 13px;
          margin: 0 0 7px;
          color: #16835d;
        }

        .lc-content-block p {
          color: #60786c;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
          white-space: pre-line;
        }

        .lc-objectives {
          background: #f2f8f4;
          border-radius: 12px;
          padding: 15px;
          margin: 20px 0;
        }

        .lc-objectives h4 {
          margin: 0 0 12px;
          font-size: 13px;
        }

        .lc-objective {
          display: flex;
          gap: 8px;
          margin: 9px 0;
          color: #557064;
          font-size: 11px;
          line-height: 1.5;
        }

        .lc-objective svg {
          color: #16835d;
          flex-shrink: 0;
        }

        .lc-blueprint {
          padding: 20px;
          border: 1px dashed #c8dfd0;
          background: #f5faf6;
          border-radius: 13px;
          margin-top: 20px;
        }

        .lc-blueprint h4 {
          margin: 0 0 9px;
          color: #16835d;
        }

        .lc-blueprint p {
          color: #60786c;
          font-size: 12px;
          line-height: 1.7;
        }

        .lc-lesson-actions {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 25px;
          padding-top: 18px;
          border-top: 1px solid #edf2ee;
        }

        .lc-action {
          display: flex;
          align-items: center;
          gap: 7px;
          border: 1px solid #dce8e1;
          border-radius: 9px;
          padding: 10px 13px;
          background: white;
          color: #557064;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
        }

        .lc-action.primary {
          background: #16835d;
          color: white;
          border-color: #16835d;
        }

        .lc-action:disabled {
          opacity: .4;
          cursor: not-allowed;
        }

        @media (max-width: 650px) {
          .lc-hero {
            padding: 23px;
          }

          .lc-grid {
            grid-template-columns: 1fr;
          }

          .lc-lesson-layout {
            grid-template-columns: 1fr;
          }

          .lc-lesson-list {
            border-right: none;
            border-bottom: 1px solid #edf2ee;
            padding: 0 0 12px;
            display: flex;
            overflow-x: auto;
            gap: 5px;
          }

          .lc-lesson-item {
            min-width: 150px;
          }
        }
      `}</style>

      <div className="lc-hero">
        <div className="lc-eyebrow">
          BIOVERSE ACADEMIC LEARNING SYSTEM
        </div>

        <h1>Learning Centre</h1>

        <p>
          Explore structured university-level courses
          across the Life Sciences. Study curriculum-based
          lessons and track your learning progress.
        </p>

        <div className="lc-stats">
          <span className="lc-stat">
            <BookOpen size={16} />
            {LESSON_CATALOGUE_STATS.totalCourses} Courses
          </span>

          <span className="lc-stat">
            <Layers size={16} />
            {LESSON_CATALOGUE_STATS.totalLessons} Lessons
          </span>

          <span className="lc-stat">
            <GraduationCap size={16} />
            {disciplines.length - 1} Disciplines
          </span>

          <span className="lc-stat">
            <Target size={16} />
            {completedLessons.length} Completed
          </span>
        </div>
      </div>

      <div className="lc-toolbar">
        <div className="lc-search">
          <Search size={18} color="#82968a" />

          <input
            type="search"
            placeholder="Search courses, topics or course codes..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          className="lc-select"
          value={selectedDiscipline}
          onChange={(event) =>
            setSelectedDiscipline(event.target.value)
          }
          aria-label="Filter by discipline"
        >
          {disciplines.map((discipline) => (
            <option key={discipline} value={discipline}>
              {discipline}
            </option>
          ))}
        </select>

        <select
          className="lc-select"
          value={selectedLevel}
          onChange={(event) =>
            setSelectedLevel(event.target.value)
          }
          aria-label="Filter by academic level"
        >
          {levels.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </div>

      <div className="lc-heading">
        <h2>Available Courses</h2>
        <span>{filteredPaths.length} courses available</span>
      </div>

      {filteredPaths.length > 0 ? (
        <div className="lc-grid">
          {filteredPaths.map((path) => {
            const progress = getProgress(path);

            const detailedCount = path.lessons.filter(
              (lesson) => lesson.isDetailed
            ).length;

            return (
              <article className="lc-card" key={path.id}>
                <div className="lc-card-icon">
                  <BookMarked size={22} />
                </div>

                <div className="lc-tags">
                  <span className="lc-tag">
                    {path.courseCode}
                  </span>

                  <span className="lc-tag">
                    {path.level}
                  </span>

                  <span className="lc-tag">
                    {path.discipline}
                  </span>
                </div>

                <h3>{path.title}</h3>
                <p>{path.description}</p>

                <div className="lc-status">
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
                  type="button"
                  className="lc-open"
                  onClick={() => openPath(path)}
                >
                  <PlayCircle size={16} />
                  Explore Course
                  <ChevronRight size={15} />
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="lc-empty">
          <Search size={30} />
          <h3>No courses found</h3>
          <p>
            Try changing your search or academic filters.
          </p>
        </div>
      )}
      {activePath && (
        <div
          className="lc-overlay"
          onClick={closePath}
        >
          <div
            className="lc-panel"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lc-path-title"
          >
            <button
              type="button"
              className="lc-close"
              onClick={closePath}
              aria-label="Close course"
            >
              <X size={19} />
            </button>

            <div className="lc-eyebrow">
              {activePath.courseCode} · {activePath.level}
            </div>

            <h2 id="lc-path-title">
              {activePath.title}
            </h2>

            <p className="lc-panel-intro">
              {activePath.description}
            </p>

            <div className="lc-lesson-layout">
              <aside className="lc-lesson-list">
                {activePath.lessons.map((lesson, index) => {
                  const key = getLessonKey(lesson);

                  const completed =
                    completedLessons.includes(key);

                  return (
                    <button
                      type="button"
                      key={key}
                      className={`lc-lesson-item ${
                        activeLesson === index ? "active" : ""
                      }`}
                      onClick={() => setActiveLesson(index)}
                    >
                      {completed ? (
                        <CheckCircle2 size={15} />
                      ) : (
                        <Circle size={15} />
                      )}

                      <span>
                        {index + 1}. {lesson.title}
                      </span>
                    </button>
                  );
                })}
              </aside>

              <div className="lc-lesson-content">
                {currentLesson && (
                  <>
                    <div className="lc-eyebrow">
                      LESSON {activeLesson + 1} OF{" "}
                      {activePath.lessons.length}
                    </div>

                    <h3>{currentLesson.title}</h3>

                    <div className="lc-stat">
                      <Clock size={14} />
                      {getDuration(currentLesson)}
                    </div>

                    {getObjectives(currentLesson).length > 0 && (
                      <div className="lc-objectives">
                        <h4>Learning Objectives</h4>

                        {getObjectives(currentLesson).map(
                          (objective, index) => (
                            <div
                              className="lc-objective"
                              key={index}
                            >
                              <CheckCircle2 size={15} />
                              <span>{objective}</span>
                            </div>
                          )
                        )}
                      </div>
                    )}

                    {isDetailed ? (
                      <>
                        {lessonSections.map((section, index) => (
                          <div key={index}>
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
                          </div>
                        ))}
                      </>
                    ) : (
                      <div className="lc-blueprint">
                        <FileText size={23} />

                        <h4>Lesson Blueprint</h4>

                        <p>
                          This topic is part of the BIOVERSE
                          curriculum. Its lesson structure has
                          been prepared, but the full teaching
                          content has not yet been generated.
                        </p>

                        {currentLesson.description && (
                          <p>
                            <strong>Curriculum description:</strong>
                            <br />
                            {currentLesson.description}
                          </p>
                        )}

                        <span className="lc-status">
                          <Sparkles size={13} />
                          Awaiting full lesson generation
                        </span>
                      </div>
                    )}

                    <div className="lc-lesson-actions">
                      <button
                        type="button"
                        className="lc-action"
                        disabled={activeLesson === 0}
                        onClick={() =>
                          setActiveLesson((current) => current - 1)
                        }
                      >
                        <ChevronLeft size={15} />
                        Previous
                      </button>

                      {isDetailed && (
                        <button
                          type="button"
                          className="lc-action primary"
                          onClick={() =>
                            toggleComplete(currentLesson)
                          }
                        >
                          <CheckCircle2 size={15} />

                          {completedLessons.includes(
                            getLessonKey(currentLesson)
                          )
                            ? "Mark incomplete"
                            : "Mark completed"}
                        </button>
                      )}

                      <button
                        type="button"
                        className="lc-action"
                        disabled={
                          activeLesson ===
                          activePath.lessons.length - 1
                        }
                        onClick={() =>
                          setActiveLesson((current) => current + 1)
                        }
                      >
                        Next
                        <ChevronRight size={15} />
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