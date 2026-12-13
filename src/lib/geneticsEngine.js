export const TRAITS = [
  {
    id: "pea-height",
    name: "Pea plant height",
    description: "Inheritance of height in pea plants.",
    dominant: "Tall",
    recessive: "Short",
    dominantAllele: "T",
    recessiveAllele: "t",
  },
  {
    id: "pea-seed",
    name: "Pea seed shape",
    description: "Inheritance of seed shape in pea plants.",
    dominant: "Round",
    recessive: "Wrinkled",
    dominantAllele: "R",
    recessiveAllele: "r",
  },
  {
    id: "pea-colour",
    name: "Pea seed colour",
    description: "Inheritance of seed colour in pea plants.",
    dominant: "Yellow",
    recessive: "Green",
    dominantAllele: "Y",
    recessiveAllele: "y",
  },
  {
    id: "flower-colour",
    name: "Flower colour",
    description: "A simplified Mendelian flower-colour model.",
    dominant: "Purple",
    recessive: "White",
    dominantAllele: "P",
    recessiveAllele: "p",
  },
];

export const GENOTYPES = ["AA", "Aa", "aa"];

export function getAlleles(genotype) {
  return genotype.split("");
}

export function normaliseGenotype(genotype, trait) {
  return genotype
    .replace(/A/g, trait.dominantAllele)
    .replace(/a/g, trait.recessiveAllele);
}

export function combineAlleles(first, second) {
  const alleles = [first, second];

  alleles.sort((a, b) => {
    if (a === b) return 0;

    if (a.toUpperCase() === b.toUpperCase()) {
      return a === a.toUpperCase() ? -1 : 1;
    }

    return a.toUpperCase() < b.toUpperCase() ? -1 : 1;
  });

  return alleles.join("");
}

export function getGenotypeClass(genotype) {
  if (genotype[0] === genotype[1]) {
    return genotype[0] === genotype[0].toUpperCase()
      ? "Homozygous dominant"
      : "Homozygous recessive";
  }

  return "Heterozygous";
}

export function getPhenotype(genotype, trait) {
  return genotype.includes(trait.dominantAllele)
    ? trait.dominant
    : trait.recessive;
}

export function calculateCross(parentOne, parentTwo, trait) {
  const parentOneAlleles = getAlleles(parentOne);
  const parentTwoAlleles = getAlleles(parentTwo);

  const offspring = [];

  parentOneAlleles.forEach((alleleOne) => {
    parentTwoAlleles.forEach((alleleTwo) => {
      const genotype = combineAlleles(
        alleleOne,
        alleleTwo
      );

      offspring.push({
        genotype,
        phenotype: getPhenotype(genotype, trait),
      });
    });
  });

  const genotypeCounts = {};
  const phenotypeCounts = {};

  offspring.forEach((child) => {
    genotypeCounts[child.genotype] =
      (genotypeCounts[child.genotype] || 0) + 1;

    phenotypeCounts[child.phenotype] =
      (phenotypeCounts[child.phenotype] || 0) + 1;
  });

  const genotypeResults = Object.entries(
    genotypeCounts
  ).map(([genotype, count]) => ({
    genotype,
    count,
    percentage: (count / offspring.length) * 100,
    classification: getGenotypeClass(genotype),
  }));

  const phenotypeResults = Object.entries(
    phenotypeCounts
  ).map(([phenotype, count]) => ({
    phenotype,
    count,
    percentage: (count / offspring.length) * 100,
  }));

  return {
    offspring,
    genotypeResults,
    phenotypeResults,
  };
}