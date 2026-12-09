import { LESSON_LEVELS } from "./lessonStructure.js";

/* =========================================
   BIOVERSE LESSON GENERATION ENGINE
   ========================================= */

export const LESSON_SECTION_SCHEMA = [
  { id: "learningObjectives", title: "Learning Objectives", type: "list" },
  { id: "keyConcepts", title: "Key Concepts", type: "list" },
  { id: "detailedExplanation", title: "Detailed Explanation", type: "sections" },
  { id: "scientificMechanisms", title: "Scientific Mechanisms", type: "sections" },
  { id: "equationsAndFormulas", title: "Equations and Formulas", type: "formulas" },
  { id: "scientificExamples", title: "Scientific Examples", type: "examples" },
  { id: "realWorldApplications", title: "Real-World Applications", type: "list" },
  { id: "diagramsAndIllustrations", title: "Diagrams and Illustrations", type: "diagrams" },
  { id: "commonMisconceptions", title: "Common Misconceptions", type: "misconceptions" },
  { id: "revisionQuestions", title: "Revision Questions", type: "questions" },
  { id: "lessonSummary", title: "Lesson Summary", type: "list" },
  { id: "references", title: "References", type: "references" },
];

/* =========================================
   NORMALIZATION HELPERS
   ========================================= */

const normalize = (value = "") =>
  String(value ?? "").trim();

const normalizeLevel = (level) =>
  normalize(level)
    .toUpperCase()
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, "");

const slugify = (value = "") =>
  normalize(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const toArray = (value) =>
  Array.isArray(value) ? value : [];

const getAcademicProfile = (level) => {
  const normalizedLevel = normalizeLevel(level);

  return (
    LESSON_LEVELS[normalizedLevel] || {
      depth: "General",
      approach:
        "Explain concepts according to the stated academic level.",
    }
  );
};

/* =========================================
   CURRICULUM TOPIC HELPERS
   ========================================= */

const getTopicTitle = (topic) => {
  if (typeof topic === "string") {
    return topic.trim();
  }

  if (!topic || typeof topic !== "object") {
    return "";
  }

  const title =
    topic.title ||
    topic.name ||
    topic.topic ||
    "";

  return typeof title === "string"
    ? title.trim()
    : "";
};

const getTopicDescription = (topic) => {
  if (!topic || typeof topic !== "object") {
    return "";
  }

  const description =
    topic.description ||
    topic.content ||
    topic.summary ||
    "";

  return typeof description === "string"
    ? description.trim()
    : "";
};

/**
 * Supports the two curriculum structures
 * currently used across BIOVERSE:
 *
 * 1. module.topics
 * 2. module.lessons
 */
const getTopics = (module) => {
  if (!module || typeof module !== "object") {
    return [];
  }

  if (Array.isArray(module.topics)) {
    return module.topics;
  }

  if (Array.isArray(module.lessons)) {
    return module.lessons;
  }

  return [];
};

/* =========================================
   COURSE DATA HELPERS
   ========================================= */

const getCourseCode = (course) =>
  normalize(course?.code || course?.courseCode);

const getCourseTitle = (course) =>
  normalize(course?.title || course?.courseTitle);

const getCourseLevel = (course) =>
  normalize(course?.academicLevel || course?.level);

const getCourseDiscipline = (course) =>
  normalize(course?.discipline || course?.disciplineName);

/* =========================================
   LESSON BLUEPRINT CREATION
   ========================================= */

/**
 * Converts one official curriculum topic
 * into a structured lesson blueprint.
 *
 * This creates the lesson framework.
 * It does not generate the full AI lesson.
 */
export const createLessonBlueprint = (
  course,
  module,
  topic,
  moduleIndex,
  topicIndex
) => {
  if (!course || !module || topic == null) {
    throw new Error(
      "A valid course, module and curriculum topic are required."
    );
  }

  const title = getTopicTitle(topic);

  if (!title) {
    throw new Error(
      `Invalid curriculum topic in ${getCourseCode(course) || "unknown course"}.`
    );
  }

  const courseCode = getCourseCode(course);

  if (!courseCode) {
    throw new Error(
      "The course is missing its course code."
    );
  }

  const academicLevel = getCourseLevel(course);

  const courseTitle = getCourseTitle(course);

  const discipline = getCourseDiscipline(course);

  const safeModuleIndex = Math.max(
    0,
    Number(moduleIndex) || 0
  );

  const safeTopicIndex = Math.max(
    0,
    Number(topicIndex) || 0
  );

  return {
    id: [
      slugify(courseCode),
      `module-${safeModuleIndex + 1}`,
      `lesson-${safeTopicIndex + 1}`,
    ].join("-"),

    courseCode,
    courseTitle,
    discipline,
    academicLevel,

    moduleTitle: normalize(module.title),

    moduleIndex: safeModuleIndex,
    topicIndex: safeTopicIndex,

    title,

    description: getTopicDescription(topic),

    duration: "30–45 minutes",

    academicProfile: getAcademicProfile(academicLevel),

    courseDescription:
      normalize(course.description),

    courseLearningOutcomes:
      toArray(course.learningOutcomes),

    references:
      toArray(course.references),

    sections: LESSON_SECTION_SCHEMA,

    generationStatus: "blueprint",

    isGenerated: false,
  };
};

/* =========================================
   SINGLE COURSE GENERATION
   ========================================= */

/**
 * Generates lesson blueprints for every
 * topic contained in one course.
 */
export const generateCourseLessonBlueprints = (
  course
) => {
  if (!course || !Array.isArray(course.modules)) {
    return [];
  }

  return course.modules.flatMap(
    (module, moduleIndex) => {
      const topics = getTopics(module);

      return topics
        .map((topic, topicIndex) => {
          try {
            return createLessonBlueprint(
              course,
              module,
              topic,
              moduleIndex,
              topicIndex
            );
          } catch (error) {
            console.warn(
              "BIOVERSE skipped an invalid curriculum topic:",
              {
                course: getCourseCode(course),
                module: module?.title,
                topic,
                error: error.message,
              }
            );

            return null;
          }
        })
        .filter(Boolean);
    }
  );
};

/* =========================================
   MULTIPLE COURSE GENERATION
   ========================================= */

/**
 * Generates lesson blueprints across
 * multiple disciplines and courses.
 */
export const generateCurriculumLessonBlueprints = (
  courses = []
) => {
  if (!Array.isArray(courses)) {
    return [];
  }

  return courses.flatMap((course) =>
    generateCourseLessonBlueprints(course)
  );
};

/**
 * Finds a generated lesson blueprint
 * using its unique ID.
 */
export const getGeneratedLessonBlueprint = (
  courses = [],
  lessonId
) => {
  if (!Array.isArray(courses) || !lessonId) {
    return null;
  }

  for (const course of courses) {
    const lessons =
      generateCourseLessonBlueprints(course);

    const match = lessons.find(
      (lesson) => lesson.id === lessonId
    );

    if (match) {
      return match;
    }
  }

  return null;
};
/* =========================================
   AI LESSON GENERATION PROMPT
   ========================================= */

/**
 * Creates the scientific instructions
 * that will be sent to an AI provider.
 *
 * This function prepares the prompt.
 * It does not call an AI model.
 */
export const buildLessonGenerationPrompt = (
  lesson
) => {
  if (!lesson || typeof lesson !== "object") {
    throw new Error(
      "A valid lesson blueprint is required."
    );
  }

  const sections = toArray(lesson.sections);

  const learningOutcomes =
    toArray(lesson.courseLearningOutcomes);

  const references =
    toArray(lesson.references);

  return `
You are BIOVERSE's scientific lesson-generation assistant.

Your task is to create a comprehensive,
scientifically accurate university-level lesson.

COURSE INFORMATION

Course:
${lesson.courseCode || "Not specified"} — ${lesson.courseTitle || "Not specified"}

Discipline:
${lesson.discipline || "Not specified"}

Academic Level:
${lesson.academicLevel || "Not specified"}

Expected Academic Depth:
${lesson.academicProfile?.depth || "General"}

Teaching Approach:
${lesson.academicProfile?.approach || "Explain concepts progressively."}

Course Description:
${lesson.courseDescription || "Not provided"}

Course Learning Outcomes:
${learningOutcomes.length
    ? learningOutcomes.map((item) => `- ${item}`).join("\n")
    : "Not provided"}

MODULE INFORMATION

Module:
${lesson.moduleTitle || "Not specified"}

OFFICIAL CURRICULUM TOPIC

${lesson.title || "Not specified"}

Topic Description:
${lesson.description || "Use the official topic title to determine the scope."}

RECOMMENDED REFERENCES

${references.length
    ? references.map((item) => `- ${item}`).join("\n")
    : "Use established and verifiable scientific references."}

REQUIRED LESSON STRUCTURE

${sections.map((section, index) =>
    `${index + 1}. ${section.title} (${section.id})`
  ).join("\n")}

SCIENTIFIC TEACHING REQUIREMENTS

1. Teach the exact official curriculum topic.

2. Do not introduce unrelated topics or create
   additional curriculum lessons.

3. Explain concepts progressively, beginning
   with foundational principles.

4. Define important scientific terminology.

5. Explain relevant biological, chemical and
   physical mechanisms step by step.

6. Include correct scientific equations,
   symbols, units and worked calculations
   wherever relevant.

7. Explain examples thoroughly rather than
   merely listing them.

8. Include meaningful real-world applications.

9. Provide useful descriptions of diagrams,
   labelled illustrations, charts and processes.

10. Address common misconceptions and explain
    why they are incorrect.

11. Provide revision questions with accurate
    answers and explanations.

12. Use reliable scientific knowledge.
    Never invent references, experiments,
    statistics or scientific findings.

13. Where an equation or mechanism is not
    relevant, explain why it is unnecessary.

14. Match the depth and complexity of the
    stated academic level.

15. Make the lesson comprehensive enough
    for independent university study.

16. Maintain scientific accuracy, clarity,
    logical organisation and educational depth.

OUTPUT REQUIREMENTS

Return valid structured JSON.

Use the following keys:

- learningObjectives
- keyConcepts
- detailedExplanation
- scientificMechanisms
- equationsAndFormulas
- scientificExamples
- realWorldApplications
- diagramsAndIllustrations
- commonMisconceptions
- revisionQuestions
- lessonSummary
- references

Use arrays for sections containing multiple items.

Do not wrap the JSON in Markdown code fences.

Do not include commentary outside the JSON.

The final lesson must be suitable for the
BIOVERSE academic learning platform.
`.trim();
};

/* =========================================
   CURRICULUM AUDIT
   ========================================= */

/**
 * Checks curriculum coverage and identifies:
 *
 * - Courses without modules.
 * - Modules without topics.
 * - Invalid curriculum topics.
 * - Courses with unsupported academic levels.
 * - Duplicate lesson IDs.
 */
export const auditCurriculum = (
  courses = []
) => {
  const safeCourses = Array.isArray(courses)
    ? courses
    : [];

  const issues = [];

  const lessons =
    generateCurriculumLessonBlueprints(safeCourses);

  const seenIds = new Set();

  const duplicateIds = [];

  const coursesWithoutModules = [];

  const modulesWithoutTopics = [];

  const invalidTopics = [];

  const unsupportedLevels = [];

  safeCourses.forEach((course) => {
    const courseCode = getCourseCode(course);

    if (
      !course ||
      !Array.isArray(course.modules) ||
      course.modules.length === 0
    ) {
      coursesWithoutModules.push(courseCode || "Unknown course");

      issues.push({
        type: "missing_modules",
        courseCode: courseCode || "Unknown course",
        message: "This course has no curriculum modules.",
      });

      return;
    }

    const level = getCourseLevel(course);

    const normalizedLevel = normalizeLevel(level);

    if (
      level &&
      !LESSON_LEVELS[normalizedLevel]
    ) {
      unsupportedLevels.push({
        courseCode,
        academicLevel: level,
      });

      issues.push({
        type: "unsupported_academic_level",
        courseCode,
        academicLevel: level,
        message: "Academic level has no matching teaching profile.",
      });
    }

    course.modules.forEach((module, moduleIndex) => {
      const topics = getTopics(module);

      if (topics.length === 0) {
        modulesWithoutTopics.push({
          courseCode,
          module: module?.title || `Module ${moduleIndex + 1}`,
        });

        issues.push({
          type: "empty_module",
          courseCode,
          module: module?.title || `Module ${moduleIndex + 1}`,
          message: "This module has no recognised topics or lessons.",
        });

        return;
      }

      topics.forEach((topic, topicIndex) => {
        if (!getTopicTitle(topic)) {
          invalidTopics.push({
            courseCode,
            module: module?.title,
            topicIndex,
          });

          issues.push({
            type: "invalid_topic",
            courseCode,
            module: module?.title,
            topicIndex,
            message: "This topic has no valid title.",
          });
        }
      });
    });
  });

  lessons.forEach((lesson) => {
    if (seenIds.has(lesson.id)) {
      duplicateIds.push(lesson.id);

      issues.push({
        type: "duplicate_lesson_id",
        lessonId: lesson.id,
        message: "Two lessons share the same generated ID.",
      });
    }

    seenIds.add(lesson.id);
  });

  return {
    totalCourses: safeCourses.length,

    totalLessons: lessons.length,

    coursesWithLessons: new Set(
      lessons.map((lesson) => lesson.courseCode)
    ).size,

    coursesWithoutModules,

    modulesWithoutTopics,

    invalidTopics,

    unsupportedLevels,

    duplicateIds,

    issueCount: issues.length,

    passed: issues.length === 0,

    issues,
  };
};

/* =========================================
   GENERATION STATISTICS
   ========================================= */

/**
 * Provides statistics about the lesson
 * blueprints generated from the curriculum.
 */
export const getLessonGenerationStatistics = (
  courses = []
) => {
  const safeCourses = Array.isArray(courses)
    ? courses
    : [];

  const lessons =
    generateCurriculumLessonBlueprints(safeCourses);

  return {
    totalCourses: safeCourses.length,

    totalLessons: lessons.length,

    coursesWithLessons: new Set(
      lessons.map((lesson) => lesson.courseCode)
    ).size,

    lessonsByLevel: lessons.reduce(
      (result, lesson) => {
        const level = normalizeLevel(
          lesson.academicLevel
        ) || "UNSPECIFIED";

        result[level] = (result[level] || 0) + 1;

        return result;
      },
      {}
    ),

    lessonsByDiscipline: lessons.reduce(
      (result, lesson) => {
        const discipline =
          lesson.discipline || "Unspecified";

        result[discipline] =
          (result[discipline] || 0) + 1;

        return result;
      },
      {}
    ),
  };
};