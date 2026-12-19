import createLesson from "../../lessonStructure.js";

const make = (title, focus, explanation, formulas, example, application, questions) =>
  createLesson({
    id: `mic105-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    courseCode: "MIC105",
    courseTitle: "Basic Mathematics and Statistics for Microbiology",
    title,
    academicLevel: "100L",
    learningObjectives: [
      `Define and explain the central principles of ${focus}.`,
      "Select appropriate mathematical methods and units for a microbiological problem.",
      "Show calculations clearly, interpret the result and state relevant limitations.",
      "Apply the concept to laboratory measurements and biological data."
    ],
    keyConcepts: [
      focus,
      "Known quantities, unknown quantities and assumptions",
      "Dimensional consistency and appropriate significant figures",
      "Interpretation of numerical results in biological context"
    ],
    detailedExplanation: [
      { heading: "Meaning and foundation", content: explanation },
      { heading: "A reliable problem-solving approach", content: "First identify what is being asked. List the measured or supplied quantities with their units, convert them to a consistent system, select an equation that expresses the required relationship, substitute values with units, calculate, and finally check whether the magnitude and unit of the answer make biological sense. Keep unrounded intermediate values and round only the final result to a precision justified by the measurements." },
      { heading: "Common sources of error", content: "Errors arise from confusing units, using percentages as whole numbers, mixing mass and volume, rounding too early, copying data incorrectly or applying a formula outside its assumptions. A calculation can be arithmetically correct and still be scientifically wrong if the quantity has been defined incorrectly." }
    ],
    scientificMechanisms: [
      { heading: "Mathematical representation", explanation: "Mathematics converts observations and relationships into symbolic forms that can be checked, compared and reused. Variables represent quantities; constants represent fixed values under stated conditions; equations state relationships between them." },
      { heading: "Dimensional checking", explanation: "Units behave algebraically. Multiplication and division combine units, while addition and subtraction require compatible units. A dimensional check can expose an incorrect rearrangement before a result is reported." }
    ],
    equationsAndFormulas: formulas,
    scientificExamples: [
      { example, explanation: "The worked example demonstrates the method and the importance of reporting both the numerical value and its unit. In an actual experiment, record the original observations and any dilution or instrument factors used." }
    ],
    realWorldApplications: [
      application,
      "The same quantitative reasoning supports quality control, comparison between experimental groups, preparation of laboratory solutions and transparent reporting of results."
    ],
    diagramsAndIllustrations: [
      { type: "flowchart", title: "Quantitative problem-solving sequence", steps: ["Read the question and identify the target", "List known values with units", "Convert to consistent units", "Choose and rearrange the relationship", "Substitute and calculate", "Check magnitude, unit and precision"] },
      { type: "comparison", title: "Calculation quality checks", items: ["Correct formula: represents the quantity being asked for", "Correct units: all terms are dimensionally compatible", "Correct arithmetic: substitution and operations are accurate", "Correct interpretation: result is biologically plausible"] }
    ],
    commonMisconceptions: [
      { misconception: "A calculator result is automatically correct.", correction: "A calculator only evaluates the entered expression; it cannot detect a wrong formula, wrong unit or unsuitable assumption." },
      { misconception: "More decimal places mean greater accuracy.", correction: "Reported precision must reflect measurement precision; extra digits can create false precision." }
    ],
    revisionQuestions: questions.map((question, index) => ({ type: index < 2 ? "short-answer" : "application", question: question.q, answer: question.a })),
    lessonSummary: [
      `${title} provides a quantitative foundation for microbiological investigation.`,
      "Write units at every stage, show the method, and check whether the final answer is plausible.",
      "Interpret calculations in relation to the measurement method and biological question."
    ],
    references: [
      "Zar, J. H. Biostatistical Analysis. Pearson.",
      "Daniel, W. W. and Cross, C. L. Biostatistics: A Foundation for Analysis in the Health Sciences.",
      "Motulsky, H. Intuitive Biostatistics. Oxford University Press."
    ]
  });

export const mic105Lessons01to10 = [
  make("Numbers, Ratios and Proportions", "ratios, rates and proportions",
    "A ratio compares two quantities by division. A proportion states that two ratios are equal, while a rate compares quantities measured in different units, such as cells per millilitre or colonies per unit time. Ratios may be written as a:b or a/b, but the order matters: 2:3 is not the same relationship as 3:2. A ratio can be simplified by dividing both terms by their greatest common factor. Proportions are solved by preserving equality; cross-multiplication is valid when the denominators are non-zero. In microbiology these ideas appear in media formulation, dilution, prevalence, percentage composition and comparison of counts. Always state what each term represents and keep the same order on both sides of a proportion.",
    [{ name: "Ratio", expression: "a:b = a/b", meaning: "Comparison of quantity a with quantity b." }, { name: "Proportion", expression: "a/b = c/d  ⇒  ad = bc", meaning: "Equality of two ratios." }, { name: "Rate", expression: "rate = change in quantity / time", meaning: "Change expressed per unit time." }],
    "A culture contains 18 colonies in one sample and 6 in another. The first-to-second count ratio is 18:6 = 3:1; the first sample has three times the observed count.",
    "Ratios help compare microbial counts, formulate culture media and express relationships such as organisms per millilitre. A ratio is not automatically a causal explanation; sampling and measurement conditions must also be considered.",
    [{q:"Simplify the ratio 24:36.",a:"Divide both terms by 12: 2:3."},{q:"If 5 mL of stock is required for 100 mL final mixture, what fraction of the final volume is stock?",a:"5/100 = 0.05, or 5% v/v, assuming 100 mL is the final volume."},{q:"A count rises from 40 to 60. What is the ratio of final to initial count?",a:"60:40 = 3:2."}]),
  make("Scientific Notation and Significant Figures", "powers of ten and measurement precision",
    "Scientific notation writes a number as a coefficient multiplied by a power of ten, with the coefficient having an absolute value from 1 up to but not including 10. It is useful for microbial dimensions, cell numbers and concentrations that span many orders of magnitude. Significant figures communicate the precision supported by a measurement. Non-zero digits are significant; zeros between non-zero digits are significant; leading zeros are not; trailing zeros in a decimal measurement are significant. For multiplication and division, the final result is generally limited by the factor with the fewest significant figures. For addition and subtraction, decimal-place precision governs. Exact counted quantities and defined conversion factors do not limit significant figures in the same way as measured values.",
    [{name:"Scientific notation",expression:"N = a × 10ⁿ, 1 ≤ |a| < 10",meaning:"Compact representation of very large or small values."},{name:"Multiplication rule",expression:"reported significant figures ≤ least precise factor",meaning:"For products and quotients, follow the least number of significant figures."},{name:"Addition rule",expression:"reported decimal places ≤ least precise term",meaning:"For sums and differences, follow decimal-place precision."}],
    "0.00000456 is 4.56 × 10⁻⁶. The value 2.4 × 3.15 = 7.56 should be reported as 7.6 when 2.4 is the limiting measurement.",
    "Scientific notation makes cell counts, genome sizes and low concentrations easier to compare. Significant figures prevent a laboratory report from implying a level of certainty that the instrument did not provide.",
    [{q:"Express 0.000072 in scientific notation.",a:"7.2 × 10⁻⁵."},{q:"How many significant figures are in 0.004050?",a:"Four: 4, 0 between significant digits, 5 and the final decimal zero."},{q:"Why should intermediate calculations not be rounded excessively?",a:"Early rounding accumulates error and may alter the final result; retain guard digits and round once at the end."}]),
  make("Units and Dimensional Analysis", "measurement units and dimensional consistency",
    "A physical quantity is expressed as a numerical value multiplied by a unit. The International System of Units (SI) provides standard units such as metre, kilogram, second, kelvin and mole. Microbiology also uses derived and scaled units including micrometre (µm), litre (L), millilitre (mL), gram per litre (g/L) and colony-forming units per millilitre (CFU/mL). Prefixes represent powers of ten: kilo is 10³, milli is 10⁻³, micro is 10⁻⁶ and nano is 10⁻⁹. Dimensional analysis converts units by multiplying by conversion factors equal to one. Units must cancel algebraically to leave the unit required by the question. A quantity such as 5 mg/mL is a concentration, not simply a mass.",
    [{name:"Conversion",expression:"1 L = 1000 mL; 1 mm = 1000 µm",meaning:"Equivalent quantities expressed in different units."},{name:"Dimensional conversion",expression:"value × (desired unit / original unit)",meaning:"Choose the conversion factor so unwanted units cancel."},{name:"Concentration units",expression:"mass concentration = mass / volume",meaning:"For example, g/L or mg/mL."}],
    "Convert 0.25 L to millilitres: 0.25 L × (1000 mL/1 L) = 250 mL; litres cancel, leaving millilitres.",
    "Correct units are essential when reporting cell dimensions, preparing reagents, measuring culture volumes and expressing viable counts. Dimensional analysis is also a powerful way to audit calculations.",
    [{q:"Convert 3.5 mL to litres.",a:"3.5 × 10⁻³ L = 0.0035 L."},{q:"Convert 0.08 mm to micrometres.",a:"0.08 × 1000 = 80 µm."},{q:"Why can 5 g + 2 mL not be added directly?",a:"Mass and volume are different dimensions; they cannot be added without a relationship such as density."}]),
  make("Basic Algebraic Expressions", "variables, equations and rearrangement",
    "Algebra represents unknown or changing quantities with symbols. An expression combines variables and constants, while an equation states that two expressions are equal. Solving an equation means finding values that satisfy the equality. The same operation must be applied to both sides; inverse operations undo addition, subtraction, multiplication or division. When rearranging a formula, isolate the required variable without changing the relationship. Brackets matter because they determine the order of operations. In laboratory work, algebra is used to calculate an unknown volume, concentration, dilution factor, growth rate or sample quantity from known measurements.",
    [{name:"Linear equation",expression:"ax + b = c  ⇒  x = (c − b)/a",meaning:"Solve for x when a is non-zero."},{name:"Dilution relationship",expression:"C₁V₁ = C₂V₂",meaning:"Relates stock and final concentrations and volumes for a simple dilution."},{name:"Rearrangement",expression:"V₁ = (C₂V₂)/C₁",meaning:"Unknown stock volume in the dilution relationship."}],
    "A stock solution is 10 mg/mL. To prepare 20 mL at 2 mg/mL, V₁ = (2 × 20)/10 = 4 mL of stock; bring to a final volume of 20 mL with diluent.",
    "Algebra supports accurate preparation of standards and reagents and helps students derive rather than memorise formulas. The dilution equation assumes the solute amount is conserved and no reaction or loss occurs during dilution.",
    [{q:"Solve 3x + 5 = 20.",a:"3x = 15, therefore x = 5."},{q:"Rearrange C₁V₁ = C₂V₂ to make V₂ the subject.",a:"V₂ = C₁V₁/C₂."},{q:"If C₁ = 8 mg/mL, C₂ = 2 mg/mL and V₂ = 12 mL, find V₁.",a:"V₁ = (2 × 12)/8 = 3 mL."}]),
  make("Exponents and Logarithms", "exponential and logarithmic relationships",
    "An exponent indicates repeated multiplication: 10³ = 10 × 10 × 10. A logarithm is the inverse operation: log₁₀(1000) = 3 because 10³ = 1000. Logarithms convert multiplicative changes into additive ones and are useful when biological quantities span wide ranges. The laws include log(ab) = log(a) + log(b), log(a/b) = log(a) − log(b), and log(aⁿ) = n log(a). The logarithm of a positive number is defined; zero and negative real values have no ordinary real logarithm. Microbial population growth can be exponential during a suitable growth phase, and logarithmic transformations can make multiplicative patterns easier to analyse. A log transformation changes the scale and must be interpreted carefully.",
    [{name:"Logarithm definition",expression:"log_b(x) = y ⇔ bʸ = x",meaning:"Logarithm asks what exponent produces x."},{name:"Product rule",expression:"log₁₀(xy) = log₁₀x + log₁₀y",meaning:"Products become sums on a logarithmic scale."},{name:"Exponential growth",expression:"Nₜ = N₀ × 2ⁿ",meaning:"Population after n doublings under ideal binary division."}],
    "If a population increases from 10³ to 10⁶ cells, it has increased by a factor of 10³, or 1000-fold; the base-10 log difference is 6 − 3 = 3.",
    "Logarithmic quantities appear in pH, log reductions during disinfection, microbial growth curves and orders-of-magnitude comparisons. A three-log reduction means a thousand-fold decrease, not a decrease of three cells.",
    [{q:"Evaluate log₁₀(10,000).",a:"4, because 10⁴ = 10,000."},{q:"What is log₁₀(100) + log₁₀(10)?",a:"2 + 1 = 3."},{q:"A viable count falls from 10⁷ to 10⁴ CFU/mL. What is the log₁₀ reduction?",a:"7 − 4 = 3 log₁₀, equivalent to a 1000-fold decrease."}]),
  make("Practical Laboratory Calculations", "routine quantitative calculations in the laboratory",
    "Laboratory calculations translate a protocol into measurable quantities. Common tasks include converting units, preparing a specified final concentration, calculating dilution factors, estimating the amount of material required and expressing results per unit volume. Read the protocol carefully to distinguish a final volume from the volume of solvent added. For a simple dilution, the amount of solute before and after dilution is conserved, giving C₁V₁ = C₂V₂. Serial dilutions multiply: a 1:10 dilution followed by another 1:10 dilution gives an overall 1:100 dilution. When calculating viable counts, account for the dilution plated and the plated volume. The result is an estimate and depends on countable plates, mixing, sampling and colony-forming assumptions.",
    [{name:"Simple dilution",expression:"C₁V₁ = C₂V₂",meaning:"Conservation of solute during dilution."},{name:"Overall serial dilution",expression:"Doverall = D₁ × D₂ × … × Dₙ",meaning:"Multiply individual dilution fractions."},{name:"Viable count estimate",expression:"CFU/mL = colonies ÷ (dilution × volume plated in mL)",meaning:"For a plate from a known dilution; use the dilution fraction, e.g. 10⁻⁴."}],
    "If 45 colonies grow from 0.1 mL of a 10⁻⁴ dilution, estimated original concentration = 45 ÷ (10⁻⁴ × 0.1) = 4.5 × 10⁶ CFU/mL.",
    "These calculations are used in viable plate counts, media preparation, antimicrobial testing and quality control. Report the dilution, plated volume, colony number and counting limitations so another person can reproduce the estimate.",
    [{q:"A 1:10 dilution is followed by a 1:100 dilution. What is the overall dilution?",a:"1:1000, or 10⁻³."},{q:"How much 5 mg/mL stock is needed to prepare 50 mL of 1 mg/mL solution?",a:"V₁ = (1 × 50)/5 = 10 mL stock; dilute to a final volume of 50 mL."},{q:"A plate has 32 colonies from 0.2 mL of a 10⁻³ dilution. Estimate CFU/mL.",a:"32 ÷ (10⁻³ × 0.2) = 1.6 × 10⁵ CFU/mL."}]),
  make("Organisation and Presentation of Data", "tabulation, frequency distributions and graphs",
    "Raw data are observations recorded before summarisation. Organising data involves checking entries, defining variables, arranging observations and choosing a presentation that preserves meaning. A frequency table shows how often values or categories occur. Bar charts compare discrete categories; histograms display the distribution of continuous measurements using adjacent intervals; line graphs show change across an ordered variable such as time; scatter plots show the relationship between two quantitative variables. Axes must be labelled with variable names and units, scales should be honest and consistent, and captions should explain the sample and conditions. Avoid using a graph type that implies continuity or causation when the data do not support it.",
    [{name:"Relative frequency",expression:"relative frequency = class frequency / total observations",meaning:"Proportion of observations in a category or class."},{name:"Percentage frequency",expression:"percentage = relative frequency × 100%",meaning:"Frequency expressed as a percentage."}],
    "In a sample of 40 isolates, 10 are recorded as category A. Relative frequency = 10/40 = 0.25, or 25%.",
    "Clear tables and graphs reveal trends, outliers and group differences in microbial growth, antibiotic susceptibility and environmental sampling. Graphs should display the data rather than decorate or distort them.",
    [{q:"Which graph is generally suitable for comparing counts across bacterial species?",a:"A bar chart, because species are discrete categories."},{q:"Which graph is suitable for showing optical density over time?",a:"A line graph, with time on the x-axis and optical density on the y-axis."},{q:"If 12 of 48 observations fall in one category, calculate its percentage frequency.",a:"12/48 × 100 = 25%."}]),
  make("Measures of Central Tendency", "mean, median and mode",
    "Measures of central tendency describe the centre or typical value of a dataset. The arithmetic mean is the sum of observations divided by their number and uses every value, but it is sensitive to extreme observations. The median is the middle value after ordering the data; for an even number of observations it is the mean of the two middle values. The mode is the most frequent value and can be useful for categorical or discrete data. The mean is often useful for approximately symmetric measurements, while the median is often more representative for skewed data or data containing outliers. State which measure is reported and provide units where applicable.",
    [{name:"Arithmetic mean",expression:"x̄ = Σxᵢ / n",meaning:"Sum of n observations divided by n."},{name:"Median",expression:"middle ordered value (or average of two middle values)",meaning:"Centre of the ordered dataset."}],
    "For 2, 3, 3, 4 and 18, the mean is 6, the median is 3 and the mode is 3. The extreme value 18 pulls the mean upward.",
    "Central tendency summarises replicate measurements such as colony counts or inhibition-zone diameters. It should be paired with a measure of spread because two datasets can share a mean but differ greatly in variability.",
    [{q:"Find the mean of 4, 6, 8 and 10.",a:"(4 + 6 + 8 + 10)/4 = 7."},{q:"Find the median of 1, 3, 7, 9, 12.",a:"7."},{q:"Why might the median be preferred when a dataset contains a very large outlier?",a:"The median is resistant to extreme values and may better represent the typical observation in skewed data."}]),
  make("Measures of Dispersion", "range, variance and standard deviation",
    "Measures of dispersion describe how widely observations are spread. The range is the maximum minus the minimum and is simple but depends only on two observations. Variance summarises squared deviations from the mean. For a sample, the usual unbiased variance estimator divides the sum of squared deviations by n − 1; for a complete population, variance divides by N. Standard deviation is the square root of variance and is expressed in the original measurement units. A small standard deviation indicates observations are clustered around the mean; a large one indicates greater spread. Standard deviation is not the same as standard error, which describes uncertainty in an estimated mean. Always identify whether the data are treated as a sample or a complete population.",
    [{name:"Range",expression:"range = xₘₐₓ − xₘᵢₙ",meaning:"Difference between largest and smallest observations."},{name:"Sample variance",expression:"s² = Σ(xᵢ − x̄)² / (n − 1)",meaning:"Estimate of population variance from a sample."},{name:"Sample standard deviation",expression:"s = √s²",meaning:"Spread expressed in the original units."}],
    "For values 2, 4 and 6, the mean is 4. The squared deviations are 4, 0 and 4; sample variance = 8/(3−1) = 4 and sample standard deviation = 2.",
    "Dispersion is essential when comparing repeatability of microbial counts, growth measurements or inhibition zones. Similar means do not guarantee similar consistency; report an appropriate spread measure alongside the centre.",
    [{q:"Find the range of 5, 8, 9, 14.",a:"14 − 5 = 9."},{q:"What is the sample variance of 2, 4, 6?",a:"Mean = 4; squared deviations sum to 8; s² = 8/(3−1) = 4."},{q:"How does standard deviation differ from standard error?",a:"Standard deviation describes spread among observations; standard error describes the precision of a sample statistic, commonly the estimated mean."}]),
  make("Sampling and Experimental Variables", "populations, samples, variables and study design",
    "A population is the complete set of units about which a study seeks information; a sample is the subset actually observed. Sampling should be designed to represent the target population and minimise selection bias. A variable is a characteristic that can take different values. Categorical variables describe groups or labels; quantitative variables are numerical and may be discrete or continuous. In an experiment, the independent variable is manipulated or used to define groups, the dependent variable is measured, and controlled variables are kept as consistent as practical. Replicates estimate variability, while randomisation helps prevent systematic allocation bias. A large sample does not automatically remove bias: how observations are selected and measured matters.",
    [{name:"Sampling fraction",expression:"sampling fraction = sample size / population size",meaning:"Proportion of the population included in the sample."},{name:"Percentage",expression:"percentage = (part / whole) × 100",meaning:"Relative amount expressed per hundred."}],
    "If 30 water samples are collected from a defined set of 300 sampling locations, the sampling fraction is 30/300 = 0.10, or 10%; representativeness still depends on how locations were selected.",
    "Sound sampling is central to estimating microbial contamination in water, food and clinical or environmental specimens. Define the sampling frame, collection method, time, location and inclusion criteria before interpreting results.",
    [{q:"Distinguish a population from a sample.",a:"The population is the full target set; the sample is the subset observed."},{q:"In a test of how temperature affects growth, identify the independent and dependent variables.",a:"Temperature is the independent variable; a defined growth measure, such as optical density or viable count, is the dependent variable."},{q:"Why is random sampling useful?",a:"It can reduce systematic selection bias and give members of the sampling frame a known chance of selection."}])
];

export default mic105Lessons01to10;
