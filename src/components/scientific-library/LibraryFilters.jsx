import React from "react";
import {
  Search,
  Filter,
  SlidersHorizontal,
  X,
} from "lucide-react";

const DISCIPLINES = [
  "All Disciplines",
  "Biology",
  "Biochemistry",
  "Microbiology",
  "Botany",
  "Zoology",
  "Anatomy",
  "Physiology",
  "Genetics",
  "Molecular Biology",
  "Cell Biology",
  "Ecology",
  "Evolutionary Biology",
  "Neuroscience",
  "Immunology",
  "Parasitology",
  "Virology",
  "Mycology",
  "Biotechnology",
  "Pharmacology",
  "Biomedical Science",
  "Marine Biology",
  "Environmental Biology",
  "Bioinformatics",
];

const RESOURCE_TYPES = [
  "All Resources",
  "Uploaded PDFs",
  "External Resources",
];

export default function LibraryFilters({
  searchQuery = "",
  onSearchChange,
  selectedDiscipline = "All Disciplines",
  onDisciplineChange,
  selectedType = "All Resources",
  onTypeChange,
  sortBy = "recent",
  onSortChange,
  resultCount = 0,
  onClearFilters,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedDiscipline !== "All Disciplines" ||
    selectedType !== "All Resources" ||
    sortBy !== "recent";

  return (
    <section className="sv-library-filters">
      <div className="sv-library-filter-heading">
        <div>
          <span className="sv-library-eyebrow">
            EXPLORE THE COLLECTION
          </span>

          <h2>Find Scientific Resources</h2>

          <p>
            Search textbooks, research papers, study materials,
            and scientific PDFs.
          </p>
        </div>

        <div className="sv-library-result-count">
          <Filter size={16} />
          <span>{resultCount} resources</span>
        </div>
      </div>

      <div className="sv-library-search">
        <Search size={19} />

        <input
          type="search"
          value={searchQuery}
          onChange={(event) =>
            onSearchChange?.(event.target.value)
          }
          placeholder="Search titles, authors, topics..."
          aria-label="Search scientific resources"
        />

        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange?.("")}
            aria-label="Clear search"
          >
            <X size={17} />
          </button>
        )}
      </div>

      <div className="sv-library-filter-controls">
        <label className="sv-library-filter-field">
          <span>Discipline</span>

          <select
            value={selectedDiscipline}
            onChange={(event) =>
              onDisciplineChange?.(event.target.value)
            }
          >
            {DISCIPLINES.map((discipline) => (
              <option key={discipline} value={discipline}>
                {discipline}
              </option>
            ))}
          </select>
        </label>

        <label className="sv-library-filter-field">
          <span>Resource type</span>

          <select
            value={selectedType}
            onChange={(event) =>
              onTypeChange?.(event.target.value)
            }
          >
            {RESOURCE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="sv-library-filter-field">
          <span>Sort by</span>

          <select
            value={sortBy}
            onChange={(event) =>
              onSortChange?.(event.target.value)
            }
          >
            <option value="recent">Recently added</option>
            <option value="oldest">Oldest first</option>
            <option value="title">Title (A–Z)</option>
            <option value="popular">Most popular</option>
          </select>
        </label>
      </div>

      <div className="sv-library-filter-footer">
        <span>
          <SlidersHorizontal size={15} />
          Refine your library search
        </span>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="sv-library-clear-filters"
          >
            <X size={14} />
            Clear filters
          </button>
        )}
      </div>
    </section>
  );
}