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

export const lessonCatalogue = allCourses.flatMap((course) => {
  const modules = course.modules || [];

  return modules.flatMap((module, moduleIndex) => {
    const moduleLessons = module.lessons || module.topics || [];

    return moduleLessons.map((item, lessonIndex) => {
      const title =
        typeof item === "string" ? item : item.title;

      const detailedLesson = detailedLessonMap.get(
        `${normalize(course.code)}::${normalize(title)}`
      );

      return {
        id: detailedLesson?.id ||
          `${normalize(course.code)}-module-${moduleIndex + 1}-lesson-${lessonIndex + 1}`,

        courseCode: course.code,
        courseTitle: course.title,
        discipline: course.discipline,
        academicLevel: course.academicLevel,

        moduleTitle: module.title,
        moduleIndex,
        lessonIndex,

        title,
        content:
          typeof item === "string"
            ? ""
            : item.content || "",

        duration: detailedLesson?.duration || 30,

        isDetailed: Boolean(detailedLesson),

        ...detailedLesson,
      };
    });
  });
});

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

export const LESSON_CATALOGUE_STATS = {
  totalCourses: allCourses.length,
  totalLessons: lessonCatalogue.length,
  detailedLessons: lessonCatalogue.filter(
    (lesson) => lesson.isDetailed
  ).length,
  outlineLessons: lessonCatalogue.filter(
    (lesson) => !lesson.isDetailed
  ).length,
};

export default lessonCatalogue;