import { requireSupabase } from "../lib/supabaseClient.js";

const FUNCTION_NAME = "lesson-generation-ai";

export const generateLessonWithAI = async (blueprint) => {
  if (!blueprint || typeof blueprint !== "object") {
    throw new Error(
      "A valid curriculum blueprint is required."
    );
  }

  const supabase = requireSupabase();

  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError) {
    throw new Error(
      sessionError.message ||
      "Unable to verify your BIOVERSE session."
    );
  }

  if (!session?.access_token) {
    throw new Error(
      "Please sign in before generating a lesson."
    );
  }

  const { data, error } = await supabase.functions.invoke(
    FUNCTION_NAME,
    {
      body: {
        action: "generate_lesson",
        blueprint,
      },
    }
  );

  if (error) {
    let message = error.message ||
      "Lesson generation request failed.";

    try {
      const details = await error.context.json();

      if (details?.error) {
        message = details.error;
      }
    } catch {
      // Keep the original error message.
    }

    throw new Error(message);
  }

  if (!data || data.success !== true) {
    throw new Error(
      data?.error ||
      "BIOVERSE could not generate the requested lesson."
    );
  }

  if (!data.lesson?.content) {
    throw new Error(
      "The AI returned no saved lesson content."
    );
  }

  return {
    success: true,
    lesson: data.lesson,
    content: data.lesson.content,
    validation: data.validation,
    requiresReview: data.requiresReview !== false,
    provider: data.provider,
    model: data.model,
    message: data.message,
  };
};

export default generateLessonWithAI;