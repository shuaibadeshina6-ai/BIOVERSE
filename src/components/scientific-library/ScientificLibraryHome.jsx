import { useCallback, useEffect, useState } from "react";
import {
  BookOpen,
  Bookmark,
  Library,
  Upload,
  RefreshCw,
  AlertCircle,
  FileText,
} from "lucide-react";

import "./scientific-library.css";

import ResourceCard from "./ResourceCard";
import LibraryFilters from "./LibraryFilters";
import UploadPDFModal from "./UploadPDFModal";
import PDFReader from "./PDFReader";
import TextbookCollections from "./TextbookCollections";
import MyLibrary from "./MyLibrary";
import ReportResourceModal from "./ReportResourceModal";

import {
  getScientificResources,
  uploadScientificPDF,
  getScientificBookmarks,
  addScientificBookmark,
  removeScientificBookmark,
  saveReadingProgress,
  getScientificResourceFileUrl,
  downloadScientificPDF,
} from "../../services/scientificLibraryService";

import { getLibraryReferenceStats } from "../../data/scientificLibraryCatalogue";

export default function ScientificLibraryHome() {
  const [activeTab, setActiveTab] = useState("explore");

  const [resources, setResources] = useState([]);
  const [bookmarkedIds, setBookmarkedIds] = useState([]);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDiscipline, setSelectedDiscipline] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [activeReader, setActiveReader] = useState(null);
  const [reportingResource, setReportingResource] = useState(null);

  const referenceStats = getLibraryReferenceStats();

  const tabs = [
    {
      id: "explore",
      label: "Explore Library",
      description:
        "Discover scientific books, papers and learning materials.",
      icon: BookOpen,
    },
    {
      id: "collections",
      label: "Textbook Collections",
      description:
        "Explore organised textbook and academic collections.",
      icon: Library,
    },
    {
      id: "my-library",
      label: "My Library",
      description:
        "Access your saved resources and reading progress.",
      icon: Bookmark,
    },
  ];

  const loadResources = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await getScientificResources({
        searchQuery,
        discipline: selectedDiscipline,
        resourceType: selectedType,
        sortBy,
      });

      setResources(Array.isArray(result) ? result : []);
    } catch (err) {
      setError(
        err.message || "Unable to load scientific resources."
      );
    } finally {
      setLoading(false);
    }
  }, [
    searchQuery,
    selectedDiscipline,
    selectedType,
    sortBy,
  ]);

  const loadBookmarks = useCallback(async () => {
    try {
      const result = await getScientificBookmarks();

      const ids = (Array.isArray(result) ? result : [])
        .map((item) => item.resource_id || item.id)
        .filter(Boolean);

      setBookmarkedIds(ids);
    } catch (err) {
      console.error("Bookmark loading failed:", err);
    }
  }, []);

  useEffect(() => {
    loadResources();
  }, [loadResources]);

  useEffect(() => {
    loadBookmarks();
  }, [loadBookmarks]);

  const handleUpload = async (formData) => {
    setUploading(true);
    setError("");
    setNotice("");

    try {
      const {
        file,
        title,
        authors,
        description,
        discipline,
      } = formData;

      await uploadScientificPDF({
        file,
        title,
        authors,
        description,
        discipline,
      });

      setShowUploadModal(false);

      setNotice(
        "Your scientific PDF has been added to the library."
      );

      setActiveTab("explore");

      await loadResources();
    } catch (err) {
      setError(
        err.message || "The PDF could not be uploaded."
      );
    } finally {
      setUploading(false);
    }
  };

  const handleBookmark = async (resource) => {
    const resourceId = resource.id;

    if (!resourceId) return;

    const alreadyBookmarked =
      bookmarkedIds.includes(resourceId);

    try {
      if (alreadyBookmarked) {
        await removeScientificBookmark(resourceId);

        setBookmarkedIds((previous) =>
          previous.filter((id) => id !== resourceId)
        );

        setNotice("Removed from your bookmarks.");
      } else {
        await addScientificBookmark(resourceId);

        setBookmarkedIds((previous) => [
          ...previous,
          resourceId,
        ]);

        setNotice("Added to your bookmarks.");
      }
    } catch (err) {
      setError(
        err.message || "Unable to update bookmark."
      );
    }
  };

  // Open a PDF using a fresh signed storage URL.
  const handleRead = async (
    resource,
    currentPage = 1,
    totalPages = null
  ) => {
    if (!resource) return;

    setError("");

    const isExternal =
      resource.source_type === "external" ||
      Boolean(
        (resource.url || resource.source_url) &&
        !resource.storage_path &&
        !resource.file_path
      );

    if (isExternal) {
      const externalUrl =
        resource.source_url || resource.url;

      if (externalUrl) {
        window.open(
          externalUrl,
          "_blank",
          "noopener,noreferrer"
        );
      } else {
        setError("This external resource has no valid link.");
      }

      return;
    }

    try {
      const fileUrl =
        await getScientificResourceFileUrl(resource);

      if (!fileUrl) {
        throw new Error(
          "This resource does not have an accessible PDF file."
        );
      }

      const readerResource = {
        ...resource,
        public_url: fileUrl,
        url: fileUrl,
        current_page: currentPage || 1,
        total_pages:
          totalPages || resource.total_pages || null,
      };

      setActiveReader(readerResource);

      try {
        await saveReadingProgress({
          resourceId: resource.id,
          currentPage: currentPage || 1,
          totalPages: totalPages || null,
          completed: false,
        });
      } catch (progressError) {
        console.error(
          "Reading progress could not be saved:",
          progressError
        );
      }
    } catch (err) {
      setError(
        err.message || "Unable to open this scientific PDF."
      );
    }
  };

  const handleCloseReader = () => {
    setActiveReader(null);
  };

  const handleReportSubmitted = () => {
    setReportingResource(null);

    setNotice(
      "Your report has been submitted for review."
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedDiscipline("all");
    setSelectedType("all");
    setSortBy("newest");
  };

  // PDF reader view
  if (activeReader) {
    return (
      <PDFReader
        resource={activeReader}
        fileUrl={activeReader.public_url}
        onDownload={downloadScientificPDF}
        onClose={handleCloseReader}
      />
    );
  }

  return (
    <main className="sv-library-page">

      <section className="sv-library-hero">

        <div className="sv-library-hero-content">

          <div className="sv-library-eyebrow">
            <Library size={16} />
            BIOVERSE SCIENTIFIC KNOWLEDGE
          </div>

          <h1>Scientific Library</h1>

          <p>
            Discover scientific knowledge, explore academic
            resources, share research materials and build your
            personal learning collection.
          </p>

          <button
            type="button"
            className="sv-upload-button"
            onClick={() => setShowUploadModal(true)}
          >
            <Upload size={18} />
            Contribute a PDF
          </button>

        </div>

        <div className="sv-library-statistics">

          <div className="sv-library-stat">
            <BookOpen size={20} />
            <strong>{resources.length}</strong>
            <span>Available resources</span>
          </div>

          <div className="sv-library-stat">
            <FileText size={20} />
            <strong>
              {
                resources.filter(
                  (item) => item.source_type !== "external"
                ).length
              }
            </strong>
            <span>Community PDFs</span>
          </div>

          <div className="sv-library-stat">
            <Library size={20} />
            <strong>
              {referenceStats?.totalCollections ?? 0}
            </strong>
            <span>Resource collections</span>
          </div>

        </div>

      </section>

      {error && (
        <div
          className="sv-library-alert sv-library-error"
          role="alert"
        >
          <AlertCircle size={18} />

          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            ×
          </button>
        </div>
      )}

      {notice && (
        <div
          className="sv-library-alert sv-library-success"
          role="status"
        >
          <span>{notice}</span>

          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      )}

      <nav
        className="sv-library-tabs"
        aria-label="Scientific Library sections"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              className={
                isActive
                  ? "sv-library-tab active"
                  : "sv-library-tab"
              }
              onClick={() => setActiveTab(tab.id)}
              aria-pressed={isActive}
            >
              <Icon size={21} />

              <span className="sv-library-tab-text">
                <strong>{tab.label}</strong>
                <small>{tab.description}</small>
              </span>
            </button>
          );
        })}
      </nav>

      {activeTab === "explore" && (
        <section className="sv-library-section">

          <div className="sv-library-section-heading">

            <div>
              <h2>Explore Scientific Resources</h2>

              <p>
                Browse academic materials shared by the
                scientific community.
              </p>
            </div>

            <button
              type="button"
              className="sv-refresh-button"
              onClick={loadResources}
              disabled={loading}
              aria-label="Refresh resources"
              title="Refresh resources"
            >
              <RefreshCw
                size={17}
                className={
                  loading ? "sv-spinning" : ""
                }
              />
            </button>

          </div>

          <LibraryFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedDiscipline={selectedDiscipline}
            onDisciplineChange={setSelectedDiscipline}
            selectedType={selectedType}
            onTypeChange={setSelectedType}
            sortBy={sortBy}
            onSortChange={setSortBy}
            resultCount={resources.length}
            onClearFilters={clearFilters}
          />

          {loading ? (
            <div className="sv-library-loading">
              <RefreshCw
                size={28}
                className="sv-spinning"
              />

              <p>Loading scientific resources...</p>
            </div>
          ) : resources.length === 0 ? (
            <div className="sv-library-empty">

              <Library size={42} />

              <h3>No resources found</h3>

              <p>
                Try changing your search or filters, or
                contribute the first resource in this category.
              </p>

              <button
                type="button"
                onClick={clearFilters}
              >
                Clear filters
              </button>

            </div>
          ) : (
            <div className="sv-library-resource-grid">

              {resources.map((resource) => (
                <div
                  className="sv-resource-card-wrap"
                  key={resource.id}
                >
                  <ResourceCard
                    resource={resource}
                    onRead={handleRead}
                    onBookmark={handleBookmark}
                    isBookmarked={bookmarkedIds.includes(
                      resource.id
                    )}
                  />

                  {resource.source_type !== "external" && (
                    <button
                      type="button"
                      className="sv-report-resource-button"
                      onClick={() =>
                        setReportingResource(resource)
                      }
                    >
                      Report resource
                    </button>
                  )}
                </div>
              ))}

            </div>
          )}

        </section>
      )}

      {activeTab === "collections" && (
        <section className="sv-library-section">

          <div className="sv-library-section-heading">
            <div>
              <h2>Textbook & Scientific Collections</h2>

              <p>
                Explore trusted external scientific libraries,
                textbook repositories and academic collections.
              </p>
            </div>
          </div>

          <TextbookCollections />

        </section>
      )}

      {activeTab === "my-library" && (
        <section className="sv-library-section">

          <div className="sv-library-section-heading">
            <div>
              <h2>My Scientific Library</h2>

              <p>
                Revisit bookmarked resources and continue
                your scientific reading.
              </p>
            </div>
          </div>

          <MyLibrary onRead={handleRead} />

        </section>
      )}

      {showUploadModal && (
        <UploadPDFModal
          isOpen={showUploadModal}
          onClose={() => setShowUploadModal(false)}
          onUpload={handleUpload}
          isUploading={uploading}
        />
      )}

      {reportingResource && (
        <ReportResourceModal
          resource={reportingResource}
          onClose={() => setReportingResource(null)}
          onSubmitted={handleReportSubmitted}
        />
      )}

    </main>
  );
}