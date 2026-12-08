import {
  Atom,
  Brain,
  Dna,
  FlaskConical,
  Microscope,
  Activity,
  Leaf,
  Bug,
  HeartPulse,
  BookOpen,
} from "lucide-react";

import {
  ACADEMIC_LEVELS,
  COURSE_REQUIREMENTS,
} from "./curriculumStructure.js";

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

const disciplineIcons = {
  microbiology: Microscope,
  biochemistry: FlaskConical,
  botany: Leaf,
  zoology: Bug,
  biology: BookOpen,
  anatomy: Activity,
  physiology: HeartPulse,
  "genetics-genomics": Dna,
  "biomedical-pharmaceutical-sciences": HeartPulse,
  neuroscience: Brain,
  biotechnology: FlaskConical,
  "bioinformatics-computational-biology": Brain,
};

const disciplineCourses = {
  Microbiology: microbiologyCourses,
  Biochemistry: biochemistryCourses,
  Botany: botanyCourses,
  Zoology: zoologyCourses,
  Biology: biologyCourses,
  Anatomy: anatomyCourses,
  Physiology: physiologyCourses,
  "Genetics and Genomics": geneticsCourses,
  "Biomedical and Pharmaceutical Sciences": biomedicalCourses,
  Neuroscience: neuroscienceCourses,
  Biotechnology: biotechnologyCourses,
  "Bioinformatics and Computational Biology": bioinformaticsCourses,
};

const rawCourses = Object.values(disciplineCourses).flat();

const normalizeLevel = (value = "") =>
  value.toLowerCase().replace(/[–—-]/g, "").replace(/\s/g, "");

const canonicalLevel = (value) => {
  const match = ACADEMIC_LEVELS.find(
    (level) =>
      normalizeLevel(level.id) === normalizeLevel(value) ||
      normalizeLevel(level.name) === normalizeLevel(value)
  );

  if (!match) return value;

  if (match.id === "500L-600L") return "500L–600L";
  if (match.id === "PHD") return "PhD";

  return match.id;
};

const levelOrder = ACADEMIC_LEVELS.map((level) =>
  canonicalLevel(level.id)
);

export const courseCatalogue = rawCourses
  .map((course) => {
    const academicLevel = canonicalLevel(course.academicLevel);

    return {
      ...course,
      id: course.code,
      level: academicLevel,
      academicLevel,
      semester: "Structured curriculum",
      duration: `${course.modules.length} modules`,
      difficulty:
        academicLevel === "100L"
          ? "Foundation"
          : academicLevel === "200L"
            ? "Intermediate"
            : academicLevel === "PhD"
              ? "Doctoral research"
              : "Advanced",
      icon: disciplineIcons[course.disciplineId] || Atom,
      objectives: course.learningOutcomes,
      moduleDetails: course.modules,
      modules: course.modules.map((module) => module.title),
    };
  })
  .sort(
    (a, b) =>
      levelOrder.indexOf(a.academicLevel) -
      levelOrder.indexOf(b.academicLevel)
  );

export const disciplineOptions = [
  "All Disciplines",
  ...Object.keys(disciplineCourses),
];

export const COURSE_CATALOGUE_STATS = {
  totalCourses: courseCatalogue.length,

  totalDisciplinesRepresented: Object.keys(disciplineCourses).length,

  coursesPerDiscipline: Object.fromEntries(
    Object.entries(disciplineCourses).map(([name, courses]) => [
      name,
      courses.length,
    ])
  ),

  minimumCoursesPerLevel:
    COURSE_REQUIREMENTS.minimumCoursesPerLevel,

  academicLevels: ACADEMIC_LEVELS.length,
};

export default courseCatalogue;