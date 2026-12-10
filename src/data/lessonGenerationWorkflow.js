import {
  prepareLessonGeneration,
  createLessonDraft,
  saveLessonDraft,
} from "./lessonGenerationService.js";

/**
 * BIOVERSE LESSON GENERATION WORKFLOW
 *
 * Coordinates curriculum-based lesson generation.
 *
 * The AI provider is injected later through
 * the secure BIOVERSE backend.
 */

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

/**
 * Generate one curriculum lesson.
 *
 * generateWithAI must be a function supplied
 * by the future secure AI connection.
 */

export const generateCurriculumLesson = async ({
  blueprint,
  generateWithAI,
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
        "AI generation provider is not connected yet."
      );
    }

    const prepared = prepareLessonGeneration(blueprint);

    update(
      GENERATION_STATES.GENERATING,
      "Generating the scientific lesson."
    );

    const response = await generateWithAI({
      prompt: prepared.prompt,
      blueprint: prepared.blueprint,
    });

    if (!response) {
      throw new Error(
        "The AI provider returned no lesson content."
      );
    }

    update(
      GENERATION_STATES.VALIDATING,
      "Checking lesson structure and academic requirements."
    );

    const draft = createLessonDraft(
      blueprint,
      response
    );

    update(
      GENERATION_STATES.SAVING,
      "Saving the generated lesson draft."
    );

    const savedDraft = saveLessonDraft(draft);

    update(
      GENERATION_STATES.COMPLETE,
      "Lesson generation process completed."
    );

    return createResult(
      GENERATION_STATES.COMPLETE,
      {
        lesson: savedDraft,
        validation: savedDraft.validation,
        requiresReview:
          savedDraft.status === "needs-review",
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
      }
    );
  }
};

/**
 * Generate multiple lessons sequentially.
 *
 * Sequential generation helps avoid overwhelming
 * the future AI provider and makes progress tracking
 * easier.
 */

export const generateCurriculumBatch = async ({
  blueprints = [],
  generateWithAI,
  onProgress,
}) => {
  if (!Array.isArray(blueprints) || blueprints.length === 0) {
    throw new Error(
      "No curriculum lesson blueprints were supplied."
    );
  }

  const results = [];

  for (let index = 0; index < blueprints.length; index += 1) {
    const blueprint = blueprints[index];

    if (typeof onProgress === "function") {
      onProgress({
        current: index + 1,
        total: blueprints.length,
        courseCode: blueprint.courseCode,
        topic: blueprint.title,
      });
    }

    const result = await generateCurriculumLesson({
      blueprint,
      generateWithAI,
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
        item.status === GENERATION_STATES.COMPLETE &&
        !item.requiresReview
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

/**
 * Estimate the number of lessons waiting
 * for generation from the supplied curriculum.
 */

export const getGenerationQueue = (blueprints = []) => {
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