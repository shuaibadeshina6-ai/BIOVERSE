function validateDataset(data) {
  if (!Array.isArray(data) || data.length < 2) {
    return {
      success: false,
      error: "Enter at least two numerical observations.",
    };
  }

  const values = data.map((item) =>
    typeof item === "object" && item !== null
      ? Number(item.value)
      : Number(item)
  );

  if (
    values.some(
      (value) => !Number.isFinite(value)
    )
  ) {
    return {
      success: false,
      error: "All observations must contain valid numbers.",
    };
  }

  return {
    success: true,
    values,
  };
}

function calculateMean(values) {
  return (
    values.reduce((sum, value) => sum + value, 0) /
    values.length
  );
}

function calculateMedian(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 0) {
    return (
      sorted[middle - 1] + sorted[middle]
    ) / 2;
  }

  return sorted[middle];
}

function calculateMode(values) {
  const frequencies = new Map();

  values.forEach((value) => {
    frequencies.set(
      value,
      (frequencies.get(value) || 0) + 1
    );
  });

  const highestFrequency = Math.max(
    ...frequencies.values()
  );

  if (highestFrequency === 1) {
    return null;
  }

  return [...frequencies.entries()]
    .filter(
      ([, frequency]) =>
        frequency === highestFrequency
    )
    .map(([value]) => value);
}

function calculateVariance(values, mean, divisor) {
  const squaredDifferences = values.map(
    (value) => Math.pow(value - mean, 2)
  );

  return (
    squaredDifferences.reduce(
      (sum, value) => sum + value,
      0
    ) / divisor
  );
}

export function analyzeDataset(data) {
  const validation = validateDataset(data);

  if (!validation.success) {
    return validation;
  }

  const values = validation.values;

  const mean = calculateMean(values);
  const median = calculateMedian(values);
  const mode = calculateMode(values);

  const minimum = Math.min(...values);
  const maximum = Math.max(...values);

  const populationVariance = calculateVariance(
    values,
    mean,
    values.length
  );

  const sampleVariance =
    values.length > 1
      ? calculateVariance(
          values,
          mean,
          values.length - 1
        )
      : null;

  const populationSD = Math.sqrt(
    populationVariance
  );

  const sampleSD =
    sampleVariance === null
      ? null
      : Math.sqrt(sampleVariance);

  return {
    success: true,

    summary: {
      count: values.length,
      mean,
      median,
      mode,
      minimum,
      maximum,
      range: maximum - minimum,
      sum: values.reduce(
        (total, value) => total + value,
        0
      ),
    },

    dispersion: {
      populationVariance,
      populationStandardDeviation: populationSD,
      sampleVariance,
      sampleStandardDeviation: sampleSD,
    },

    orderedValues: [...values].sort(
      (a, b) => a - b
    ),

    explanation: {
      mean: "The arithmetic average of all observations.",
      median: "The middle value after arranging observations in order.",
      mode: "The value or values occurring most frequently.",
      range: "The difference between the highest and lowest observations.",
      populationStandardDeviation:
        "Measures dispersion when the dataset represents the entire population.",
      sampleStandardDeviation:
        "Estimates population dispersion using a sample.",
    },
  };
}

export function prepareGraphData(data) {
  const validation = validateDataset(data);

  if (!validation.success) {
    return validation;
  }

  const points = data.map((item, index) => {
    if (
      typeof item === "object" &&
      item !== null
    ) {
      return {
        label: item.label || `Observation ${index + 1}`,
        value: Number(item.value),
      };
    }

    return {
      label: `Observation ${index + 1}`,
      value: Number(item),
    };
  });

  return {
    success: true,
    graphData: points,
    chartTypes: [
      "line",
      "bar",
      "scatter",
    ],
    notice:
      "Choose a suitable chart based on the type of data and the scientific question.",
  };
}

export function compareDatasets(firstDataset, secondDataset) {
  const first = validateDataset(firstDataset);
  const second = validateDataset(secondDataset);

  if (!first.success) {
    return {
      success: false,
      dataset: "First dataset",
      error: first.error,
    };
  }

  if (!second.success) {
    return {
      success: false,
      dataset: "Second dataset",
      error: second.error,
    };
  }

  const firstMean = calculateMean(first.values);
  const secondMean = calculateMean(second.values);

  return {
    success: true,

    firstDataset: {
      count: first.values.length,
      mean: firstMean,
      median: calculateMedian(first.values),
      minimum: Math.min(...first.values),
      maximum: Math.max(...first.values),
    },

    secondDataset: {
      count: second.values.length,
      mean: secondMean,
      median: calculateMedian(second.values),
      minimum: Math.min(...second.values),
      maximum: Math.max(...second.values),
    },

    meanDifference: Number(
      (secondMean - firstMean).toFixed(4)
    ),

    interpretation:
      secondMean > firstMean
        ? "The second dataset has a higher mean."
        : secondMean < firstMean
          ? "The first dataset has a higher mean."
          : "Both datasets have the same mean.",

    notice:
      "A difference in averages alone does not establish statistical significance or prove causation.",
  };
}

export function getDataAnalysisGuide() {
  return {
    stages: [
      "Enter or organise experimental observations.",
      "Check the dataset for missing or invalid values.",
      "Calculate descriptive statistics.",
      "Choose an appropriate graph.",
      "Compare datasets where necessary.",
      "Interpret patterns and variations.",
      "Write a scientific conclusion supported by evidence.",
    ],

    principles: [
      "Always include appropriate measurement units.",
      "Distinguish correlation from causation.",
      "Consider sample size and experimental limitations.",
      "Do not interpret descriptive statistics as proof of significance.",
    ],
  };
}