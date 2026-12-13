import { supabase } from "../lib/supabase.js";
import { getActiveMemoryContext } from "./ai-memory.js";

const AI_FUNCTION = "bioverse-ai";

export const AI_FEATURES = {
  TUTOR: "tutor",
  RESEARCH: "research",
  QUIZ: "quiz",
  EXPLANATION: "explanation",
  CALCULATION: "calculation",
  PRACTICAL: "practical",
  IDENTIFICATION: "identification",
};

function getAIAction(feature) {
  return feature === AI_FEATURES.RESEARCH
    ? "research_assistant"
    : "science_assistant";
}

export async function askBIOVERSEAI({
  message,
  feature = AI_FEATURES.TUTOR,
  history = [],
  context = {},
}) {
  if (!message || !String(message).trim()) {
    throw new Error("Enter a message first.");
  }

  let memoryContext = [];

  try {
    memoryContext = await getActiveMemoryContext(20);
  } catch (error) {
    console.error("BIOVERSE memory retrieval failed:", error);
  }

  const enhancedContext = {
    ...(context && typeof context === "object" ? context : {}),

    requestedFeature: feature,

    conversationHistory: Array.isArray(history)
      ? history.slice(-20)
      : [],

    memoryContext,
  };

  const { data, error } = await supabase.functions.invoke(
    AI_FUNCTION,
    {
      body: {
        action: getAIAction(feature),
        message: String(message).trim(),
        context: enhancedContext,
      },
    }
  );

  if (error) {
    throw new Error(error.message || "AI request failed.");
  }

  if (!data) {
    throw new Error("The AI service returned an empty response.");
  }

  if (data.error) {
    throw new Error(data.error);
  }

  if (!data.answer) {
    throw new Error("BIOVERSE AI returned no answer.");
  }

  return data;
}

export async function askScienceTutor(message, context = {}) {
  return askBIOVERSEAI({
    message,
    feature: AI_FEATURES.TUTOR,
    context,
  });
}

export async function askResearchAssistant(message, context = {}) {
  return askBIOVERSEAI({
    message,
    feature: AI_FEATURES.RESEARCH,
    context,
  });
}

export async function generateScienceQuiz(topic, context = {}) {
  return askBIOVERSEAI({
    message: `Generate a science practice quiz about: ${topic}. Include questions and an answer key.`,
    feature: AI_FEATURES.QUIZ,
    context,
  });
}

export async function explainScienceConcept(
  concept,
  level = "beginner"
) {
  return askBIOVERSEAI({
    message: `Explain ${concept} at ${level} level. Include examples and important scientific principles.`,
    feature: AI_FEATURES.EXPLANATION,
  });
}

export async function getCalculationGuidance(problem, context = {}) {
  return askBIOVERSEAI({
    message: problem,
    feature: AI_FEATURES.CALCULATION,
    context,
  });
}

export async function getPracticalGuidance(
  question,
  context = {}
) {
  return askBIOVERSEAI({
    message: question,
    feature: AI_FEATURES.PRACTICAL,
    context,
  });
}

export async function identifyScientificSample(
  description,
  context = {}
) {
  return askBIOVERSEAI({
    message: description,
    feature: AI_FEATURES.IDENTIFICATION,
    context,
  });
}

export default {
  AI_FEATURES,
  askBIOVERSEAI,
  askScienceTutor,
  askResearchAssistant,
  generateScienceQuiz,
  explainScienceConcept,
  getCalculationGuidance,
  getPracticalGuidance,
  identifyScientificSample,
};