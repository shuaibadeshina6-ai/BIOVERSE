import {
  buildLessonGenerationPrompt,
} from "./lessonGenerationEngine.js";

import {
  validateLesson,
  LESSON_SECTIONS,
  DOCTORAL_REQUIREMENTS,
} from "./lessonStructure.js";

const STORAGE_KEY = "bioverse_lesson_generation_drafts";

const normalizeLevel = (level = "") =>
  String(level)
    .trim()
    .toUpperCase()
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, "");

const createId = () =>
  `lesson-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 9)}`;

/* =========================================
   CURRICULUM-LOCKED GENERATION PREPARATION
========================================= */

export const prepareLessonGeneration = (blueprint) => {
  if (!blueprint || typeof blueprint !== "object") {
    throw new Error("A valid curriculum blueprint is required.");
  }

  const required = [
    "id",
    "courseCode",
    "courseTitle",
    "discipline",
    "academicLevel",
    "moduleTitle",
    "title",
  ];

  const missing = required.filter(
    (field) => !String(blueprint[field] || "").trim()
  );

  if (missing.length) {
    throw new Error(
      `Curriculum blueprint is incomplete: ${missing.join(", ")}`
    );
  }

  return {
    blueprint,
    prompt: buildLessonGenerationPrompt(blueprint),
    preparedAt: new Date().toISOString(),
    status: "ready",
  };
};

/* =========================================
   AI RESPONSE PARSING
========================================= */

export const parseGeneratedLesson = (response) => {
  if (!response) {
    throw new Error("The AI returned an empty response.");
  }

  let parsed = response;

  if (typeof response === "string") {
    let cleaned = response.trim();

    cleaned = cleaned
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "");

    try {
      parsed = JSON.parse(cleaned);
    } catch {
      throw new Error(
        "The AI response is not valid JSON."
      );
    }
  }

  if (
    !parsed ||
    typeof parsed !== "object" ||
    Array.isArray(parsed)
  ) {
    throw new Error(
      "The generated lesson has an invalid structure."
    );
  }

  return parsed;
};

/* =========================================
   ACADEMIC CONTENT VALIDATION
========================================= */

export const validateGeneratedLesson = (
  lesson,
  blueprint = {}
) => {
  const errors = [];
  const warnings = [];

  if (
    !lesson ||
    typeof lesson !== "object" ||
    Array.isArray(lesson)
  ) {
    return {
      valid: false,
      errors: ["No valid lesson content was supplied."],
      warnings,
    };
  }

  LESSON_SECTIONS.forEach((section) => {
    const value = lesson[section];

    if (!Array.isArray(value)) {
      errors.push(`${section} must be an array.`);
    } else if (value.length === 0) {
      errors.push(`${section} cannot be empty.`);
    }
  });

  if (
    Array.isArray(lesson.learningObjectives) &&
    lesson.learningObjectives.length < 3
  ) {
    warnings.push(
      "Consider providing at least three learning objectives."
    );
  }

  if (
    Array.isArray(lesson.revisionQuestions) &&
    lesson.revisionQuestions.length < 5
  ) {
    warnings.push(
      "Consider providing at least five revision questions."
    );
  }

  const level = normalizeLevel(
    blueprint.academicLevel
  );

  if (level === "PHD") {
    DOCTORAL_REQUIREMENTS.forEach((section) => {
      if (
        !Array.isArray(lesson[section]) ||
        lesson[section].length === 0
      ) {
        errors.push(
          `Doctoral lesson requires ${section}.`
        );
      }
    });
  }

  const structuralCheck = validateLesson({
    ...lesson,
    academicLevel: level,
  });

  structuralCheck.missing.forEach((field) => {
    errors.push(`${field} is required.`);
  });

  return {
    valid: errors.length === 0,
    errors: [...new Set(errors)],
    warnings,
  };
};

/* =========================================
   CREATE CURRICULUM-LOCKED LESSON DRAFT
========================================= */

export const createLessonDraft = (
  blueprint,
  generatedContent
) => {
  if (!blueprint || !generatedContent) {
    throw new Error(
      "A curriculum blueprint and generated content are required."
    );
  }

  const content = parseGeneratedLesson(
    generatedContent
  );

  const validation = validateGeneratedLesson(
    content,
    blueprint
  );

  /*
   * Official curriculum information is assigned
   * AFTER AI content so the AI cannot overwrite it.
   */

  const draft = {
    ...content,

    id: createId(),

    curriculumBlueprintId: blueprint.id,

    courseCode: blueprint.courseCode,
    courseTitle: blueprint.courseTitle,
    discipline: blueprint.discipline,
    academicLevel: blueprint.academicLevel,

    moduleTitle: blueprint.moduleTitle,
    moduleIndex: blueprint.moduleIndex,
    topicIndex: blueprint.topicIndex,

    title: blueprint.title,
    description: blueprint.description || "",

    academicProfile: blueprint.academicProfile,

    generationStatus: validation.valid
      ? "draft"
      : "needs-review",

    status: validation.valid
      ? "draft"
      : "needs-review",

    validation,

    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return draft;
};

/* =========================================
   DRAFT STORAGE
========================================= */

export const getLessonDrafts = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return [];

    const parsed = JSON.parse(stored);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error(
      "BIOVERSE draft retrieval failed:",
      error
    );

    return [];
  }
};

export const saveLessonDraft = (draft) => {
  if (!draft || !draft.id) {
    throw new Error("A valid lesson draft is required.");
  }

  const drafts = getLessonDrafts();

  const updatedDraft = {
    ...draft,
    updatedAt: new Date().toISOString(),
  };

  const existingIndex = drafts.findIndex(
    (item) => item.id === draft.id
  );

  if (existingIndex >= 0) {
    drafts[existingIndex] = updatedDraft;
  } else {
    drafts.unshift(updatedDraft);
  }

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(drafts)
    );

    return updatedDraft;
  } catch {
    throw new Error(
      "Unable to save the lesson draft. Browser storage may be full."
    );
  }
};

export const deleteLessonDraft = (draftId) => {
  const drafts = getLessonDrafts();

  const updated = drafts.filter(
    (draft) => draft.id !== draftId
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );

  return updated;
};

/* =========================================
   DRAFT STATISTICS
========================================= */

export const getLessonDraftStatistics = () => {
  const drafts = getLessonDrafts();

  return {
    total: drafts.length,

    approved: drafts.filter(
      (draft) => draft.status === "approved"
    ).length,

    drafts: drafts.filter(
      (draft) => draft.status === "draft"
    ).length,

    needsReview: drafts.filter(
      (draft) => draft.status === "needs-review"
    ).length,
  };
};