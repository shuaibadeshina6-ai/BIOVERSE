export const LESSON_SECTIONS = [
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

export const DOCTORAL_REQUIREMENTS = [
  "advancedResearchMethods",
  "criticalLiteratureAnalysis",
  "researchDesign",
  "scientificArgumentation",
  "researchEthics",
  "originalResearchDevelopment",
];

export const LESSON_VISUAL_TYPES = [
  "image",
  "labelled",
  "diagram",
  "flowchart",
  "cycle",
  "comparison",
  "scientific",
];

export const LESSON_VISUAL_SCHEMA = {
  image: {
    required: ["title", "imageUrl", "alt"],
  },
  labelled: {
    required: ["title", "parts"],
  },
  diagram: {
    required: ["title", "parts"],
  },
  flowchart: {
    required: ["title", "steps"],
  },
  cycle: {
    required: ["title", "steps"],
  },
  comparison: {
    required: ["title", "items"],
  },
  scientific: {
    required: ["title", "diagramId"],
  },
};

export const LESSON_LEVELS = {
  "100L": {
    depth: "Foundational",
    approach:
      "Definitions, basic principles and introductory explanations.",
  },
  "200L": {
    depth: "Intermediate",
    approach:
      "Detailed concepts, relationships and biological processes.",
  },
  "300L": {
    depth: "Advanced",
    approach:
      "Mechanisms, scientific interpretation and applications.",
  },
  "400L": {
    depth: "Specialised",
    approach:
      "Advanced analysis, integration and problem solving.",
  },
  "500L-600L": {
    depth: "Postgraduate",
    approach:
      "Specialist knowledge, advanced methods and critical evaluation.",
  },
  PHD: {
    depth: "Doctoral",
    approach:
      "Original research, critical literature analysis and scientific argumentation.",
  },
};

export const createLesson = (data) => ({
  ...data,
  levelProfile: LESSON_LEVELS[data.academicLevel],
});

export const validateLessonVisuals = (visuals) => {
  if (!Array.isArray(visuals)) {
    return {
      valid: false,
      count: 0,
      errors: ["Visual content must be an array."],
    };
  }

  const errors = [];

  visuals.forEach((visual, index) => {
    if (!visual || typeof visual !== "object") {
      errors.push(`Visual ${index + 1} is invalid.`);
      return;
    }

    const type = visual.type;

    if (!LESSON_VISUAL_TYPES.includes(type)) {
      errors.push(
        `Visual ${index + 1} has an unsupported type.`
      );
      return;
    }

    const required =
      LESSON_VISUAL_SCHEMA[type].required;

    required.forEach((field) => {
      const value = visual[field];

      if (
        value == null ||
        (typeof value === "string" && !value.trim()) ||
        (Array.isArray(value) && value.length === 0)
      ) {
        errors.push(
          `Visual ${index + 1} is missing ${field}.`
        );
      }
    });
  });

  return {
    valid: errors.length === 0,
    count: visuals.length,
    errors,
  };
};

export const validateLesson = (lesson) => {
  if (!lesson || typeof lesson !== "object") {
    return {
      valid: false,
      missing: ["lesson"],
      visualReport: null,
    };
  }

  const missing = LESSON_SECTIONS.filter((section) => {
    const value = lesson[section];

    return (
      value == null ||
      (Array.isArray(value) && value.length === 0) ||
      (typeof value === "string" && !value.trim())
    );
  });

  if (lesson.academicLevel === "PHD") {
    DOCTORAL_REQUIREMENTS.forEach((section) => {
      const value = lesson[section];

      if (
        value == null ||
        (Array.isArray(value) && value.length === 0)
      ) {
        missing.push(section);
      }
    });
  }

  const visualReport = validateLessonVisuals(
    lesson.diagramsAndIllustrations
  );

  return {
    valid:
      missing.length === 0 &&
      visualReport.valid &&
      visualReport.count >= 2,

    missing,

    visualReport,

    warnings:
      visualReport.count < 2
        ? ["The lesson should contain at least two scientific visuals."]
        : [],
  };
};

export default createLesson;