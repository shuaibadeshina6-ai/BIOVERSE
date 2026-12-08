import React, { useMemo, useState } from "react";
import {
  BookOpen,
  Search,
  Clock,
  GraduationCap,
  ChevronRight,
  X,
  Layers,
  Bookmark,
  CheckCircle2,
} from "lucide-react";

import {
  courseCatalogue,
  disciplineOptions,
} from "../data/courseCatalogue.js";

const courses = courseCatalogue;

const levels = [
  "All Levels",
  "100L",
  "200L",
  "300L",
  "400L",
  "500L–600L",
  "PhD",
];

const normalizeLevel = (level = "") =>
  level.toLowerCase().replace(/[–—-]/g, "").replace(/\s/g, "");

export default function CoursesCentre() {
  const [query, setQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("All Levels");
  const [selectedDiscipline, setSelectedDiscipline] =
    useState("All Disciplines");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [savedCourses, setSavedCourses] = useState([]);

  const filteredCourses = useMemo(() => {
    const search = query.trim().toLowerCase();

    return courses.filter((course) => {
      const matchesLevel =
        selectedLevel === "All Levels" ||
        normalizeLevel(course.level) === normalizeLevel(selectedLevel);

      const matchesDiscipline =
        selectedDiscipline === "All Disciplines" ||
        course.discipline === selectedDiscipline;

      const matchesSearch =
        !search ||
        course.title?.toLowerCase().includes(search) ||
        course.discipline?.toLowerCase().includes(search) ||
        course.id?.toLowerCase().includes(search) ||
        course.description?.toLowerCase().includes(search);

      return matchesLevel && matchesDiscipline && matchesSearch;
    });
  }, [query, selectedLevel, selectedDiscipline]);

  const toggleSave = (id) => {
    setSavedCourses((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const clearFilters = () => {
    setQuery("");
    setSelectedLevel("All Levels");
    setSelectedDiscipline("All Disciplines");
  };

  return (
    <section className="courses-centre">
      <style>{`
        .courses-centre {
          color: #173b32;
          padding-bottom: 40px;
        }

        .cc-hero {
          padding: 32px;
          border-radius: 20px;
          background: linear-gradient(120deg, #e6f5eb, #f4faf6);
          border: 1px solid #d9ecdf;
          margin-bottom: 25px;
        }

        .cc-eyebrow {
          color: #16835d;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .cc-hero h1 {
          font-size: clamp(27px, 4vw, 38px);
          margin: 12px 0;
          color: #143d30;
        }

        .cc-hero p {
          color: #60786c;
          line-height: 1.7;
          max-width: 650px;
          margin: 0;
        }

        .cc-summary {
          display: flex;
          flex-wrap: wrap;
          gap: 22px;
          margin-top: 22px;
        }

        .cc-summary span {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #16835d;
          font-size: 12px;
          font-weight: 700;
        }

        .cc-toolbar {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 18px;
        }

        .cc-search {
          display: flex;
          align-items: center;
          gap: 10px;
          flex: 1;
          min-width: 220px;
          background: white;
          border: 1px solid #dce8e1;
          border-radius: 12px;
          padding: 12px 15px;
        }

        .cc-search input {
          border: none;
          outline: none;
          width: 100%;
          background: transparent;
          color: #173b32;
          font: inherit;
        }

        .cc-select {
          border: 1px solid #dce8e1;
          border-radius: 12px;
          padding: 12px;
          background: white;
          color: #48665a;
          min-width: 155px;
          max-width: 100%;
        }

        .cc-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin: 25px 0 16px;
        }

        .cc-section-heading h2 {
          font-size: 18px;
          margin: 0;
        }

        .cc-section-heading span {
          color: #82948a;
          font-size: 12px;
        }

        .cc-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(235px, 1fr));
          gap: 16px;
        }

        .cc-card {
          background: white;
          border: 1px solid #e1ebe5;
          border-radius: 16px;
          padding: 20px;
          transition: .2s ease;
        }

        .cc-card:hover {
          transform: translateY(-3px);
          border-color: #9bcdb0;
          box-shadow: 0 12px 25px rgba(20, 90, 60, .07);
        }

        .cc-card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .cc-icon {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          background: #e9f5ed;
          color: #16835d;
          border-radius: 12px;
        }

        .cc-save {
          border: none;
          background: #f3f7f4;
          color: #84978c;
          border-radius: 9px;
          padding: 8px;
          cursor: pointer;
        }

        .cc-save.saved {
          color: #16835d;
          background: #e2f3e8;
        }

        .cc-code {
          color: #16835d;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .8px;
          margin-top: 18px;
        }

        .cc-card h3 {
          font-size: 16px;
          margin: 8px 0;
          line-height: 1.4;
        }

        .cc-card p {
          color: #74877d;
          font-size: 12px;
          line-height: 1.6;
          min-height: 58px;
        }

        .cc-tags {
          display: flex;
          gap: 7px;
          flex-wrap: wrap;
          margin: 15px 0;
        }

        .cc-tag {
          padding: 6px 9px;
          background: #f0f6f2;
          color: #557467;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 700;
        }

        .cc-card-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid #edf2ee;
          padding-top: 14px;
          margin-top: 14px;
        }

        .cc-duration {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          color: #819187;
        }

        .cc-details {
          display: flex;
          align-items: center;
          gap: 5px;
          border: none;
          background: transparent;
          color: #16835d;
          font-weight: 800;
          font-size: 11px;
          cursor: pointer;
        }

        .cc-empty {
          padding: 45px 20px;
          text-align: center;
          color: #7d9085;
          border: 1px dashed #d2e1d7;
          border-radius: 16px;
        }

        .cc-empty button {
          margin: 12px auto 0;
        }

        .cc-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(10, 30, 22, .58);
          display: grid;
          place-items: center;
          padding: 16px;
        }

        .cc-modal {
          width: min(100%, 650px);
          max-height: 88vh;
          overflow-y: auto;
          background: white;
          border-radius: 20px;
          padding: 27px;
          position: relative;
        }

        .cc-modal-close {
          position: absolute;
          top: 18px;
          right: 18px;
          border: none;
          background: #edf5ef;
          border-radius: 50%;
          width: 35px;
          height: 35px;
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .cc-modal h2 {
          font-size: 24px;
          margin: 12px 35px 12px 0;
        }

        .cc-modal p {
          color: #71847a;
          line-height: 1.7;
          font-size: 13px;
        }

        .cc-modal h3 {
          font-size: 15px;
          margin-top: 25px;
        }

        .cc-module {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          padding: 13px 0;
          border-bottom: 1px solid #edf2ee;
          color: #4f6b5e;
          font-size: 13px;
        }

        .cc-module svg {
          color: #16835d;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .cc-module ul {
          margin-top: 8px;
          padding-left: 18px;
        }

        .cc-module li {
          margin-bottom: 6px;
          line-height: 1.6;
        }

        .cc-objective {
          display: flex;
          gap: 9px;
          align-items: flex-start;
          margin: 12px 0;
          color: #557064;
          font-size: 12px;
          line-height: 1.5;
        }

        .cc-objective svg {
          color: #16835d;
          flex-shrink: 0;
        }

        .cc-notice {
          margin-top: 20px;
          padding: 13px;
          background: #f0f7f2;
          border-radius: 10px;
          color: #557064;
          font-size: 12px;
          line-height: 1.6;
        }

        @media (max-width: 600px) {
          .cc-hero {
            padding: 23px;
          }

          .cc-select {
            flex: 1;
          }

          .cc-grid {
            grid-template-columns: 1fr;
          }

          .cc-modal {
            padding: 22px;
          }
        }
      `}</style>
      <div className="cc-hero">
        <div className="cc-eyebrow">BIOVERSE LEARNING SYSTEM</div>

        <h1>Courses Centre</h1>

        <p>
          Discover structured courses across the Life Sciences.
          Build your knowledge from undergraduate foundations
          to advanced postgraduate and doctoral research.
        </p>

        <div className="cc-summary">
          <span>
            <BookOpen size={15} />
            {courses.length} Courses
          </span>

          <span>
            <GraduationCap size={15} />
            100L to PhD
          </span>

          <span>
            <Layers size={15} />
            {disciplineOptions.length - 1} Disciplines
          </span>
        </div>
      </div>

      <div className="cc-toolbar">
        <div className="cc-search">
          <Search size={18} color="#82968a" />

          <input
            type="search"
            placeholder="Search courses, codes or disciplines..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <select
          className="cc-select"
          value={selectedLevel}
          onChange={(event) => setSelectedLevel(event.target.value)}
          aria-label="Filter by academic level"
        >
          {levels.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>

        <select
          className="cc-select"
          value={selectedDiscipline}
          onChange={(event) =>
            setSelectedDiscipline(event.target.value)
          }
          aria-label="Filter by discipline"
        >
          {disciplineOptions.map((discipline) => (
            <option key={discipline} value={discipline}>
              {discipline}
            </option>
          ))}
        </select>
      </div>

      <div className="cc-section-heading">
        <h2>Explore Courses</h2>

        <span>
          {filteredCourses.length} result
          {filteredCourses.length !== 1 ? "s" : ""}
        </span>
      </div>

      {filteredCourses.length > 0 ? (
        <div className="cc-grid">
          {filteredCourses.map((course) => {
            const Icon = course.icon;
            const isSaved = savedCourses.includes(course.id);

            return (
              <article className="cc-card" key={course.id}>
                <div className="cc-card-top">
                  <div className="cc-icon">
                    {Icon ? <Icon size={21} /> : <BookOpen size={21} />}
                  </div>

                  <button
                    type="button"
                    className={`cc-save ${isSaved ? "saved" : ""}`}
                    onClick={() => toggleSave(course.id)}
                    aria-label={
                      isSaved ? "Remove saved course" : "Save course"
                    }
                    title={isSaved ? "Remove saved course" : "Save course"}
                  >
                    <Bookmark
                      size={17}
                      fill={isSaved ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                <div className="cc-code">{course.id}</div>

                <h3>{course.title}</h3>

                <p>{course.description}</p>

                <div className="cc-tags">
                  <span className="cc-tag">{course.level}</span>
                  <span className="cc-tag">{course.discipline}</span>
                  <span className="cc-tag">{course.difficulty}</span>
                </div>

                <div className="cc-card-bottom">
                  <span className="cc-duration">
                    <Clock size={13} />
                    {course.duration}
                  </span>

                  <button
                    type="button"
                    className="cc-details"
                    onClick={() => setSelectedCourse(course)}
                  >
                    View Course
                    <ChevronRight size={15} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="cc-empty">
          <Search size={30} />
          <h3>No courses found</h3>

          <p>
            Try another search term or adjust your filters.
          </p>

          <button
            type="button"
            className="cc-details"
            onClick={clearFilters}
          >
            Clear filters
          </button>
        </div>
      )}

      {selectedCourse && (
        <div
          className="cc-modal-backdrop"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="cc-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cc-course-title"
          >
            <button
              type="button"
              className="cc-modal-close"
              onClick={() => setSelectedCourse(null)}
              aria-label="Close course details"
            >
              <X size={19} />
            </button>

            <div className="cc-eyebrow">
              {selectedCourse.id} · {selectedCourse.discipline}
            </div>

            <h2 id="cc-course-title">
              {selectedCourse.title}
            </h2>

            <div className="cc-tags">
              <span className="cc-tag">
                {selectedCourse.level}
              </span>

              <span className="cc-tag">
                {selectedCourse.semester}
              </span>

              <span className="cc-tag">
                {selectedCourse.difficulty}
              </span>
            </div>

            <p>{selectedCourse.description}</p>

            <h3>Learning Objectives</h3>

            {(selectedCourse.objectives || []).map(
              (objective, index) => (
                <div className="cc-objective" key={index}>
                  <CheckCircle2 size={16} />
                  <span>{objective}</span>
                </div>
              )
            )}

            <h3>Course Modules</h3>

            {(selectedCourse.moduleDetails || []).map(
              (module, index) => (
                <div className="cc-module" key={index}>
                  <BookOpen size={16} />

                  <span>
                    <strong>
                      Module {index + 1}: {module.title}
                    </strong>

                    <ul>
                      {(module.topics || []).map(
                        (topic, topicIndex) => (
                          <li key={topicIndex}>{topic}</li>
                        )
                      )}
                    </ul>
                  </span>
                </div>
              )
            )}

            <div className="cc-notice">
              This is a proposed academic curriculum for BIOVERSE.
              Course outlines are being developed into detailed
              lessons, scientific illustrations, practical activities,
              revision exercises and assessments. Course structures
              may be adapted to institutional requirements.
            </div>
          </div>
        </div>
      )}
    </section>
  );
}