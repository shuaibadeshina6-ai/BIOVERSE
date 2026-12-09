import { auditCurriculum } from "./lessonGenerationEngine.js";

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

/* =========================================
   BIOVERSE CURRICULUM AUDIT RUNNER
   ========================================= */

export const DISCIPLINE_COURSES = {
  Microbiology: microbiologyCourses,
  Biochemistry: biochemistryCourses,
  Botany: botanyCourses,
  Zoology: zoologyCourses,
  Biology: biologyCourses,
  Anatomy: anatomyCourses,
  Physiology: physiologyCourses,
  Genetics: geneticsCourses,
  "Biomedical Science": biomedicalCourses,
  Neuroscience: neuroscienceCourses,
  Biotechnology: biotechnologyCourses,
  Bioinformatics: bioinformaticsCourses,
};

/* =========================================
   AUDIT EACH DISCIPLINE
   ========================================= */

export const DISCIPLINE_AUDIT_REPORTS =
  Object.entries(DISCIPLINE_COURSES).map(
    ([discipline, courses]) => {
      const report = auditCurriculum(courses);

      return {
        discipline,
        ...report,
      };
    }
  );

/* =========================================
   COMBINE ALL COURSES
   ========================================= */

export const ALL_BIOVERSE_COURSES =
  Object.values(DISCIPLINE_COURSES).flat();

export const BIOVERSE_CURRICULUM_AUDIT =
  auditCurriculum(ALL_BIOVERSE_COURSES);
/* =========================================
   AUDIT SUMMARY
   ========================================= */

export const BIOVERSE_AUDIT_SUMMARY = {
  totalDisciplines:
    Object.keys(DISCIPLINE_COURSES).length,

  totalCourses:
    BIOVERSE_CURRICULUM_AUDIT.totalCourses,

  totalLessonBlueprints:
    BIOVERSE_CURRICULUM_AUDIT.totalLessons,

  coursesWithLessons:
    BIOVERSE_CURRICULUM_AUDIT.coursesWithLessons,

  coursesWithoutModules:
    BIOVERSE_CURRICULUM_AUDIT.coursesWithoutModules.length,

  modulesWithoutTopics:
    BIOVERSE_CURRICULUM_AUDIT.modulesWithoutTopics.length,

  invalidTopics:
    BIOVERSE_CURRICULUM_AUDIT.invalidTopics.length,

  unsupportedAcademicLevels:
    BIOVERSE_CURRICULUM_AUDIT.unsupportedLevels.length,

  duplicateLessonIds:
    BIOVERSE_CURRICULUM_AUDIT.duplicateIds.length,

  totalIssues:
    BIOVERSE_CURRICULUM_AUDIT.issueCount,

  passed:
    BIOVERSE_CURRICULUM_AUDIT.passed,
};

/* =========================================
   AUDIT REPORT EXPORT
   ========================================= */

export const getDisciplineAudit = (discipline) => {
  const normalized = String(discipline || "")
    .trim()
    .toLowerCase();

  return (
    DISCIPLINE_AUDIT_REPORTS.find(
      (report) =>
        report.discipline.toLowerCase() === normalized
    ) || null
  );
};

export const getCurriculumAuditIssues = (
  issueType = null
) => {
  const issues = BIOVERSE_CURRICULUM_AUDIT.issues;

  if (!issueType) {
    return issues;
  }

  return issues.filter(
    (issue) => issue.type === issueType
  );
};

/* =========================================
   CONSOLE REPORT
   ========================================= */

if (typeof console !== "undefined") {
  console.info(
    "BIOVERSE curriculum audit module loaded."
  );

  console.table(BIOVERSE_AUDIT_SUMMARY);

  console.table(
    DISCIPLINE_AUDIT_REPORTS.map((report) => ({
      discipline: report.discipline,
      courses: report.totalCourses,
      lessons: report.totalLessons,
      issues: report.issueCount,
      passed: report.passed,
    }))
  );

  if (!BIOVERSE_CURRICULUM_AUDIT.passed) {
    console.warn(
      "BIOVERSE curriculum audit found issues:",
      BIOVERSE_CURRICULUM_AUDIT.issues
    );
  }
}

export default BIOVERSE_CURRICULUM_AUDIT;