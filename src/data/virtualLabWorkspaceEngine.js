import { virtualLabMaterials } from "./virtualLabExperiments.js";

const supportedMaterials = virtualLabMaterials.filter(
  (material) => material.supported
);

function isValidNumber(value) {
  return (
    value !== "" &&
    value !== null &&
    value !== undefined &&
    Number.isFinite(Number(value))
  );
}

export function getSupportedMaterials() {
  return supportedMaterials;
}

export function prepareSolution({
  materialId,
  mass,
  volume,
}) {
  if (!materialId || !isValidNumber(mass) || !isValidNumber(volume)) {
    return {
      success: false,
      error: "Select a material and enter valid mass and volume values.",
    };
  }

  const material = supportedMaterials.find(
    (item) => item.id === materialId
  );

  if (!material) {
    return {
      success: false,
      error: "This material is not currently supported.",
    };
  }

  const soluteMass = Number(mass);
  const solutionVolume = Number(volume);

  if (soluteMass <= 0 || solutionVolume <= 0) {
    return {
      success: false,
      error: "Mass and volume must both be greater than zero.",
    };
  }

  const concentration = soluteMass / solutionVolume;

  return {
    success: true,
    material: material.name,
    formula: material.formula,
    mass: soluteMass,
    volume: solutionVolume,
    concentration,
    unit: "g/L",
    explanation:
      "Mass concentration is calculated by dividing solute mass by final solution volume.",
    notice:
      "Educational solution model. Actual preparation may require consideration of solubility, temperature and volume changes.",
  };
}

export function calculateCombinedConcentration({
  ingredients,
  finalVolume,
}) {
  if (
    !Array.isArray(ingredients) ||
    ingredients.length === 0 ||
    !isValidNumber(finalVolume)
  ) {
    return {
      success: false,
      error: "Add at least one supported ingredient and enter the final volume.",
    };
  }

  const volume = Number(finalVolume);

  if (volume <= 0) {
    return {
      success: false,
      error: "Final volume must be greater than zero.",
    };
  }

  let totalMass = 0;
  const includedMaterials = [];

  for (const ingredient of ingredients) {
    const material = supportedMaterials.find(
      (item) => item.id === ingredient.materialId
    );

    if (
      !material ||
      material.category !== "Solute" ||
      !isValidNumber(ingredient.mass) ||
      Number(ingredient.mass) <= 0
    ) {
      return {
        success: false,
        error:
          "Only supported solutes with valid positive masses can be included in this calculation.",
      };
    }

    const mass = Number(ingredient.mass);

    totalMass += mass;

    includedMaterials.push({
      name: material.name,
      formula: material.formula,
      mass,
    });
  }

  return {
    success: true,
    ingredients: includedMaterials,
    totalSoluteMass: totalMass,
    finalVolume: volume,
    concentration: totalMass / volume,
    unit: "g/L",
    explanation:
      "The model calculates total solute mass divided by the specified final solution volume. It does not predict chemical reactions or interactions between solutes.",
    notice:
      "This is a simplified educational concentration model, not a validated chemical compatibility or solubility prediction.",
  };
}