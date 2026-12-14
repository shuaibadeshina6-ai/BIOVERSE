import React, { useRef, useState } from "react";
import {
  X,
  Upload,
  FileText,
  AlertCircle,
  CheckCircle,
  RefreshCw,
} from "lucide-react";

const DISCIPLINES = [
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

const MAX_FILE_SIZE = 50 * 1024 * 1024;

export default function UploadPDFModal({
  isOpen,
  onClose,
  onUpload,
  isUploading = false,
}) {
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    title: "",
    authors: "",
    discipline: "Biology",
    description: "",
    level: "All Levels",
  });

  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const openFilePicker = () => {
    if (isUploading) return;

    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    setError("");

    const isPDF =
      selectedFile.type === "application/pdf" ||
      selectedFile.name.toLowerCase().endsWith(".pdf");

    if (!isPDF) {
      setFile(null);
      setError("Only PDF documents are accepted.");
      event.target.value = "";
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setFile(null);
      setError("The PDF exceeds the 50 MB upload limit.");
      event.target.value = "";
      return;
    }

    setFile(selectedFile);

    if (!form.title.trim()) {
      setForm((previous) => ({
        ...previous,
        title: selectedFile.name.replace(/\.pdf$/i, ""),
      }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!file) {
      setError("Please select a PDF document first.");
      return;
    }

    if (!form.title.trim()) {
      setError("Please enter the resource title.");
      return;
    }

    try {
      await onUpload?.({
        file,
        title: form.title.trim(),
        authors: form.authors.trim(),
        discipline: form.discipline,
        description: form.description.trim(),
        level: form.level,
      });
    } catch (uploadError) {
      setError(
        uploadError?.message ||
          "Upload failed. Please try again."
      );
    }
  };

  return (
    <div
      className="sv-upload-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (
          event.target === event.currentTarget &&
          !isUploading
        ) {
          onClose?.();
        }
      }}
    >
      <section
        className="sv-upload-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sv-upload-title"
      >
        <header className="sv-upload-header">
          <div>
            <span className="sv-library-eyebrow">
              COMMUNITY CONTRIBUTION
            </span>

            <h2 id="sv-upload-title">
              Upload Scientific PDF
            </h2>

            <p>
              Share useful scientific learning materials
              with the BIOVERSE community.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isUploading}
            aria-label="Close upload window"
          >
            <X size={21} />
          </button>
        </header>

        <form onSubmit={handleSubmit}>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            disabled={isUploading}
            aria-label="Choose a scientific PDF"
            style={{
              position: "absolute",
              width: "1px",
              height: "1px",
              padding: 0,
              margin: "-1px",
              overflow: "hidden",
              clip: "rect(0, 0, 0, 0)",
              whiteSpace: "nowrap",
              border: 0,
            }}
          />

          <button
            type="button"
            className="sv-upload-file-area"
            onClick={openFilePicker}
            disabled={isUploading}
            style={{
              width: "100%",
              cursor: isUploading ? "not-allowed" : "pointer",
              font: "inherit",
              color: "inherit",
              textAlign: "center",
            }}
          >
            {file ? (
              <>
                <CheckCircle size={30} />

                <strong
                  style={{
                    overflowWrap: "anywhere",
                  }}
                >
                  {file.name}
                </strong>

                <span>
                  {(file.size / (1024 * 1024)).toFixed(2)} MB
                </span>

                <span>Tap to choose a different PDF</span>
              </>
            ) : (
              <>
                <Upload size={30} />

                <strong>Select a PDF document</strong>

                <span>
                  PDF format · Maximum size: 50 MB
                </span>

                <span>Tap here to browse your files</span>
              </>
            )}
          </button>

          <div className="sv-upload-fields">
            <label>
              Resource title *
              <input
                type="text"
                value={form.title}
                onChange={(event) =>
                  updateField("title", event.target.value)
                }
                placeholder="Enter the document title"
                maxLength={180}
                required
              />
            </label>

            <label>
              Author(s)
              <input
                type="text"
                value={form.authors}
                onChange={(event) =>
                  updateField("authors", event.target.value)
                }
                placeholder="Author or authors"
                maxLength={180}
              />
            </label>

            <label>
              Scientific discipline *
              <select
                value={form.discipline}
                onChange={(event) =>
                  updateField("discipline", event.target.value)
                }
              >
                {DISCIPLINES.map((discipline) => (
                  <option
                    key={discipline}
                    value={discipline}
                  >
                    {discipline}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Academic level
              <select
                value={form.level}
                onChange={(event) =>
                  updateField("level", event.target.value)
                }
              >
                <option>All Levels</option>
                <option>100 Level</option>
                <option>200 Level</option>
                <option>300 Level</option>
                <option>400 Level</option>
                <option>500 Level</option>
                <option>Postgraduate</option>
                <option>Research</option>
              </select>
            </label>

            <label>
              Description
              <textarea
                value={form.description}
                onChange={(event) =>
                  updateField(
                    "description",
                    event.target.value
                  )
                }
                placeholder="Briefly describe this resource..."
                rows={4}
                maxLength={1000}
              />
            </label>
          </div>

          {error && (
            <div
              className="sv-upload-error"
              role="alert"
            >
              <AlertCircle size={17} />
              {error}
            </div>
          )}

          <div className="sv-upload-notice">
            <FileText size={17} />

            <span>
              Only upload documents you own or have
              permission to share. Respect copyright
              and licensing.
            </span>
          </div>

          <footer className="sv-upload-actions">
            <button
              type="button"
              onClick={onClose}
              disabled={isUploading}
              className="sv-upload-cancel"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isUploading || !file}
              className="sv-upload-submit"
            >
              {isUploading ? (
                <RefreshCw size={17} />
              ) : (
                <Upload size={17} />
              )}

              {isUploading ? "Uploading..." : "Upload PDF"}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}