import { supabase } from "../lib/supabase.js";

const AI_FUNCTION = "bioverse-ai";
const MAX_MESSAGE_LENGTH = 4000;

export const AI_FEATURES = {
  TUTOR: "tutor",
  REVISION: "revision",
  QUIZ: "quiz",
  ANSWER_EVALUATION: "answer_evaluation",
  EXPLANATION: "explanation",
  CALCULATION: "calculation",
  PRACTICAL: "practical",
  IDENTIFICATION: "identification",
  RESEARCH: "research",
};

function getErrorMessage(error) {
  if (!error) return "An unexpected AI error occurred.";

  return (
    error.message ||
    error.error_description ||
    "BIOVERSE AI could not complete your request."
  );
}

export async function askBIOVERSEAI({
  message,
  feature = AI_FEATURES.TUTOR,
  history = [],
  context = {},
}) {
  if (!supabase) {
    throw new Error("BIOVERSE AI is not configured.");
  }

  const cleanMessage = String(message || "").trim();

  if (!cleanMessage) {
    throw new Error("Enter a message first.");
  }

  if (cleanMessage.length > MAX_MESSAGE_LENGTH) {
    throw new Error(
      `Your message cannot exceed ${MAX_MESSAGE_LENGTH} characters.`
    );
  }

  try {
    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError) throw sessionError;

    if (!session?.access_token) {
      throw new Error("Please sign in to use BIOVERSE AI.");
    }

    const { data, error } = await supabase.functions.invoke(
      AI_FUNCTION,
      {
        body: {
          message: cleanMessage,
          feature,
          history: Array.isArray(history) ? history : [],
          context:
            context && typeof context === "object"
              ? context
              : {},
        },
      }
    );

    if (error) {
      throw new Error(getErrorMessage(error));
    }

    if (!data) {
      throw new Error("BIOVERSE AI returned an empty response.");
    }

    if (data.error) {
      throw new Error(getErrorMessage(data.error));
    }

    return data;
  } catch (error) {
    console.error("BIOVERSE AI error:", error);

    throw new Error(getErrorMessage(error));
  }
}

export async function askScienceTutor(message, context = {}) {
  return askBIOVERSEAI({
    message,
    feature: AI_FEATURES.TUTOR,
    context,
  });
}

export async function generateScienceQuiz(topic, context = {}) {
  if (!topic?.trim()) {
    throw new Error("Enter a topic for your quiz.");
  }

  return askBIOVERSEAI({
    message: `Generate a science practice quiz about ${topic}. Include answers and explanations.`,
    feature: AI_FEATURES.QUIZ,
    context: {
      ...context,
      topic,
    },
  });
}

export async function generateRevisionHelp(topic, context = {}) {
  if (!topic?.trim()) {
    throw new Error("Enter a topic for revision.");
  }

  return askBIOVERSEAI({
    message: `Help me revise ${topic}. Organise the important concepts, explanations, key terms and likely examination questions.`,
    feature: AI_FEATURES.REVISION,
    context: {
      ...context,
      topic,
    },
  });
}

export async function evaluateScienceAnswer(
  question,
  answer,
  context = {}
) {
  if (!question?.trim() || !answer?.trim()) {
    throw new Error("Provide both the question and your answer.");
  }

  return askBIOVERSEAI({
    message: `Evaluate my answer scientifically.

Question:
${question}

My answer:
${answer}

Identify:
1. What I got right.
2. What is incorrect or missing.
3. How to improve the answer.
4. A scientifically accurate model answer.`,
    feature: AI_FEATURES.ANSWER_EVALUATION,
    context: {
      ...context,
      question,
    },
  });
}

export async function explainScienceConcept(
  concept,
  level = "beginner",
  context = {}
) {
  if (!concept?.trim()) {
    throw new Error("Enter a scientific concept.");
  }

  return askBIOVERSEAI({
    message: `Explain ${concept} at ${level} level. Include examples, important scientific principles and common misconceptions.`,
    feature: AI_FEATURES.EXPLANATION,
    context: {
      ...context,
      concept,
      level,
    },
  });
}

export async function getCalculationGuidance(problem, context = {}) {
  return askBIOVERSEAI({
    message: problem,
    feature: AI_FEATURES.CALCULATION,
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

export default {
  AI_FEATURES,
  askBIOVERSEAI,
  askScienceTutor,
  generateScienceQuiz,
  generateRevisionHelp,
  evaluateScienceAnswer,
  explainScienceConcept,
  getCalculationGuidance,
  askResearchAssistant,
};