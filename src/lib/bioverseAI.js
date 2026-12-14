import {
  supabase,
  isSupabaseConfigured
} from "./supabaseClient.js";

/**
 * Dedicated BIOVERSE Research AI service.
 * Communicates with the research-ai Supabase Edge Function.
 */

export async function askResearchAssistant(message, context = {}) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error("BIOVERSE Supabase is not configured.");
  }

  const question = String(message || "").trim();

  if (!question) {
    throw new Error("Please enter a research question.");
  }

  const { data, error } = await supabase.functions.invoke(
    "research-ai",
    {
      body: {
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
    console.error("Research AI invocation error:", error);
    throw new Error(
      error.message || "Unable to contact BIOVERSE Research AI."
    );
  }

  if (!data?.success || !data?.answer) {
    throw new Error(
      data?.error || "BIOVERSE Research AI returned no response."
    );
  }

  return {
    answer: data.answer,
    provider: data.provider || "Google Gemini",
    assistant: data.assistant || "BIOVERSE Research AI",
    generatedAt: data.generatedAt || new Date().toISOString()
  };
}