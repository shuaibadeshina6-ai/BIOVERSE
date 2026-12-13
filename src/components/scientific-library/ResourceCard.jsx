import React from "react";
import {
  BookOpen,
  FileText,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  Eye,
  Download,
  Microscope,
  Globe,
} from "lucide-react";

export default function ResourceCard({
  resource,
  onRead,
  onBookmark,
  isBookmarked = false,
  showUploader = true,
}) {
  if (!resource) return null;

  const isExternal =
    resource.source_type === "external" ||
    Boolean(resource.url && !resource.file_path);

  const title = resource.title || "Untitled resource";

  const authors = Array.isArray(resource.authors)
    ? resource.authors.join(", ")
    : resource.author || "Author not specified";

  const discipline =
    resource.discipline || resource.discipline_name || "General Science";

  const description =
    resource.description || "No description provided.";

  const handlePrimaryAction = () => {
    if (onRead) {
      onRead(resource);
      return;
    }

    if (isExternal && resource.url) {
      window.open(resource.url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <article className="sv-resource-card">
      <div className="sv-resource-card-top">
        <div className="sv-resource-icon">
          {isExternal ? (
            <Globe size={23} />
          ) : (
            <FileText size={23} />
          )}
        </div>

        <span
          className={`sv-resource-badge ${
            isExternal ? "external" : "uploaded"
          }`}
        >
          {isExternal ? "External Resource" : "BIOVERSE PDF"}
        </span>

        {onBookmark && (
          <button
            type="button"
            className="sv-bookmark-button"
            onClick={() => onBookmark(resource)}
            aria-label={
              isBookmarked
                ? "Remove bookmark"
                : "Bookmark resource"
            }
            title={
              isBookmarked
                ? "Remove bookmark"
                : "Save to my library"
            }
          >
            {isBookmarked ? (
              <BookmarkCheck size={19} />
            ) : (
              <Bookmark size={19} />
            )}
          </button>
        )}
      </div>

      <div className="sv-resource-card-content">
        <p className="sv-resource-discipline">
          <Microscope size={13} />
          {discipline}
        </p>

        <h3>{title}</h3>

        <p className="sv-resource-authors">{authors}</p>

        <p className="sv-resource-description">
          {description}
        </p>

        <div className="sv-resource-metadata">
          {resource.level && (
            <span>{resource.level}</span>
          )}

          {resource.file_size && (
            <span>{resource.file_size}</span>
          )}

          {resource.pages && (
            <span>{resource.pages} pages</span>
          )}

          {resource.access && (
            <span>{resource.access}</span>
          )}
        </div>

        {showUploader && resource.uploader_name && (
          <p className="sv-resource-uploader">
            Shared by {resource.uploader_name}
          </p>
        )}
      </div>

      <div className="sv-resource-card-actions">
        <button
          type="button"
          className="sv-resource-primary-action"
          onClick={handlePrimaryAction}
          disabled={!isExternal && !resource.file_path && !onRead}
        >
          {isExternal ? (
            <>
              <ExternalLink size={16} />
              Visit Resource
            </>
          ) : (
            <>
              <Eye size={16} />
              Read PDF
            </>
          )}
        </button>

        {!isExternal && resource.file_path && (
          <button
            type="button"
            className="sv-resource-secondary-action"
            onClick={() => onRead?.(resource)}
            title="Open PDF reader"
          >
            <BookOpen size={17} />
          </button>
        )}

        {isExternal && resource.url && (
          <a
            className="sv-resource-secondary-action"
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open external resource"
          >
            <Download size={17} />
          </a>
        )}
      </div>
    </article>
  );
}