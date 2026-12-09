import {
  virtualLabExperiments,
  virtualLabMaterials,
  virtualLabSpecimens,
} from "./virtualLabExperiments.js";

function isEmpty(value) {
  return (
    value === undefined ||
    value === null ||
    String(value).trim() === ""
  );
}

export function calculateConcentration(mass, volume) {
  if (isEmpty(mass) || isEmpty(volume)) {
    return {
      success: false,
      error: "Enter both the solute mass and solution volume.",
    };
  }

  const m = Number(mass);
  const v = Number(volume);

  if (!Number.isFinite(m) || !Number.isFinite(v) || m < 0 || v <= 0) {
    return {
      success: false,
      error: "Enter a valid mass and a volume greater than zero.",
    };
  }

  return {
    success: true,
    value: m / v,
    unit: "g/L",
    explanation: "Mass concentration = solute mass ÷ solution volume.",
  };
}

export function calculateDilution(
  initialConcentration,
  initialVolume,
  finalVolume
) {
  if (
    isEmpty(initialConcentration) ||
    isEmpty(initialVolume) ||
    isEmpty(finalVolume)
  ) {
    return {
      success: false,
      error: "Complete all dilution fields before running the calculation.",
    };
  }

  const c1 = Number(initialConcentration);
  const v1 = Number(initialVolume);
  const v2 = Number(finalVolume);

  if (
    !Number.isFinite(c1) ||
    !Number.isFinite(v1) ||
    !Number.isFinite(v2) ||
    c1 < 0 ||
    v1 <= 0 ||
    v2 <= 0 ||
    v2 < v1
  ) {
    return {
      success: false,
      error: "Enter valid values. Final volume must not be smaller than initial volume.",
    };
  }

  const result = (c1 * v1) / v2;

  return {
    success: true,
    value: result,
    unit: "g/L",
    explanation:
      "Using C₁V₁ = C₂V₂, final concentration = (C₁ × V₁) ÷ V₂.",
  };
}

export function simulateDiffusion({
  highConcentration = 100,
  lowConcentration = 0,
  time = 5,
  temperature = 25,
}) {
  if (
    isEmpty(highConcentration) ||
    isEmpty(lowConcentration) ||
    isEmpty(time) ||
    isEmpty(temperature)
  ) {
    return {
      success: false,
      error: "Complete all diffusion experiment fields.",
    };
  }

  const high = Number(highConcentration);
  const low = Number(lowConcentration);
  const duration = Number(time);
  const temp = Number(temperature);

  if (
    ![high, low, duration, temp].every(Number.isFinite) ||
    high < 0 ||
    low < 0 ||
    high < low ||
    duration < 0 ||
    temp < 0
  ) {
    return {
      success: false,
      error: "Enter valid non-negative values. The high concentration must be at least the low concentration.",
    };
  }

  const initialDifference = high - low;

  const temperatureFactor = Math.max(
    0.1,
    1 + (temp - 25) * 0.01
  );

  const timeFactor = Math.exp(
    -0.12 * duration * temperatureFactor
  );

  const remainingDifference = initialDifference * timeFactor;
  const average = (high + low) / 2;

  const finalHigh = average + remainingDifference / 2;
  const finalLow = average - remainingDifference / 2;

  return {
    success: true,
    initial: {
      high,
      low,
    },
    final: {
      high: Number(finalHigh.toFixed(2)),
      low: Number(finalLow.toFixed(2)),
    },
    temperature: temp,
    time: duration,
    explanation:
      "This simplified educational model shows concentrations becoming more evenly distributed over time. It is not a full physical diffusion simulation.",
  };
}

export function getMicroscopeObservation(specimenId, magnification) {
  const specimen = virtualLabSpecimens.find(
    (item) => item.id === specimenId
  );

  if (!specimen) {
    return {
      success: false,
      error: "Select a valid specimen.",
    };
  }

  if (isEmpty(magnification)) {
    return {
      success: false,
      error: "Select a magnification before examining the specimen.",
    };
  }

  const power = Number(magnification);

  if (!specimen.magnifications.includes(power)) {
    return {
      success: false,
      error: "This magnification is not available for the selected specimen.",
    };
  }

  return {
    success: true,
    specimen: specimen.name,
    magnification: power,
    observations: specimen.observations,
    visibleStructures: specimen.structures,
    description: specimen.description,
    notice:
      "These are educational specimen observations, not a real microscope image or confirmed specimen identification.",
  };
}

export function runVirtualExperiment(experimentId, inputs = {}) {
  const experiment = virtualLabExperiments.find(
    (item) => item.id === experimentId
  );

  if (!experiment) {
    return {
      success: false,
      error: "Experiment not found.",
    };
  }

  switch (experiment.model) {
    case "mass-concentration":
      return calculateConcentration(
        inputs.mass,
        inputs.volume
      );

    case "dilution":
      return calculateDilution(
        inputs.initialConcentration,
        inputs.initialVolume,
        inputs.finalVolume
      );

    case "diffusion":
      return simulateDiffusion({
        highConcentration: inputs.highConcentration,
        lowConcentration: inputs.lowConcentration,
        time: inputs.time,
        temperature: inputs.temperature,
      });

    case "microscopy":
      return getMicroscopeObservation(
        inputs.specimenId,
        inputs.magnification
      );

    default:
      return {
        success: false,
        error: "A validated simulation model has not yet been added for this experiment.",
      };
  }
}

export function getAvailableLabMaterials() {
  return virtualLabMaterials.filter(
    (material) => material.supported
  );
}

export function getAvailableExperiments() {
  return virtualLabExperiments;
}

export function getAvailableSpecimens() {
  return virtualLabSpecimens;
}
