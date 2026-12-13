import React from "react";
import { Award, Download, ShieldCheck, X } from "lucide-react";

const escapeHTML = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);

export default function CertificateGenerator({
  certificate,
  learnerName = "BIOVERSE Learner",
  onClose,
}) {
  if (!certificate) return null;

  const name = learnerName || "BIOVERSE Learner";
  const title = certificate.title || "Certificate of Achievement";
  const discipline = certificate.discipline || "Life Sciences";
  const level = certificate.academic_level || "Academic Programme";
  const number =
    certificate.certificate_number || "Pending Verification Number";

  const date = certificate.issued_at
    ? new Date(certificate.issued_at).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Date unavailable";

  const revoked = Boolean(certificate.revoked_at);

  const printCertificate = () => {
    if (revoked) {
      alert("This certificate has been revoked and cannot be printed as valid.");
      return;
    }

    const details = certificate.achievement_details || {};
    const detailsText =
      typeof details === "string"
        ? details
        : Object.entries(details)
            .map(([key, value]) => `${key}: ${value}`)
            .join(" | ");

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to print your certificate.");
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>${escapeHTML(title)}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>
          @page {
            size: A4 landscape;
            margin: 10mm;
          }

          * { box-sizing: border-box; }

          body {
            margin: 0;
            background: #fff;
            font-family: Georgia, "Times New Roman", serif;
            color: #173b36;
          }

          .certificate {
            min-height: 185mm;
            border: 8px double #176b58;
            padding: 14mm 18mm;
            text-align: center;
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
          }

          .topline {
            font-family: Arial, sans-serif;
            letter-spacing: 7px;
            font-size: 13px;
            color: #247b66;
            font-weight: bold;
          }

          .brand {
            font-size: 34px;
            font-weight: bold;
            letter-spacing: 5px;
            margin: 15px 0 5px;
          }

          .subtitle {
            font-family: Arial, sans-serif;
            font-size: 11px;
            letter-spacing: 3px;
            color: #64847a;
          }

          .divider {
            width: 120px;
            border-top: 2px solid #c49b48;
            margin: 22px auto;
          }

          h1 {
            font-size: 32px;
            letter-spacing: 4px;
            text-transform: uppercase;
            margin: 0 0 15px;
          }

          .presented {
            font-size: 17px;
            font-style: italic;
          }

          .name {
            font-size: 38px;
            color: #176b58;
            font-weight: bold;
            margin: 12px 0;
            border-bottom: 1px solid #c49b48;
            padding: 0 35px 10px;
          }

          .description {
            font-size: 16px;
            line-height: 1.7;
            max-width: 750px;
          }

          .achievement {
            font-size: 23px;
            font-weight: bold;
            margin: 12px 0;
          }

          .meta {
            font-family: Arial, sans-serif;
            font-size: 12px;
            line-height: 1.8;
            margin-top: 15px;
          }

          .footer {
            width: 100%;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            margin-top: 35px;
            font-family: Arial, sans-serif;
            font-size: 11px;
          }

          .seal {
            border: 2px solid #c49b48;
            border-radius: 50%;
            width: 85px;
            height: 85px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 11px;
            font-weight: bold;
            color: #176b58;
            margin: auto;
          }

          .number {
            margin-top: 18px;
            font-family: Arial, sans-serif;
            font-size: 10px;
            color: #536c65;
          }

          @media print {
            body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          }
        </style>
      </head>
      <body>
        <main class="certificate">
          <div class="topline">THE BIOVERSE ACADEMIC RECOGNITION</div>
          <div class="brand">BIOVERSE</div>
          <div class="subtitle">EXPLORE LIFE. UNDERSTAND SCIENCE.</div>

          <div class="divider"></div>

          <h1>${escapeHTML(title)}</h1>

          <div class="presented">This certificate is proudly presented to</div>

          <div class="name">${escapeHTML(name)}</div>

          <div class="description">
            In recognition of demonstrated commitment, academic achievement
            and successful accomplishment within the BIOVERSE learning
            environment.
          </div>

          <div class="achievement">${escapeHTML(discipline)}</div>

          <div class="meta">
            Academic Level: ${escapeHTML(level)}<br>
            Date Issued: ${escapeHTML(date)}
            ${
              detailsText
                ? `<br>Achievement Details: ${escapeHTML(detailsText)}`
                : ""
            }
          </div>

          <div class="footer">
            <div>
              <div>________________________</div>
              <strong>BIOVERSE AUTHORITY</strong>
            </div>

            <div class="seal">BIOVERSE<br>VERIFIED</div>

            <div>
              <div>________________________</div>
              <strong>ACADEMIC RECOGNITION</strong>
            </div>
          </div>

          <div class="number">
            Certificate Verification Number: ${escapeHTML(number)}
          </div>
        </main>

        <script>
          window.onload = () => window.print();
        </script>
      </body>
      </html>
    `);

    printWindow.document.close();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 p-3 sm:p-6">
      <div className="mx-auto my-4 max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl">

        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Certificate Preview
            </h2>
            <p className="text-xs text-slate-500">
              BIOVERSE Academic Recognition
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            aria-label="Close certificate"
          >
            <X size={21} />
          </button>
        </div>

        <div className="bg-slate-100 p-3 sm:p-8">
          <div className="border-[5px] border-double border-emerald-800 bg-white p-6 text-center shadow-lg sm:p-12">

            <div className="text-xs font-bold tracking-[0.3em] text-emerald-700">
              THE BIOVERSE ACADEMIC RECOGNITION
            </div>

            <div className="mt-5 flex justify-center">
              <Award size={42} className="text-amber-600" />
            </div>

            <h1 className="mt-3 text-3xl font-black tracking-[0.2em] text-emerald-900 sm:text-5xl">
              BIOVERSE
            </h1>

            <p className="mt-2 text-xs tracking-[0.25em] text-slate-500">
              EXPLORE LIFE. UNDERSTAND SCIENCE.
            </p>

            <div className="mx-auto my-7 h-0.5 w-24 bg-amber-500" />

            <h2 className="text-xl font-bold uppercase tracking-wider text-slate-800 sm:text-3xl">
              {title}
            </h2>

            <p className="mt-6 italic text-slate-600">
              This certificate is proudly presented to
            </p>

            <h3 className="mx-auto mt-4 max-w-2xl border-b border-amber-500 px-3 pb-3 text-3xl font-bold text-emerald-800 sm:text-5xl">
              {name}
            </h3>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              In recognition of demonstrated commitment, academic
              achievement and successful accomplishment within the
              BIOVERSE learning environment.
            </p>

            <h3 className="mt-5 text-xl font-bold text-emerald-800">
              {discipline}
            </h3>

            <p className="mt-2 text-sm text-slate-600">
              Academic Level: {level}
            </p>

            <p className="mt-2 text-sm text-slate-600">
              Date Issued: {date}
            </p>

            <div className="mt-9 flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div className="text-center">
                <div className="mx-auto mb-2 w-36 border-t border-slate-400" />
                <p className="text-xs font-bold text-slate-700">
                  BIOVERSE AUTHORITY
                </p>
              </div>

              <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-amber-500 text-center text-xs font-bold text-emerald-800">
                <ShieldCheck size={30} />
              </div>

              <div className="text-center">
                <div className="mx-auto mb-2 w-36 border-t border-slate-400" />
                <p className="text-xs font-bold text-slate-700">
                  ACADEMIC RECOGNITION
                </p>
              </div>
            </div>

            <div className="mt-8 break-all text-xs text-slate-500">
              Verification Number: {number}
            </div>

            {revoked && (
              <div className="mt-4 rounded-lg bg-red-100 p-3 font-bold text-red-700">
                REVOKED — THIS CERTIFICATE IS NO LONGER VALID.
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-slate-200 p-5 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            Save or print your official BIOVERSE certificate.
          </p>

          <button
            onClick={printCertificate}
            disabled={revoked}
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            <Download size={18} />
            Print / Save as PDF
          </button>
        </div>
      </div>
    </div>
  );
}