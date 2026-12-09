import { microbiologyCourses } from "./courses/microbiology.js";
import { biochemistryCourses } from "./courses/biochemistry.js";
import { botanyCourses } from "./courses/botany.js";
import { zoologyCourses } from "./courses/zoology.js";
import { biologyCourses } from "./courses/biology.js";
import { anatomyCourses } from "./courses/anatomy.js";
import { physiologyCourses } from "./courses/physiology.js";
import { geneticsCourses } from "./courses/genetics.js";
import { biomedicalCourses } from "./courses/biomedical.js";
import { neuroscienceCourses } from "./courses/neuroscience.js";
import { biotechnologyCourses } from "./courses/biotechnology.js";
import { bioinformaticsCourses } from "./courses/bioinformatics.js";

import mic101Lesson01 from "./lessons/microbiology/mic101-lesson-01.js";
import mic101Lesson02 from "./lessons/microbiology/mic101-lesson-02.js";

import {
  generateCurriculumLessonBlueprints,
} from "./lessonGenerationEngine.js";

const allCourses = [
  ...microbiologyCourses,
  ...biochemistryCourses,
  ...botanyCourses,
  ...zoologyCourses,
  ...biologyCourses,
  ...anatomyCourses,
  ...physiologyCourses,
  ...geneticsCourses,
  ...biomedicalCourses,
  ...neuroscienceCourses,
  ...biotechnologyCourses,
  ...bioinformaticsCourses,
];

const detailedLessons = [
  mic101Lesson01,
  mic101Lesson02,
];

const normalize = (value = "") =>
  String(value).trim().toLowerCase();

const detailedLessonMap = new Map(
  detailedLessons.map((lesson) => [
    `${normalize(lesson.courseCode)}::${normalize(lesson.title)}`,
    lesson,
  ])
);

const lessonBlueprints =
  generateCurriculumLessonBlueprints(allCourses);

export const lessonCatalogue = lessonBlueprints.map(
  (blueprint) => {
    const detailedLesson = detailedLessonMap.get(
      `${normalize(blueprint.courseCode)}::${normalize(blueprint.title)}`
    );

    return {
      ...blueprint,

      ...(detailedLesson || {}),

      id: detailedLesson?.id || blueprint.id,

      content:
        detailedLesson?.content ||
        blueprint.description ||
        "",

      duration:
        detailedLesson?.duration ||
        blueprint.duration,

      isDetailed: Boolean(detailedLesson),

      isGenerated: Boolean(detailedLesson),

      generationStatus: detailedLesson
        ? "complete"
        : "blueprint",
    };
  }
);
export const getLessonsByCourse = (courseCode) =>
  lessonCatalogue.filter(
    (lesson) =>
      normalize(lesson.courseCode) === normalize(courseCode)
  );

export const getLessonsByDiscipline = (discipline) =>
  lessonCatalogue.filter(
    (lesson) =>
      normalize(lesson.discipline) === normalize(discipline)
  );

export const getLessonById = (lessonId) =>
  lessonCatalogue.find(
    (lesson) => lesson.id === lessonId
  );

export const getLessonByCourseAndTitle = (
  courseCode,
  title
) =>
  lessonCatalogue.find(
    (lesson) =>
      normalize(lesson.courseCode) === normalize(courseCode) &&
      normalize(lesson.title) === normalize(title)
  );

export const getLessonsByGenerationStatus = (status) =>
  lessonCatalogue.filter(
    (lesson) => lesson.generationStatus === status
  );

export const LESSON_CATALOGUE_STATS = {
  totalCourses: allCourses.length,

  totalLessons: lessonCatalogue.length,

  detailedLessons: lessonCatalogue.filter(
    (lesson) => lesson.isDetailed
  ).length,

  generatedLessons: lessonCatalogue.filter(
    (lesson) => lesson.isGenerated
  ).length,

  blueprintLessons: lessonCatalogue.filter(
    (lesson) => lesson.generationStatus === "blueprint"
  ).length,

  lessonsByDiscipline: lessonCatalogue.reduce(
    (result, lesson) => {
      result[lesson.discipline] =
        (result[lesson.discipline] || 0) + 1;

      return result;
    },
    {}
  ),
};

export default lessonCatalogue;