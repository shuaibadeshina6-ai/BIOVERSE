import { createClient } from "@supabase/supabase-js";

const rawSupabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

function normalizeSupabaseUrl(value) {
  if (!value) return null;

  try {
    const parsed = new URL(value.trim());

    if (
      parsed.pathname === "/rest/v1" ||
      parsed.pathname === "/rest/v1/"
    ) {
      console.warn(
        "BIOVERSE: Detected an API URL instead of a project URL. Correcting automatically."
      );

      parsed.pathname = "";
    }

    if (parsed.pathname !== "" && parsed.pathname !== "/") {
      throw new Error(
        `Unexpected Supabase URL path: ${parsed.pathname}`
      );
    }

    if (
      parsed.protocol !== "https:" &&
      parsed.hostname !== "localhost"
    ) {
      throw new Error("Supabase URL must use HTTPS.");
    }

    return parsed.origin;
  } catch (error) {
    console.error("BIOVERSE Supabase URL error:", error);
    throw error;
  }
}

let supabaseUrl = null;

try {
  supabaseUrl = normalizeSupabaseUrl(rawSupabaseUrl);
} catch (error) {
  console.error(error);
}

export const isSupabaseConfigured = Boolean(
  supabaseUrl && supabaseAnonKey
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export const requireSupabase = () => {
  if (!supabase) {
    throw new Error(
      "BIOVERSE authentication is not configured. Check the Supabase Project URL and Publishable Key."
    );
  }

  return supabase;
};