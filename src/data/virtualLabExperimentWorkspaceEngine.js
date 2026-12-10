import {
  virtualLabExperiments,
  virtualLabRules,
} from "./virtualLabExperiments.js";

import {
  runVirtualExperiment,
} from "./virtualLabEngine.js";

export function getWorkspaceExperiments() {
  return virtualLabExperiments.filter(
    (experiment) => experiment.category === "experiments"
  );
}

export function getExperimentDetails(experimentId) {
  const experiment = virtualLabExperiments.find(
    (item) => item.id === experimentId
  );

  if (!experiment || experiment.category !== "experiments") {
    return {
      success: false,
      error: "The selected experiment is not available in this workspace.",
    };
  }

  return {
    success: true,
    experiment,
    simulationNotice: virtualLabRules.simulationNotice,
  };
}

export function runWorkspaceExperiment({
  experimentId,
  inputs = {},
}) {
  const experiment = virtualLabExperiments.find(
    (item) => item.id === experimentId
  );

  if (!experiment || experiment.category !== "experiments") {
    return {
      success: false,
      error: "Select a supported experiment before running.",
    };
  }

  const result = runVirtualExperiment(experimentId, inputs);

  if (!result.success) {
    return result;
  }

  return {
    success: true,

    experiment: {
      id: experiment.id,
      title: experiment.title,
      discipline: experiment.discipline,
      level: experiment.level,
      objective: experiment.objective,
      variables: experiment.variables,
    },

    inputs: { ...inputs },

    result,

    record: {
      experimentId: experiment.id,
      experimentTitle: experiment.title,
      inputs: { ...inputs },
      result,
      completed: true,
    },

    notice: virtualLabRules.simulationNotice,
  };
}

export function createExperimentRecord({
  experimentId,
  inputs = {},
  result,
  observations = "",
  conclusion = "",
}) {
  const experiment = virtualLabExperiments.find(
    (item) => item.id === experimentId
  );

  if (!experiment || experiment.category !== "experiments") {
    return {
      success: false,
      error: "Cannot create a record for an unavailable experiment.",
    };
  }

  if (!result || result.success !== true) {
    return {
      success: false,
      error: "A successful experiment result is required.",
    };
  }

  return {
    success: true,

    record: {
      experimentId,
      experimentTitle: experiment.title,
      discipline: experiment.discipline,
      inputs: { ...inputs },
      result,
      observations: String(observations).trim(),
      conclusion: String(conclusion).trim(),
      completed: true,
    },

    notice:
      "This experiment record is currently held in application state. Persistent saving will be added during backend integration.",
  };
}

export function getExperimentWorkspaceGuide() {
  return {
    stages: [
      "Select an available experiment.",
      "Read the objective and experimental variables.",
      "Enter the required experimental conditions.",
      "Run the simulation.",
      "Observe and interpret the outcome.",
      "Write observations and a conclusion.",
      "Keep the experiment record for later analysis.",
    ],

    reminder:
      "Distinguish between independent variables, dependent variables and controlled conditions when interpreting an experiment.",

    notice: virtualLabRules.simulationNotice,
  };
}