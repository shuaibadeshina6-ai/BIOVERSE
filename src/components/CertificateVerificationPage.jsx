import React, { useState } from "react";
import {
  ShieldCheck,
  Search,
  Award,
  CalendarDays,
  BookOpen,
  AlertCircle,
  CheckCircle2,
  XCircle,
  LoaderCircle,
  ArrowLeft,
  Microscope,
} from "lucide-react";

import { verifyBioverseCertificate } from "../services/certificateVerificationService.js";

export default function CertificateVerificationPage() {
  const [certificateNumber, setCertificateNumber] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleVerification = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setCertificate(null);

    try {
      const result = await verifyBioverseCertificate(
        certificateNumber
      );

      setCertificate(result);

      if (!result?.found) {
        setError("No certificate matches this reference number.");
      }
    } catch (err) {
      setError(
        err.message || "Certificate verification failed."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString(undefined, {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <main className="cv-page">
      <style>{`
        .cv-page {
          min-height: 100vh;
          padding: 30px 18px 60px;
          background: #f3f8f7;
          color: #183b35;
          font-family: inherit;
        }

        .cv-container {
          width: 100%;
          max-width: 850px;
          margin: 0 auto;
        }

        .cv-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 65px;
        }

        .cv-brand {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .cv-brand-icon {
          width: 44px;
          height: 44px;
          display: grid;
          place-items: center;
          border-radius: 13px;
          color: white;
          background: #087d68;
        }

        .cv-brand strong {
          display: block;
          font-size: 17px;
          letter-spacing: 1.4px;
        }

        .cv-brand small {
          color: #71857f;
          font-size: 11px;
        }

        .cv-security {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #087d68;
          font-size: 12px;
          font-weight: 700;
        }

        .cv-hero {
          text-align: center;
          margin-bottom: 35px;
        }

        .cv-hero-icon {
          width: 76px;
          height: 76px;
          margin: 0 auto 20px;
          display: grid;
          place-items: center;
          border-radius: 24px;
          background: #dff3ed;
          color: #087d68;
        }

        .cv-eyebrow {
          color: #07836c;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .cv-hero h1 {
          margin: 12px 0;
          font-size: clamp(29px, 6vw, 43px);
          line-height: 1.12;
          letter-spacing: -1.5px;
        }

        .cv-hero p {
          max-width: 550px;
          margin: 0 auto;
          color: #71857f;
          line-height: 1.8;
          font-size: 14px;
        }

        .cv-card {
          padding: 30px;
          border: 1px solid #e0ebe7;
          border-radius: 22px;
          background: white;
          box-shadow: 0 15px 45px rgba(20, 65, 54, 0.07);
        }

        .cv-card h2 {
          margin: 0 0 9px;
          font-size: 19px;
        }

        .cv-card-description {
          margin: 0 0 23px;
          color: #84948e;
          font-size: 13px;
          line-height: 1.7;
        }

        .cv-form {
          display: flex;
          gap: 10px;
        }

        .cv-input {
          flex: 1;
          min-width: 0;
          height: 53px;
          padding: 0 16px;
          border: 1px solid #dce8e3;
          border-radius: 11px;
          outline: none;
          background: #f9fcfb;
          color: #183b35;
          font-size: 14px;
        }

        .cv-input:focus {
          border-color: #07836c;
          box-shadow: 0 0 0 3px rgba(7, 131, 108, 0.1);
        }

        .cv-button {
          min-width: 145px;
          height: 53px;
          padding: 0 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border: none;
          border-radius: 11px;
          background: #087d68;
          color: white;
          font-weight: 700;
          cursor: pointer;
        }

        .cv-button:disabled {
          opacity: 0.65;
          cursor: wait;
        }

        .cv-error {
          margin-top: 18px;
          padding: 14px;
          display: flex;
          align-items: center;
          gap: 10px;
          border-radius: 11px;
          background: #fff0ef;
          color: #b53d36;
          font-size: 13px;
        }

        .cv-result {
          margin-top: 24px;
          padding: 23px;
          border: 1px solid #bce6d5;
          border-radius: 16px;
          background: #f5fcf8;
        }

        .cv-result.invalid {
          border-color: #f1c7c3;
          background: #fff8f7;
        }

        .cv-result-status {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 22px;
        }

        .cv-status-icon {
          width: 46px;
          height: 46px;
          display: grid;
          place-items: center;
          border-radius: 14px;
          background: #dff3e8;
          color: #087d68;
        }

        .cv-result.invalid .cv-status-icon {
          background: #ffe4e1;
          color: #b53d36;
        }

        .cv-result-status strong {
          display: block;
          font-size: 16px;
        }

        .cv-result-status small {
          display: block;
          margin-top: 4px;
          color: #75877f;
        }

        .cv-details {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px;
        }

        .cv-detail {
          padding: 13px;
          border: 1px solid #e5eee9;
          border-radius: 11px;
          background: white;
          min-width: 0;
        }

        .cv-detail-label {
          display: flex;
          align-items: center;
          gap: 7px;
          margin-bottom: 8px;
          color: #81918a;
          font-size: 11px;
        }

        .cv-detail strong {
          display: block;
          overflow-wrap: anywhere;
          font-size: 13px;
        }

        .cv-footer {
          margin-top: 55px;
          text-align: center;
          color: #899991;
          font-size: 12px;
          line-height: 1.8;
        }

        .cv-footer strong {
          color: #087d68;
          letter-spacing: 1px;
        }

        @media (max-width: 600px) {
          .cv-page {
            padding: 22px 13px 40px;
          }

          .cv-header {
            margin-bottom: 48px;
          }

          .cv-card {
            padding: 21px 17px;
          }

          .cv-form {
            flex-direction: column;
          }

          .cv-button {
            width: 100%;
          }

          .cv-details {
            grid-template-columns: 1fr;
          }

          .cv-security {
            font-size: 10px;
          }
        }
      `}</style>

      <div className="cv-container">
        <header className="cv-header">
          <div className="cv-brand">
            <div className="cv-brand-icon">
              <Microscope size={25} />
            </div>

            <div>
              <strong>BIOVERSE</strong>
              <small>Explore Life. Understand Science.</small>
            </div>
          </div>

          <div className="cv-security">
            <ShieldCheck size={17} />
            Official Verification
          </div>
        </header>

        <section className="cv-hero">
          <div className="cv-hero-icon">
            <Award size={38} />
          </div>

          <div className="cv-eyebrow">
            Academic Credential Verification
          </div>

          <h1>Verify a Certificate</h1>

          <p>
            Confirm the authenticity and current validity
            of academic certificates issued by BIOVERSE.
          </p>
        </section>

        <section className="cv-card">
          <h2>Certificate Lookup</h2>

          <p className="cv-card-description">
            Enter the unique certificate reference number
            printed on the BIOVERSE certificate.
          </p>

          <form
            className="cv-form"
            onSubmit={handleVerification}
          >
            <input
              className="cv-input"
              type="text"
              value={certificateNumber}
              onChange={(event) =>
                setCertificateNumber(event.target.value)
              }
              placeholder="e.g. BIO-XXXXXXXXXXXX"
              aria-label="Certificate number"
              required
            />

            <button
              className="cv-button"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle size={18} />
                  Checking...
                </>
              ) : (
                <>
                  <Search size={18} />
                  Verify
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="cv-error" role="alert">
              <AlertCircle size={19} />
              {error}
            </div>
          )}

          {certificate?.found && (
            <div
              className={`cv-result ${
                certificate.valid ? "" : "invalid"
              }`}
            >
              <div className="cv-result-status">
                <div className="cv-status-icon">
                  {certificate.valid ? (
                    <CheckCircle2 size={25} />
                  ) : (
                    <XCircle size={25} />
                  )}
                </div>

                <div>
                  <strong>
                    {certificate.valid
                      ? "Certificate Verified"
                      : "Certificate Revoked"}
                  </strong>

                  <small>{certificate.message}</small>
                </div>
              </div>

              <div className="cv-details">
                <div className="cv-detail">
                  <div className="cv-detail-label">
                    <Award size={14} />
                    Certificate Number
                  </div>
                  <strong>
                    {certificate.certificate_number}
                  </strong>
                </div>

                <div className="cv-detail">
                  <div className="cv-detail-label">
                    <BookOpen size={14} />
                    Certificate Title
                  </div>
                  <strong>{certificate.title}</strong>
                </div>

                <div className="cv-detail">
                  <div className="cv-detail-label">
                    <Microscope size={14} />
                    Discipline
                  </div>
                  <strong>
                    {certificate.discipline || "Not specified"}
                  </strong>
                </div>

                <div className="cv-detail">
                  <div className="cv-detail-label">
                    <GraduationCapIcon />
                    Academic Level
                  </div>
                  <strong>
                    {certificate.academic_level || "Not specified"}
                  </strong>
                </div>

                <div className="cv-detail">
                  <div className="cv-detail-label">
                    <CalendarDays size={14} />
                    Date Issued
                  </div>
                  <strong>
                    {formatDate(certificate.issued_at)}
                  </strong>
                </div>

                {certificate.revoked_at && (
                  <div className="cv-detail">
                    <div className="cv-detail-label">
                      <XCircle size={14} />
                      Date Revoked
                    </div>
                    <strong>
                      {formatDate(certificate.revoked_at)}
                    </strong>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        <footer className="cv-footer">
          <strong>BIOVERSE</strong>
          <br />
          Official Academic Credential Verification Portal
          <br />
          Explore Life. Understand Science.
        </footer>
      </div>
    </main>
  );
}

function GraduationCapIcon() {
  return <Award size={14} />;
}