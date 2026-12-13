import { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  Lightbulb,
  Bookmark,
  BookmarkCheck,
  ArrowRight,
  X,
  FlaskConical,
  BookOpen,
  FolderPlus,
  CheckCircle2,
  ChevronDown
} from "lucide-react";

import {
  RESEARCH_TOPICS,
  RESEARCH_TOPIC_CATEGORIES
} from "../../../data/researchTopics";

import {
  RESEARCH_DISCIPLINES,
  RESEARCH_LEVELS
} from "../../../data/researchConfig";

import {
  createResearchProject
} from "../../../services/researchProjectService";

import "./research-topics.css";

const SAVED_TOPICS_KEY = "bioverse_saved_research_topics_v1";

function readSavedTopics() {
  try {
    const saved = localStorage.getItem(SAVED_TOPICS_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function TopicCard({
  topic,
  isSaved,
  onSave,
  onView
}) {
  return (
    <article className="rt-topic-card">
      <div className="rt-card-top">
        <span className="rt-topic-category">
          {topic.category}
        </span>

        <button
          type="button"
          className={`rt-save-button ${isSaved ? "saved" : ""}`}
          onClick={() => onSave(topic.id)}
          aria-label={isSaved ? "Remove saved topic" : "Save topic"}
          title={isSaved ? "Remove saved topic" : "Save topic"}
        >
          {isSaved ? (
            <BookmarkCheck size={19} />
          ) : (
            <Bookmark size={19} />
          )}
        </button>
      </div>

      <div className="rt-topic-icon">
        <Lightbulb size={21} />
      </div>

      <h3>{topic.title}</h3>

      <p className="rt-topic-description">
        {topic.description}
      </p>

      <div className="rt-topic-meta">
        <span>{topic.discipline}</span>
        <span>{topic.level}</span>
      </div>

      <div className="rt-card-footer">
        <span className="rt-topic-id">{topic.id}</span>

        <button
          type="button"
          className="rt-view-button"
          onClick={() => onView(topic)}
        >
          Explore topic
          <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
}

function TopicDetailsModal({
  topic,
  isSaved,
  onClose,
  onSave,
  onCreateProject
}) {
  if (!topic) return null;

  return (
    <div
      className="rt-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="rt-details-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rt-details-title"
      >
        <div className="rt-modal-header">
          <div>
            <span className="rt-modal-eyebrow">
              RESEARCH TOPIC DETAILS
            </span>
            <span className="rt-topic-id">{topic.id}</span>
          </div>

          <button
            type="button"
            className="rt-close-button"
            onClick={onClose}
            aria-label="Close details"
          >
            <X size={21} />
          </button>
        </div>

        <div className="rt-details-content">
          <span className="rt-topic-category">
            {topic.category}
          </span>

          <h2 id="rt-details-title">{topic.title}</h2>

          <div className="rt-topic-meta rt-details-meta">
            <span>{topic.discipline}</span>
            <span>{topic.level}</span>
          </div>

          <div className="rt-detail-section">
            <h3>Topic Overview</h3>
            <p>{topic.description}</p>
          </div>

          <div className="rt-detail-section rt-question-box">
            <h3>Suggested Research Question</h3>
            <p>{topic.researchQuestion}</p>
          </div>

          <div className="rt-detail-section">
            <h3>
              <BookOpen size={17} />
              Research Keywords
            </h3>

            <div className="rt-keyword-list">
              {(topic.keywords || []).map((keyword) => (
                <span key={keyword}>{keyword}</span>
              ))}
            </div>
          </div>

          <div className="rt-detail-section">
            <h3>
              <FlaskConical size={17} />
              Suggested Research Methods
            </h3>

            <ul className="rt-method-list">
              {(topic.methods || []).map((method) => (
                <li key={method}>{method}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rt-modal-actions">
          <button
            type="button"
            className="rt-secondary-action"
            onClick={() => onSave(topic.id)}
          >
            {isSaved ? (
              <BookmarkCheck size={17} />
            ) : (
              <Bookmark size={17} />
            )}
            {isSaved ? "Saved" : "Save topic"}
          </button>

          <button
            type="button"
            className="rt-primary-action"
            onClick={() => onCreateProject(topic)}
          >
            <FolderPlus size={17} />
            Create project
          </button>
        </div>
      </section>
    </div>
  );
}

export default function ResearchTopics() {
  const [search, setSearch] = useState("");
  const [discipline, setDiscipline] = useState("All Disciplines");
  const [level, setLevel] = useState("All Levels");
  const [category, setCategory] = useState("All Categories");
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedTopics, setSavedTopics] = useState(readSavedTopics);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [notice, setNotice] = useState("");

  const filteredTopics = useMemo(() => {
    const query = search.trim().toLowerCase();

    return RESEARCH_TOPICS.filter((topic) => {
      const searchableText = [
        topic.title,
        topic.description,
        topic.discipline,
        topic.category,
        topic.researchQuestion,
        ...(topic.keywords || [])
      ].join(" ").toLowerCase();

      const matchesSearch =
        !query || searchableText.includes(query);

      const matchesDiscipline =
        discipline === "All Disciplines" ||
        topic.discipline === discipline;

      const matchesLevel =
        level === "All Levels" ||
        topic.level === level;

      const matchesCategory =
        category === "All Categories" ||
        topic.category === category;

      const matchesSaved =
        !savedOnly || savedTopics.includes(topic.id);

      return (
        matchesSearch &&
        matchesDiscipline &&
        matchesLevel &&
        matchesCategory &&
        matchesSaved
      );
    });
  }, [
    search,
    discipline,
    level,
    category,
    savedOnly,
    savedTopics
  ]);

  function toggleSavedTopic(topicId) {
    const updated = savedTopics.includes(topicId)
      ? savedTopics.filter((id) => id !== topicId)
      : [...savedTopics, topicId];

    setSavedTopics(updated);

    try {
      localStorage.setItem(
        SAVED_TOPICS_KEY,
        JSON.stringify(updated)
      );
    } catch {
      setNotice("Unable to save this topic on your device.");
      return;
    }

    setNotice(
      updated.includes(topicId)
        ? "Topic added to your saved research."
        : "Topic removed from your saved research."
    );
  }

  function handleCreateProject(topic) {
    try {
      const project = createResearchProject({
        title: topic.title,
        discipline: topic.discipline,
        level: topic.level,
        status: "Planning",
        description: topic.description,
        researchQuestion: topic.researchQuestion,
        objectives: [],
        sourceTopicId: topic.id,
        category: topic.category,
        keywords: topic.keywords || []
      });

      setSelectedTopic(null);
      setNotice(`Project created: ${project.title}`);
    } catch (error) {
      setNotice(
        error.message || "Unable to create the research project."
      );
    }
  }

  function resetFilters() {
    setSearch("");
    setDiscipline("All Disciplines");
    setLevel("All Levels");
    setCategory("All Categories");
    setSavedOnly(false);
  }

  return (
    <main className="research-topics-page">
      <section className="rt-hero">
        <div className="rt-hero-content">
          <span className="rt-eyebrow">
            RESEARCH DEVELOPMENT
          </span>

          <h1>Topic Discovery Centre</h1>

          <p>
            Discover research possibilities, explore scientific
            questions and turn promising ideas into structured
            research projects.
          </p>

          <div className="rt-hero-stats">
            <div>
              <strong>{RESEARCH_TOPICS.length}</strong>
              <span>Curated Topics</span>
            </div>

            <div>
              <strong>{RESEARCH_DISCIPLINES.length}</strong>
              <span>Disciplines</span>
            </div>

            <div>
              <strong>{savedTopics.length}</strong>
              <span>Saved Topics</span>
            </div>
          </div>
        </div>

        <div className="rt-hero-decoration">
          <div className="rt-decoration-circle">
            <Lightbulb size={54} />
          </div>
        </div>
      </section>

      {notice && (
        <div className="rt-notice" role="status">
          <CheckCircle2 size={17} />
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="Dismiss notification"
          >
            <X size={17} />
          </button>
        </div>
      )}

      <section className="rt-explorer">
        <div className="rt-section-heading">
          <div>
            <span className="rt-eyebrow">EXPLORE IDEAS</span>
            <h2>Find your research direction</h2>
            <p>
              Search the collection or narrow it down using the filters.
            </p>
          </div>

          <button
            type="button"
            className={`rt-saved-toggle ${savedOnly ? "active" : ""}`}
            onClick={() => setSavedOnly(!savedOnly)}
          >
            <Bookmark size={17} />
            Saved topics
            <span>{savedTopics.length}</span>
          </button>
        </div>

        <div className="rt-search-box">
          <Search size={20} />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search topics, keywords, disciplines..."
            aria-label="Search research topics"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>

        <div className="rt-filter-heading">
          <SlidersHorizontal size={17} />
          <span>Refine your search</span>
        </div>

        <div className="rt-filter-grid">
          <label className="rt-filter-field">
            <span>Discipline</span>
            <div>
              <select
                value={discipline}
                onChange={(event) => setDiscipline(event.target.value)}
              >
                <option>All Disciplines</option>
                {RESEARCH_DISCIPLINES.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <ChevronDown size={16} />
            </div>
          </label>

          <label className="rt-filter-field">
            <span>Academic Level</span>
            <div>
              <select
                value={level}
                onChange={(event) => setLevel(event.target.value)}
              >
                <option>All Levels</option>
                {RESEARCH_LEVELS.map((item) => (
                  <option key={item}>{item}</option>
                ))}
                <option>Undergraduate</option>
              </select>
              <ChevronDown size={16} />
            </div>
          </label>

          <label className="rt-filter-field">
            <span>Research Category</span>
            <div>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option>All Categories</option>
                {RESEARCH_TOPIC_CATEGORIES.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <ChevronDown size={16} />
            </div>
          </label>
        </div>

        <div className="rt-results-heading">
          <div>
            <h2>
              {savedOnly ? "Your Saved Topics" : "Research Topics"}
            </h2>
            <span>
              {filteredTopics.length}{" "}
              {filteredTopics.length === 1 ? "topic" : "topics"} found
            </span>
          </div>

          <button
            type="button"
            className="rt-reset-button"
            onClick={resetFilters}
          >
            Reset filters
          </button>
        </div>

        {filteredTopics.length > 0 ? (
          <div className="rt-topics-grid">
            {filteredTopics.map((topic) => (
              <TopicCard
                key={topic.id}
                topic={topic}
                isSaved={savedTopics.includes(topic.id)}
                onSave={toggleSavedTopic}
                onView={setSelectedTopic}
              />
            ))}
          </div>
        ) : (
          <div className="rt-empty-state">
            <div>
              <Search size={27} />
            </div>
            <h3>No research topics found</h3>
            <p>
              Try another search term or adjust your filters.
            </p>
            <button
              type="button"
              className="rt-primary-action"
              onClick={resetFilters}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <TopicDetailsModal
        topic={selectedTopic}
        isSaved={
          selectedTopic
            ? savedTopics.includes(selectedTopic.id)
            : false
        }
        onClose={() => setSelectedTopic(null)}
        onSave={toggleSavedTopic}
        onCreateProject={handleCreateProject}
      />
    </main>
  );
}