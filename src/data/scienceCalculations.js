const number = (value, label = "Value") => {
  const result = Number(value);

  if (value === "" || value === null || value === undefined || !Number.isFinite(result)) {
    throw new Error(`${label} must be a valid number.`);
  }

  return result;
};

const positive = (value, label) => {
  const result = number(value, label);

  if (result <= 0) {
    throw new Error(`${label} must be greater than zero.`);
  }

  return result;
};

const nonNegative = (value, label) => {
  const result = number(value, label);

  if (result < 0) {
    throw new Error(`${label} cannot be negative.`);
  }

  return result;
};

const parseDataset = (values) => {
  const data = String(values || "")
    .split(/[,;\s]+/)
    .filter(Boolean)
    .map((value) => number(value, "Dataset value"));

  if (!data.length) {
    throw new Error("Enter at least one numerical value.");
  }

  return data;
};

const round = (value, digits = 6) => {
  if (!Number.isFinite(value)) return value;

  return Number(value.toFixed(digits));
};

const statistics = (values) => {
  const data = parseDataset(values);
  const sorted = [...data].sort((a, b) => a - b);

  const mean =
    data.reduce((sum, value) => sum + value, 0) / data.length;

  const middle = Math.floor(sorted.length / 2);

  const median =
    sorted.length % 2 === 0
      ? (sorted[middle - 1] + sorted[middle]) / 2
      : sorted[middle];

  const frequencies = new Map();

  data.forEach((value) => {
    frequencies.set(value, (frequencies.get(value) || 0) + 1);
  });

  const highestFrequency = Math.max(...frequencies.values());

  const modes = [...frequencies.entries()]
    .filter(([, count]) => count === highestFrequency)
    .filter(([, count]) => count > 1)
    .map(([value]) => value);

  return {
    count: data.length,
    mean: round(mean),
    median: round(median),
    mode: modes.length ? modes.join(", ") : "No mode",
    minimum: Math.min(...data),
    maximum: Math.max(...data),
    range: round(Math.max(...data) - Math.min(...data)),
  };
};

const standardDeviation = (values, sample = false) => {
  const data = parseDataset(values);

  if (sample && data.length < 2) {
    throw new Error("Sample standard deviation requires at least two values.");
  }

  const mean =
    data.reduce((sum, value) => sum + value, 0) / data.length;

  const squaredDifferences = data.map(
    (value) => Math.pow(value - mean, 2)
  );

  const variance =
    squaredDifferences.reduce((sum, value) => sum + value, 0) /
    (sample ? data.length - 1 : data.length);

  return {
    mean: round(mean),
    variance: round(variance),
    standardDeviation: round(Math.sqrt(variance)),
    type: sample ? "Sample" : "Population",
  };
};

const calculateChiSquare = (observed, expected) => {
  const obs = parseDataset(observed);
  const exp = parseDataset(expected);

  if (obs.length !== exp.length) {
    throw new Error("Observed and expected datasets must have equal lengths.");
  }

  if (exp.some((value) => value <= 0)) {
    throw new Error("Expected frequencies must be greater than zero.");
  }

  const contributions = obs.map(
    (value, index) =>
      Math.pow(value - exp[index], 2) / exp[index]
  );

  return {
    chiSquare: round(
      contributions.reduce((sum, value) => sum + value, 0)
    ),
    degreesOfFreedom: obs.length - 1,
    contributions: contributions.map(round),
  };
};

const calculateMolarity = (moles, volume) => {
  const n = nonNegative(moles, "Amount of solute");
  const v = positive(volume, "Solution volume");

  return {
    molarity: round(n / v),
    formula: "M = n / V",
    unit: "mol/L",
  };
};

const calculateMolality = (moles, solventMass) => {
  const n = nonNegative(moles, "Amount of solute");
  const mass = positive(solventMass, "Solvent mass");

  return {
    molality: round(n / mass),
    formula: "m = moles of solute / kg of solvent",
    unit: "mol/kg",
  };
};

const calculateDilution = (
  initialConcentration,
  initialVolume,
  finalVolume
) => {
  const c1 = positive(initialConcentration, "Initial concentration");
  const v1 = positive(initialVolume, "Initial volume");
  const v2 = positive(finalVolume, "Final volume");

  if (v2 < v1) {
    throw new Error("Final volume cannot be smaller than initial volume for a dilution.");
  }

  return {
    finalConcentration: round((c1 * v1) / v2),
    diluentVolume: round(v2 - v1),
    formula: "C₁V₁ = C₂V₂",
  };
};

const calculatePH = (hydrogen) => {
  const concentration = positive(
    hydrogen,
    "Hydrogen ion concentration"
  );

  const pH = -Math.log10(concentration);

  return {
    pH: round(pH),
    classification:
      pH < 7
        ? "Acidic"
        : pH > 7
        ? "Alkaline"
        : "Neutral",
    formula: "pH = −log₁₀[H⁺]",
  };
};

const calculateBufferPH = (pKa, base, acid) => {
  const p = number(pKa, "pKa");
  const b = positive(base, "Conjugate base concentration");
  const a = positive(acid, "Weak acid concentration");

  return {
    pH: round(p + Math.log10(b / a)),
    formula: "pH = pKa + log₁₀([A⁻]/[HA])",
  };
};

const calculateEnzymeKinetics = (vmax, km, substrate) => {
  const maximum = positive(vmax, "Vmax");
  const constant = positive(km, "Km");
  const concentration = nonNegative(substrate, "Substrate concentration");

  const velocity =
    (maximum * concentration) / (constant + concentration);

  return {
    velocity: round(velocity),
    vmax: maximum,
    km: constant,
    formula: "v = Vmax[S] / (Km + [S])",
  };
};

const analyseDNA = (sequence) => {
  const dna = String(sequence || "").toUpperCase().replace(/\s/g, "");

  if (!dna || !/^[ATGC]+$/.test(dna)) {
    throw new Error("Enter a valid DNA sequence containing only A, T, G and C.");
  }

  const counts = {
    A: (dna.match(/A/g) || []).length,
    T: (dna.match(/T/g) || []).length,
    G: (dna.match(/G/g) || []).length,
    C: (dna.match(/C/g) || []).length,
  };

  const gc = counts.G + counts.C;

  return {
    sequence: dna,
    length: dna.length,
    counts,
    gcContent: round((gc / dna.length) * 100),
    atContent: round(((dna.length - gc) / dna.length) * 100),
  };
};

const reverseComplement = (sequence) => {
  const dna = String(sequence || "").toUpperCase().replace(/\s/g, "");

  if (!dna || !/^[ATGC]+$/.test(dna)) {
    throw new Error("Enter a valid DNA sequence containing only A, T, G and C.");
  }

  const complement = {
    A: "T",
    T: "A",
    G: "C",
    C: "G",
  };

  return {
    original: dna,
    complement: [...dna].map((base) => complement[base]).join(""),
    reverseComplement: [...dna]
      .reverse()
      .map((base) => complement[base])
      .join(""),
  };
};

const calculateTranscription = (sequence) => {
  const dna = String(sequence || "").toUpperCase().replace(/\s/g, "");

  if (!dna || !/^[ATGC]+$/.test(dna)) {
    throw new Error("Enter a valid DNA sequence.");
  }

  return {
    dna,
    mrna: [...dna]
      .map((base) => ({ A: "U", T: "A", G: "C", C: "G" })[base])
      .join(""),
  };
};

const geneticCode = {
  UUU: "F", UUC: "F", UUA: "L", UUG: "L",
  UCU: "S", UCC: "S", UCA: "S", UCG: "S",
  UAU: "Y", UAC: "Y", UAA: "Stop", UAG: "Stop",
  UGU: "C", UGC: "C", UGA: "Stop", UGG: "W",
  CUU: "L", CUC: "L", CUA: "L", CUG: "L",
  CCU: "P", CCC: "P", CCA: "P", CCG: "P",
  CAU: "H", CAC: "H", CAA: "Q", CAG: "Q",
  CGU: "R", CGC: "R", CGA: "R", CGG: "R",
  AUU: "I", AUC: "I", AUA: "I", AUG: "M",
  ACU: "T", ACC: "T", ACA: "T", ACG: "T",
  AAU: "N", AAC: "N", AAA: "K", AAG: "K",
  AGU: "S", AGC: "S", AGA: "R", AGG: "R",
  GUU: "V", GUC: "V", GUA: "V", GUG: "V",
  GCU: "A", GCC: "A", GCA: "A", GCG: "A",
  GAU: "D", GAC: "D", GAA: "E", GAG: "E",
  GGU: "G", GGC: "G", GGA: "G", GGG: "G",
};

const translateRNA = (sequence) => {
  const rna = String(sequence || "").toUpperCase().replace(/\s/g, "");

  if (!rna || !/^[AUGC]+$/.test(rna)) {
    throw new Error("Enter a valid RNA sequence containing only A, U, G and C.");
  }

  const codons = [];

  for (let i = 0; i + 2 < rna.length; i += 3) {
    const codon = rna.slice(i, i + 3);
    const aminoAcid = geneticCode[codon];

    codons.push({
      codon,
      aminoAcid,
    });

    if (aminoAcid === "Stop") break;
  }

  return {
    codons,
    protein: codons
      .filter((item) => item.aminoAcid !== "Stop")
      .map((item) => item.aminoAcid)
      .join("-"),
  };
};
const calculateMicrobialGrowth = (initial, generations) => {
  const n0 = positive(initial, "Initial population");
  const n = nonNegative(generations, "Number of generations");

  return {
    finalPopulation: round(n0 * Math.pow(2, n)),
    generations: n,
    formula: "N = N₀ × 2ⁿ",
  };
};

const calculateGenerationTime = (elapsed, generations) => {
  const time = positive(elapsed, "Elapsed time");
  const count = positive(generations, "Number of generations");

  return {
    generationTime: round(time / count),
    formula: "g = t / n",
    unit: "Time units",
  };
};

const calculateCFU = (colonies, dilution, volume) => {
  const count = nonNegative(colonies, "Colony count");
  const factor = positive(dilution, "Dilution factor");
  const plated = positive(volume, "Volume plated");

  return {
    cfuPerMl: round(count / (factor * plated)),
    formula: "CFU/mL = Colonies / (Dilution × Volume)",
    unit: "CFU/mL",
  };
};

const calculateSerialDilution = (initialConcentration, factor, steps) => {
  const initial = positive(initialConcentration, "Initial concentration");
  const dilutionFactor = positive(factor, "Dilution factor");
  const numberOfSteps = positive(steps, "Number of steps");

  if (!Number.isInteger(numberOfSteps)) {
    throw new Error("Number of steps must be a whole number.");
  }

  if (dilutionFactor <= 1) {
    throw new Error("Dilution factor must be greater than 1.");
  }

  const results = [];

  for (let step = 1; step <= numberOfSteps; step++) {
    results.push({
      step,
      concentration: round(
        initial / Math.pow(dilutionFactor, step)
      ),
      dilution: `1:${Math.pow(dilutionFactor, step)}`,
    });
  }

  return {
    initialConcentration: initial,
    results,
    finalConcentration: results[results.length - 1].concentration,
  };
};

const calculateMagnification = (eyepiece, objective) => {
  const eye = positive(eyepiece, "Eyepiece magnification");
  const obj = positive(objective, "Objective magnification");

  return {
    totalMagnification: round(eye * obj),
    formula: "Total magnification = Eyepiece × Objective",
    unit: "×",
  };
};

const calculateHardyWeinberg = (p) => {
  const alleleP = number(p, "Allele frequency p");

  if (alleleP < 0 || alleleP > 1) {
    throw new Error("Allele frequency p must be between 0 and 1.");
  }

  const q = 1 - alleleP;

  return {
    p,
    q: round(q),
    homozygousDominant: round(alleleP * alleleP),
    heterozygous: round(2 * alleleP * q),
    homozygousRecessive: round(q * q),
    formula: "p² + 2pq + q² = 1",
  };
};

const calculatePopulationDensity = (organisms, area) => {
  const count = nonNegative(organisms, "Number of organisms");
  const sampledArea = positive(area, "Area sampled");

  return {
    density: round(count / sampledArea),
    formula: "Density = Number of organisms / Area",
    unit: "Individuals per area unit",
  };
};

const calculatePopulationGrowth = (initial, rate, time) => {
  const n0 = positive(initial, "Initial population");
  const r = number(rate, "Growth rate");
  const t = nonNegative(time, "Time");

  const population = n0 * Math.exp(r * t);

  return {
    population: round(population),
    formula: "N(t) = N₀eʳᵗ",
  };
};

const calculateProbability = (favourable, total) => {
  const success = nonNegative(favourable, "Favourable outcomes");
  const outcomes = positive(total, "Total outcomes");

  if (success > outcomes) {
    throw new Error("Favourable outcomes cannot exceed total outcomes.");
  }

  const probability = success / outcomes;

  return {
    probability: round(probability),
    percentage: round(probability * 100),
    formula: "P(A) = Favourable outcomes / Total outcomes",
  };
};

const calculateMagnificationFieldOfView = (knownFOV, knownMagnification, newMagnification) => {
  const field = positive(knownFOV, "Known field of view");
  const known = positive(knownMagnification, "Known magnification");
  const next = positive(newMagnification, "New magnification");

  return {
    fieldOfView: round((field * known) / next),
    formula: "FOV₁ × M₁ = FOV₂ × M₂",
  };
};

const calculateSolutionPreparation = (molarity, volume, molecularMass) => {
  const concentration = positive(molarity, "Molarity");
  const finalVolume = positive(volume, "Final volume in litres");
  const molarMass = positive(molecularMass, "Molecular mass");

  const mass = concentration * finalVolume * molarMass;

  return {
    massGrams: round(mass),
    formula: "Mass = Molarity × Volume × Molecular mass",
    unit: "g",
  };
};

const calculateUnitConversion = (value, from, to) => {
  const amount = number(value, "Value");

  const conversions = {
    L: 1,
    mL: 0.001,
    uL: 0.000001,
    µL: 0.000001,
    m: 1,
    cm: 0.01,
    mm: 0.001,
    um: 0.000001,
    nm: 0.000000001,
    g: 1,
    mg: 0.001,
    ug: 0.000001,
    kg: 1000,
  };

  if (!conversions[from] || !conversions[to]) {
    throw new Error("Unsupported conversion units.");
  }

  const converted = amount * conversions[from] / conversions[to];

  return {
    originalValue: amount,
    originalUnit: from,
    convertedValue: round(converted),
    convertedUnit: to,
  };
};

const calculateTemperature = (value, from, to) => {
  const temp = number(value, "Temperature");

  let celsius;

  if (from === "C") celsius = temp;
  else if (from === "F") celsius = (temp - 32) * 5 / 9;
  else if (from === "K") celsius = temp - 273.15;
  else throw new Error("Unsupported starting temperature unit.");

  let result;

  if (to === "C") result = celsius;
  else if (to === "F") result = celsius * 9 / 5 + 32;
  else if (to === "K") result = celsius + 273.15;
  else throw new Error("Unsupported target temperature unit.");

  return {
    originalValue: temp,
    convertedValue: round(result),
    from,
    to,
  };
};

const calculatePercentageSolution = (mass, volume) => {
  const solute = positive(mass, "Solute mass");
  const finalVolume = positive(volume, "Final solution volume");

  return {
    percentage: round((solute / finalVolume) * 100),
    formula: "% w/v = (Mass in g / Volume in mL) × 100",
  };
};

const calculateRCF = (rpm, radius) => {
  const speed = positive(rpm, "RPM");
  const distance = positive(radius, "Rotor radius in cm");

  return {
    rcf: round(1.118e-5 * distance * Math.pow(speed, 2)),
    formula: "RCF = 1.118 × 10⁻⁵ × r × RPM²",
    unit: "× g",
  };
};

const calculateAlleleFrequency = (dominant, recessive, total) => {
  const a = nonNegative(dominant, "Dominant allele count");
  const b = nonNegative(recessive, "Recessive allele count");
  const sum = positive(total, "Total allele count");

  if (a + b > sum) {
    throw new Error("Allele counts cannot exceed the total.");
  }

  return {
    dominantFrequency: round(a / sum),
    recessiveFrequency: round(b / sum),
  };
};

const calculateLeafArea = (length, width, factor = 0.75) => {
  const l = positive(length, "Leaf length");
  const w = positive(width, "Leaf width");
  const f = positive(factor, "Correction factor");

  return {
    leafArea: round(l * w * f),
    formula: "Leaf area = Length × Width × Correction factor",
  };
};

const calculatePhotosynthesisRate = (oxygen, time) => {
  const amount = nonNegative(oxygen, "Oxygen produced");
  const duration = positive(time, "Time");

  return {
    rate: round(amount / duration),
    formula: "Rate = Amount of product / Time",
  };
};

const calculateBiodiversity = (values) => {
  const counts = parseDataset(values);

  if (counts.some((value) => value < 0)) {
    throw new Error("Species counts cannot be negative.");
  }

  const total = counts.reduce((sum, value) => sum + value, 0);

  if (total === 0) {
    throw new Error("Total number of organisms must be greater than zero.");
  }

  const proportions = counts
    .filter((value) => value > 0)
    .map((value) => value / total);

  const shannon = -proportions.reduce(
    (sum, p) => sum + p * Math.log(p),
    0
  );

  const simpson = 1 - proportions.reduce(
    (sum, p) => sum + p * p,
    0
  );

  return {
    speciesRichness: counts.filter((value) => value > 0).length,
    totalIndividuals: total,
    shannonIndex: round(shannon),
    simpsonIndex: round(simpson),
  };
};

const calculatePunnettSquare = (parent1, parent2) => {
  const valid = /^[A-Za-z]{2}$/;

  if (!valid.test(parent1) || !valid.test(parent2)) {
    throw new Error("Enter each parent's two-letter genotype, e.g. Aa.");
  }

  const alleles1 = parent1.split("");
  const alleles2 = parent2.split("");

  const outcomes = [];

  alleles1.forEach((a) => {
    alleles2.forEach((b) => {
      outcomes.push(
        [a, b].sort((x, y) =>
          x.toUpperCase() === y.toUpperCase()
            ? x === x.toUpperCase() ? -1 : 1
            : x.toUpperCase().localeCompare(y.toUpperCase())
        ).join("")
      );
    });
  });

  const counts = {};

  outcomes.forEach((genotype) => {
    counts[genotype] = (counts[genotype] || 0) + 1;
  });

  return {
    outcomes,
    genotypeCounts: counts,
    percentages: Object.fromEntries(
      Object.entries(counts).map(([key, value]) => [
        key,
        round((value / 4) * 100),
      ])
    ),
  };
};

const calculateScientificTool = (toolId, input = {}) => {
  switch (toolId) {
    case "mean-median-mode":
      return statistics(input.values);

    case "standard-deviation":
      return standardDeviation(
        input.values,
        String(input.sample).toLowerCase() === "sample"
      );

    case "chi-square":
      return calculateChiSquare(input.observed, input.expected);

    case "probability":
      return calculateProbability(input.favourable, input.total);

    case "molarity":
      return calculateMolarity(input.moles, input.volume);

    case "molality":
      return calculateMolality(input.moles, input.solventMass);

    case "dilution":
      return calculateDilution(
        input.initialConcentration,
        input.initialVolume,
        input.finalVolume
      );

    case "ph-calculator":
      return calculatePH(input.hydrogen);

    case "buffer-calculator":
      return calculateBufferPH(input.pKa, input.base, input.acid);

    case "enzyme-kinetics":
      return calculateEnzymeKinetics(
        input.vmax,
        input.km,
        input.substrate
      );

    case "gc-content":
      return analyseDNA(input.sequence);

    case "dna-analyser":
      return analyseDNA(input.sequence);

    case "reverse-complement":
      return reverseComplement(input.sequence);

    case "transcription":
      return calculateTranscription(input.sequence);

    case "translation":
      return translateRNA(input.sequence);

    case "growth-calculator":
      return calculateMicrobialGrowth(
        input.initial,
        input.generations
      );

    case "generation-time":
      return calculateGenerationTime(
        input.elapsed,
        input.generations
      );

    case "cfu-calculator":
      return calculateCFU(
        input.colonies,
        input.dilution,
        input.volume
      );

    case "serial-dilution":
      return calculateSerialDilution(
        input.initialConcentration,
        input.factor,
        input.steps
      );

    case "magnification":
      return calculateMagnification(
        input.eyepiece,
        input.objective
      );

    case "field-of-view":
      return calculateMagnificationFieldOfView(
        input.knownFOV,
        input.knownMagnification,
        input.newMagnification
      );

    case "hardy-weinberg":
      return calculateHardyWeinberg(input.p);

    case "population-density":
      return calculatePopulationDensity(
        input.organisms,
        input.area
      );

    case "population-growth":
      return calculatePopulationGrowth(
        input.initial,
        input.rate,
        input.time
      );

    case "solution-preparation":
      return calculateSolutionPreparation(
        input.molarity,
        input.volume,
        input.molecularMass
      );

    case "unit-converter":
      return calculateUnitConversion(
        input.value,
        input.from,
        input.to
      );

    case "temperature-converter":
      return calculateTemperature(
        input.value,
        input.from,
        input.to
      );

    case "percentage-solution":
      return calculatePercentageSolution(
        input.mass,
        input.volume
      );

    case "rcf-rpm":
      return calculateRCF(input.rpm, input.radius);

    case "allele-frequency":
      return calculateAlleleFrequency(
        input.dominant,
        input.recessive,
        input.total
      );

    case "punnett-square":
      return calculatePunnettSquare(
        input.parent1,
        input.parent2
      );

    case "leaf-area":
      return calculateLeafArea(
        input.length,
        input.width,
        input.factor
      );

    case "photosynthesis-rate":
      return calculatePhotosynthesisRate(
        input.oxygen,
        input.time
      );

    case "biodiversity":
    case "shannon-index":
    case "simpson-index":
      return calculateBiodiversity(input.values);

    case "species-richness": {
      const counts = parseDataset(input.values);

      return {
        speciesRichness: counts.filter((value) => value > 0).length,
        totalIndividuals: counts.reduce((sum, value) => sum + value, 0),
      };
    }

    case "cell-density":
    case "optical-density":
      throw new Error(
        "This tool requires a dedicated measurement method and validated instrument data."
      );

    case "scientific-calculator": {
      const expression = String(input.expression || "").trim();

      if (!/^[0-9+\-*/().%\s^]+$/.test(expression)) {
        throw new Error("Enter a valid mathematical expression.");
      }

      const result = Function(
        `"use strict"; return (${expression.replace(/\^/g, "**")})`
      )();

      if (!Number.isFinite(result)) {
        throw new Error("The expression did not produce a finite result.");
      }

      return {
        result: round(result),
        expression,
      };
    }

    default:
      throw new Error(
        `The calculation engine does not yet support "${toolId}".`
      );
  }
};

export {
  calculateScientificTool,
  statistics,
  standardDeviation,
  calculateChiSquare,
  calculateMolarity,
  calculateMolality,
  calculateDilution,
  calculatePH,
  calculateBufferPH,
  calculateEnzymeKinetics,
  analyseDNA,
  reverseComplement,
  calculateTranscription,
  translateRNA,
  calculateMicrobialGrowth,
  calculateGenerationTime,
  calculateCFU,
  calculateSerialDilution,
  calculateMagnification,
  calculateHardyWeinberg,
  calculatePopulationDensity,
  calculatePopulationGrowth,
  calculateProbability,
  calculateBiodiversity,
  calculatePunnettSquare,
};

export default calculateScientificTool;