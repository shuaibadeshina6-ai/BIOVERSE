import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Search,
  Plus,
  FileText,
  Quote,
  Bookmark,
  ExternalLink,
  Trash2,
  Copy,
  Download,
  X,
  Library,
  Microscope,
  CheckCircle2,
  Filter,
  Pencil,
  Save,
  GraduationCap,
} from "lucide-react";

import {
  getResearchLiterature,
  addResearchLiterature,
  updateResearchLiterature,
  deleteResearchLiterature,
  getResearchReferences,
  addResearchReference,
  deleteResearchReference,
} from "../../../services/researchLiteratureService";

import {
  getScientificResources,
} from "../../../services/scientificLibraryService";

import {
  RESEARCH_DISCIPLINES,
} from "../../../data/researchConfig";

import "./literature-references.css";

const EMPTY_LITERATURE = {
  title: "",
  author: "",
  year: "",
  journal: "",
  doi: "",
  url: "",
  discipline: "Microbiology",
  studyType: "Experimental",
  findings: "",
  limitations: "",
  researchGap: "",
  notes: "",
  status: "To Read",
};

const EMPTY_REFERENCE = {
  author: "",
  year: "",
  title: "",
  journal: "",
  volume: "",
  issue: "",
  pages: "",
  doi: "",
  url: "",
  referenceType: "Journal Article",
};

const TABS = [
  {
    id: "literature",
    label: "Literature Review",
    icon: BookOpen,
  },
  {
    id: "library",
    label: "Scientific Library",
    icon: Library,
  },
  {
    id: "references",
    label: "References & Citations",
    icon: Quote,
  },
];

function formatDate(value) {
  if (!value) return "Recently added";

  return new Date(value).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function citationText(item) {
  const author = item.author?.trim() || "Unknown author";
  const year = item.year || "n.d.";
  const title = item.title?.trim() || "Untitled publication";

  let result = `${author} (${year}). ${title}.`;

  if (item.journal) {
    result += ` ${item.journal}`;
  }

  if (item.volume) {
    result += `, ${item.volume}`;
  }

  if (item.issue) {
    result += `(${item.issue})`;
  }

  if (item.pages) {
    result += `, ${item.pages}`;
  }

  if (item.doi) {
    const doi = item.doi.replace(
      /^https?:\/\/doi\.org\//,
      ""
    );

    result += ` https://doi.org/${doi}`;
  } else if (item.url) {
    result += ` ${item.url}`;
  }

  return result;
}

function downloadText(filename, content) {
  const blob = new Blob([content], {
    type: "text/plain;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  anchor.click();

  URL.revokeObjectURL(url);
}

function LiteratureModal({
  item,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(
    item ? { ...item } : { ...EMPTY_LITERATURE }
  );

  const update = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.title.trim()) return;

    onSave(form, item?.id);
  };

  return (
    <div className="lr-modal-backdrop">
      <form
        className="lr-modal"
        onSubmit={handleSubmit}
      >
        <div className="lr-modal-heading">
          <div>
            <span className="lr-eyebrow">
              Research Evidence
            </span>

            <h3>
              {item ? "Edit Literature Record" : "Add Literature"}
            </h3>
          </div>

          <button
            type="button"
            className="lr-icon-button"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={19} />
          </button>
        </div>

        <label className="lr-field">
          Publication Title *
          <input
            value={form.title}
            onChange={(event) =>
              update("title", event.target.value)
            }
            placeholder="Enter publication title"
            required
          />
        </label>

        <div className="lr-form-grid">
          <label className="lr-field">
            Author(s)
            <input
              value={form.author}
              onChange={(event) =>
                update("author", event.target.value)
              }
              placeholder="Author names"
            />
          </label>

          <label className="lr-field">
            Publication Year
            <input
              value={form.year}
              onChange={(event) =>
                update("year", event.target.value)
              }
              placeholder="e.g. 2025"
              inputMode="numeric"
            />
          </label>

          <label className="lr-field">
            Journal / Publisher
            <input
              value={form.journal}
              onChange={(event) =>
                update("journal", event.target.value)
              }
              placeholder="Journal name"
            />
          </label>

          <label className="lr-field">
            Discipline
            <select
              value={form.discipline}
              onChange={(event) =>
                update("discipline", event.target.value)
              }
            >
              {RESEARCH_DISCIPLINES.map((discipline) => (
                <option key={discipline} value={discipline}>
                  {discipline}
                </option>
              ))}
            </select>
          </label>

          <label className="lr-field">
            Study Type
            <select
              value={form.studyType}
              onChange={(event) =>
                update("studyType", event.target.value)
              }
            >
              {[
                "Experimental",
                "Observational",
                "Review",
                "Systematic Review",
                "Meta-analysis",
                "Case Study",
                "Other",
              ].map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>

          <label className="lr-field">
            Reading Status
            <select
              value={form.status}
              onChange={(event) =>
                update("status", event.target.value)
              }
            >
              {["To Read", "Reading", "Reviewed"].map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </label>
        </div>

        <label className="lr-field">
          DOI
          <input
            value={form.doi}
            onChange={(event) =>
              update("doi", event.target.value)
            }
            placeholder="10.xxxx/example"
          />
        </label>

        <label className="lr-field">
          Publication URL
          <input
            value={form.url}
            onChange={(event) =>
              update("url", event.target.value)
            }
            placeholder="https://..."
          />
        </label>

        <label className="lr-field">
          Main Findings
          <textarea
            value={form.findings}
            onChange={(event) =>
              update("findings", event.target.value)
            }
            placeholder="What did the researchers discover?"
            rows={3}
          />
        </label>

        <label className="lr-field">
          Limitations
          <textarea
            value={form.limitations}
            onChange={(event) =>
              update("limitations", event.target.value)
            }
            placeholder="What limitations did the study have?"
            rows={3}
          />
        </label>

        <label className="lr-field">
          Identified Research Gap
          <textarea
            value={form.researchGap}
            onChange={(event) =>
              update("researchGap", event.target.value)
            }
            placeholder="What questions remain unanswered?"
            rows={3}
          />
        </label>

        <label className="lr-field">
          Personal Research Notes
          <textarea
            value={form.notes}
            onChange={(event) =>
              update("notes", event.target.value)
            }
            placeholder="Your observations and useful points..."
            rows={3}
          />
        </label>

        <div className="lr-modal-actions">
          <button
            type="button"
            className="lr-button lr-button-light"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="lr-button lr-button-primary"
          >
            <Save size={16} />
            Save Record
          </button>
        </div>
      </form>
    </div>
  );
}

function ReferenceModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    ...EMPTY_REFERENCE,
  });

  const update = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  return (
    <div className="lr-modal-backdrop">
      <form
        className="lr-modal"
        onSubmit={(event) => {
          event.preventDefault();

          if (!form.author.trim() || !form.title.trim()) return;

          onSave(form);
        }}
      >
        <div className="lr-modal-heading">
          <div>
            <span className="lr-eyebrow">
              Reference Manager
            </span>
            <h3>Add Academic Reference</h3>
          </div>

          <button
            type="button"
            className="lr-icon-button"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={19} />
          </button>
        </div>

        <label className="lr-field">
          Reference Type
          <select
            value={form.referenceType}
            onChange={(event) =>
              update("referenceType", event.target.value)
            }
          >
            {[
              "Journal Article",
              "Book",
              "Book Chapter",
              "Conference Paper",
              "Thesis",
              "Website",
              "Other",
            ].map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>

        <div className="lr-form-grid">
          {[
            ["author", "Author(s)", "Smith, J. A."],
            ["year", "Publication Year", "2025"],
            ["title", "Publication Title", "Article title"],
            ["journal", "Journal / Publisher", "Journal name"],
            ["volume", "Volume", "12"],
            ["issue", "Issue", "3"],
            ["pages", "Pages", "45–58"],
            ["doi", "DOI", "10.xxxx/example"],
            ["url", "URL", "https://..."],
          ].map(([field, label, placeholder]) => (
            <label className="lr-field" key={field}>
              {label}
              <input
                value={form[field]}
                onChange={(event) =>
                  update(field, event.target.value)
                }
                placeholder={placeholder}
                required={["author", "title"].includes(field)}
              />
            </label>
          ))}
        </div>

        <div className="lr-modal-actions">
          <button
            type="button"
            className="lr-button lr-button-light"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="lr-button lr-button-primary"
          >
            <Save size={16} />
            Save Reference
          </button>
        </div>
      </form>
    </div>
  );
}

export default function LiteratureReferences() {
  const [activeTab, setActiveTab] = useState("literature");

  const [literature, setLiterature] = useState([]);
  const [references, setReferences] = useState([]);
  const [libraryResources, setLibraryResources] = useState([]);

  const [loadingLibrary, setLoadingLibrary] = useState(false);
  const [libraryError, setLibraryError] = useState("");

  const [search, setSearch] = useState("");
  const [disciplineFilter, setDisciplineFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [showLiteratureModal, setShowLiteratureModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [showReferenceModal, setShowReferenceModal] = useState(false);

  const [notice, setNotice] = useState("");

  useEffect(() => {
    setLiterature(getResearchLiterature());
    setReferences(getResearchReferences());
  }, []);

  useEffect(() => {
    if (!notice) return;

    const timer = setTimeout(() => setNotice(""), 3000);

    return () => clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (activeTab !== "library") return;

    let active = true;

    async function loadLibrary() {
      setLoadingLibrary(true);
      setLibraryError("");

      try {
        const result = await getScientificResources({
          sortBy: "newest",
        });

        if (active) {
          setLibraryResources(Array.isArray(result) ? result : []);
        }
      } catch (error) {
        if (active) {
          setLibraryError(
            error.message || "Unable to load the Scientific Library."
          );
        }
      } finally {
        if (active) setLoadingLibrary(false);
      }
    }

    loadLibrary();

    return () => {
      active = false;
    };
  }, [activeTab]);

  const notify = (message) => setNotice(message);

  const filteredLiterature = useMemo(() => {
    const query = search.toLowerCase().trim();

    return literature.filter((item) => {
      const matchesSearch =
        !query ||
        [
          item.title,
          item.author,
          item.journal,
          item.findings,
          item.researchGap,
          item.discipline,
        ].some((value) =>
          String(value || "").toLowerCase().includes(query)
        );

      const matchesDiscipline =
        disciplineFilter === "all" ||
        item.discipline === disciplineFilter;

      const matchesStatus =
        statusFilter === "all" ||
        item.status === statusFilter;

      return (
        matchesSearch &&
        matchesDiscipline &&
        matchesStatus
      );
    });
  }, [literature, search, disciplineFilter, statusFilter]);

  const filteredLibrary = useMemo(() => {
    const query = search.toLowerCase().trim();

    return libraryResources.filter((item) => {
      const matchesSearch =
        !query ||
        `${item.title || ""} ${item.authors || ""} ${item.description || ""} ${item.discipline || ""}`
          .toLowerCase()
          .includes(query);

      const matchesDiscipline =
        disciplineFilter === "all" ||
        item.discipline === disciplineFilter;

      return matchesSearch && matchesDiscipline;
    });
  }, [libraryResources, search, disciplineFilter]);

  const saveLiterature = (form, id) => {
    try {
      if (id) {
        updateResearchLiterature(id, form);

        setLiterature(getResearchLiterature());
        notify("Literature record updated.");
      } else {
        addResearchLiterature(form);

        setLiterature(getResearchLiterature());
        notify("Literature record saved.");
      }

      setShowLiteratureModal(false);
      setEditingItem(null);
    } catch (error) {
      notify(error.message);
    }
  };

  const removeLiterature = (id) => {
    if (!window.confirm("Delete this literature record?")) return;

    try {
      deleteResearchLiterature(id);
      setLiterature(getResearchLiterature());
      notify("Literature record deleted.");
    } catch (error) {
      notify(error.message);
    }
  };

  const saveReference = (form) => {
    try {
      addResearchReference(form);
      setReferences(getResearchReferences());
      setShowReferenceModal(false);
      notify("Reference saved successfully.");
    } catch (error) {
      notify(error.message);
    }
  };

  const removeReference = (id) => {
    if (!window.confirm("Delete this reference?")) return;

    try {
      deleteResearchReference(id);
      setReferences(getResearchReferences());
      notify("Reference deleted.");
    } catch (error) {
      notify(error.message);
    }
  };

  const copyText = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      notify("Copied to clipboard.");
    } catch {
      notify("Clipboard access is unavailable.");
    }
  };

  const addLibraryToLiterature = (resource) => {
    try {
      addResearchLiterature({
        title: resource.title,
        author: resource.authors || "",
        discipline: resource.discipline || "Biology",
        url: resource.url || resource.public_url || "",
        notes: "Added from the BIOVERSE Scientific Library.",
        status: "To Read",
      });

      setLiterature(getResearchLiterature());
      setActiveTab("literature");
      notify("Library resource added to your literature collection.");
    } catch (error) {
      notify(error.message);
    }
  };

  const exportReferences = () => {
    const content = references
      .map(citationText)
      .sort((a, b) => a.localeCompare(b))
      .join("\n\n");

    if (!content) {
      notify("You have no references to export.");
      return;
    }

    downloadText("BIOVERSE-Reference-List.txt", content);
  };

  const reviewedCount = literature.filter(
    (item) => item.status === "Reviewed"
  ).length;

  const researchGaps = literature.filter(
    (item) => item.researchGap?.trim()
  ).length;

  return (
    <main className="lr-page">
      {notice && (
        <div className="lr-notice">
          <CheckCircle2 size={18} />
          <span>{notice}</span>
          <button onClick={() => setNotice("")}>
            <X size={16} />
          </button>
        </div>
      )}

      <section className="lr-hero">
        <div className="lr-hero-copy">
          <span className="lr-eyebrow">
            BIOVERSE RESEARCH WORKSPACE
          </span>

          <h1>Literature & References Centre</h1>

          <p>
            Build a stronger foundation for your research.
            Organise scientific evidence, identify research gaps
            and manage academic references in one workspace.
          </p>
        </div>

        <div className="lr-hero-icon">
          <Microscope size={58} strokeWidth={1.3} />
        </div>
      </section>

      <section className="lr-stats">
        <article className="lr-stat-card">
          <BookOpen />
          <div>
            <strong>{literature.length}</strong>
            <span>Literature Records</span>
          </div>
        </article>

        <article className="lr-stat-card">
          <CheckCircle2 />
          <div>
            <strong>{reviewedCount}</strong>
            <span>Reviewed Sources</span>
          </div>
        </article>

        <article className="lr-stat-card">
          <GraduationCap />
          <div>
            <strong>{researchGaps}</strong>
            <span>Research Gaps Identified</span>
          </div>
        </article>

        <article className="lr-stat-card">
          <Quote />
          <div>
            <strong>{references.length}</strong>
            <span>Saved References</span>
          </div>
        </article>
      </section>

      <nav className="lr-tabs" aria-label="Literature centre sections">
        {TABS.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              className={activeTab === tab.id ? "active" : ""}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={17} />
              {tab.label}
            </button>
          );
        })}
      </nav>

      <section className="lr-toolbar">
        <label className="lr-search">
          <Search size={18} />
          <input
                        value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={
              activeTab === "library"
                ? "Search scientific resources..."
                : "Search titles, authors, findings..."
            }
          />
        </label>

        <label className="lr-filter">
          <Filter size={16} />
          <select
            value={disciplineFilter}
            onChange={(event) =>
              setDisciplineFilter(event.target.value)
            }
          >
            <option value="all">All disciplines</option>
            {RESEARCH_DISCIPLINES.map((discipline) => (
              <option key={discipline} value={discipline}>
                {discipline}
              </option>
            ))}
          </select>
        </label>

        {activeTab === "literature" && (
          <label className="lr-filter">
            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
            >
              <option value="all">All statuses</option>
              <option value="To Read">To Read</option>
              <option value="Reading">Reading</option>
              <option value="Reviewed">Reviewed</option>
            </select>
          </label>
        )}

        {activeTab === "literature" && (
          <button
            className="lr-button lr-button-primary"
            onClick={() => {
              setEditingItem(null);
              setShowLiteratureModal(true);
            }}
          >
            <Plus size={17} />
            Add Literature
          </button>
        )}

        {activeTab === "references" && (
          <>
            <button
              className="lr-button lr-button-light"
              onClick={exportReferences}
            >
              <Download size={17} />
              Export List
            </button>

            <button
              className="lr-button lr-button-primary"
              onClick={() => setShowReferenceModal(true)}
            >
              <Plus size={17} />
              Add Reference
            </button>
          </>
        )}
      </section>

      {activeTab === "literature" && (
        <section className="lr-content-section">
          <div className="lr-section-heading">
            <div>
              <span className="lr-eyebrow">YOUR RESEARCH EVIDENCE</span>
              <h2>Literature Collection</h2>
              <p>
                Organise publications, evaluate findings and record
                unanswered research questions.
              </p>
            </div>
            <span className="lr-result-count">
              {filteredLiterature.length} records
            </span>
          </div>

          {filteredLiterature.length === 0 ? (
            <div className="lr-empty-state">
              <BookOpen size={36} />
              <h3>No literature records found</h3>
              <p>
                Add a publication or adjust your search and filters.
              </p>
              <button
                className="lr-button lr-button-primary"
                onClick={() => {
                  setEditingItem(null);
                  setShowLiteratureModal(true);
                }}
              >
                <Plus size={17} />
                Add First Record
              </button>
            </div>
          ) : (
            <div className="lr-literature-grid">
              {filteredLiterature.map((item) => (
                <article className="lr-literature-card" key={item.id}>
                  <div className="lr-card-topline">
                    <span className="lr-category-tag">
                      {item.discipline || "General Biology"}
                    </span>

                    <span
                      className={`lr-status-tag ${
                        item.status === "Reviewed"
                          ? "status-reviewed"
                          : item.status === "Reading"
                          ? "status-reading"
                          : "status-pending"
                      }`}
                    >
                      {item.status || "To Read"}
                    </span>
                  </div>

                  <h3>{item.title}</h3>

                  <p className="lr-publication-meta">
                    {item.author || "Unknown author"}
                    {item.year ? ` · ${item.year}` : ""}
                    {item.journal ? ` · ${item.journal}` : ""}
                  </p>

                  {item.findings && (
                    <div className="lr-insight">
                      <strong>Main findings</strong>
                      <p>{item.findings}</p>
                    </div>
                  )}

                  {item.researchGap && (
                    <div className="lr-gap">
                      <strong>
                        <GraduationCap size={15} />
                        Research gap
                      </strong>
                      <p>{item.researchGap}</p>
                    </div>
                  )}

                  <div className="lr-card-footer">
                    <span>
                      {formatDate(item.updatedAt || item.createdAt)}
                    </span>

                    <div className="lr-card-actions">
                      <button
                        className="lr-icon-button"
                        title="Copy citation"
                        aria-label="Copy citation"
                        onClick={() => copyText(citationText(item))}
                      >
                        <Copy size={16} />
                      </button>

                      {item.url && (
                        <a
                          className="lr-icon-button"
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Open publication"
                          aria-label="Open publication"
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}

                      <button
                        className="lr-icon-button"
                        title="Edit record"
                        aria-label="Edit record"
                        onClick={() => {
                          setEditingItem(item);
                          setShowLiteratureModal(true);
                        }}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        className="lr-icon-button lr-danger-button"
                        title="Delete record"
                        aria-label="Delete record"
                        onClick={() => removeLiterature(item.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === "library" && (
        <section className="lr-content-section">
          <div className="lr-section-heading">
            <div>
              <span className="lr-eyebrow">BIOVERSE KNOWLEDGE BASE</span>
              <h2>Scientific Library</h2>
              <p>
                Explore published scientific resources and add useful
                materials to your personal literature collection.
              </p>
            </div>

            <span className="lr-result-count">
              {filteredLibrary.length} resources
            </span>
          </div>

          {loadingLibrary ? (
            <div className="lr-empty-state">
              <div className="lr-loader" />
              <h3>Loading scientific resources...</h3>
              <p>Please wait while the library is retrieved.</p>
            </div>
          ) : libraryError ? (
            <div className="lr-empty-state lr-error-state">
              <Library size={36} />
              <h3>Unable to load the library</h3>
              <p>{libraryError}</p>
              <button
                className="lr-button lr-button-primary"
                onClick={() => setActiveTab("literature")}
              >
                Return to Literature
              </button>
            </div>
          ) : filteredLibrary.length === 0 ? (
            <div className="lr-empty-state">
              <Library size={36} />
              <h3>No matching resources</h3>
              <p>
                Try another search term or select a different discipline.
              </p>
            </div>
          ) : (
            <div className="lr-library-grid">
              {filteredLibrary.map((resource) => {
                const resourceUrl =
                  resource.url || resource.public_url || "";

                return (
                  <article
                    className="lr-library-card"
                    key={resource.id}
                  >
                    <div className="lr-library-icon">
                      <FileText size={25} />
                    </div>

                    <div className="lr-library-card-content">
                      <span className="lr-category-tag">
                        {resource.discipline || "General Biology"}
                      </span>

                      <h3>{resource.title}</h3>

                      <p className="lr-publication-meta">
                        {resource.authors || "Author not specified"}
                      </p>

                      {resource.description && (
                        <p className="lr-resource-description">
                          {resource.description}
                        </p>
                      )}

                      <div className="lr-library-actions">
                        {resourceUrl && (
                          <a
                            href={resourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="lr-button lr-button-light"
                          >
                            <ExternalLink size={16} />
                            Open Resource
                          </a>
                        )}

                        <button
                          className="lr-button lr-button-primary"
                          onClick={() =>
                            addLibraryToLiterature(resource)
                          }
                        >
                          <Bookmark size={16} />
                          Add to Literature
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {activeTab === "references" && (
        <section className="lr-content-section">
          <div className="lr-section-heading">
            <div>
              <span className="lr-eyebrow">ACADEMIC REFERENCING</span>
              <h2>References & Citations</h2>
              <p>
                Keep your academic sources organised and generate
                copy-ready reference entries.
              </p>
            </div>

            <span className="lr-result-count">
              {references.length} references
            </span>
          </div>

          {references.length === 0 ? (
            <div className="lr-empty-state">
              <Quote size={36} />
              <h3>Your reference list is empty</h3>
              <p>
                Add books, journal articles, theses and other academic
                sources to build your reference collection.
              </p>
              <button
                className="lr-button lr-button-primary"
                onClick={() => setShowReferenceModal(true)}
              >
                <Plus size={17} />
                Add First Reference
              </button>
            </div>
          ) : (
            <div className="lr-reference-list">
              {references
                .filter((item) => {
                  const query = search.toLowerCase().trim();

                  if (!query) return true;

                  return [
                    item.author,
                    item.title,
                    item.journal,
                    item.year,
                    item.referenceType,
                  ].some((value) =>
                    String(value || "")
                      .toLowerCase()
                      .includes(query)
                  );
                })
                .map((item) => (
                  <article
                    className="lr-reference-card"
                    key={item.id}
                  >
                    <div className="lr-reference-icon">
                      <Quote size={21} />
                    </div>

                    <div className="lr-reference-content">
                      <span className="lr-category-tag">
                        {item.referenceType || "Academic Source"}
                      </span>

                      <p>{citationText(item)}</p>

                      <div className="lr-reference-actions">
                        <button
                          className="lr-button lr-button-light"
                          onClick={() => copyText(citationText(item))}
                        >
                          <Copy size={15} />
                          Copy Citation
                        </button>

                        {item.url && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="lr-button lr-button-light"
                          >
                            <ExternalLink size={15} />
                            Open Source
                          </a>
                        )}

                        <button
                          className="lr-icon-button lr-danger-button"
                          title="Delete reference"
                          aria-label="Delete reference"
                          onClick={() => removeReference(item.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
            </div>
          )}
        </section>
      )}

      {showLiteratureModal && (
        <LiteratureModal
          item={editingItem}
          onClose={() => {
            setShowLiteratureModal(false);
            setEditingItem(null);
          }}
          onSave={saveLiterature}
        />
      )}

      {showReferenceModal && (
        <ReferenceModal
          onClose={() => setShowReferenceModal(false)}
          onSave={saveReference}
        />
      )}
    </main>
  );
}