import { LESSON_LEVELS } from "./lessonStructure.js";

export const LESSON_SECTION_SCHEMA = [
  {
    id: "learningObjectives",
    title: "Learning Objectives",
    type: "list",
  },
  {
    id: "keyConcepts",
    title: "Key Concepts",
    type: "list",
  },
  {
    id: "detailedExplanation",
    title: "Detailed Explanation",
    type: "sections",
  },
  {
    id: "scientificMechanisms",
    title: "Scientific Mechanisms",
    type: "sections",
  },
  {
    id: "equationsAndFormulas",
    title: "Equations and Formulas",
    type: "formulas",
  },
  {
    id: "scientificExamples",
    title: "Scientific Examples",
    type: "examples",
  },
  {
    id: "realWorldApplications",
    title: "Real-World Applications",
    type: "list",
  },
  {
    id: "diagramsAndIllustrations",
    title: "Diagrams and Illustrations",
    type: "diagrams",
  },
  {
    id: "commonMisconceptions",
    title: "Common Misconceptions",
    type: "misconceptions",
  },
  {
    id: "revisionQuestions",
    title: "Revision Questions",
    type: "questions",
  },
  {
    id: "lessonSummary",
    title: "Lesson Summary",
    type: "list",
  },
  {
    id: "references",
    title: "References",
    type: "references",
  },
];

const normalize = (value = "") =>
  String(value).trim().toLowerCase();

const slugify = (value = "") =>
  normalize(value)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const getTopicTitle = (topic) =>
  typeof topic === "string"
    ? topic.trim()
    : topic?.title?.trim() || "";

const getTopicDescription = (topic) =>
  typeof topic === "object"
    ? topic?.content || topic?.description || ""
    : "";

const getAcademicProfile = (level) =>
  LESSON_LEVELS[level] || {
    depth: "General",
    approach: "Explain concepts according to the stated academic level.",
  };

const getTopics = (module) => {
  if (Array.isArray(module.topics)) {
    return module.topics;
  }

  if (Array.isArray(module.lessons)) {
    return module.lessons;
  }

  return [];
};

/**
 * Converts one official curriculum topic into a lesson blueprint.
 * It preserves the original course and module information.
 */
export const createLessonBlueprint = (
  course,
  module,
  topic,
  moduleIndex,
  topicIndex
) => {
  if (!course || !module || !topic) {
    throw new Error(
      "A course, module and curriculum topic are required."
    );
  }

  const title = getTopicTitle(topic);

  if (!title) {
    throw new Error(
      `Invalid curriculum topic in ${course.code}.`
    );
  }

  const courseCode = course.code;
  const academicLevel = course.academicLevel;

  return {
    id: [
      slugify(courseCode),
      `module-${moduleIndex + 1}`,
      `lesson-${topicIndex + 1}`,
    ].join("-"),

    courseCode,
    courseTitle: course.title,
    discipline: course.discipline,
    academicLevel,

    moduleTitle: module.title,
    moduleIndex,
    topicIndex,

    title,
    description: getTopicDescription(topic),

    duration: "30–45 minutes",

    academicProfile: getAcademicProfile(academicLevel),

    courseDescription: course.description || "",

    courseLearningOutcomes:
      course.learningOutcomes || [],

    references: course.references || [],

    sections: LESSON_SECTION_SCHEMA,

    generationStatus: "blueprint",

    isGenerated: false,
  };
};
/**
 * Generates lesson blueprints for every topic in a course.
 */
export const generateCourseLessonBlueprints = (course) => {
  if (!course || !Array.isArray(course.modules)) {
    return [];
  }

  return course.modules.flatMap(
    (module, moduleIndex) => {
      const topics = getTopics(module);

      return topics
        .map((topic, topicIndex) =>
          createLessonBlueprint(
            course,
            module,
            topic,
            moduleIndex,
            topicIndex
          )
        )
        .filter(Boolean);
    }
  );
};

/**
 * Generates lesson blueprints across multiple courses.
 */
export const generateCurriculumLessonBlueprints = (
  courses = []
) =>
  courses.flatMap((course) =>
    generateCourseLessonBlueprints(course)
  );

/**
 * Finds a lesson blueprint using its unique ID.
 */
export const getGeneratedLessonBlueprint = (
  courses,
  lessonId
) => {
  for (const course of courses) {
    const lessons = generateCourseLessonBlueprints(course);

    const match = lessons.find(
      (lesson) => lesson.id === lessonId
    );

    if (match) return match;
  }

  return null;
};

/**
 * Creates the instructions that the AI lesson generator
 * will use to produce the full scientific lesson.
 */
export const buildLessonGenerationPrompt = (lesson) => {
  if (!lesson) {
    throw new Error("A lesson blueprint is required.");
  }

  return `
You are BIOVERSE's scientific lesson-generation assistant.

Create a comprehensive, scientifically accurate lesson
using the curriculum information supplied below.

COURSE:
${lesson.courseCode} — ${lesson.courseTitle}

DISCIPLINE:
${lesson.discipline}

ACADEMIC LEVEL:
${lesson.academicLevel}

EXPECTED DEPTH:
${lesson.academicProfile.depth}

TEACHING APPROACH:
${lesson.academicProfile.approach}

MODULE:
${lesson.moduleTitle}

OFFICIAL CURRICULUM TOPIC:
${lesson.title}

TOPIC DESCRIPTION:
${lesson.description || "Use the official topic title as the scope."}

COURSE DESCRIPTION:
${lesson.courseDescription}

COURSE LEARNING OUTCOMES:
${lesson.courseLearningOutcomes.join("\n- ")}

RECOMMENDED REFERENCES:
${lesson.references.join("\n- ")}

REQUIRED LESSON SECTIONS:

${lesson.sections
  .map((section, index) =>
    `${index + 1}. ${section.title}`
  )
  .join("\n")}

INSTRUCTIONS:

1. Teach the exact curriculum topic. Do not replace it
   with an unrelated topic or invent additional lessons.

2. Explain concepts progressively, from basic principles
   to the depth expected at the stated academic level.

3. Define important scientific terminology clearly.

4. Explain relevant biological and chemical mechanisms
   step by step.

5. Include correct equations, units and worked examples
   wherever scientifically relevant.

6. Provide meaningful examples and real-world applications.

7. Include useful diagram descriptions or labelled
   illustration instructions where appropriate.

8. Address common misconceptions.

9. Provide revision questions with accurate answers.

10. Use reliable scientific knowledge and the supplied
    references. Never invent references or experimental data.

11. If an equation, mechanism or application is not
    relevant to the topic, explain why rather than forcing it.

12. Make the lesson detailed enough for independent study.

Return the completed lesson in structured JSON matching
the required lesson sections. Do not return Markdown fences.
`.trim();
};

/**
 * Provides curriculum statistics for the generator.
 */
export const getLessonGenerationStatistics = (
  courses = []
) => {
  const lessons =
    generateCurriculumLessonBlueprints(courses);

  return {
    totalCourses: courses.length,
    totalLessons: lessons.length,

    coursesWithLessons: new Set(
      lessons.map((lesson) => lesson.courseCode)
    ).size,

    lessonsByLevel: lessons.reduce((result, lesson) => {
      const level = lesson.academicLevel;

      result[level] = (result[level] || 0) + 1;

      return result;
    }, {}),

    lessonsByDiscipline: lessons.reduce(
      (result, lesson) => {
        const discipline = lesson.discipline;

        result[discipline] =
          (result[discipline] || 0) + 1;

        return result;
      },
      {}
    ),
  };
};