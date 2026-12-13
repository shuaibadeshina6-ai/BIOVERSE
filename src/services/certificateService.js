import { requireSupabase } from "../lib/supabaseClient";

const getClient = () => requireSupabase();

const CERTIFICATE_FIELDS = `
  id,
  certificate_number,
  certificate_type,
  title,
  discipline,
  academic_level,
  achievement_details,
  issued_at,
  revoked_at
`;

export async function getCertificateUser() {
  const supabase = getClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) throw error;

  if (!user) {
    throw new Error("Please sign in to access your certificates.");
  }

  return user;
}

export async function getUserCertificates() {
  const supabase = getClient();
  const user = await getCertificateUser();

  const { data, error } = await supabase
    .from("bioverse_certificates")
    .select(CERTIFICATE_FIELDS)
    .eq("user_id", user.id)
    .order("issued_at", { ascending: false });

  if (error) throw error;

  return (data || []).map(formatCertificate);
}

export async function getCertificateById(certificateId) {
  if (!certificateId) {
    throw new Error("A certificate ID is required.");
  }

  const supabase = getClient();
  const user = await getCertificateUser();

  const { data, error } = await supabase
    .from("bioverse_certificates")
    .select(CERTIFICATE_FIELDS)
    .eq("id", certificateId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) throw error;

  return data ? formatCertificate(data) : null;
}

export async function getCertificateByNumber(certificateNumber) {
  if (!certificateNumber) {
    throw new Error("A certificate number is required.");
  }

  const supabase = getClient();
  const user = await getCertificateUser();

  const { data, error } = await supabase
    .from("bioverse_certificates")
    .select(CERTIFICATE_FIELDS)
    .eq("certificate_number", certificateNumber.trim())
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) throw error;

  return data ? formatCertificate(data) : null;
}

export function formatCertificate(certificate) {
  if (!certificate) return null;

  const revoked = Boolean(certificate.revoked_at);

  return {
    ...certificate,
    isRevoked: revoked,
    isValid: !revoked,
    status: revoked ? "revoked" : "valid",
    displayNumber: certificate.certificate_number,
    issueDate: certificate.issued_at
      ? new Date(certificate.issued_at)
      : null,
    formattedIssueDate: certificate.issued_at
      ? new Date(certificate.issued_at).toLocaleDateString(
          "en-GB",
          {
            day: "numeric",
            month: "long",
            year: "numeric",
          }
        )
      : "Date unavailable",
  };
}

export async function getCertificateOverview() {
  const certificates = await getUserCertificates();

  const validCertificates = certificates.filter(
    (certificate) => certificate.isValid
  );

  const revokedCertificates = certificates.filter(
    (certificate) => certificate.isRevoked
  );

  return {
    totalCertificates: certificates.length,
    validCertificates: validCertificates.length,
    revokedCertificates: revokedCertificates.length,
    certificates,
  };
}

export async function getCertificatesByDiscipline(discipline) {
  if (!discipline) {
    throw new Error("A discipline is required.");
  }

  const certificates = await getUserCertificates();

  return certificates.filter(
    (certificate) =>
      certificate.discipline?.toLowerCase() ===
      discipline.toLowerCase()
  );
}