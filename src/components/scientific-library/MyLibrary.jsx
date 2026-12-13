import React, { useEffect, useState } from "react";
import {
  Bookmark,
  BookOpen,
  Clock,
  LoaderCircle,
  Play,
  Trash2,
} from "lucide-react";

import {
  getScientificBookmarks,
  getScientificReadingHistory,
  removeScientificBookmark,
} from "../../services/scientificLibraryService";

export default function MyLibrary({ onRead }) {
  const [bookmarks, setBookmarks] = useState([]);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState("bookmarks");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState(null);

  async function loadLibrary() {
    setLoading(true);
    setError("");

    try {
      const [saved, reading] = await Promise.all([
        getScientificBookmarks(),
        getScientificReadingHistory(),
      ]);

      setBookmarks(saved);
      setHistory(reading);
    } catch (err) {
      setError(err.message || "Unable to load your library.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLibrary();
  }, []);

  async function handleRemove(resourceId) {
    setRemovingId(resourceId);
    setError("");

    try {
      await removeScientificBookmark(resourceId);

      setBookmarks(previous =>
        previous.filter(item => item.id !== resourceId)
      );
    } catch (err) {
      setError(err.message || "Unable to remove bookmark.");
    } finally {
      setRemovingId(null);
    }
  }

  function handleRead(resource, progress = null) {
    if (!onRead) return;

    onRead({
      ...resource,
      current_page: progress?.current_page || 1,
      total_pages: progress?.total_pages || null,
    });
  }

  function formatDate(value) {
    if (!value) return "Recently";

    return new Date(value).toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  function ResourceItem({ resource, progress, saved = false }) {
    if (!resource) return null;

    const currentPage = progress?.current_page || 1;
    const totalPages = progress?.total_pages;
    const completed = progress?.completed;

    const percentage = totalPages
      ? Math.min(100, Math.round((currentPage / totalPages) * 100))
      : 0;

    return (
      <article className="sv-my-resource">
        <div className="sv-my-resource-icon">
          {saved ? <Bookmark size={21} /> : <BookOpen size={21} />}
        </div>

        <div className="sv-my-resource-content">
          <h3>{resource.title}</h3>

          <p>
            {resource.authors || "Author not specified"}
          </p>

          <div className="sv-my-resource-meta">
            <span>{resource.discipline}</span>

            {progress && (
              <span>
                {completed
                  ? "Completed"
                  : `Page ${currentPage}`}
              </span>
            )}

            {progress && (
              <span>{formatDate(progress.last_read_at)}</span>
            )}
          </div>

          {progress && (
            <div className="sv-my-progress">
              <div className="sv-my-progress-track">
                <div
                  className="sv-my-progress-fill"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <small>
                {totalPages
                  ? `${percentage}% read`
                  : "Reading progress saved"}
              </small>
            </div>
          )}

          <div className="sv-my-resource-actions">
            <button
              type="button"
              className="sv-my-open-button"
              onClick={() => handleRead(resource, progress)}
            >
              <Play size={15} />
              {progress && !completed
                ? "Continue reading"
                : "Open resource"}
            </button>

            {saved && (
              <button
                type="button"
                className="sv-my-remove-button"
                onClick={() => handleRemove(resource.id)}
                disabled={removingId === resource.id}
                aria-label="Remove bookmark"
              >
                {removingId === resource.id ? (
                  <LoaderCircle size={16} className="sv-spinning" />
                ) : (
                  <Trash2 size={16} />
                )}
              </button>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <section className="sv-my-library">
      <header className="sv-my-library-header">
        <div>
          <span className="sv-section-eyebrow">
            YOUR PERSONAL COLLECTION
          </span>

          <h2>My Library</h2>

          <p>
            Your saved scientific resources and reading journey.
          </p>
        </div>

        <button
          type="button"
          className="sv-my-refresh"
          onClick={loadLibrary}
          disabled={loading}
        >
          {loading ? (
            <LoaderCircle size={17} className="sv-spinning" />
          ) : (
            "Refresh"
          )}
        </button>
      </header>

      <div className="sv-my-library-tabs">
        <button
          type="button"
          className={activeTab === "bookmarks" ? "active" : ""}
          onClick={() => setActiveTab("bookmarks")}
        >
          <Bookmark size={17} />
          Bookmarks ({bookmarks.length})
        </button>

        <button
          type="button"
          className={activeTab === "history" ? "active" : ""}
          onClick={() => setActiveTab("history")}
        >
          <Clock size={17} />
          Reading history ({history.length})
        </button>
      </div>

      {error && (
        <div className="sv-my-error" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <div className="sv-my-loading">
          <LoaderCircle size={28} className="sv-spinning" />
          <p>Loading your library...</p>
        </div>
      ) : activeTab === "bookmarks" ? (
        bookmarks.length ? (
          <div className="sv-my-resource-list">
            {bookmarks.map(resource => (
              <ResourceItem
                key={resource.id}
                resource={resource}
                saved
              />
            ))}
          </div>
        ) : (
          <div className="sv-my-empty">
            <Bookmark size={34} />
            <h3>No bookmarks yet</h3>
            <p>
              Save useful scientific resources to find them here later.
            </p>
          </div>
        )
      ) : history.length ? (
        <div className="sv-my-resource-list">
          {history.map(item => (
            <ResourceItem
              key={item.id}
              resource={item.resource}
              progress={item}
            />
          ))}
        </div>
      ) : (
        <div className="sv-my-empty">
          <Clock size={34} />
          <h3>No reading history yet</h3>
          <p>
            Documents you read will appear here so you can continue later.
          </p>
        </div>
      )}
    </section>
  );
}