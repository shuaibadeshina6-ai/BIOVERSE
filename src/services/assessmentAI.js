import {
  supabase,
  isSupabaseConfigured
} from "../lib/supabaseClient.js";

const FUNCTION_NAME = "assessment-ai-gemini";
const CERTIFICATE_FUNCTION = "bioverse-certificate-eligibility";

async function invokeFunction(functionName, body) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error("BIOVERSE Supabase connection is not configured.");
  }

  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

  if (sessionError) throw new Error(sessionError.message);

  if (!sessionData?.session) {
    throw new Error("Please sign in to BIOVERSE first.");
  }

  const { data, error } = await supabase.functions.invoke(
    functionName,
    { body }
  );

  if (error) {
    let message = error.message || "Request failed.";

    if (error.context instanceof Response) {
      try {
        const details = await error.context.json();
        message = details.error || details.message || message;
      } catch {}
    }

    throw new Error(message);
  }

  if (!data || data.success === false) {
    throw new Error(
      data?.error || data?.message || "Request failed."
    );
  }

  return data;
}

async function invokeAssessmentAI(action, payload = {}) {
  return invokeFunction(FUNCTION_NAME, {
    action,
    ...payload
  });
}

export async function generateAssessmentQuestions(settings = {}) {
  const questionCount = Math.max(
    1,
    Math.min(50, Number(settings.questionCount) || 10)
  );

  const response = await invokeAssessmentAI("generate", {
    discipline: settings.discipline || "Biology",
    level: settings.level || "100L",
    type: settings.type || "practice",
    topic: settings.topic || "",
    category: settings.category || "",
    difficulty: settings.difficulty || "Mixed",
    questionCount,
    questionTypes: Array.isArray(settings.questionTypes)
      ? settings.questionTypes
      : ["mcq", "true_false", "short_answer"]
  });

  if (!Array.isArray(response.questions)) {
    throw new Error("Gemini returned an invalid question list.");
  }

  return response;
}

export async function markAssessment(result = {}) {
  if (!result.id || !Array.isArray(result.questions)) {
    throw new Error("Assessment submission is incomplete.");
  }

  return await invokeAssessmentAI("mark", { result });
}

export async function requestAcademicAdvice(payload = {}) {
  const records = Array.isArray(payload.records)
    ? payload.records
    : Array.isArray(payload.history)
      ? payload.history
      : [];

  if (!records.length) {
    throw new Error("Complete an assessment before requesting advice.");
  }

  return await invokeAssessmentAI("advise", { records });
}

/* =========================================
   INDEPENDENT CERTIFICATE ELIGIBILITY
========================================= */

export async function requestCertification(payload = {}) {
  return await invokeFunction(CERTIFICATE_FUNCTION, {
    discipline: payload.discipline || "Biology",
    level: payload.level || "100L"
  });
}

export async function checkAssessmentAIConnection() {
  if (!isSupabaseConfigured || !supabase) {
    return {
      connected: false,
      message: "Supabase is not configured."
    };
  }

  const { data, error } = await supabase.auth.getSession();

  if (error) {
    return {
      connected: false,
      message: error.message
    };
  }

  if (!data?.session) {
    return {
      connected: false,
      message: "Sign in to use Assessment AI."
    };
  }

  return {
    connected: true,
    message: "Signed in. Gemini Assessment AI is ready for testing."
  };
}

export default {
  generateAssessmentQuestions,
  markAssessment,
  requestAcademicAdvice,
  requestCertification,
  checkAssessmentAIConnection
};