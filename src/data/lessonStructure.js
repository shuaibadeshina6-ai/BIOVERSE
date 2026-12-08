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

export const LESSON_LEVELS = {
  "100L": {
    depth: "Foundational",
    approach: "Definitions, basic principles and introductory explanations.",
  },
  "200L": {
    depth: "Intermediate",
    approach: "Detailed concepts, relationships and biological processes.",
  },
  "300L": {
    depth: "Advanced",
    approach: "Mechanisms, scientific interpretation and applications.",
  },
  "400L": {
    depth: "Specialised",
    approach: "Advanced analysis, integration and problem solving.",
  },
  "500L-600L": {
    depth: "Postgraduate",
    approach: "Specialist knowledge, advanced methods and critical evaluation.",
  },
  PHD: {
    depth: "Doctoral",
    approach: "Original research, critical literature analysis and scientific argumentation.",
  },
};

export const createLesson = (data) => ({
  ...data,
  levelProfile: LESSON_LEVELS[data.academicLevel],
});

export const validateLesson = (lesson) => {
  if (!lesson || typeof lesson !== "object") {
    return { valid: false, missing: ["lesson"] };
  }

  const missing = LESSON_SECTIONS.filter((section) => {
    const value = lesson[section];
    return value == null ||
      (Array.isArray(value) && value.length === 0) ||
      (typeof value === "string" && !value.trim());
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

  return {
    valid: missing.length === 0,
    missing,
  };
};

export default createLesson;