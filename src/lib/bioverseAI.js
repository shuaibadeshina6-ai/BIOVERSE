import {
  supabase,
  isSupabaseConfigured
} from "./supabaseClient.js";

/**
 * Shared BIOVERSE Gemini AI service.
 * Handles communication with the bioverse-ai Edge Function.
 */

export async function askResearchAssistant(message, context = {}) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      "BIOVERSE Supabase is not configured."
    );
  }

  const question = String(message || "").trim();

  if (!question) {
    throw new Error("Please enter a research question.");
  }

  const { data, error } = await supabase.functions.invoke(
    "bioverse-ai",
    {
      body: {
        action: "research_assistant",
        message: question,
        context: {
          platform: "BIOVERSE Research Centre",
          purpose: "Scientific research guidance",
          ...context
        }
      }
    }
  );

  if (error) {
    throw new Error(
      error.message || "Unable to contact BIOVERSE AI."
    );
  }

  if (!data?.success || !data?.answer) {
    throw new Error(
      data?.error || "BIOVERSE AI returned no response."
    );
  }

  return {
    answer: data.answer,
    provider: data.provider || "Google Gemini",
    assistant: data.assistant || "BIOVERSE Research Assistant",
    generatedAt: data.generatedAt || new Date().toISOString()
  };
}