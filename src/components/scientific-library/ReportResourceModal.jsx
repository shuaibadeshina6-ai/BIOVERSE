import React, { useState } from "react";
import { AlertTriangle, X, LoaderCircle } from "lucide-react";
import { reportScientificResource } from "../../services/scientificLibraryService";

const REPORT_REASONS = [
  "Copyright or ownership concern",
  "Incorrect or misleading scientific information",
  "Inappropriate content",
  "Broken or unreadable document",
  "Spam or suspicious material",
  "Other",
];

export default function ReportResourceModal({
  resource,
  onClose,
  onSuccess,
}) {
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!resource) return null;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!reason) {
      setError("Please select a reason for your report.");
      return;
    }

    setSubmitting(true);

    try {
      await reportScientificResource({
        resourceId: resource.id,
        reason,
        details,
      });

      onSuccess?.();
      onClose?.();
    } catch (err) {
      setError(err.message || "Unable to submit your report.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="sv-report-overlay"
      onMouseDown={event => {
        if (event.target === event.currentTarget && !submitting) {
          onClose?.();
        }
      }}
    >
      <section
        className="sv-report-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sv-report-title"
      >
        <header className="sv-report-header">
          <div className="sv-report-heading-icon">
            <AlertTriangle size={22} />
          </div>

          <div>
            <h2 id="sv-report-title">Report resource</h2>
            <p>Help us maintain a reliable scientific library.</p>
          </div>

          <button
            type="button"
            className="sv-report-close"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close report form"
          >
            <X size={20} />
          </button>
        </header>

        <div className="sv-report-resource">
          <strong>{resource.title}</strong>
          <span>{resource.discipline || "General Biology"}</span>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="sv-report-reason">
            Why are you reporting this resource?
          </label>

          <select
            id="sv-report-reason"
            value={reason}
            onChange={event => setReason(event.target.value)}
            required
          >
            <option value="">Select a reason</option>

            {REPORT_REASONS.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <label htmlFor="sv-report-details">
            Additional information (optional)
          </label>

          <textarea
            id="sv-report-details"
            value={details}
            onChange={event => setDetails(event.target.value)}
            placeholder="Explain the issue so the library team can review it..."
            rows={4}
            maxLength={2000}
          />

          <small className="sv-report-counter">
            {details.length}/2000 characters
          </small>

          {error && (
            <div className="sv-report-error" role="alert">
              {error}
            </div>
          )}

          <footer className="sv-report-actions">
            <button
              type="button"
              className="sv-report-cancel"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="sv-report-submit"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <LoaderCircle size={17} className="sv-spinning" />
                  Submitting...
                </>
              ) : (
                "Submit report"
              )}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}