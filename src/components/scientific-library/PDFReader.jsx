import React, { useState, useEffect } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Download,
  Maximize2,
  Minimize2,
  FileText,
  ExternalLink,
} from "lucide-react";

export default function PDFReader({
  resource,
  fileUrl,
  onClose,
  onDownload,
}) {
  const [zoom, setZoom] = useState(100);
  const [page, setPage] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState("");

  const pdfUrl =
    fileUrl ||
    resource?.public_url ||
    resource?.url ||
    "";

  useEffect(() => {
    setZoom(100);
    setPage(1);
    setDownloadError("");
  }, [pdfUrl]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && isFullscreen) {
        setIsFullscreen(false);
      } else if (event.key === "Escape") {
        onClose?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreen, onClose]);

  const handleDownload = async () => {
    if (!onDownload || downloading) return;

    setDownloading(true);
    setDownloadError("");

    try {
      await onDownload(resource);
    } catch (error) {
      setDownloadError(
        error.message || "PDF download failed."
      );
    } finally {
      setDownloading(false);
    }
  };

  if (!resource || !pdfUrl) {
    return (
      <div className="sv-pdf-reader-error">
        <FileText size={35} />

        <h3>Document unavailable</h3>

        <p>
          This PDF could not be opened. Check its file link
          or try again later.
        </p>

        <button type="button" onClick={onClose}>
          Close
        </button>
      </div>
    );
  }

  const changeZoom = (amount) => {
    setZoom((current) =>
      Math.min(200, Math.max(50, current + amount))
    );
  };

  return (
    <div
      className={`sv-pdf-reader ${
        isFullscreen ? "fullscreen" : ""
      }`}
      style={{
        "--sv-pdf-zoom": `${zoom}%`,
      }}
    >
      <header className="sv-pdf-reader-header">

        <div className="sv-pdf-reader-document">
          <FileText size={21} />

          <div>
            <strong>
              {resource.title || "Scientific Document"}
            </strong>

            <span>
              {resource.authors || "BIOVERSE Library"}
            </span>
          </div>
        </div>

        <div className="sv-pdf-reader-controls">

          <button
            type="button"
            onClick={() => changeZoom(-10)}
            disabled={zoom <= 50}
            aria-label="Zoom out"
          >
            <ZoomOut size={18} />
          </button>

          <span>{zoom}%</span>

          <button
            type="button"
            onClick={() => changeZoom(10)}
            disabled={zoom >= 200}
            aria-label="Zoom in"
          >
            <ZoomIn size={18} />
          </button>

          <button
            type="button"
            onClick={() =>
              setIsFullscreen((current) => !current)
            }
            aria-label={
              isFullscreen
                ? "Exit fullscreen"
                : "Fullscreen"
            }
          >
            {isFullscreen ? (
              <Minimize2 size={18} />
            ) : (
              <Maximize2 size={18} />
            )}
          </button>

          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open PDF in new tab"
            title="Open in new tab"
          >
            <ExternalLink size={18} />
          </a>

          <button
            type="button"
            onClick={handleDownload}
            disabled={!onDownload || downloading}
            aria-label="Download PDF"
            title="Download PDF"
          >
            <Download size={18} />

            {downloading ? "Downloading..." : ""}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reader"
          >
            <X size={20} />
          </button>

        </div>
      </header>

      {downloadError && (
        <div
          className="sv-library-alert sv-library-error"
          role="alert"
        >
          {downloadError}
        </div>
      )}

      <div className="sv-pdf-reader-body">

        <div className="sv-pdf-reader-page-controls">

          <button
            type="button"
            onClick={() =>
              setPage((current) =>
                Math.max(1, current - 1)
              )
            }
            disabled={page <= 1}
            aria-label="Previous page"
          >
            <ChevronLeft size={18} />
          </button>

          <span>Page {page}</span>

          <button
            type="button"
            onClick={() =>
              setPage((current) => current + 1)
            }
            aria-label="Next page"
          >
            <ChevronRight size={18} />
          </button>

        </div>

        <div className="sv-pdf-reader-frame">

          <iframe
            key={`${pdfUrl}-${page}`}
            src={`${pdfUrl}#page=${page}&zoom=${zoom}`}
            title={resource.title || "Scientific PDF"}
            className="sv-pdf-iframe"
          />

        </div>

      </div>
    </div>
  );
}