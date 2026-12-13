import { supabase } from "../lib/supabaseClient.js";

export async function verifyBioverseCertificate(
  certificateNumber
) {
  const number = String(certificateNumber || "").trim();

  if (!number) {
    throw new Error("Enter a certificate number.");
  }

  if (!supabase) {
    throw new Error("BIOVERSE database is unavailable.");
  }

  const { data, error } = await supabase.rpc(
    "verify_bioverse_certificate",
    {
      p_certificate_number: number,
    }
  );

  if (error) {
    console.error("Certificate verification error:", error);
    throw new Error("Unable to verify this certificate.");
  }

  return data;
}