import {
  Atom,
  Dna,
  FlaskConical,
  Microscope,
  Activity,
  Brain,
  Leaf,
  Fish,
  Bug,
  HeartPulse,
} from "lucide-react";

import {
  DISCIPLINES,
  ACADEMIC_LEVELS,
  COURSE_REQUIREMENTS,
} from "./curriculumStructure.js";

import { microbiologyCourses } from "./courses/microbiology.js";
import { biochemistryCourses } from "./courses/biochemistry.js";

const disciplineIcons = {
  microbiology: Microscope,
  biochemistry: FlaskConical,
  botany: Leaf,
  zoology: Bug,
  genetics: Dna,
  anatomy: Activity,
  physiology: HeartPulse,
  "cell-biology": Atom,
  "molecular-biology": Dna,
  ecology: Leaf,
  "evolutionary-biology": Activity,
  immunology: HeartPulse,
  parasitology: Bug,
  mycology: Microscope,
  virology: Microscope,
  biotechnology: FlaskConical,
  bioinformatics: Brain,
  neuroscience: Brain,
  "marine-biology": Fish,
  "environmental-biology": Leaf,
  entomology: Bug,
  pathology: HeartPulse,
  "developmental-biology": Atom,
};

const rawCourses = [
  ...microbiologyCourses,
  ...biochemistryCourses,
];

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
  .sort((a, b) => {
    return (
      levelOrder.indexOf(a.academicLevel) -
      levelOrder.indexOf(b.academicLevel)
    );
  });

export const disciplineOptions = [
  "All Disciplines",
  ...DISCIPLINES.map((discipline) => discipline.name),
];

export const COURSE_CATALOGUE_STATS = {
  totalCourses: courseCatalogue.length,

  totalDisciplinesRepresented: new Set(
    courseCatalogue.map((course) => course.disciplineId)
  ).size,

  coursesPerDiscipline: {
    microbiology: microbiologyCourses.length,
    biochemistry: biochemistryCourses.length,
  },

  minimumCoursesPerLevel:
    COURSE_REQUIREMENTS.minimumCoursesPerLevel,

  academicLevels: ACADEMIC_LEVELS.length,
};

export default courseCatalogue;