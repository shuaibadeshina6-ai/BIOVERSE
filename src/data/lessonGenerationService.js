import {
  buildLessonGenerationPrompt,
} from "./lessonGenerationEngine.js";

import {
  validateLesson,
  LESSON_SECTIONS,
} from "./lessonStructure.js";

const STORAGE_KEY = "bioverse_lesson_generation_drafts";

const REQUIRED_ARRAYS = [
  "learningObjectives",
  "keyConcepts",
  "detailedExplanation",
  "scientificMechanisms",
  "equationsAndFormulas",
  "scientificExamples",
  "realWorldApplications",
  "diagramsAndIllustrations",
  "commonMisconceptions",
  "revisionQuestions",
  "lessonSummary",
  "references",
];

const safeArray = (value) =>
  Array.isArray(value) ? value : [];

const createId = () =>
  `lesson-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 9)}`;

export const prepareLessonGeneration = (blueprint) => {
  if (!blueprint || typeof blueprint !== "object") {
    throw new Error("A valid lesson blueprint is required.");
  }

  if (!blueprint.courseCode || !blueprint.title) {
    throw new Error(
      "The lesson must have a course code and topic title."
    );
  }

  return {
    blueprint,
    prompt: buildLessonGenerationPrompt(blueprint),
    preparedAt: new Date().toISOString(),
    status: "ready",
  };
};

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
      .replace(/\s*```$/, "");

    try {
      parsed = JSON.parse(cleaned);
    } catch {
      throw new Error(
        "The generated lesson is not valid JSON. Regenerate it or correct the response."
      );
    }
  }

  if (
    !parsed ||
    typeof parsed !== "object" ||
    Array.isArray(parsed)
  ) {
    throw new Error("The generated lesson has an invalid structure.");
  }

  return parsed;
};

export const validateGeneratedLesson = (
  lesson,
  blueprint = {}
) => {
  const errors = [];
  const warnings = [];

  if (!lesson || typeof lesson !== "object") {
    return {
      valid: false,
      errors: ["No lesson content was supplied."],
      warnings,
    };
  }

  REQUIRED_ARRAYS.forEach((section) => {
    if (!Array.isArray(lesson[section])) {
      errors.push(`${section} must be an array.`);
    } else if (lesson[section].length === 0) {
      errors.push(`${section} cannot be empty.`);
    }
  });

  if (
    Array.isArray(lesson.learningObjectives) &&
    lesson.learningObjectives.length < 3
  ) {
    warnings.push(
      "Consider including at least three learning objectives."
    );
  }

  if (
    Array.isArray(lesson.references) &&
    lesson.references.length === 0
  ) {
    warnings.push("The lesson needs verifiable references.");
  }

  if (
    blueprint.academicLevel === "PhD" ||
    blueprint.academicLevel === "PHD"
  ) {
    [
      "advancedResearchMethods",
      "criticalLiteratureAnalysis",
      "researchDesign",
      "scientificArgumentation",
      "researchEthics",
      "originalResearchDevelopment",
    ].forEach((section) => {
      if (
        !Array.isArray(lesson[section]) ||
        lesson[section].length === 0
      ) {
        errors.push(
          `Doctoral lesson is missing ${section}.`
        );
      }
    });
  }

  const combined = {
    ...blueprint,
    ...lesson,
    academicLevel: blueprint.academicLevel,
  };

  const structuralCheck = validateLesson(combined);

  structuralCheck.missing.forEach((field) => {
    if (!errors.includes(`${field} is required.`)) {
      errors.push(`${field} is required.`);
    }
  });

  return {
    valid: errors.length === 0,
    errors: [...new Set(errors)],
    warnings,
  };
};

export const createLessonDraft = (
  blueprint,
  generatedContent
) => {
  if (!blueprint || !generatedContent) {
    throw new Error(
      "Both a lesson blueprint and generated content are required."
    );
  }

  const content = parseGeneratedLesson(generatedContent);

  const validation = validateGeneratedLesson(
    content,
    blueprint
  );

  return {
    id: createId(),
    courseCode: blueprint.courseCode,
    courseTitle: blueprint.courseTitle,
    discipline: blueprint.discipline,
    academicLevel: blueprint.academicLevel,
    moduleTitle: blueprint.moduleTitle,
    title: blueprint.title,
    description: blueprint.description || "",
    ...content,
    status: validation.valid ? "draft" : "needs-review",
    validation,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
};

export const getLessonDrafts = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return [];

    const parsed = JSON.parse(stored);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("BIOVERSE draft retrieval failed:", error);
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