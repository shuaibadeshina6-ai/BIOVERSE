export const EXPERIMENT_STATUS = {
  NOT_STARTED: "not-started",
  IN_PROGRESS: "in-progress",
  PAUSED: "paused",
  COMPLETED: "completed",
  REVIEW_REQUIRED: "review-required",
};

export const EXPERIMENT_LIBRARY = [
  {
    id: "microscopy-onion",
    title: "Observation of Onion Epidermal Cells",
    discipline: "Botany",
    category: "Microscopy",
    difficulty: "Beginner",
    objective:
      "Observe and identify the structural features of onion epidermal cells.",
    materials: [
      "Onion epidermis",
      "Microscope",
      "Glass slide",
      "Cover slip",
      "Iodine solution",
      "Dropper",
      "Forceps",
    ],
    procedures: [
      "Carefully peel a thin layer of onion epidermis.",
      "Place the epidermis on a clean glass slide.",
      "Add a drop of iodine solution.",
      "Gently position a cover slip over the specimen.",
      "Place the slide under the microscope.",
      "Observe using low power before moving to high power.",
      "Record the structures observed.",
    ],
    expectedObservations: [
      "Cell wall",
      "Cytoplasm",
      "Nucleus",
      "Large central vacuole",
    ],
    safetyNotes: [
      "Handle glass slides carefully.",
      "Avoid direct contact with iodine solution.",
      "Follow proper microscope handling procedures.",
    ],
  },
  {
    id: "microbial-staining",
    title: "Introduction to Microbial Staining",
    discipline: "Microbiology",
    category: "Microbiology",
    difficulty: "Intermediate",
    objective:
      "Understand how staining improves the visibility of microorganisms.",
    materials: [
      "Prepared microbial smear",
      "Microscope",
      "Staining reagents",
      "Glass slide",
      "Immersion oil",
    ],
    procedures: [
      "Examine the prepared slide and identify its label.",
      "Review the staining method used.",
      "Observe the stained specimen under the appropriate microscope setting.",
      "Record the visible cell shapes and arrangements.",
      "Compare the observations with the reference information.",
    ],
    expectedObservations: [
      "Cell shape",
      "Cell arrangement",
      "Staining characteristics",
      "Visible structural features",
    ],
    safetyNotes: [
      "Use prepared educational slides.",
      "Do not handle unknown live microorganisms.",
      "Follow institutional laboratory safety rules.",
    ],
  },
  {
    id: "photosynthesis-investigation",
    title: "Investigation of Photosynthesis",
    discipline: "Botany",
    category: "Plant Physiology",
    difficulty: "Intermediate",
    objective:
      "Investigate how light availability influences photosynthetic activity.",
    materials: [
      "Suitable plant specimen",
      "Light source",
      "Measuring equipment",
      "Timer",
      "Observation sheet",
    ],
    procedures: [
      "Prepare the plant specimen according to the laboratory protocol.",
      "Establish the experimental conditions.",
      "Expose the specimen to the selected light condition.",
      "Record observations at consistent intervals.",
      "Repeat observations under a different light condition.",
      "Compare the recorded results.",
    ],
    expectedObservations: [
      "Changes in photosynthetic activity",
      "Differences between light conditions",
      "Recorded experimental measurements",
    ],
    safetyNotes: [
      "Avoid looking directly into intense light sources.",
      "Keep electrical equipment away from water.",
      "Maintain consistent experimental conditions.",
    ],
  },
];

export function getExperimentById(id) {
  return EXPERIMENT_LIBRARY.find((experiment) => experiment.id === id) || null;
}

export function searchExperiments(query = "") {
  const search = query.trim().toLowerCase();

  if (!search) return EXPERIMENT_LIBRARY;

  return EXPERIMENT_LIBRARY.filter((experiment) => {
    const searchable = [
      experiment.title,
      experiment.discipline,
      experiment.category,
      experiment.objective,
      experiment.difficulty,
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(search);
  });
}

export function getExperimentsByDiscipline(discipline) {
  return EXPERIMENT_LIBRARY.filter(
    (experiment) =>
      experiment.discipline.toLowerCase() === discipline.toLowerCase()
  );
}

export function createExperimentSession(experimentId, userId = null) {
  const experiment = getExperimentById(experimentId);

  if (!experiment) {
    throw new Error("Experiment not found.");
  }

  return {
    id: `session-${Date.now()}`,
    experimentId,
    userId,
    title: experiment.title,
    status: EXPERIMENT_STATUS.NOT_STARTED,
    currentStep: 0,
    completedSteps: [],
    observations: [],
    measurements: [],
    notes: "",
    startedAt: null,
    completedAt: null,
    createdAt: new Date().toISOString(),
  };
}

export function startExperimentSession(session) {
  if (!session) {
    throw new Error("A valid experiment session is required.");
  }

  return {
    ...session,
    status: EXPERIMENT_STATUS.IN_PROGRESS,
    startedAt: session.startedAt || new Date().toISOString(),
  };
}

export function pauseExperimentSession(session) {
  if (!session) {
    throw new Error("A valid experiment session is required.");
  }

  return {
    ...session,
    status: EXPERIMENT_STATUS.PAUSED,
  };
}

export function resumeExperimentSession(session) {
  if (!session) {
    throw new Error("A valid experiment session is required.");
  }

  return {
    ...session,
    status: EXPERIMENT_STATUS.IN_PROGRESS,
  };
}

export function completeExperimentStep(session, stepIndex) {
  if (!session) {
    throw new Error("A valid experiment session is required.");
  }

  const experiment = getExperimentById(session.experimentId);

  if (!experiment) {
    throw new Error("Experiment definition not found.");
  }

  if (
    !Number.isInteger(stepIndex) ||
    stepIndex < 0 ||
    stepIndex >= experiment.procedures.length
  ) {
    throw new Error("Invalid experiment step.");
  }

  const completedSteps = [...new Set([
    ...session.completedSteps,
    stepIndex,
  ])];

  const nextStep = Math.min(
    stepIndex + 1,
    experiment.procedures.length - 1
  );

  return {
    ...session,
    completedSteps,
    currentStep: nextStep,
  };
}

export function addExperimentObservation(
  session,
  observation,
  category = "general"
) {
  if (!session) {
    throw new Error("A valid experiment session is required.");
  }

  if (!observation || !observation.trim()) {
    throw new Error("Observation cannot be empty.");
  }

  const newObservation = {
    id: `observation-${Date.now()}`,
    category,
    description: observation.trim(),
    recordedAt: new Date().toISOString(),
  };

  return {
    ...session,
    observations: [...session.observations, newObservation],
  };
}

export function addExperimentMeasurement(
  session,
  name,
  value,
  unit = ""
) {
  if (!session) {
    throw new Error("A valid experiment session is required.");
  }

  if (!name || !name.trim()) {
    throw new Error("Measurement name is required.");
  }

  if (value === "" || value === null || value === undefined) {
    throw new Error("A measurement value is required.");
  }

  const numericValue = Number(value);

  if (!Number.isFinite(numericValue)) {
    throw new Error("Measurement must be a valid number.");
  }

  const measurement = {
    id: `measurement-${Date.now()}`,
    name: name.trim(),
    value: numericValue,
    unit: unit.trim(),
    recordedAt: new Date().toISOString(),
  };

  return {
    ...session,
    measurements: [...session.measurements, measurement],
  };
}

export function updateExperimentNotes(session, notes) {
  if (!session) {
    throw new Error("A valid experiment session is required.");
  }

  return {
    ...session,
    notes: String(notes ?? ""),
  };
}

export function calculateMeasurementStatistics(measurements = []) {
  const values = measurements
    .map((item) => Number(item.value))
    .filter(Number.isFinite);

  if (!values.length) {
    return {
      count: 0,
      mean: null,
      minimum: null,
      maximum: null,
      range: null,
    };
  }

  const sum = values.reduce((total, value) => total + value, 0);
  const minimum = Math.min(...values);
  const maximum = Math.max(...values);

  return {
    count: values.length,
    mean: sum / values.length,
    minimum,
    maximum,
    range: maximum - minimum,
  };
}

export function generateExperimentReport(session) {
  if (!session) {
    throw new Error("A valid experiment session is required.");
  }

  const experiment = getExperimentById(session.experimentId);

  if (!experiment) {
    throw new Error("Experiment definition not found.");
  }

  const completedCount = session.completedSteps.length;
  const totalSteps = experiment.procedures.length;

  return {
    sessionId: session.id,
    experimentTitle: experiment.title,
    discipline: experiment.discipline,
    objective: experiment.objective,
    status: session.status,
    progress: {
      completedSteps: completedCount,
      totalSteps,
      percentage: Math.round((completedCount / totalSteps) * 100),
    },
    observations: session.observations,
    measurements: session.measurements,
    measurementStatistics: calculateMeasurementStatistics(
      session.measurements
    ),
    notes: session.notes,
    startedAt: session.startedAt,
    completedAt: session.completedAt,
    generatedAt: new Date().toISOString(),
  };
}

export function finishExperimentSession(session) {
  if (!session) {
    throw new Error("A valid experiment session is required.");
  }

  const experiment = getExperimentById(session.experimentId);

  if (!experiment) {
    throw new Error("Experiment definition not found.");
  }

  const allStepsCompleted =
    session.completedSteps.length === experiment.procedures.length;

  if (!allStepsCompleted) {
    throw new Error(
      "Complete all experiment procedure steps before finishing."
    );
  }

  return {
    ...session,
    status: EXPERIMENT_STATUS.COMPLETED,
    completedAt: new Date().toISOString(),
  };
}

export function getExperimentProgress(session) {
  if (!session) return 0;

  const experiment = getExperimentById(session.experimentId);

  if (!experiment) return 0;

  return Math.round(
    (session.completedSteps.length / experiment.procedures.length) * 100
  );
}

export function validateExperimentSession(session) {
  const errors = [];

  if (!session) {
    return {
      valid: false,
      errors: ["Experiment session is missing."],
    };
  }

  if (!getExperimentById(session.experimentId)) {
    errors.push("Experiment definition does not exist.");
  }

  if (!Array.isArray(session.completedSteps)) {
    errors.push("Completed steps must be an array.");
  }

  if (!Array.isArray(session.observations)) {
    errors.push("Observations must be an array.");
  }

  if (!Array.isArray(session.measurements)) {
    errors.push("Measurements must be an array.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export default {
  EXPERIMENT_STATUS,
  EXPERIMENT_LIBRARY,
  getExperimentById,
  searchExperiments,
  getExperimentsByDiscipline,
  createExperimentSession,
  startExperimentSession,
  pauseExperimentSession,
  resumeExperimentSession,
  completeExperimentStep,
  addExperimentObservation,
  addExperimentMeasurement,
  updateExperimentNotes,
  calculateMeasurementStatistics,
  generateExperimentReport,
  finishExperimentSession,
  getExperimentProgress,
  validateExperimentSession,
};