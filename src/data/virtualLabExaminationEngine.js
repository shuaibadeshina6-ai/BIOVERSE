import {
  virtualLabSpecimens,
  virtualLabRules,
} from "./virtualLabExperiments.js";

const specimens = virtualLabSpecimens;

export function getAvailableSpecimens() {
  return specimens;
}

export function examineSpecimen({
  specimenId,
  magnification,
}) {
  if (
    !specimenId ||
    magnification === "" ||
    magnification === null ||
    magnification === undefined
  ) {
    return {
      success: false,
      error: "Select a specimen and choose a magnification.",
    };
  }

  const specimen = specimens.find(
    (item) => item.id === specimenId
  );

  if (!specimen) {
    return {
      success: false,
      error: "The selected specimen is not available.",
    };
  }

  const selectedMagnification = Number(magnification);

  if (
    !Number.isFinite(selectedMagnification) ||
    !specimen.magnifications.includes(selectedMagnification)
  ) {
    return {
      success: false,
      error: "Choose a supported magnification.",
      availableMagnifications: specimen.magnifications,
    };
  }

  return {
    success: true,
    specimen: {
      id: specimen.id,
      name: specimen.name,
      category: specimen.category,
      discipline: specimen.discipline,
      description: specimen.description,
    },
    magnification: selectedMagnification,
    observations: specimen.observations,
    visibleStructures: specimen.structures,
    interpretation:
      "Review the observations and structures as a guided learning exercise. Visibility may vary with specimen preparation, staining and microscope conditions.",
    notice: virtualLabRules.identificationNotice,
  };
}

export function compareSpecimens({ specimenIds }) {
  if (
    !Array.isArray(specimenIds) ||
    specimenIds.length < 2
  ) {
    return {
      success: false,
      error: "Select at least two specimens to compare.",
    };
  }

  const uniqueIds = [...new Set(specimenIds)];

  const selected = uniqueIds.map((id) =>
    specimens.find((specimen) => specimen.id === id)
  );

  if (selected.some((specimen) => !specimen)) {
    return {
      success: false,
      error: "One or more selected specimens are unavailable.",
    };
  }

  return {
    success: true,

    specimens: selected.map((specimen) => ({
      id: specimen.id,
      name: specimen.name,
      category: specimen.category,
      discipline: specimen.discipline,
      observations: specimen.observations,
      structures: specimen.structures,
    })),

    comparisonGuide: [
      "Compare cell shape and arrangement.",
      "Identify structures shared by the specimens.",
      "Note structures present in one specimen but absent in another.",
      "Use biological context to explain the differences.",
    ],

    notice: virtualLabRules.identificationNotice,
  };
}

export function getSpecimenIdentificationGuide() {
  return {
    title: "Guided Specimen Identification",

    steps: [
      "Observe the overall shape and arrangement of visible cells.",
      "Look for distinguishing structures such as a cell wall or nucleus.",
      "Compare observations with supported specimen descriptions.",
      "Record evidence before suggesting a possible specimen category.",
    ],

    limitation:
      "This guide supports learning with prepared BIOVERSE specimens. It does not identify unknown samples or analyse uploaded microscope images.",

    notice: virtualLabRules.identificationNotice,
  };
}