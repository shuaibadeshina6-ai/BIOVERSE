import {
  prepareLessonGeneration,
} from "./lessonGenerationService.js";

import generateLessonWithAI from "./lessonGenerationApi.js";

export const GENERATION_STATES = {
  IDLE: "idle",
  PREPARING: "preparing",
  GENERATING: "generating",
  VALIDATING: "validating",
  SAVING: "saving",
  COMPLETE: "complete",
  FAILED: "failed",
};

const createResult = (status, data = {}) => ({
  status,
  timestamp: new Date().toISOString(),
  ...data,
});

export const generateCurriculumLesson = async ({
  blueprint,
  generateWithAI = generateLessonWithAI,
  onProgress,
}) => {
  const update = (state, message) => {
    if (typeof onProgress === "function") {
      onProgress({
        state,
        message,
        timestamp: new Date().toISOString(),
      });
    }
  };

  try {
    update(
      GENERATION_STATES.PREPARING,
      "Preparing the approved curriculum topic."
    );

    if (typeof generateWithAI !== "function") {
      throw new Error(
        "The BIOVERSE AI generation service is unavailable."
      );
    }

    const prepared = prepareLessonGeneration(blueprint);

    update(
      GENERATION_STATES.GENERATING,
      "Gemini is generating the academic lesson."
    );

    const response = await generateWithAI(
      prepared.blueprint
    );

    if (!response?.success || !response.lesson) {
      throw new Error(
        response?.error ||
        "The AI service did not return a saved lesson."
      );
    }

    update(
      GENERATION_STATES.VALIDATING,
      "Checking the generated lesson and its validation report."
    );

    const lesson = response.lesson;
    const validation = response.validation || {
      valid: false,
      errors: ["No validation report was returned."],
      warnings: [],
    };

    update(
      GENERATION_STATES.SAVING,
      "Confirming the saved lesson record."
    );

    if (!lesson.id || !lesson.content) {
      throw new Error(
        "The generated lesson record is incomplete."
      );
    }

    update(
      GENERATION_STATES.COMPLETE,
      "Lesson generated and saved successfully. It is awaiting academic review."
    );

    return createResult(
      GENERATION_STATES.COMPLETE,
      {
        lesson,
        validation,
        requiresReview:
          response.requiresReview !== false,
        provider: response.provider || "Gemini",
        model: response.model || null,
        message:
          response.message ||
          "Lesson generated and saved successfully.",
      }
    );
  } catch (error) {
    update(
      GENERATION_STATES.FAILED,
      error.message
    );

    return createResult(
      GENERATION_STATES.FAILED,
      {
        error: error.message,
        lesson: null,
        validation: null,
        requiresReview: false,
      }
    );
  }
};

export const generateCurriculumBatch = async ({
  blueprints = [],
  generateWithAI = generateLessonWithAI,
  onProgress,
}) => {
  if (
    !Array.isArray(blueprints) ||
    blueprints.length === 0
  ) {
    throw new Error(
      "No curriculum lesson blueprints were supplied."
    );
  }

  const results = [];

  for (
    let index = 0;
    index < blueprints.length;
    index += 1
  ) {
    const blueprint = blueprints[index];

    if (typeof onProgress === "function") {
      onProgress({
        current: index + 1,
        total: blueprints.length,
        courseCode: blueprint.courseCode,
        topic: blueprint.title,
        message: `Generating lesson ${index + 1} of ${blueprints.length}.`,
      });
    }

    const result = await generateCurriculumLesson({
      blueprint,
      generateWithAI,
      onProgress,
    });

    results.push({
      index,
      courseCode: blueprint.courseCode,
      topic: blueprint.title,
      ...result,
    });
  }

  return {
    total: blueprints.length,

    successful: results.filter(
      (item) =>
        item.status === GENERATION_STATES.COMPLETE
    ).length,

    needsReview: results.filter(
      (item) => item.requiresReview
    ).length,

    failed: results.filter(
      (item) =>
        item.status === GENERATION_STATES.FAILED
    ).length,

    results,
  };
};

export const getGenerationQueue = (
  blueprints = []
) => {
  if (!Array.isArray(blueprints)) {
    return [];
  }

  return blueprints.map((blueprint, index) => ({
    queuePosition: index + 1,
    blueprintId: blueprint.id,
    courseCode: blueprint.courseCode,
    courseTitle: blueprint.courseTitle,
    discipline: blueprint.discipline,
    academicLevel: blueprint.academicLevel,
    module: blueprint.moduleTitle,
    topic: blueprint.title,
    status: "waiting",
  }));
};