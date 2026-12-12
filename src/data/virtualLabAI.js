import { requireSupabase } from "../lib/supabaseClient.js";

const FUNCTION_NAME = "virtual-lab-ai";

const MAX_TEXT_LENGTH = 12000;

function cleanText(value, maxLength = MAX_TEXT_LENGTH) {
  if (value === null || value === undefined) {
    return "";
  }

  if (typeof value === "string") {
    return value.trim().slice(0, maxLength);
  }

  return value;
}

function cleanContext(value) {
  if (value === null || value === undefined) {
    return null;
  }

  try {
    const serialized = JSON.stringify(value);

    if (serialized.length > MAX_TEXT_LENGTH) {
      return {
        truncated: true,
        notice: "Some context was omitted because it exceeded the permitted size.",
        preview: serialized.slice(0, MAX_TEXT_LENGTH),
      };
    }

    return JSON.parse(serialized);
  } catch {
    return null;
  }
}

function extractErrorMessage(error, data) {
  if (data?.message) {
    return data.message;
  }

  if (data?.error) {
    return data.error;
  }

  if (error?.message) {
    return error.message;
  }

  return "The Virtual Lab AI request could not be completed.";
}

export async function requestVirtualLabAI({
  task = "assistant",
  question = "",
  experiment = null,
  inputs = {},
  result = null,
  observations = [],
  measurements = [],
  notes = "",
  conversationHistory = [],
} = {}) {
  const supabase = requireSupabase();

  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError) {
    throw new Error(
      `Session verification failed: ${sessionError.message}`
    );
  }

  if (!session?.access_token) {
    throw new Error(
      "Please sign in to use the BIOVERSE Virtual Lab AI Assistant."
    );
  }

  const allowedTasks = [
    "assistant",
    "explain-experiment",
    "analyse-results",
    "interpret-observations",
    "troubleshoot",
    "laboratory-safety",
    "generate-report",
    "explain-calculation",
  ];

  if (!allowedTasks.includes(task)) {
    throw new Error("Unsupported Virtual Lab AI task.");
  }

  if (
    task !== "generate-report" &&
    !cleanText(question) &&
    task !== "explain-experiment"
  ) {
    throw new Error("Please enter a question for the AI assistant.");
  }

  const requestBody = {
    task,

    question: cleanText(question, 5000),

    experiment: cleanContext(experiment),

    inputs: cleanContext(inputs) || {},

    result: cleanContext(result),

    observations: cleanContext(observations) || [],

    measurements: cleanContext(measurements) || [],

    notes: cleanText(notes, 5000),

    conversationHistory: cleanContext(
      Array.isArray(conversationHistory)
        ? conversationHistory.slice(-8)
        : []
    ) || [],

    platform: "BIOVERSE",

    module: "Virtual Laboratory",

    requestedAt: new Date().toISOString(),
  };

  const { data, error } = await supabase.functions.invoke(
    FUNCTION_NAME,
    {
      body: requestBody,
    }
  );

  if (error) {
    let message = error.message ||
      "Virtual Lab AI request failed.";

    try {
      if (error.context) {
        const details = await error.context.json();

        message = extractErrorMessage(error, details);
      }
    } catch {
      // Preserve the original Supabase error.
    }

    throw new Error(message);
  }

  if (!data || data.success !== true) {
    throw new Error(
      extractErrorMessage(null, data)
    );
  }

  const answer =
    data.answer ||
    data.response ||
    data.explanation ||
    data.report ||
    null;

  if (!answer) {
    throw new Error(
      "The AI returned an empty response."
    );
  }

  return {
    success: true,

    task,

    answer,

    provider: data.provider || "Gemini",

    model: data.model || "Not specified",

    generatedAt:
      data.generatedAt ||
      new Date().toISOString(),

    requiresHumanReview: true,

    safetyNotice:
      data.safetyNotice ||
      "AI-generated scientific guidance must be checked against approved laboratory procedures and authoritative scientific references.",
  };
}

export async function askVirtualLabAI(question, context = {}) {
  return requestVirtualLabAI({
    ...context,
    task: "assistant",
    question,
  });
}

export async function explainVirtualExperiment(experiment, inputs = {}) {
  return requestVirtualLabAI({
    task: "explain-experiment",
    question: "Explain this experiment and its scientific principles.",
    experiment,
    inputs,
  });
}

export async function analyseVirtualLabResults(
  experiment,
  result,
  observations = [],
  measurements = []
) {
  return requestVirtualLabAI({
    task: "analyse-results",
    question: "Analyse these experimental results and explain their scientific meaning.",
    experiment,
    result,
    observations,
    measurements,
  });
}

export async function interpretVirtualLabObservations(
  experiment,
  observations = []
) {
  return requestVirtualLabAI({
    task: "interpret-observations",
    question: "Interpret these observations scientifically.",
    experiment,
    observations,
  });
}

export async function troubleshootVirtualExperiment(
  experiment,
  question,
  inputs = {},
  result = null
) {
  return requestVirtualLabAI({
    task: "troubleshoot",
    question,
    experiment,
    inputs,
    result,
  });
}

export async function checkVirtualLabSafety(
  experiment,
  question = ""
) {
  return requestVirtualLabAI({
    task: "laboratory-safety",
    question: question || "Explain the relevant laboratory hazards and safety precautions.",
    experiment,
  });
}

export async function generateVirtualLabReport(
  experiment,
  result,
  observations = [],
  measurements = [],
  notes = ""
) {
  return requestVirtualLabAI({
    task: "generate-report",
    question: "Generate a structured scientific laboratory report using only the supplied information.",
    experiment,
    result,
    observations,
    measurements,
    notes,
  });
}

export async function explainVirtualLabCalculation(
  experiment,
  inputs,
  result,
  question = ""
) {
  return requestVirtualLabAI({
    task: "explain-calculation",
    question: question || "Explain the calculation, formula, units and scientific interpretation.",
    experiment,
    inputs,
    result,
  });
}

export default requestVirtualLabAI;