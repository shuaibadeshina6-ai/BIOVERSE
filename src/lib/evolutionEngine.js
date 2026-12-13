export const EVOLUTION_MODELS = [
  {
    id: "recessive",
    name: "Recessive Advantage",
    description:
      "The beneficial allele produces its strongest advantage when two copies are present.",
  },
  {
    id: "dominant",
    name: "Dominant Advantage",
    description:
      "One copy of the beneficial allele is sufficient to produce an advantage.",
  },
  {
    id: "additive",
    name: "Additive Advantage",
    description:
      "Each copy of the beneficial allele contributes to fitness.",
  },
];

export const DEFAULT_EVOLUTION_SETTINGS = {
  initialFrequency: 0.5,
  generations: 50,
  selectionStrength: 0.1,
  mutationRate: 0.001,
  model: "recessive",
};

export function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export function calculateGenotypeFrequencies(p) {
  const frequency = clamp(Number(p));

  const q = 1 - frequency;

  return {
    AA: frequency * frequency,
    Aa: 2 * frequency * q,
    aa: q * q,
  };
}

export function calculateFitness(genotypes, selection, model) {
  const s = clamp(Number(selection));

  let fitness;

  switch (model) {
    case "dominant":
      fitness = {
        AA: 1,
        Aa: 1,
        aa: 1 - s,
      };
      break;

    case "additive":
      fitness = {
        AA: 1,
        Aa: 1 - s / 2,
        aa: 1 - s,
      };
      break;

    case "recessive":
    default:
      fitness = {
        AA: 1,
        Aa: 1 - s,
        aa: 1 - s,
      };
      break;
  }

  return {
    AA: genotypes.AA * fitness.AA,
    Aa: genotypes.Aa * fitness.Aa,
    aa: genotypes.aa * fitness.aa,
  };
}

export function calculateMeanFitness(selectedGenotypes) {
  return (
    selectedGenotypes.AA +
    selectedGenotypes.Aa +
    selectedGenotypes.aa
  );
}

export function applyNaturalSelection(p, selection, model) {
  const genotypes = calculateGenotypeFrequencies(p);

  const selected = calculateFitness(
    genotypes,
    selection,
    model
  );

  const meanFitness = calculateMeanFitness(selected);

  if (meanFitness <= 0) {
    return {
      frequency: p,
      meanFitness: 0,
      genotypes,
    };
  }

  const nextFrequency =
    (2 * selected.AA + selected.Aa) /
    (2 * meanFitness);

  return {
    frequency: clamp(nextFrequency),
    meanFitness,
    genotypes,
  };
}

export function applyMutation(p, mutationRate) {
  const mutation = clamp(Number(mutationRate));

  // Symmetric mutation: A can mutate to a, and a can mutate to A.
  return clamp(
    p * (1 - mutation) +
    (1 - p) * mutation
  );
}

export function simulateGeneration(
  currentFrequency,
  settings
) {
  const selectionResult = applyNaturalSelection(
    currentFrequency,
    settings.selectionStrength,
    settings.model
  );

  const mutatedFrequency = applyMutation(
    selectionResult.frequency,
    settings.mutationRate
  );

  return {
    frequency: mutatedFrequency,
    meanFitness: selectionResult.meanFitness,
    genotypes: selectionResult.genotypes,
  };
}

export function simulateEvolution(settings = {}) {
  const config = {
    ...DEFAULT_EVOLUTION_SETTINGS,
    ...settings,
  };

  const generationCount = Math.max(
    1,
    Math.min(500, Math.round(Number(config.generations)))
  );

  const initialFrequency = clamp(
    Number(config.initialFrequency)
  );

  const history = [];

  let currentFrequency = initialFrequency;

  history.push({
    generation: 0,
    alleleA: currentFrequency,
    alleleA2: currentFrequency ** 2,
    heterozygous: 2 * currentFrequency * (1 - currentFrequency),
    alleleA3: (1 - currentFrequency) ** 2,
    meanFitness: 1,
  });

  for (let generation = 1; generation <= generationCount; generation++) {
    const result = simulateGeneration(
      currentFrequency,
      config
    );

    currentFrequency = result.frequency;

    const q = 1 - currentFrequency;

    const genotypes = calculateGenotypeFrequencies(
      currentFrequency
    );

    history.push({
      generation,
      alleleA: currentFrequency,
      alleleA2: genotypes.AA,
      heterozygous: genotypes.Aa,
      alleleA3: genotypes.aa,
      meanFitness: result.meanFitness,
    });
  }

  const final = history[history.length - 1];

  return {
    settings: config,
    history,
    initialFrequency,
    finalFrequency: final.alleleA,
    change: final.alleleA - initialFrequency,
    percentageChange:
      (final.alleleA - initialFrequency) * 100,
    finalGenotypes: {
      AA: final.alleleA2,
      Aa: final.heterozygous,
      aa: final.alleleA3,
    },
  };
}

export function interpretEvolution(result) {
  const difference = result.change;

  if (Math.abs(difference) < 0.0001) {
    return {
      title: "Relative Genetic Stability",
      description:
        "The frequency of allele A remained almost unchanged during the simulation.",
      direction: "stable",
    };
  }

  if (difference > 0) {
    return {
      title: "Allele A Increased",
      description:
        "The frequency of allele A increased across generations under the selected evolutionary conditions.",
      direction: "increasing",
    };
  }

  return {
    title: "Allele A Decreased",
    description:
      "The frequency of allele A decreased across generations under the selected evolutionary conditions.",
    direction: "decreasing",
  };
}

export function formatPercentage(value, decimals = 1) {
  return `${(value * 100).toFixed(decimals)}%`;
}