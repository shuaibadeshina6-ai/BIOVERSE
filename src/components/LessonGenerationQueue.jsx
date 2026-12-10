import React, { useMemo, useState } from "react";
import {
  ListChecks,
  Search,
  BookOpen,
  GraduationCap,
  Clock,
  CheckCircle2,
  Filter,
  ArrowUpDown,
} from "lucide-react";

import { lessonCatalogue } from "../data/lessonCatalogue.js";
import { getGenerationQueue } from "../data/lessonGenerationWorkflow.js";

export default function LessonGenerationQueue() {
  const [search, setSearch] = useState("");
  const [discipline, setDiscipline] = useState("All Disciplines");
  const [level, setLevel] = useState("All Levels");
  const [sortOrder, setSortOrder] = useState("original");

  const queue = useMemo(() => {
    const pending = lessonCatalogue.filter(
      (lesson) => !lesson.isDetailed
    );

    return getGenerationQueue(pending);
  }, []);

  const disciplines = [
    "All Disciplines",
    ...new Set(
      queue.map((item) => item.discipline).filter(Boolean)
    ),
  ];

  const levels = [
    "All Levels",
    ...new Set(
      queue.map((item) => item.academicLevel).filter(Boolean)
    ),
  ];

  const filteredQueue = useMemo(() => {
    const term = search.trim().toLowerCase();

    let results = queue.filter((item) => {
      const matchesSearch =
        !term ||
        item.topic?.toLowerCase().includes(term) ||
        item.courseCode?.toLowerCase().includes(term) ||
        item.courseTitle?.toLowerCase().includes(term);

      const matchesDiscipline =
        discipline === "All Disciplines" ||
        item.discipline === discipline;

      const matchesLevel =
        level === "All Levels" ||
        item.academicLevel === level;

      return (
        matchesSearch &&
        matchesDiscipline &&
        matchesLevel
      );
    });

    if (sortOrder === "alphabetical") {
      results = [...results].sort((a, b) =>
        a.topic.localeCompare(b.topic)
      );
    }

    if (sortOrder === "course") {
      results = [...results].sort((a, b) =>
        a.courseCode.localeCompare(b.courseCode)
      );
    }

    return results;
  }, [queue, search, discipline, level, sortOrder]);

  return (
    <section className="lesson-generation-queue">
      <style>{`
        .lesson-generation-queue {
          color: #173b32;
        }

        .lgq-header {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          margin-bottom: 18px;
        }

        .lgq-header-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          color: #16835d;
          background: #e8f5ec;
          border-radius: 12px;
        }

        .lgq-header h2 {
          font-size: 18px;
          margin-bottom: 5px;
        }

        .lgq-header p {
          color: #82948a;
          font-size: 11px;
          line-height: 1.7;
        }

        .lgq-summary {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
          margin-bottom: 18px;
        }

        .lgq-summary-card {
          padding: 14px;
          background: white;
          border: 1px solid #e1ebe5;
          border-radius: 12px;
        }

        .lgq-summary-card span {
          display: block;
          color: #82948a;
          font-size: 10px;
        }

        .lgq-summary-card strong {
          display: block;
          margin-top: 6px;
          font-size: 20px;
        }

        .lgq-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-bottom: 16px;
        }

        .lgq-search {
          display: flex;
          align-items: center;
          gap: 8px;
          flex: 1;
          min-width: 180px;
          padding: 10px 12px;
          background: white;
          border: 1px solid #dce8e1;
          border-radius: 9px;
        }

        .lgq-search input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          font-size: 11px;
          color: #173b32;
        }

        .lgq-filters select {
          max-width: 100%;
          padding: 10px;
          color: #557064;
          background: white;
          border: 1px solid #dce8e1;
          border-radius: 9px;
          font-size: 10px;
        }

        .lgq-list {
          display: grid;
          gap: 10px;
        }

        .lgq-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px;
          background: white;
          border: 1px solid #e1ebe5;
          border-radius: 11px;
        }

        .lgq-number {
          display: grid;
          place-items: center;
          width: 32px;
          height: 32px;
          flex-shrink: 0;
          color: #16835d;
          background: #eaf5ed;
          border-radius: 9px;
          font-size: 11px;
          font-weight: 800;
        }

        .lgq-details {
          flex: 1;
          min-width: 0;
        }

        .lgq-details h3 {
          font-size: 12px;
          line-height: 1.5;
        }

        .lgq-details p {
          margin-top: 4px;
          color: #82948a;
          font-size: 10px;
          line-height: 1.6;
        }

        .lgq-status {
          display: flex;
          align-items: center;
          gap: 5px;
          flex-shrink: 0;
          padding: 6px 8px;
          color: #98702a;
          background: #fff7e8;
          border-radius: 20px;
          font-size: 9px;
          font-weight: 700;
        }

        .lgq-empty {
          padding: 35px 15px;
          text-align: center;
          color: #82948a;
          background: white;
          border: 1px dashed #dce8e1;
          border-radius: 12px;
        }

        .lgq-empty p {
          margin-top: 10px;
          font-size: 11px;
        }

        @media (max-width: 520px) {
          .lgq-summary {
            grid-template-columns: 1fr;
          }

          .lgq-item {
            align-items: flex-start;
          }

          .lgq-status {
            font-size: 8px;
          }
        }
      `}</style>

      <div className="lgq-header">
        <div className="lgq-header-icon">
          <ListChecks size={22} />
        </div>

        <div>
          <h2>Curriculum Generation Queue</h2>
          <p>
            A structured list of approved curriculum topics
            awaiting complete scientific lesson content.
          </p>
        </div>
      </div>

      <div className="lgq-summary">
        <div className="lgq-summary-card">
          <span>Topics in queue</span>
          <strong>{queue.length}</strong>
        </div>

        <div className="lgq-summary-card">
          <span>Filtered topics</span>
          <strong>{filteredQueue.length}</strong>
        </div>

        <div className="lgq-summary-card">
          <span>Current queue status</span>
          <strong style={{ fontSize: 13, marginTop: 10 }}>
            Awaiting AI connection
          </strong>
        </div>
      </div>

      <div className="lgq-filters">
        <label className="lgq-search">
          <Search size={16} />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search topics or courses..."
          />
        </label>

        <select
          value={discipline}
          onChange={(event) => setDiscipline(event.target.value)}
        >
          {disciplines.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <select
          value={level}
          onChange={(event) => setLevel(event.target.value)}
        >
          {levels.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
        >
          <option value="original">Curriculum order</option>
          <option value="alphabetical">Alphabetical order</option>
          <option value="course">Course order</option>
        </select>
      </div>

      <div className="lgq-list">
        {filteredQueue.length > 0 ? (
          filteredQueue.map((item) => (
            <article
              className="lgq-item"
              key={item.blueprintId}
            >
              <div className="lgq-number">
                {item.queuePosition}
              </div>

              <div className="lgq-details">
                <h3>{item.topic}</h3>

                <p>
                  {item.courseCode} · {item.courseTitle}
                  <br />
                  {item.discipline} · {item.academicLevel}
                  <br />
                  Module: {item.module}
                </p>
              </div>

              <div className="lgq-status">
                <Clock size={12} />
                Waiting
              </div>
            </article>
          ))
        ) : (
          <div className="lgq-empty">
            <CheckCircle2 size={27} />
            <p>No matching topics in this queue.</p>
          </div>
        )}
      </div>
    </section>
  );
}