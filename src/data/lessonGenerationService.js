import {
  buildLessonGenerationPrompt,
} from "./lessonGenerationEngine.js";

import {
  validateLesson,
  LESSON_SECTIONS,
  DOCTORAL_REQUIREMENTS,
} from "./lessonStructure.js";

import {
  requireSupabase,
} from "../lib/supabaseClient.js";

const TABLE = "bioverse_lesson_generated";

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
   CURRICULUM GENERATION PREPARATION
========================================= */

export const prepareLessonGeneration = (blueprint) => {
  if (!blueprint || typeof blueprint !== "object") {
    throw new Error(
      "A valid curriculum blueprint is required."
    );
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
    const cleaned = response
      .trim()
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

  (structuralCheck.missing || []).forEach((field) => {
    errors.push(`${field} is required.`);
  });

  return {
    valid: errors.length === 0,
    errors: [...new Set(errors)],
    warnings,
  };
};

/* =========================================
   CREATE LESSON DRAFT OBJECT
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

  return {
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
};

/* =========================================
   DATABASE RECORD NORMALISATION
========================================= */

const normaliseDatabaseLesson = (record) => ({
  ...record,

  curriculumBlueprintId: record.blueprint_id,

  courseCode: record.course_code,
  courseTitle: record.course_title,

  academicLevel: record.academic_level,

  moduleTitle: record.module_title,

  generationStatus: record.status,

  validation: record.validation_report || {},

  createdAt: record.created_at,
  updatedAt: record.updated_at,

  publishedAt: record.published_at,

  content: record.content || {},
});

/* =========================================
   RETRIEVE SAVED LESSONS
========================================= */

export const getLessonDrafts = async ({
  status,
  limit = 100,
} = {}) => {
  const supabase = requireSupabase();

  let query = supabase
    .from(TABLE)
    .select("*")
    .order("created_at", {
      ascending: false,
    })
    .limit(limit);

  if (status) {
    const statuses = Array.isArray(status)
      ? status
      : [status];

    query = query.in("status", statuses);
  } else {
    query = query.in("status", [
      "draft",
      "pending_review",
      "approved",
      "rejected",
      "published",
    ]);
  }

  const { data, error } = await query;

  if (error) {
    console.error(
      "BIOVERSE lesson retrieval failed:",
      error
    );

    throw new Error(
      error.message ||
      "Unable to retrieve saved BIOVERSE lessons."
    );
  }

  return (data || []).map(
    normaliseDatabaseLesson
  );
};

/* =========================================
   SAVE LESSON DRAFT
========================================= */

export const saveLessonDraft = async (draft) => {
  if (!draft || !draft.id) {
    throw new Error(
      "A valid lesson draft is required."
    );
  }

  const supabase = requireSupabase();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error(
      "Please sign in before saving a lesson."
    );
  }

  const record = {
    owner_id: user.id,

    blueprint_id:
      draft.curriculumBlueprintId ||
      draft.blueprint_id,

    title: draft.title,
    topic: draft.title,

    course_code:
      draft.courseCode ||
      draft.course_code,

    course_title:
      draft.courseTitle ||
      draft.course_title,

    discipline: draft.discipline,

    academic_level:
      draft.academicLevel ||
      draft.academic_level,

    module_title:
      draft.moduleTitle ||
      draft.module_title,

    content: draft.content || draft,

    validation_report:
      draft.validation ||
      draft.validation_report ||
      {},

    status: "draft",
  };

  const { data, error } = await supabase
    .from(TABLE)
    .insert(record)
    .select("*")
    .single();

  if (error) {
    throw new Error(
      error.message ||
      "Unable to save the lesson draft."
    );
  }

  return normaliseDatabaseLesson(data);
};

/* =========================================
   DELETE LESSON DRAFT
========================================= */

export const deleteLessonDraft = async (draftId) => {
  if (!draftId) {
    throw new Error("A lesson ID is required.");
  }

  const supabase = requireSupabase();

  const { error } = await supabase
    .from(TABLE)
    .delete()
    .eq("id", draftId)
    .eq("status", "draft");

  if (error) {
    throw new Error(
      error.message ||
      "Unable to delete this lesson draft."
    );
  }

  return true;
};

/* =========================================
   LESSON STATISTICS
========================================= */

export const getLessonDraftStatistics = async () => {
  const lessons = await getLessonDrafts({
    limit: 1000,
  });

  return {
    total: lessons.length,

    drafts: lessons.filter(
      (lesson) => lesson.status === "draft"
    ).length,

    pendingReview: lessons.filter(
      (lesson) => lesson.status === "pending_review"
    ).length,

    approved: lessons.filter(
      (lesson) => lesson.status === "approved"
    ).length,

    rejected: lessons.filter(
      (lesson) => lesson.status === "rejected"
    ).length,

    published: lessons.filter(
      (lesson) => lesson.status === "published"
    ).length,
  };
};