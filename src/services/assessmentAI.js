import {
  supabase,
  isSupabaseConfigured
} from "../lib/supabaseClient.js";

/**
 * BIOVERSE ASSESSMENT AI SERVICE
 *
 * Connects the Assessment Centre to the secure
 * Supabase Edge Function.
 *
 * Supported actions:
 * 1. AI question generation
 * 2. AI assessment marking
 * 3. AI academic advice
 * 4. Certification eligibility
 *
 * API secrets must remain on the server.
 */

const FUNCTION_NAME = "assessment-ai";

async function invokeAssessmentAI(action, payload = {}) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      "BIOVERSE AI is not configured. Check your Supabase connection."
    );
  }

  const {
    data: sessionData,
    error: sessionError
  } = await supabase.auth.getSession();

  if (sessionError) {
    throw new Error(sessionError.message);
  }

  if (!sessionData?.session) {
    throw new Error(
      "Please sign in to BIOVERSE before using Assessment AI."
    );
  }

  const { data, error } = await supabase.functions.invoke(
    FUNCTION_NAME,
    {
      body: {
        action,
        ...payload
      }
    }
  );

  if (error) {
    let message = error.message || "Assessment AI request failed.";

    if (error.context instanceof Response) {
      try {
        const details = await error.context.json();
        message = details.error || details.message || message;
      } catch {
        // Keep the original error message.
      }
    }

    throw new Error(message);
  }

  if (!data) {
    throw new Error(
      "The BIOVERSE AI service returned an empty response."
    );
  }

  if (data.success === false) {
    throw new Error(
      data.error || data.message || "The AI request was unsuccessful."
    );
  }

  return data;
}

/**
 * Generate assessment questions.
 *
 * Expected response:
 * {
 *   success: true,
 *   questions: [...]
 * }
 */
export async function generateAssessmentQuestions(settings = {}) {
  const questionCount = Math.max(
    1,
    Math.min(100, Number(settings.questionCount) || 10)
  );

  const questionTypes = Array.isArray(settings.questionTypes)
    ? settings.questionTypes
    : ["mcq", "true_false", "short_answer"];

  const response = await invokeAssessmentAI("generate", {
    settings: {
      discipline: settings.discipline || "Biology",
      level: settings.level || "100L",
      type: settings.type || "practice",
      topic: settings.topic || "",
      category: settings.category || "",
      difficulty: settings.difficulty || "Mixed",
      questionCount,
      questionTypes
    }
  });

  if (!Array.isArray(response.questions)) {
    throw new Error(
      "AI question generation returned an invalid question list."
    );
  }

  return response;
}

/**
 * Mark submitted assessment responses.
 *
 * The AI evaluates written, essay and practical
 * answers using the question marking guides.
 */
export async function markAssessment(result = {}) {
  if (!result.id || !Array.isArray(result.questions)) {
    throw new Error(
      "The assessment result is incomplete and cannot be marked."
    );
  }

  const response = await invokeAssessmentAI("mark", {
    result
  });

  if (!response.result && !response.breakdown) {
    throw new Error(
      "AI marking did not return a valid marked result."
    );
  }

  return response;
}

/**
 * Generate academic advice using assessment history.
 */
export async function requestAcademicAdvice(payload = {}) {
  const history = Array.isArray(payload.history)
    ? payload.history
    : [];

  if (!history.length) {
    throw new Error(
      "Complete an assessment before requesting academic advice."
    );
  }

  const response = await invokeAssessmentAI("advise", {
    history,
    discipline: payload.discipline || "",
    level: payload.level || ""
  });

  if (!response.advice) {
    throw new Error(
      "BIOVERSE AI could not generate academic advice."
    );
  }

  return response;
}

/**
 * Request certification eligibility review.
 */
export async function requestCertification(payload = {}) {
  const response = await invokeAssessmentAI("certify", {
    discipline: payload.discipline || "",
    level: payload.level || "",
    history: Array.isArray(payload.history)
      ? payload.history
      : []
  });

  return response;
}

/**
 * Check whether the AI service is reachable.
 */
export async function checkAssessmentAIConnection() {
  if (!isSupabaseConfigured || !supabase) {
    return {
      connected: false,
      message: "Supabase is not configured."
    };
  }

  const {
    data: sessionData,
    error
  } = await supabase.auth.getSession();

  if (error) {
    return {
      connected: false,
      message: error.message
    };
  }

  if (!sessionData?.session) {
    return {
      connected: false,
      message: "Sign in to use BIOVERSE Assessment AI."
    };
  }

  return {
    connected: true,
    message: "Supabase authentication is available."
  };
}

export default {
  generateAssessmentQuestions,
  markAssessment,
  requestAcademicAdvice,
  requestCertification,
  checkAssessmentAIConnection
};