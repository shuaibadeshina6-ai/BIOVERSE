import { COURSE_REQUIREMENTS } from "../curriculumStructure.js";

const createCourse = (
  code,
  title,
  academicLevel,
  creditUnits,
  description,
  learningOutcomes,
  modules,
  references
) => ({
  id: `bch-${code.toLowerCase()}`,
  code,
  title,
  discipline: "Biochemistry",
  disciplineId: "biochemistry",
  academicLevel,
  creditUnits,
  description,
  learningOutcomes,
  modules,
  assessmentStructure: {
    continuousAssessment: 30,
    examination: 70,
    components: [
      "Assignments",
      "Practical assessments",
      "Laboratory reports",
      "Class tests",
      "Final examination",
    ],
  },
  references,
});

export const biochemistryCourses = [
  createCourse(
    "BCH101",
    "Introduction to Biochemistry",
    "100L",
    3,
    "Introduces the chemical foundations of life, biological molecules, cellular chemistry and the fundamental biochemical processes that sustain living organisms.",
    [
      "Define biochemistry and explain its scope.",
      "Describe the chemical composition of living organisms.",
      "Identify the major classes of biological molecules.",
      "Explain the relationship between molecular structure and biological function.",
      "Discuss the applications of biochemistry in medicine, agriculture and biotechnology.",
    ],
    [
      {
        title: "Foundations of Biochemistry",
        topics: [
          "Definition, history and scope of biochemistry",
          "Relationship between biochemistry and other biological sciences",
          "Chemical elements in living organisms",
          "The organisation of living matter",
          "Chemical bonds and molecular interactions",
        ],
      },
      {
        title: "Water and Biological Systems",
        topics: [
          "Molecular structure of water",
          "Hydrogen bonding",
          "Water as a biological solvent",
          "Acids, bases and pH",
          "Buffer systems in biological environments",
        ],
      },
      {
        title: "Introduction to Biomolecules",
        topics: [
          "Carbohydrates and their biological functions",
          "Lipids and biological membranes",
          "Proteins and amino acids",
          "Nucleic acids",
          "Vitamins and minerals",
        ],
      },
      {
        title: "Biochemistry in Living Organisms",
        topics: [
          "Introduction to cellular metabolism",
          "Biological energy and ATP",
          "Enzymes and biological catalysis",
          "Anabolism and catabolism",
          "Applications of biochemistry in everyday life",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Berg, Tymoczko, Gatto and Stryer — Biochemistry",
    ]
  ),

  createCourse(
    "BCH102",
    "General Chemistry for Biochemistry",
    "100L",
    3,
    "Explores the chemical principles required to understand biological molecules and biochemical reactions, including atomic structure, chemical bonding, equilibrium and reaction kinetics.",
    [
      "Explain atomic structure and electronic configuration.",
      "Describe chemical bonding and molecular geometry.",
      "Balance chemical equations.",
      "Perform basic stoichiometric calculations.",
      "Explain chemical equilibrium and reaction kinetics.",
      "Relate chemical principles to biological systems.",
    ],
    [
      {
        title: "Atomic Structure",
        topics: [
          "Fundamental particles of the atom",
          "Atomic number and mass number",
          "Isotopes and their applications",
          "Electronic configuration",
          "Quantum numbers and atomic orbitals",
        ],
      },
      {
        title: "Periodic Chemistry and Bonding",
        topics: [
          "Periodic classification of elements",
          "Periodic trends",
          "Ionic and covalent bonding",
          "Coordinate covalent bonding",
          "Intermolecular forces",
          "Molecular geometry and polarity",
        ],
      },
      {
        title: "Chemical Reactions and Calculations",
        topics: [
          "Chemical equations and balancing",
          "Mole concept",
          "Stoichiometry",
          "Limiting reagents",
          "Concentration and dilution calculations",
          "Oxidation and reduction",
        ],
      },
      {
        title: "Equilibrium and Reaction Rates",
        topics: [
          "Chemical equilibrium",
          "Equilibrium constants",
          "Le Chatelier's principle",
          "Acids and bases",
          "Reaction rates",
          "Factors affecting reaction kinetics",
        ],
      },
    ],
    [
      "Brown, LeMay et al. — Chemistry: The Central Science",
      "Atkins and Jones — Chemical Principles",
    ]
  ),

  createCourse(
    "BCH103",
    "Fundamentals of Biology and Cell Science",
    "100L",
    3,
    "Introduces the organisation of living organisms, cell structure, cellular components and fundamental biological processes relevant to molecular and cellular biochemistry.",
    [
      "Describe the characteristics of living organisms.",
      "Explain the principles of cell theory.",
      "Differentiate prokaryotic and eukaryotic cells.",
      "Identify major cellular organelles and their functions.",
      "Explain membrane transport and cellular organisation.",
      "Describe the relationship between cell structure and biochemical function.",
    ],
    [
      {
        title: "Principles of Biology",
        topics: [
          "Characteristics of living organisms",
          "Levels of biological organisation",
          "Cell theory",
          "Classification of living organisms",
          "Introduction to biological evolution",
        ],
      },
      {
        title: "Cell Structure and Organisation",
        topics: [
          "Prokaryotic cell organisation",
          "Eukaryotic cell organisation",
          "Plasma membrane",
          "Nucleus and nucleolus",
          "Mitochondria",
          "Endoplasmic reticulum and Golgi apparatus",
          "Lysosomes, peroxisomes and ribosomes",
        ],
      },
      {
        title: "Cellular Transport",
        topics: [
          "Diffusion and facilitated diffusion",
          "Osmosis",
          "Active transport",
          "Endocytosis and exocytosis",
          "Membrane permeability",
        ],
      },
      {
        title: "Cellular Activities",
        topics: [
          "Cellular respiration",
          "Photosynthesis overview",
          "Cell growth and division",
          "Cellular communication",
          "Introduction to cell differentiation",
        ],
      },
    ],
    [
      "Alberts et al. — Molecular Biology of the Cell",
      "Urry et al. — Campbell Biology",
    ]
  ),

  createCourse(
    "BCH104",
    "Mathematics and Statistics for Biochemists",
    "100L",
    2,
    "Develops the mathematical and statistical skills needed for biochemical calculations, experimental measurements, quantitative analysis and interpretation of scientific data.",
    [
      "Perform basic algebraic and logarithmic calculations.",
      "Convert between scientific units.",
      "Calculate concentrations and dilutions.",
      "Apply elementary statistical methods.",
      "Interpret graphical and numerical scientific data.",
      "Explain measurement errors and uncertainty.",
    ],
    [
      {
        title: "Mathematical Foundations",
        topics: [
          "Algebraic expressions and equations",
          "Indices and logarithms",
          "Scientific notation",
          "Ratios and proportions",
          "Percentages and significant figures",
        ],
      },
      {
        title: "Quantitative Biochemical Calculations",
        topics: [
          "Mole and molar mass calculations",
          "Molarity and molality",
          "Normality and percentage concentrations",
          "Dilution calculations",
          "Preparation of laboratory solutions",
          "pH and logarithmic calculations",
        ],
      },
      {
        title: "Descriptive Statistics",
        topics: [
          "Types of scientific data",
          "Mean, median and mode",
          "Range and variance",
          "Standard deviation",
          "Standard error",
          "Frequency distributions",
        ],
      },
      {
        title: "Scientific Data Interpretation",
        topics: [
          "Tables and graphical representation",
          "Scatter plots",
          "Correlation concepts",
          "Experimental variation",
          "Measurement errors",
          "Introduction to probability",
        ],
      },
    ],
    [
      "Zar — Biostatistical Analysis",
      "Daniel and Cross — Biostatistics: A Foundation for Analysis in the Health Sciences",
    ]
  ),

  createCourse(
    "BCH105",
    "Physics for Biological Sciences",
    "100L",
    2,
    "Examines physical principles underlying biological systems and laboratory instruments, including energy, thermodynamics, fluid behaviour, electricity, optics and radiation.",
    [
      "Explain fundamental physical quantities and units.",
      "Apply basic mechanics to biological systems.",
      "Describe the principles of heat and thermodynamics.",
      "Explain fluid behaviour in biological environments.",
      "Describe optical principles used in microscopy.",
      "Relate electricity and radiation to biological applications.",
    ],
    [
      {
        title: "Physical Quantities and Mechanics",
        topics: [
          "Fundamental and derived quantities",
          "SI units and dimensional analysis",
          "Motion, force and energy",
          "Work and power",
          "Pressure and its biological significance",
        ],
      },
      {
        title: "Heat and Thermodynamics",
        topics: [
          "Temperature and heat",
          "Heat transfer",
          "Specific heat capacity",
          "Laws of thermodynamics",
          "Energy transformations in living systems",
        ],
      },
      {
        title: "Fluids and Biological Systems",
        topics: [
          "Properties of fluids",
          "Density and viscosity",
          "Surface tension",
          "Diffusion and fluid movement",
          "Pressure in biological systems",
        ],
      },
      {
        title: "Optics, Electricity and Radiation",
        topics: [
          "Reflection and refraction",
          "Lenses and image formation",
          "Principles of light microscopy",
          "Electricity and electrical conductivity",
          "Electromagnetic radiation",
          "Introduction to radiation safety",
        ],
      },
    ],
    [
      "Halliday, Resnick and Walker — Fundamentals of Physics",
      "Cameron — Physics of the Body",
    ]
  ),

  createCourse(
    "BCH106",
    "Introduction to Biochemistry Laboratory Methods",
    "100L",
    2,
    "Introduces laboratory safety, basic biochemical techniques, preparation of solutions, experimental measurements and elementary analytical procedures used in biochemical investigations.",
    [
      "Apply standard laboratory safety procedures.",
      "Identify common biochemical laboratory equipment.",
      "Prepare basic laboratory solutions.",
      "Use balances, pipettes and volumetric equipment correctly.",
      "Perform basic qualitative tests for biological molecules.",
      "Record and interpret experimental observations.",
    ],
    [
      {
        title: "Laboratory Safety and Good Practice",
        topics: [
          "Laboratory rules and safety responsibilities",
          "Personal protective equipment",
          "Chemical hazard identification",
          "Biological hazard awareness",
          "Waste disposal and contamination prevention",
          "Emergency procedures",
        ],
      },
      {
        title: "Laboratory Equipment and Measurements",
        topics: [
          "Analytical and top-pan balances",
          "Pipettes and micropipettes",
          "Burettes and measuring cylinders",
          "Volumetric flasks",
          "Centrifuges and water baths",
          "Calibration and measurement accuracy",
        ],
      },
      {
        title: "Preparation of Biochemical Solutions",
        topics: [
          "Molar solutions",
          "Percentage solutions",
          "Dilution principles",
          "Buffer preparation",
          "Serial dilution",
          "Labelling and storage of reagents",
        ],
      },
      {
        title: "Introduction to Biochemical Tests",
        topics: [
          "Qualitative tests for carbohydrates",
          "Tests for reducing sugars",
          "Tests for proteins",
          "Tests for lipids",
          "Introduction to colorimetric analysis",
          "Laboratory notebook preparation",
        ],
      },
    ],
    [
      "Plummer — An Introduction to Practical Biochemistry",
      "Wilson and Walker — Principles and Techniques of Biochemistry and Molecular Biology",
    ]
  ),
  createCourse(
    "BCH201",
    "Biomolecular Chemistry",
    "200L",
    3,
    "Examines the chemical structures, properties, interactions and biological functions of major biomolecules, establishing the molecular foundation for advanced biochemical study.",
    [
      "Explain the chemical structures of major biomolecules.",
      "Classify carbohydrates, lipids, proteins and nucleic acids.",
      "Relate molecular structure to biological function.",
      "Explain non-covalent molecular interactions.",
      "Describe the chemical basis of biomolecular stability.",
    ],
    [
      {
        title: "Carbohydrate Chemistry",
        topics: [
          "Classification and nomenclature of carbohydrates",
          "Monosaccharides and their structures",
          "Stereochemistry of sugars",
          "Disaccharides and glycosidic bonds",
          "Polysaccharides and their functions",
          "Carbohydrate derivatives",
        ],
      },
      {
        title: "Lipid Chemistry",
        topics: [
          "Classification of lipids",
          "Fatty acid structure and nomenclature",
          "Saturated and unsaturated fatty acids",
          "Triacylglycerols",
          "Phospholipids and glycolipids",
          "Steroids and cholesterol",
        ],
      },
      {
        title: "Protein Chemistry",
        topics: [
          "Amino acid classification",
          "Amino acid properties and ionisation",
          "Peptide bond formation",
          "Primary and secondary protein structures",
          "Tertiary and quaternary structures",
          "Protein denaturation and folding",
        ],
      },
      {
        title: "Nucleic Acid Chemistry",
        topics: [
          "Nitrogenous bases",
          "Nucleosides and nucleotides",
          "DNA chemical structure",
          "RNA chemical structure",
          "Phosphodiester bonds",
          "Chemical stability of nucleic acids",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Voet, Voet and Pratt — Fundamentals of Biochemistry",
    ]
  ),

  createCourse(
    "BCH202",
    "Enzymology",
    "200L",
    3,
    "Studies enzymes as biological catalysts, focusing on their structure, catalytic mechanisms, kinetics, regulation, inhibition and applications in medicine, biotechnology and research.",
    [
      "Explain the structure and functions of enzymes.",
      "Describe enzyme-substrate interactions.",
      "Interpret enzyme kinetic parameters.",
      "Differentiate competitive and non-competitive inhibition.",
      "Explain mechanisms of enzyme regulation.",
      "Discuss clinical and industrial applications of enzymes.",
    ],
    [
      {
        title: "Introduction to Enzymes",
        topics: [
          "Definition and classification of enzymes",
          "Enzyme nomenclature",
          "Apoenzymes, cofactors and coenzymes",
          "Active sites and substrate specificity",
          "Enzyme-substrate complexes",
        ],
      },
      {
        title: "Enzyme Catalytic Mechanisms",
        topics: [
          "Activation energy",
          "Transition-state stabilisation",
          "Acid-base catalysis",
          "Covalent catalysis",
          "Metal-ion catalysis",
          "Induced-fit and lock-and-key models",
        ],
      },
      {
        title: "Enzyme Kinetics",
        topics: [
          "Initial reaction velocity",
          "Michaelis-Menten equation",
          "Michaelis constant",
          "Maximum velocity",
          "Lineweaver-Burk plots",
          "Factors affecting enzyme activity",
        ],
      },
      {
        title: "Enzyme Inhibition and Regulation",
        topics: [
          "Competitive inhibition",
          "Non-competitive inhibition",
          "Uncompetitive inhibition",
          "Irreversible inhibition",
          "Allosteric regulation",
          "Covalent modification",
        ],
      },
      {
        title: "Applied Enzymology",
        topics: [
          "Diagnostic enzymes",
          "Enzymes in clinical investigations",
          "Industrial enzyme applications",
          "Immobilised enzymes",
          "Enzyme-based biosensors",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Palmer and Bonner — Enzymes: Biochemistry, Biotechnology, Clinical Chemistry",
    ]
  ),

  createCourse(
    "BCH203",
    "Metabolism of Carbohydrates",
    "200L",
    3,
    "Explores the biochemical pathways responsible for carbohydrate digestion, absorption, utilisation, storage and synthesis, with emphasis on energy production and metabolic regulation.",
    [
      "Explain carbohydrate digestion and absorption.",
      "Describe the stages of glycolysis.",
      "Explain the regulation of gluconeogenesis.",
      "Describe glycogen synthesis and degradation.",
      "Explain the pentose phosphate pathway.",
      "Relate carbohydrate metabolism to metabolic diseases.",
    ],
    [
      {
        title: "Carbohydrate Digestion and Utilisation",
        topics: [
          "Dietary carbohydrate sources",
          "Enzymatic digestion of carbohydrates",
          "Intestinal carbohydrate absorption",
          "Transport of glucose into cells",
          "Hormonal regulation of blood glucose",
        ],
      },
      {
        title: "Glycolysis",
        topics: [
          "Overview and cellular location",
          "Energy investment phase",
          "Energy payoff phase",
          "ATP and NADH production",
          "Irreversible regulatory steps",
          "Aerobic and anaerobic glycolysis",
        ],
      },
      {
        title: "Gluconeogenesis",
        topics: [
          "Definition and physiological importance",
          "Major gluconeogenic precursors",
          "Bypass reactions",
          "Energy requirements",
          "Reciprocal regulation with glycolysis",
        ],
      },
      {
        title: "Glycogen Metabolism",
        topics: [
          "Glycogen structure and storage",
          "Glycogenesis",
          "Glycogenolysis",
          "Hormonal regulation",
          "Liver and muscle glycogen functions",
        ],
      },
      {
        title: "Alternative Carbohydrate Pathways",
        topics: [
          "Pentose phosphate pathway",
          "Production of NADPH",
          "Ribose-5-phosphate synthesis",
          "Fructose metabolism",
          "Galactose metabolism",
        ],
      },
      {
        title: "Clinical Biochemistry of Carbohydrates",
        topics: [
          "Blood glucose regulation",
          "Diabetes mellitus",
          "Hypoglycaemia",
          "Glycogen storage disorders",
          "Laboratory assessment of glucose metabolism",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Ferrier — Lippincott Illustrated Reviews: Biochemistry",
    ]
  ),

  createCourse(
    "BCH204",
    "Lipid Metabolism",
    "200L",
    3,
    "Examines lipid digestion, transport, synthesis, oxidation and metabolic regulation, including the biochemical roles of fatty acids, cholesterol, lipoproteins and ketone bodies.",
    [
      "Describe lipid digestion and absorption.",
      "Explain fatty acid activation and beta-oxidation.",
      "Describe fatty acid synthesis.",
      "Explain cholesterol synthesis and regulation.",
      "Differentiate major plasma lipoproteins.",
      "Discuss metabolic disorders associated with lipid metabolism.",
    ],
    [
      {
        title: "Lipid Digestion and Transport",
        topics: [
          "Dietary lipid digestion",
          "Bile salts and emulsification",
          "Intestinal lipid absorption",
          "Chylomicron formation",
          "Lipoprotein metabolism",
        ],
      },
      {
        title: "Fatty Acid Oxidation",
        topics: [
          "Fatty acid activation",
          "Carnitine transport system",
          "Beta-oxidation reactions",
          "ATP yield from fatty acid oxidation",
          "Oxidation of odd-chain fatty acids",
          "Alpha and omega oxidation",
        ],
      },
      {
        title: "Fatty Acid Synthesis",
        topics: [
          "Sources of cytosolic acetyl-CoA",
          "Acetyl-CoA carboxylase",
          "Fatty acid synthase complex",
          "NADPH requirements",
          "Elongation and desaturation",
          "Regulation of fatty acid synthesis",
        ],
      },
      {
        title: "Cholesterol and Complex Lipids",
        topics: [
          "Cholesterol biosynthesis",
          "Regulation of HMG-CoA reductase",
          "Bile acid synthesis",
          "Steroid hormone precursors",
          "Phospholipid metabolism",
          "Sphingolipid metabolism",
        ],
      },
      {
        title: "Lipid-Related Disorders",
        topics: [
          "Hyperlipidaemia",
          "Atherosclerosis",
          "Fatty liver disease",
          "Ketone body formation",
          "Ketosis and ketoacidosis",
          "Clinical lipid profile interpretation",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Ferrier — Lippincott Illustrated Reviews: Biochemistry",
    ]
  ),

  createCourse(
    "BCH205",
    "Amino Acid and Protein Metabolism",
    "200L",
    3,
    "Investigates protein digestion, amino acid metabolism, nitrogen balance, ammonia detoxification, urea formation and the biochemical consequences of altered amino acid metabolism.",
    [
      "Explain protein digestion and absorption.",
      "Describe amino acid degradation pathways.",
      "Explain transamination and deamination.",
      "Describe the urea cycle and its regulation.",
      "Differentiate glucogenic and ketogenic amino acids.",
      "Discuss biochemical disorders of amino acid metabolism.",
    ],
    [
      {
        title: "Protein Digestion and Amino Acid Utilisation",
        topics: [
          "Dietary protein sources",
          "Gastric protein digestion",
          "Pancreatic proteases",
          "Intestinal amino acid absorption",
          "Amino acid pools",
          "Protein turnover",
        ],
      },
      {
        title: "Amino Acid Catabolism",
        topics: [
          "Transamination reactions",
          "Oxidative deamination",
          "Non-oxidative deamination",
          "Ammonia production",
          "Transport of nitrogen between tissues",
        ],
      },
      {
        title: "Urea Cycle",
        topics: [
          "Physiological importance of the urea cycle",
          "Mitochondrial and cytosolic reactions",
          "Enzymes of the urea cycle",
          "Energy requirements",
          "Regulation of urea synthesis",
          "Urea cycle disorders",
        ],
      },
      {
        title: "Carbon Skeleton Metabolism",
        topics: [
          "Glucogenic amino acids",
          "Ketogenic amino acids",
          "Amino acids entering the citric acid cycle",
          "Amino acids and gluconeogenesis",
          "Amino acids and ketogenesis",
        ],
      },
      {
        title: "Specialised Amino Acid Metabolism",
        topics: [
          "Phenylalanine and tyrosine metabolism",
          "Tryptophan metabolism",
          "Sulphur-containing amino acids",
          "Branched-chain amino acid metabolism",
          "Inherited amino acid metabolic disorders",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Devlin — Textbook of Biochemistry with Clinical Correlations",
    ]
  ),

  createCourse(
    "BCH206",
    "Bioenergetics and Biological Oxidation",
    "200L",
    3,
    "Explores the principles governing energy transformations in living systems, including thermodynamics, mitochondrial electron transport, oxidative phosphorylation and ATP production.",
    [
      "Explain the laws of thermodynamics in biological systems.",
      "Differentiate exergonic and endergonic reactions.",
      "Describe the organisation of the mitochondrial electron transport chain.",
      "Explain the mechanism of oxidative phosphorylation.",
      "Describe ATP synthesis and energy coupling.",
      "Discuss the effects of inhibitors and uncouplers of oxidative phosphorylation.",
    ],
    [
      {
        title: "Principles of Bioenergetics",
        topics: [
          "Energy and living systems",
          "First and second laws of thermodynamics",
          "Enthalpy and entropy",
          "Gibbs free energy",
          "Exergonic and endergonic reactions",
          "Energy coupling",
        ],
      },
      {
        title: "High-Energy Compounds",
        topics: [
          "ATP structure and hydrolysis",
          "Phosphoryl transfer potential",
          "GTP and other nucleotide triphosphates",
          "Phosphocreatine",
          "Thioesters and activated intermediates",
        ],
      },
      {
        title: "Electron Transport Chain",
        topics: [
          "Mitochondrial structure and function",
          "Organisation of respiratory complexes",
          "NADH and FADH2 oxidation",
          "Ubiquinone and cytochrome c",
          "Electron transfer and proton pumping",
        ],
      },
      {
        title: "Oxidative Phosphorylation",
        topics: [
          "Chemiosmotic theory",
          "Proton motive force",
          "ATP synthase structure",
          "Mechanism of ATP synthesis",
          "P/O ratios and ATP yield",
        ],
      },
      {
        title: "Regulation and Clinical Relevance",
        topics: [
          "Respiratory chain inhibitors",
          "Oxidative phosphorylation uncouplers",
          "Reactive oxygen species",
          "Mitochondrial dysfunction",
          "Mitochondrial diseases",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Nicholls and Ferguson — Bioenergetics",
    ]
  ),
  createCourse(
    "BCH301",
    "Advanced Enzymology and Enzyme Regulation",
    "300L",
    3,
    "Examines advanced principles of enzyme catalysis, molecular mechanisms, kinetic behaviour, regulatory systems and modern applications of enzymology.",
    [
      "Analyse advanced enzyme kinetic models.",
      "Explain catalytic mechanisms of major enzyme classes.",
      "Evaluate allosteric and covalent enzyme regulation.",
      "Interpret enzyme inhibition data.",
      "Explain enzyme engineering and immobilisation.",
      "Evaluate the use of enzymes in diagnostics and biotechnology.",
    ],
    [
      {
        title: "Advanced Enzyme Kinetics",
        topics: [
          "Limitations of the Michaelis-Menten model",
          "Steady-state and rapid-equilibrium assumptions",
          "Bisubstrate enzyme reactions",
          "Ordered and random sequential mechanisms",
          "Ping-pong reaction mechanisms",
          "Kinetic isotope effects",
        ],
      },
      {
        title: "Molecular Mechanisms of Enzyme Catalysis",
        topics: [
          "Proximity and orientation effects",
          "Transition-state stabilisation",
          "General acid-base catalysis",
          "Covalent catalysis",
          "Metal-ion catalysis",
          "Serine protease catalytic mechanisms",
        ],
      },
      {
        title: "Enzyme Regulation",
        topics: [
          "Allosteric enzymes",
          "Feedback inhibition",
          "Cooperative substrate binding",
          "Phosphorylation and dephosphorylation",
          "Proteolytic activation of enzymes",
          "Regulation of metabolic enzyme expression",
        ],
      },
      {
        title: "Enzyme Inhibition and Analysis",
        topics: [
          "Reversible and irreversible inhibition",
          "Mixed inhibition",
          "Mechanism-based enzyme inhibitors",
          "Analysis of inhibition plots",
          "Determination of inhibition constants",
          "Applications in drug discovery",
        ],
      },
      {
        title: "Applied and Industrial Enzymology",
        topics: [
          "Enzyme immobilisation methods",
          "Enzyme engineering",
          "Protein engineering and directed evolution",
          "Industrial enzyme production",
          "Enzyme biosensors",
          "Clinical enzyme assays",
        ],
      },
    ],
    [
      "Copeland — Enzymes: A Practical Introduction to Structure, Mechanism, and Data Analysis",
      "Fersht — Structure and Mechanism in Protein Science",
      "Nelson and Cox — Lehninger Principles of Biochemistry",
    ]
  ),

  createCourse(
    "BCH302",
    "Molecular Biology and Gene Expression",
    "300L",
    3,
    "Explores the molecular organisation of genetic material and the mechanisms through which genetic information is replicated, transcribed, translated and regulated.",
    [
      "Explain DNA structure and organisation.",
      "Describe DNA replication and repair mechanisms.",
      "Explain transcription and RNA processing.",
      "Describe translation and protein synthesis.",
      "Analyse mechanisms of gene regulation.",
      "Discuss molecular approaches used in genetic research.",
    ],
    [
      {
        title: "Molecular Organisation of Genetic Material",
        topics: [
          "DNA structure and chemical properties",
          "Chromatin organisation",
          "Histones and nucleosomes",
          "Chromosomes and genome organisation",
          "Types and functions of RNA",
        ],
      },
      {
        title: "DNA Replication and Repair",
        topics: [
          "Semiconservative replication",
          "Replication origins and replication forks",
          "DNA polymerases and accessory proteins",
          "Leading and lagging strand synthesis",
          "DNA proofreading",
          "DNA damage and repair pathways",
        ],
      },
      {
        title: "Transcription and RNA Processing",
        topics: [
          "RNA polymerase structure and function",
          "Transcription initiation, elongation and termination",
          "Promoters and transcription factors",
          "RNA splicing",
          "5-prime capping and polyadenylation",
          "Alternative splicing",
        ],
      },
      {
        title: "Translation and Protein Synthesis",
        topics: [
          "Genetic code and codon organisation",
          "Ribosome structure",
          "Aminoacyl-tRNA formation",
          "Translation initiation",
          "Elongation and termination",
          "Post-translational processing",
        ],
      },
      {
        title: "Regulation of Gene Expression",
        topics: [
          "Prokaryotic gene regulation",
          "Eukaryotic transcriptional regulation",
          "Operon systems",
          "Epigenetic regulation",
          "MicroRNAs and gene silencing",
          "Environmental regulation of gene expression",
        ],
      },
    ],
    [
      "Watson et al. — Molecular Biology of the Gene",
      "Alberts et al. — Molecular Biology of the Cell",
      "Lodish et al. — Molecular Cell Biology",
    ]
  ),

  createCourse(
    "BCH303",
    "Clinical and Diagnostic Biochemistry",
    "300L",
    3,
    "Introduces the biochemical basis of human diseases and the application of laboratory biochemical measurements in disease diagnosis, monitoring and clinical decision-making.",
    [
      "Explain the role of clinical biochemistry in healthcare.",
      "Interpret common biochemical laboratory measurements.",
      "Describe biochemical changes associated with organ dysfunction.",
      "Explain the diagnostic importance of enzymes and metabolites.",
      "Evaluate quality control in clinical biochemical laboratories.",
      "Relate biochemical abnormalities to disease mechanisms.",
    ],
    [
      {
        title: "Foundations of Clinical Biochemistry",
        topics: [
          "Scope of clinical biochemistry",
          "Biological specimens and sample collection",
          "Pre-analytical, analytical and post-analytical errors",
          "Reference intervals and clinical decision limits",
          "Quality assurance and laboratory accreditation",
        ],
      },
      {
        title: "Liver and Renal Function",
        topics: [
          "Bilirubin metabolism",
          "Liver enzymes and liver function tests",
          "Protein synthesis and liver function",
          "Urea and creatinine metabolism",
          "Glomerular filtration rate",
          "Biochemical assessment of renal dysfunction",
        ],
      },
      {
        title: "Carbohydrate and Lipid Disorders",
        topics: [
          "Biochemical assessment of diabetes mellitus",
          "Glycated haemoglobin",
          "Hypoglycaemia and hyperglycaemia",
          "Lipoprotein profiles",
          "Dyslipidaemia",
          "Cardiovascular risk biomarkers",
        ],
      },
      {
        title: "Endocrine and Metabolic Biochemistry",
        topics: [
          "Thyroid function tests",
          "Adrenal hormone assessment",
          "Reproductive hormone measurements",
          "Calcium and phosphate regulation",
          "Electrolyte disturbances",
          "Acid-base disorders",
        ],
      },
      {
        title: "Clinical Enzymology and Laboratory Interpretation",
        topics: [
          "Diagnostic enzyme principles",
          "Cardiac biomarkers",
          "Pancreatic enzymes",
          "Muscle-associated enzymes",
          "Tumour biomarkers",
          "Interpretation of biochemical laboratory reports",
        ],
      },
    ],
    [
      "Burtis and Bruns — Tietz Fundamentals of Clinical Chemistry and Molecular Diagnostics",
      "Marshall et al. — Clinical Chemistry",
      "Devlin — Textbook of Biochemistry with Clinical Correlations",
    ]
  ),

  createCourse(
    "BCH304",
    "Hormonal and Metabolic Biochemistry",
    "300L",
    3,
    "Studies the biochemical actions of hormones and the molecular mechanisms through which endocrine signals coordinate metabolism, growth, development and physiological homeostasis.",
    [
      "Classify hormones according to their chemical nature.",
      "Explain hormone synthesis, secretion and transport.",
      "Describe membrane and intracellular hormone receptors.",
      "Explain major hormone signalling pathways.",
      "Analyse hormonal regulation of carbohydrate, lipid and protein metabolism.",
      "Discuss biochemical disturbances associated with endocrine disorders.",
    ],
    [
      {
        title: "Hormone Classification and Biosynthesis",
        topics: [
          "Peptide and protein hormones",
          "Steroid hormones",
          "Amino acid-derived hormones",
          "Hormone synthesis and storage",
          "Hormone secretion and transport",
          "Hormone metabolism and clearance",
        ],
      },
      {
        title: "Hormone Receptors and Signal Transduction",
        topics: [
          "Cell-surface hormone receptors",
          "G-protein-coupled receptors",
          "Receptor tyrosine kinases",
          "Second messenger systems",
          "cAMP and protein kinase A",
          "Calcium and phosphoinositide signalling",
          "Nuclear hormone receptors",
        ],
      },
      {
        title: "Regulation of Metabolic Processes",
        topics: [
          "Insulin and glucose homeostasis",
          "Glucagon and metabolic regulation",
          "Catecholamines and energy mobilisation",
          "Cortisol and metabolic adaptation",
          "Thyroid hormones and metabolic rate",
          "Growth hormone and metabolism",
        ],
      },
      {
        title: "Endocrine Regulation of Body Systems",
        topics: [
          "Hypothalamic-pituitary relationships",
          "Thyroid regulation",
          "Adrenal gland biochemistry",
          "Calcium and phosphate homeostasis",
          "Reproductive hormone regulation",
          "Hormonal regulation of growth and development",
        ],
      },
      {
        title: "Endocrine Disorders",
        topics: [
          "Diabetes mellitus",
          "Thyroid dysfunction",
          "Adrenal disorders",
          "Disorders of calcium metabolism",
          "Hormonal resistance",
          "Biochemical investigation of endocrine diseases",
        ],
      },
    ],
    [
      "Melmed et al. — Williams Textbook of Endocrinology",
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Ferrier — Lippincott Illustrated Reviews: Biochemistry",
    ]
  ),

  createCourse(
    "BCH305",
    "Immunochemistry and Molecular Immunology",
    "300L",
    3,
    "Examines the molecular and biochemical foundations of immune recognition, antibody structure, antigen interactions, immune signalling and the biochemical mechanisms of immune responses.",
    [
      "Describe the molecular structure of antibodies.",
      "Explain antigen-antibody interactions.",
      "Discuss the biochemical basis of immune recognition.",
      "Describe major immune signalling pathways.",
      "Explain the molecular basis of inflammation.",
      "Discuss biochemical applications of immunological techniques.",
    ],
    [
      {
        title: "Molecular Foundations of Immunity",
        topics: [
          "Innate and adaptive immunity",
          "Molecular patterns of immune recognition",
          "Antigens and immunogens",
          "Major histocompatibility complex",
          "Antigen processing and presentation",
        ],
      },
      {
        title: "Antibody Structure and Function",
        topics: [
          "Immunoglobulin molecular structure",
          "Antibody classes and subclasses",
          "Antigen-binding regions",
          "Antibody affinity and avidity",
          "Antibody diversity",
          "Antibody effector functions",
        ],
      },
      {
        title: "Immune Signalling and Regulation",
        topics: [
          "Cytokines and chemokines",
          "Cytokine receptor signalling",
          "T-cell receptor signalling",
          "B-cell receptor signalling",
          "Complement activation",
          "Regulation of immune responses",
        ],
      },
      {
        title: "Inflammation and Immune Disorders",
        topics: [
          "Molecular mediators of inflammation",
          "Acute-phase proteins",
          "Oxidative mechanisms in inflammation",
          "Autoimmune mechanisms",
          "Hypersensitivity reactions",
          "Immunodeficiency and immune dysfunction",
        ],
      },
      {
        title: "Immunochemical Laboratory Methods",
        topics: [
          "Antigen-antibody precipitation",
          "Agglutination techniques",
          "Enzyme-linked immunosorbent assay",
          "Western blotting",
          "Immunofluorescence",
          "Immunoassay interpretation and limitations",
        ],
      },
    ],
    [
      "Abbas, Lichtman and Pillai — Cellular and Molecular Immunology",
      "Murphy and Weaver — Janeway's Immunobiology",
      "Kindt, Goldsby and Osborne — Kuby Immunology",
    ]
  ),

  createCourse(
    "BCH306",
    "Biochemical Laboratory Instrumentation and Analysis",
    "300L",
    3,
    "Develops practical and theoretical competence in modern biochemical instrumentation, analytical separation techniques, spectroscopic methods and quantitative laboratory analysis.",
    [
      "Explain the operating principles of major biochemical instruments.",
      "Apply spectrophotometric methods to biochemical measurements.",
      "Describe chromatographic separation techniques.",
      "Explain electrophoretic analysis of biological molecules.",
      "Interpret analytical data and calibration curves.",
      "Apply laboratory quality control and safety principles.",
    ],
    [
      {
        title: "Spectroscopic Techniques",
        topics: [
          "Electromagnetic radiation and molecular interactions",
          "Beer-Lambert law",
          "UV-visible spectrophotometry",
          "Fluorescence spectroscopy",
          "Infrared spectroscopy",
          "Introduction to nuclear magnetic resonance",
        ],
      },
      {
        title: "Chromatographic Techniques",
        topics: [
          "Principles of chromatography",
          "Paper and thin-layer chromatography",
          "Ion-exchange chromatography",
          "Size-exclusion chromatography",
          "Affinity chromatography",
          "High-performance liquid chromatography",
          "Gas chromatography",
        ],
      },
      {
        title: "Electrophoretic and Separation Methods",
        topics: [
          "Principles of electrophoresis",
          "Agarose gel electrophoresis",
          "SDS-PAGE",
          "Isoelectric focusing",
          "Capillary electrophoresis",
          "Centrifugation and ultracentrifugation",
        ],
      },
      {
        title: "Advanced Analytical Instrumentation",
        topics: [
          "Mass spectrometry principles",
          "Liquid chromatography-mass spectrometry",
          "Gas chromatography-mass spectrometry",
          "Atomic absorption spectroscopy",
          "Electrochemical analytical methods",
          "Automated biochemical analysers",
        ],
      },
      {
        title: "Quantitative Analysis and Quality Control",
        topics: [
          "Calibration and standard curves",
          "Accuracy and precision",
          "Sensitivity and specificity",
          "Detection and quantification limits",
          "Analytical validation",
          "Internal and external quality control",
        ],
      },
    ],
    [
      "Wilson and Walker — Principles and Techniques of Biochemistry and Molecular Biology",
      "Skoog, Holler and Crouch — Principles of Instrumental Analysis",
      "Burtis and Bruns — Tietz Fundamentals of Clinical Chemistry",
    ]
  ),
  createCourse(
    "BCH401",
    "Advanced Molecular Biochemistry",
    "400L",
    3,
    "Investigates complex molecular processes governing cellular function, protein interactions, molecular recognition, gene regulation and biochemical communication within living systems.",
    [
      "Analyse advanced molecular interactions in biological systems.",
      "Explain protein folding and molecular chaperone functions.",
      "Evaluate mechanisms of intracellular signalling.",
      "Describe molecular regulation of cellular activities.",
      "Explain molecular mechanisms of cellular stress responses.",
      "Evaluate current approaches in molecular biochemical research.",
    ],
    [
      {
        title: "Protein Structure and Molecular Organisation",
        topics: [
          "Protein folding pathways",
          "Molecular chaperones",
          "Protein misfolding and aggregation",
          "Protein domains and motifs",
          "Protein-protein interactions",
          "Structural determinants of protein function",
        ],
      },
      {
        title: "Molecular Recognition and Interactions",
        topics: [
          "Specificity of molecular interactions",
          "Ligand-receptor binding",
          "Protein-DNA interactions",
          "Protein-RNA interactions",
          "Molecular recognition in signalling",
          "Biophysical analysis of molecular binding",
        ],
      },
      {
        title: "Advanced Cellular Signalling",
        topics: [
          "Receptor-mediated signalling",
          "Kinase signalling networks",
          "MAP kinase pathways",
          "PI3K-AKT signalling",
          "JAK-STAT signalling",
          "Signal amplification and termination",
        ],
      },
      {
        title: "Molecular Regulation of Cell Function",
        topics: [
          "Regulation of cell cycle proteins",
          "Apoptosis and programmed cell death",
          "Autophagy and cellular recycling",
          "Cellular stress responses",
          "Oxidative stress signalling",
          "Molecular mechanisms of ageing",
        ],
      },
      {
        title: "Emerging Areas in Molecular Biochemistry",
        topics: [
          "Molecular basis of disease",
          "Proteostasis and cellular homeostasis",
          "Protein interaction networks",
          "Molecular systems biology",
          "Biochemical approaches to precision medicine",
          "Emerging molecular research technologies",
        ],
      },
    ],
    [
      "Alberts et al. — Molecular Biology of the Cell",
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Lodish et al. — Molecular Cell Biology",
    ]
  ),

  createCourse(
    "BCH402",
    "Advanced Metabolic Biochemistry",
    "400L",
    3,
    "Provides an integrated examination of metabolic networks, metabolic regulation, organ-specific metabolism and the molecular mechanisms underlying metabolic adaptation and disease.",
    [
      "Integrate major metabolic pathways.",
      "Analyse metabolic regulation at cellular and organismal levels.",
      "Explain metabolic adaptation during fasting and feeding.",
      "Evaluate the biochemical basis of metabolic disorders.",
      "Explain metabolic flux and pathway interactions.",
      "Interpret metabolic data from biochemical investigations.",
    ],
    [
      {
        title: "Integration of Metabolic Pathways",
        topics: [
          "Coordination of carbohydrate metabolism",
          "Integration of lipid and protein metabolism",
          "Citric acid cycle as a metabolic hub",
          "Anaplerotic and cataplerotic reactions",
          "Metabolic compartmentalisation",
        ],
      },
      {
        title: "Metabolic Regulation and Adaptation",
        topics: [
          "Fed and fasting metabolic states",
          "Starvation and prolonged fasting",
          "Exercise-induced metabolic changes",
          "Hormonal coordination of metabolism",
          "Metabolic adaptation to stress",
        ],
      },
      {
        title: "Specialised Metabolic Pathways",
        topics: [
          "Purine and pyrimidine metabolism",
          "Heme biosynthesis and degradation",
          "Bile pigment metabolism",
          "One-carbon metabolism",
          "Glutathione metabolism",
          "Nucleotide biosynthesis and salvage",
        ],
      },
      {
        title: "Metabolic Disorders",
        topics: [
          "Obesity and metabolic dysfunction",
          "Insulin resistance",
          "Metabolic syndrome",
          "Inherited metabolic disorders",
          "Mitochondrial metabolic diseases",
          "Metabolic consequences of organ dysfunction",
        ],
      },
      {
        title: "Metabolic Systems Analysis",
        topics: [
          "Metabolic flux concepts",
          "Stable isotope tracing",
          "Metabolic pathway analysis",
          "Metabolite profiling",
          "Introduction to metabolic modelling",
          "Interpretation of integrated metabolic data",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Devlin — Textbook of Biochemistry with Clinical Correlations",
      "Voet, Voet and Pratt — Fundamentals of Biochemistry",
    ]
  ),

  createCourse(
    "BCH403",
    "Biochemical Genetics and Genomics",
    "400L",
    3,
    "Explores the molecular and biochemical basis of inheritance, genome organisation, genetic variation, gene function and the application of genomic technologies to biochemical research.",
    [
      "Explain the molecular basis of inheritance.",
      "Analyse gene mutations and their biochemical consequences.",
      "Describe genome organisation and regulation.",
      "Explain principles of genomic analysis.",
      "Evaluate the application of genetic technologies in research.",
      "Discuss the molecular basis of inherited metabolic diseases.",
    ],
    [
      {
        title: "Biochemical Basis of Heredity",
        topics: [
          "Molecular basis of inheritance",
          "Chromosomal organisation",
          "Gene structure and function",
          "Alleles and genetic variation",
          "Genotype and phenotype relationships",
        ],
      },
      {
        title: "Mutations and Molecular Disease",
        topics: [
          "Point mutations",
          "Insertions and deletions",
          "Frameshift mutations",
          "Chromosomal rearrangements",
          "Effects of mutations on protein function",
          "Inherited metabolic disorders",
        ],
      },
      {
        title: "Genomics and Genome Analysis",
        topics: [
          "Genome organisation",
          "Genome sequencing principles",
          "Whole-genome sequencing",
          "Transcriptomics",
          "Functional genomics",
          "Comparative genomics",
        ],
      },
      {
        title: "Molecular Genetic Techniques",
        topics: [
          "Polymerase chain reaction",
          "Quantitative PCR",
          "DNA sequencing methods",
          "Restriction enzyme analysis",
          "Molecular cloning",
          "CRISPR-based genome editing principles",
        ],
      },
      {
        title: "Genomics in Biochemical Research",
        topics: [
          "Genotype-phenotype analysis",
          "Pharmacogenomics",
          "Personalised medicine",
          "Genetic screening",
          "Ethical issues in genomic research",
          "Interpretation of genomic datasets",
        ],
      },
    ],
    [
      "Brown — Gene Cloning and DNA Analysis",
      "Watson et al. — Molecular Biology of the Gene",
      "Strachan and Read — Human Molecular Genetics",
    ]
  ),

  createCourse(
    "BCH404",
    "Biochemical Pharmacology and Toxicology",
    "400L",
    3,
    "Examines the biochemical mechanisms through which drugs and toxic substances interact with biological systems, including drug metabolism, molecular targets, cellular toxicity and therapeutic applications.",
    [
      "Explain the biochemical basis of drug action.",
      "Describe drug-receptor interactions.",
      "Explain major drug metabolism pathways.",
      "Analyse mechanisms of biochemical toxicity.",
      "Discuss oxidative and cellular stress caused by toxic agents.",
      "Evaluate biochemical approaches to drug safety assessment.",
    ],
    [
      {
        title: "Molecular Basis of Drug Action",
        topics: [
          "Drug targets and molecular recognition",
          "Receptor pharmacology",
          "Enzyme inhibition as a therapeutic strategy",
          "Ion channels and transporters as drug targets",
          "Dose-response relationships",
          "Drug potency and efficacy",
        ],
      },
      {
        title: "Drug Absorption and Metabolism",
        topics: [
          "Absorption and distribution",
          "Drug transport across membranes",
          "Phase I drug metabolism",
          "Phase II conjugation reactions",
          "Cytochrome P450 enzymes",
          "Factors affecting drug metabolism",
        ],
      },
      {
        title: "Biochemical Toxicology",
        topics: [
          "Principles of toxicology",
          "Toxicant absorption and distribution",
          "Bioactivation of toxic compounds",
          "Reactive oxygen species",
          "Oxidative stress and cellular injury",
          "Detoxification mechanisms",
        ],
      },
      {
        title: "Organ-Specific Biochemical Toxicity",
        topics: [
          "Hepatotoxicity",
          "Nephrotoxicity",
          "Neurotoxicity",
          "Cardiotoxicity",
          "Haematological toxicity",
          "Biochemical biomarkers of toxicity",
        ],
      },
      {
        title: "Drug Safety and Applied Research",
        topics: [
          "Principles of drug safety evaluation",
          "In vitro toxicity testing",
          "Biochemical toxicity biomarkers",
          "Drug interactions",
          "Pharmacogenetic influences",
          "Ethical considerations in toxicological research",
        ],
      },
    ],
    [
      "Katzung and Trevor — Basic and Clinical Pharmacology",
      "Casarett and Doull's Toxicology: The Basic Science of Poisons",
      "Goodman and Gilman's The Pharmacological Basis of Therapeutics",
    ]
  ),

  createCourse(
    "BCH405",
    "Research Methods and Experimental Biochemistry",
    "400L",
    3,
    "Develops the scientific, analytical and practical skills required to design, conduct, evaluate and communicate biochemical research using appropriate experimental methods and ethical standards.",
    [
      "Develop testable biochemical research questions.",
      "Construct appropriate experimental designs.",
      "Select suitable biochemical analytical methods.",
      "Apply statistical methods to experimental data.",
      "Evaluate scientific literature critically.",
      "Prepare research reports and scientific presentations.",
    ],
    [
      {
        title: "Scientific Research Foundations",
        topics: [
          "Nature and scope of biochemical research",
          "Identification of research problems",
          "Research questions and hypotheses",
          "Objectives and significance of research",
          "Literature searching and scientific databases",
          "Critical evaluation of scientific publications",
        ],
      },
      {
        title: "Experimental Design",
        topics: [
          "Experimental and observational studies",
          "Control groups and experimental variables",
          "Randomisation and replication",
          "Sample size considerations",
          "Bias and confounding variables",
          "Reproducibility and research reliability",
        ],
      },
      {
        title: "Biochemical Research Techniques",
        topics: [
          "Sample collection and preparation",
          "Protein extraction and quantification",
          "Enzyme activity assays",
          "Nucleic acid isolation",
          "Chromatographic and electrophoretic methods",
          "Spectroscopic analysis",
        ],
      },
      {
        title: "Research Data Analysis",
        topics: [
          "Data organisation and cleaning",
          "Descriptive and inferential statistics",
          "Hypothesis testing",
          "Confidence intervals",
          "Regression and correlation",
          "Scientific graphing and interpretation",
        ],
      },
      {
        title: "Research Communication and Ethics",
        topics: [
          "Research proposal preparation",
          "Scientific report writing",
          "Referencing and citation management",
          "Research integrity and plagiarism",
          "Responsible laboratory conduct",
          "Oral presentation and defence of findings",
        ],
      },
    ],
    [
      "Hulley et al. — Designing Clinical Research",
      "Greenhalgh — How to Read a Paper",
      "Wilson and Walker — Principles and Techniques of Biochemistry and Molecular Biology",
    ]
  ),

  createCourse(
    "BCH406",
    "Biochemistry Project and Research Seminar",
    "400L",
    4,
    "Provides supervised research training through the development and execution of a biochemical research project, critical evaluation of scientific evidence and formal presentation of research findings.",
    [
      "Identify a relevant biochemical research problem.",
      "Develop a coherent research proposal.",
      "Conduct an appropriate literature review.",
      "Apply suitable biochemical research methods.",
      "Analyse and interpret experimental findings.",
      "Communicate research results in written and oral formats.",
      "Demonstrate responsible research conduct.",
    ],
    [
      {
        title: "Research Topic Development",
        topics: [
          "Identification of research areas in biochemistry",
          "Selection and justification of a research topic",
          "Formulation of research questions",
          "Development of aims and objectives",
          "Assessment of research feasibility",
        ],
      },
      {
        title: "Literature Review and Proposal",
        topics: [
          "Scientific literature searching",
          "Evaluation of primary research articles",
          "Identification of research gaps",
          "Theoretical and conceptual frameworks",
          "Research proposal preparation",
        ],
      },
      {
        title: "Research Implementation",
        topics: [
          "Experimental planning",
          "Laboratory safety and ethics",
          "Selection of analytical methods",
          "Sample preparation and handling",
          "Experimental documentation",
          "Quality control and reproducibility",
        ],
      },
      {
        title: "Data Analysis and Interpretation",
        topics: [
          "Organisation of research data",
          "Statistical analysis",
          "Presentation of experimental results",
          "Comparison with published findings",
          "Scientific interpretation",
          "Study limitations",
        ],
      },
      {
        title: "Research Reporting and Defence",
        topics: [
          "Preparation of research manuscripts",
          "Organisation of thesis chapters",
          "Scientific referencing",
          "Preparation of research presentations",
          "Research seminar delivery",
          "Oral defence and response to questions",
        ],
      },
    ],
    [
      "Day — How to Write and Publish a Scientific Paper",
      "Creswell and Creswell — Research Design",
      "Wilson and Walker — Principles and Techniques of Biochemistry and Molecular Biology",
    ]
  ),
  createCourse(
    "BCH501",
    "Advanced Protein Biochemistry and Structural Biology",
    "500L-600L",
    3,
    "Provides advanced training in protein structure, folding, conformational dynamics, molecular interactions and structural approaches used to investigate protein function and disease.",
    [
      "Evaluate relationships between protein sequence, structure and function.",
      "Analyse protein folding and conformational stability.",
      "Explain advanced methods of protein structural determination.",
      "Interpret protein-ligand and protein-protein interactions.",
      "Evaluate structural mechanisms underlying protein-related diseases.",
      "Design appropriate structural biochemistry investigations.",
    ],
    [
      {
        title: "Advanced Protein Architecture",
        topics: [
          "Protein sequence and evolutionary conservation",
          "Structural motifs and domains",
          "Protein superfamilies and classification",
          "Quaternary structure and macromolecular assemblies",
          "Protein conformational landscapes",
          "Intrinsically disordered proteins",
        ],
      },
      {
        title: "Protein Folding and Stability",
        topics: [
          "Thermodynamics of protein folding",
          "Folding intermediates and pathways",
          "Molecular chaperones and folding assistance",
          "Protein aggregation and amyloid formation",
          "Protein stability and denaturation",
          "Post-translational modifications and structural effects",
        ],
      },
      {
        title: "Structural Biology Techniques",
        topics: [
          "X-ray crystallography",
          "Nuclear magnetic resonance spectroscopy",
          "Cryo-electron microscopy",
          "Circular dichroism spectroscopy",
          "Small-angle X-ray scattering",
          "Protein crystallisation principles",
        ],
      },
      {
        title: "Molecular Interactions and Dynamics",
        topics: [
          "Protein-ligand recognition",
          "Binding affinity and thermodynamics",
          "Protein-protein interaction networks",
          "Molecular dynamics concepts",
          "Allostery and conformational regulation",
          "Biophysical characterisation of molecular complexes",
        ],
      },
      {
        title: "Protein Structure in Health and Disease",
        topics: [
          "Misfolding-associated diseases",
          "Amyloid-related disorders",
          "Enzyme structural defects",
          "Protein degradation systems",
          "Structure-guided therapeutic development",
          "Emerging protein engineering strategies",
        ],
      },
    ],
    [
      "Branden and Tooze — Introduction to Protein Structure",
      "Petsko and Ringe — Protein Structure and Function",
      "Fersht — Structure and Mechanism in Protein Science",
    ]
  ),

  createCourse(
    "BCH502",
    "Advanced Metabolic Regulation and Systems Biochemistry",
    "500L-600L",
    3,
    "Investigates metabolic networks as integrated biochemical systems, emphasising metabolic flux, pathway regulation, inter-organ communication, metabolic adaptation and systems-level analysis.",
    [
      "Analyse integrated metabolic networks.",
      "Evaluate mechanisms controlling metabolic flux.",
      "Explain metabolic communication between organs and tissues.",
      "Interpret metabolomics and stable isotope tracing data.",
      "Apply systems approaches to biochemical metabolism.",
      "Evaluate metabolic changes associated with complex diseases.",
    ],
    [
      {
        title: "Advanced Metabolic Network Organisation",
        topics: [
          "Metabolic network architecture",
          "Central carbon metabolism",
          "Pathway compartmentalisation",
          "Metabolic branch points",
          "Substrate cycling and futile cycles",
          "Metabolic network regulation",
        ],
      },
      {
        title: "Metabolic Flux and Control",
        topics: [
          "Metabolic flux analysis",
          "Metabolic control analysis",
          "Flux balance concepts",
          "Stable isotope labelling",
          "Isotopomer analysis",
          "Quantitative metabolic modelling",
        ],
      },
      {
        title: "Organ and Tissue Metabolic Integration",
        topics: [
          "Liver metabolic integration",
          "Muscle energy metabolism",
          "Adipose tissue metabolism",
          "Brain energy metabolism",
          "Kidney metabolic functions",
          "Inter-organ substrate exchange",
        ],
      },
      {
        title: "Systems Metabolism and Metabolomics",
        topics: [
          "Metabolomics experimental design",
          "Targeted and untargeted metabolomics",
          "Mass spectrometry-based metabolomics",
          "NMR-based metabolomics",
          "Metabolic pathway enrichment",
          "Multivariate metabolic data analysis",
        ],
      },
      {
        title: "Metabolic Disease and Adaptation",
        topics: [
          "Metabolic reprogramming in cancer",
          "Insulin resistance and metabolic dysfunction",
          "Mitochondrial metabolic disorders",
          "Inflammation and metabolic regulation",
          "Metabolic adaptation to nutritional stress",
          "Systems approaches to metabolic disease",
        ],
      },
    ],
    [
      "Nicholson and Lindon — Metabolomics",
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Nielsen — Systems Biology",
    ]
  ),

  createCourse(
    "BCH503",
    "Advanced Molecular Genetics and Epigenetic Biochemistry",
    "500L-600L",
    3,
    "Explores advanced molecular mechanisms governing genome function, epigenetic regulation, chromatin organisation, gene expression and the biochemical consequences of genetic variation.",
    [
      "Evaluate molecular mechanisms of epigenetic regulation.",
      "Explain chromatin remodelling and genome organisation.",
      "Analyse advanced gene regulatory networks.",
      "Interpret genomic and transcriptomic data.",
      "Evaluate molecular mechanisms of inherited and acquired disease.",
      "Assess the applications and limitations of genome editing technologies.",
    ],
    [
      {
        title: "Advanced Genome Organisation",
        topics: [
          "Higher-order chromatin architecture",
          "Chromatin domains and nuclear organisation",
          "Enhancers and silencers",
          "Long-range genomic interactions",
          "Three-dimensional genome organisation",
          "Genome stability and maintenance",
        ],
      },
      {
        title: "Epigenetic Mechanisms",
        topics: [
          "DNA methylation",
          "Histone modifications",
          "Chromatin remodelling complexes",
          "Non-coding RNA regulation",
          "Genomic imprinting",
          "Epigenetic inheritance",
        ],
      },
      {
        title: "Advanced Gene Regulation",
        topics: [
          "Transcriptional regulatory networks",
          "Transcription factor interactions",
          "RNA processing and alternative splicing",
          "RNA interference",
          "Post-transcriptional gene regulation",
          "Gene expression control during development",
        ],
      },
      {
        title: "Genomic and Transcriptomic Technologies",
        topics: [
          "Next-generation sequencing",
          "RNA sequencing",
          "Single-cell transcriptomics",
          "Chromatin immunoprecipitation sequencing",
          "ATAC-seq and chromatin accessibility",
          "Computational analysis of genomic data",
        ],
      },
      {
        title: "Genome Editing and Disease",
        topics: [
          "CRISPR-Cas systems",
          "Genome editing strategies",
          "Off-target effects and validation",
          "Epigenetic alterations in disease",
          "Molecular basis of inherited disorders",
          "Ethical and regulatory considerations",
        ],
      },
    ],
    [
      "Allis et al. — Epigenetics",
      "Strachan and Read — Human Molecular Genetics",
      "Watson et al. — Molecular Biology of the Gene",
    ]
  ),

  createCourse(
    "BCH504",
    "Advanced Clinical Biochemistry and Molecular Diagnostics",
    "500L-600L",
    3,
    "Provides advanced understanding of biochemical mechanisms of disease, molecular diagnostics, biomarker discovery, laboratory interpretation and the translation of biochemical findings into clinical practice.",
    [
      "Evaluate advanced biochemical markers of disease.",
      "Interpret complex clinical biochemical profiles.",
      "Explain molecular diagnostic approaches.",
      "Assess biomarker performance and clinical utility.",
      "Evaluate laboratory analytical validity and clinical relevance.",
      "Design biochemical investigations for clinical research.",
    ],
    [
      {
        title: "Advanced Clinical Biochemical Assessment",
        topics: [
          "Advanced liver and renal biochemical assessment",
          "Endocrine function investigations",
          "Cardiac and vascular biomarkers",
          "Metabolic and nutritional biomarkers",
          "Inflammatory and immune biomarkers",
          "Interpretation of complex biochemical patterns",
        ],
      },
      {
        title: "Molecular Diagnostic Technologies",
        topics: [
          "Molecular diagnostic principles",
          "Real-time PCR and digital PCR",
          "DNA sequencing in clinical diagnosis",
          "Molecular detection of inherited disorders",
          "Protein-based diagnostic assays",
          "Molecular infectious disease diagnostics",
        ],
      },
      {
        title: "Biomarker Discovery and Validation",
        topics: [
          "Biomarker classification",
          "Discovery and validation pipelines",
          "Sensitivity and specificity",
          "Predictive values and likelihood ratios",
          "ROC curve analysis",
          "Clinical validation and utility",
        ],
      },
      {
        title: "Advanced Laboratory Quality Systems",
        topics: [
          "Analytical method validation",
          "Measurement uncertainty",
          "Internal and external quality assessment",
          "Reference interval establishment",
          "Laboratory accreditation principles",
          "Laboratory information management systems",
        ],
      },
      {
        title: "Translational Clinical Biochemistry",
        topics: [
          "Precision and personalised medicine",
          "Pharmacogenomic testing",
          "Point-of-care biochemical testing",
          "Liquid biopsy principles",
          "Clinical decision support",
          "Translation of biomarkers into healthcare practice",
        ],
      },
    ],
    [
      "Rifai, Horvath and Wittwer — Tietz Textbook of Clinical Chemistry and Molecular Diagnostics",
      "Burtis and Bruns — Tietz Fundamentals of Clinical Chemistry",
      "Strachan and Read — Human Molecular Genetics",
    ]
  ),

  createCourse(
    "BCH505",
    "Biochemical Biotechnology and Protein Engineering",
    "500L-600L",
    3,
    "Examines the use of biochemical systems, enzymes, proteins and molecular technologies in industrial production, therapeutic development, bioprocess engineering and biotechnology innovation.",
    [
      "Explain biochemical principles of biotechnological production.",
      "Evaluate protein engineering strategies.",
      "Describe industrial enzyme development and optimisation.",
      "Analyse bioprocess parameters affecting product yield.",
      "Evaluate recombinant protein production systems.",
      "Assess quality and safety considerations in biotechnology.",
    ],
    [
      {
        title: "Biochemical Foundations of Biotechnology",
        topics: [
          "Biotechnology and industrial biochemistry",
          "Biological catalysts in industrial processes",
          "Microbial and cellular production systems",
          "Biochemical product development",
          "Biotechnology research and innovation",
        ],
      },
      {
        title: "Protein and Enzyme Engineering",
        topics: [
          "Rational protein design",
          "Directed evolution",
          "Site-directed mutagenesis",
          "Structure-function optimisation",
          "Enzyme stability engineering",
          "Computational protein design",
        ],
      },
      {
        title: "Recombinant Protein Production",
        topics: [
          "Expression systems",
          "Bacterial recombinant protein production",
          "Yeast and fungal expression systems",
          "Mammalian cell expression",
          "Protein purification strategies",
          "Recombinant protein characterisation",
        ],
      },
      {
        title: "Bioprocess Development",
        topics: [
          "Bioreactor design principles",
          "Batch and fed-batch processes",
          "Continuous bioprocessing",
          "Mass transfer and oxygen supply",
          "Process monitoring and control",
          "Scale-up and optimisation",
        ],
      },
      {
        title: "Biotechnology Applications and Quality",
        topics: [
          "Therapeutic proteins",
          "Industrial enzymes",
          "Biocatalysis",
          "Biosensors and diagnostic biotechnology",
          "Biopharmaceutical quality control",
          "Biosafety and regulatory considerations",
        ],
      },
    ],
    [
      "Glick, Pasternak and Patten — Molecular Biotechnology",
      "Walsh — Proteins: Biochemistry and Biotechnology",
      "Shuler and Kargi — Bioprocess Engineering",
    ]
  ),

  createCourse(
    "BCH506",
    "Master's Research Project in Biochemistry",
    "500L-600L",
    6,
    "Provides advanced supervised research training in biochemical investigation, integrating critical literature evaluation, experimental design, analytical methods, data interpretation and scientific communication. Students undertake an independent research project addressing a defined biochemical problem.",
    [
      "Identify and critically evaluate a significant biochemical research problem.",
      "Develop a research proposal supported by scientific literature.",
      "Design a rigorous and reproducible experimental investigation.",
      "Select and justify appropriate biochemical methods.",
      "Apply suitable statistical and computational analyses.",
      "Interpret findings in relation to current scientific knowledge.",
      "Prepare and defend a substantial research dissertation.",
    ],
    [
      {
        title: "Advanced Research Development",
        topics: [
          "Identification of research gaps",
          "Critical synthesis of primary literature",
          "Development of conceptual frameworks",
          "Research hypotheses and objectives",
          "Feasibility and research planning",
          "Preparation of a master's research proposal",
        ],
      },
      {
        title: "Advanced Experimental Design",
        topics: [
          "Experimental and analytical study designs",
          "Sample size and statistical power",
          "Controls, replication and randomisation",
          "Method selection and validation",
          "Research reproducibility",
          "Laboratory risk assessment",
        ],
      },
      {
        title: "Research Execution",
        topics: [
          "Biochemical sample collection and preparation",
          "Advanced protein and enzyme analysis",
          "Molecular biochemical techniques",
          "Instrumental analytical methods",
          "Quality control and data documentation",
          "Research ethics and responsible conduct",
        ],
      },
      {
        title: "Data Analysis and Scientific Interpretation",
        topics: [
          "Advanced statistical analysis",
          "Multivariate data analysis",
          "Computational and bioinformatics approaches",
          "Interpretation of experimental findings",
          "Comparison with published evidence",
          "Evaluation of uncertainty and limitations",
        ],
      },
      {
        title: "Dissertation and Research Dissemination",
        topics: [
          "Scientific dissertation organisation",
          "Results and discussion development",
          "Scientific referencing and citation",
          "Research manuscript preparation",
          "Conference and seminar presentation",
          "Dissertation submission and oral defence",
        ],
      },
    ],
    [
      "Creswell and Creswell — Research Design",
      "Day and Gastel — How to Write and Publish a Scientific Paper",
      "Wilson and Walker — Principles and Techniques of Biochemistry and Molecular Biology",
    ]
  ),
  createCourse(
    "BCH701",
    "Advanced Doctoral Biochemical Research Design and Methodology",
    "PHD",
    4,
    "Develops doctoral-level competence in formulating original biochemical research questions, constructing rigorous experimental frameworks, evaluating methodological limitations and developing reproducible research strategies capable of generating new scientific knowledge.",
    [
      "Formulate original and scientifically significant research questions.",
      "Critically evaluate advanced biochemical research methodologies.",
      "Develop rigorous experimental and analytical frameworks.",
      "Justify methodological choices using current scientific evidence.",
      "Evaluate reproducibility, uncertainty and research limitations.",
      "Develop independent research strategies suitable for doctoral investigation.",
    ],
    [
      {
        title: "Advanced Research Philosophy and Theory",
        topics: [
          "Philosophical foundations of scientific inquiry",
          "Scientific reasoning and hypothesis development",
          "Theory construction in biochemical sciences",
          "Evidence-based scientific argumentation",
          "Research novelty and originality",
          "Development of independent research programmes",
        ],
      },
      {
        title: "Advanced Experimental Architecture",
        topics: [
          "Complex experimental design",
          "Factorial and response-surface designs",
          "Longitudinal and multi-factor investigations",
          "Advanced sampling strategies",
          "Power analysis and statistical planning",
          "Methodological triangulation",
        ],
      },
      {
        title: "Advanced Analytical Methodology",
        topics: [
          "Development of novel biochemical assays",
          "Analytical validation and uncertainty",
          "Advanced mass spectrometry workflows",
          "Structural and functional biochemical methods",
          "Quantitative molecular analysis",
          "Integration of experimental and computational methods",
        ],
      },
      {
        title: "Research Reproducibility and Data Integrity",
        topics: [
          "Reproducible research frameworks",
          "Research documentation and audit trails",
          "Data management and preservation",
          "Open science and transparent reporting",
          "Bias detection and methodological limitations",
          "Responsible scientific data interpretation",
        ],
      },
      {
        title: "Doctoral Proposal and Research Planning",
        topics: [
          "Development of a doctoral research proposal",
          "Critical identification of research gaps",
          "Defining original research contributions",
          "Research feasibility and resource planning",
          "Doctoral milestones and progress evaluation",
          "Preparation for doctoral proposal defence",
        ],
      },
    ],
    [
      "Creswell and Creswell — Research Design",
      "Kothari and Garg — Research Methodology",
      "Day and Gastel — How to Write and Publish a Scientific Paper",
    ]
  ),

  createCourse(
    "BCH702",
    "Doctoral Advanced Molecular and Structural Biochemistry",
    "PHD",
    4,
    "Examines frontier questions in molecular and structural biochemistry, with emphasis on molecular mechanisms, macromolecular dynamics, advanced structural characterisation and the development of original hypotheses about biological molecular systems.",
    [
      "Critically evaluate current models of macromolecular function.",
      "Analyse complex protein and nucleic acid interactions.",
      "Integrate structural and functional biochemical evidence.",
      "Evaluate advanced approaches to molecular dynamics.",
      "Develop original hypotheses about molecular mechanisms.",
      "Critically defend structural and molecular interpretations.",
    ],
    [
      {
        title: "Frontiers in Macromolecular Structure",
        topics: [
          "Advanced protein architecture",
          "Dynamic macromolecular assemblies",
          "Protein conformational heterogeneity",
          "Nucleoprotein complexes",
          "Membrane protein structure",
          "Structural principles of molecular recognition",
        ],
      },
      {
        title: "Advanced Structural Characterisation",
        topics: [
          "High-resolution cryo-electron microscopy",
          "Advanced X-ray crystallographic analysis",
          "Solution and solid-state NMR",
          "Time-resolved structural methods",
          "Integrative structural biology",
          "Structural model validation",
        ],
      },
      {
        title: "Molecular Dynamics and Biophysical Analysis",
        topics: [
          "Molecular dynamics simulations",
          "Free-energy calculations",
          "Conformational transitions",
          "Allosteric communication networks",
          "Biophysical binding analysis",
          "Integration of computational and experimental evidence",
        ],
      },
      {
        title: "Molecular Mechanisms of Disease",
        topics: [
          "Protein misfolding and aggregation",
          "Molecular mechanisms of neurodegeneration",
          "Structural alterations in inherited disorders",
          "Membrane protein dysfunction",
          "Molecular basis of abnormal signalling",
          "Structure-informed therapeutic strategies",
        ],
      },
      {
        title: "Original Research Development",
        topics: [
          "Critical evaluation of structural models",
          "Identification of unresolved molecular questions",
          "Development of novel mechanistic hypotheses",
          "Design of structural biochemistry experiments",
          "Scientific interpretation of conflicting evidence",
          "Preparation of doctoral-level research publications",
        ],
      },
    ],
    [
      "Branden and Tooze — Introduction to Protein Structure",
      "Fersht — Structure and Mechanism in Protein Science",
      "Petsko and Ringe — Protein Structure and Function",
    ]
  ),

  createCourse(
    "BCH703",
    "Doctoral Systems Biology, Computational Biochemistry and Metabolomics",
    "PHD",
    4,
    "Provides advanced doctoral training in computational and quantitative approaches for investigating complex biochemical systems, integrating multi-omics datasets, metabolic modelling, systems-level inference and experimental validation.",
    [
      "Develop computational frameworks for biochemical systems analysis.",
      "Critically evaluate metabolic network models.",
      "Integrate genomic, transcriptomic, proteomic and metabolomic evidence.",
      "Apply quantitative approaches to biological network analysis.",
      "Evaluate uncertainty and limitations in computational predictions.",
      "Design experimental strategies to validate systems-level hypotheses.",
    ],
    [
      {
        title: "Mathematical Foundations of Biochemical Systems",
        topics: [
          "Nonlinear biochemical systems",
          "Differential equation models",
          "Reaction network analysis",
          "Steady-state and dynamic behaviour",
          "Parameter estimation",
          "Model identifiability and uncertainty",
        ],
      },
      {
        title: "Computational Metabolic Systems",
        topics: [
          "Genome-scale metabolic models",
          "Constraint-based reconstruction",
          "Flux balance analysis",
          "Dynamic metabolic modelling",
          "Metabolic control analysis",
          "Model validation and refinement",
        ],
      },
      {
        title: "Multi-Omics Integration",
        topics: [
          "Genomics and transcriptomics integration",
          "Proteomics and protein interaction networks",
          "Metabolomics and lipidomics",
          "Multi-omics data normalisation",
          "Network-based data integration",
          "Biological interpretation of integrated datasets",
        ],
      },
      {
        title: "Advanced Computational Analysis",
        topics: [
          "Scientific programming for biochemical research",
          "Statistical learning in omics research",
          "Machine learning applications",
          "Dimensionality reduction",
          "Network inference",
          "Reproducible computational workflows",
        ],
      },
      {
        title: "Systems-Level Research and Validation",
        topics: [
          "Development of testable systems hypotheses",
          "Prediction of metabolic responses",
          "Experimental validation of computational models",
          "Sensitivity and uncertainty analysis",
          "Systems approaches to disease mechanisms",
          "Original computational biochemical research",
        ],
      },
    ],
    [
      "Kitano — Systems Biology: A Brief Overview",
      "Alon — An Introduction to Systems Biology",
      "Palsson — Systems Biology: Properties of Reconstructed Networks",
      "Nicholson and Lindon — Metabolomics",
    ]
  ),

  createCourse(
    "BCH704",
    "Doctoral Biochemical Pathogenesis and Translational Research",
    "PHD",
    4,
    "Investigates advanced biochemical mechanisms underlying human disease and the translation of mechanistic discoveries into diagnostic, therapeutic and preventive applications through independent scientific research.",
    [
      "Critically analyse biochemical mechanisms of complex diseases.",
      "Evaluate molecular and metabolic drivers of pathogenesis.",
      "Assess emerging diagnostic and therapeutic biomarkers.",
      "Design translational biochemical investigations.",
      "Evaluate the clinical relevance of experimental discoveries.",
      "Develop original hypotheses linking molecular mechanisms to disease outcomes.",
    ],
    [
      {
        title: "Advanced Biochemical Pathogenesis",
        topics: [
          "Molecular and biochemical mechanisms of disease",
          "Cellular stress and adaptive responses",
          "Oxidative and nitrosative stress",
          "Mitochondrial dysfunction",
          "Inflammation and metabolic signalling",
          "Biochemical mechanisms of cellular injury",
        ],
      },
      {
        title: "Molecular Mechanisms of Complex Diseases",
        topics: [
          "Biochemical mechanisms of cancer",
          "Neurodegenerative disease mechanisms",
          "Cardiometabolic disorders",
          "Molecular mechanisms of inherited diseases",
          "Immune-mediated biochemical injury",
          "Interactions between genetic and environmental factors",
        ],
      },
      {
        title: "Advanced Biomarker Science",
        topics: [
          "Biomarker discovery strategies",
          "Molecular and metabolic biomarkers",
          "Proteomic biomarker approaches",
          "Liquid biopsy research",
          "Biomarker validation and reproducibility",
          "Clinical interpretation of biomarker evidence",
        ],
      },
      {
        title: "Translational Biochemical Research",
        topics: [
          "From molecular discovery to clinical application",
          "Preclinical research principles",
          "Therapeutic target validation",
          "Experimental models of disease",
          "Precision medicine approaches",
          "Evaluation of translational research outcomes",
        ],
      },
      {
        title: "Doctoral Research and Scientific Evaluation",
        topics: [
          "Critical synthesis of disease-related literature",
          "Development of novel pathogenesis hypotheses",
          "Design of translational research programmes",
          "Evaluation of conflicting experimental evidence",
          "Research ethics and clinical research governance",
          "Scientific publication and doctoral defence",
        ],
      },
    ],
    [
      "Devlin — Textbook of Biochemistry with Clinical Correlations",
      "Robbins and Cotran — Pathologic Basis of Disease",
      "Rifai, Horvath and Wittwer — Tietz Textbook of Clinical Chemistry and Molecular Diagnostics",
    ]
  ),

  createCourse(
    "BCH705",
    "Doctoral Advanced Biochemical Biotechnology and Therapeutic Innovation",
    "PHD",
    4,
    "Examines frontier research in biochemical biotechnology, molecular engineering, biocatalysis, therapeutic biomolecules and advanced bioprocess development, emphasising original innovation and critical evaluation of emerging technologies.",
    [
      "Critically evaluate advanced biochemical biotechnology platforms.",
      "Develop original approaches to protein and enzyme engineering.",
      "Assess emerging biotherapeutic development strategies.",
      "Analyse advanced bioprocess optimisation methods.",
      "Evaluate the safety, efficacy and translational potential of biochemical innovations.",
      "Develop scientifically defensible biotechnology research proposals.",
    ],
    [
      {
        title: "Frontiers in Protein and Enzyme Engineering",
        topics: [
          "Computational protein design",
          "Directed evolution at advanced levels",
          "Protein stability and functional optimisation",
          "Enzyme reaction engineering",
          "Artificial intelligence in protein engineering",
          "Experimental validation of engineered proteins",
        ],
      },
      {
        title: "Advanced Biotherapeutic Development",
        topics: [
          "Recombinant therapeutic proteins",
          "Monoclonal antibody engineering",
          "Enzyme replacement therapies",
          "Peptide-based therapeutics",
          "Protein delivery and formulation",
          "Biochemical characterisation of therapeutic products",
        ],
      },
      {
        title: "Advanced Bioprocess and Biomanufacturing",
        topics: [
          "High-performance bioreactor systems",
          "Process analytical technology",
          "Continuous biomanufacturing",
          "Downstream purification development",
          "Process modelling and optimisation",
          "Scale-up challenges and manufacturing control",
        ],
      },
      {
        title: "Emerging Biochemical Technologies",
        topics: [
          "Synthetic biology and biochemical systems",
          "Cell-free protein synthesis",
          "Advanced biosensor development",
          "Biocatalytic manufacturing",
          "Biomolecular nanotechnology",
          "Emerging therapeutic delivery systems",
        ],
      },
      {
        title: "Innovation, Safety and Research Translation",
        topics: [
          "Preclinical evaluation of biotechnology products",
          "Biological safety assessment",
          "Quality-by-design principles",
          "Regulatory considerations in biopharmaceutical development",
          "Intellectual property and scientific innovation",
          "Original doctoral research in biotechnology",
        ],
      },
    ],
    [
      "Glick, Pasternak and Patten — Molecular Biotechnology",
      "Walsh — Biopharmaceuticals: Biochemistry and Biotechnology",
      "Shuler and Kargi — Bioprocess Engineering",
    ]
  ),

  createCourse(
    "BCH706",
    "Doctoral Dissertation, Original Research and Scientific Defence",
    "PHD",
    12,
    "Represents the principal independent research component of the doctoral programme. Candidates undertake original and substantial biochemical research, generate defensible new knowledge, communicate findings through scholarly publications and defend the contribution before an academic examination panel.",
    [
      "Identify a significant and original problem in biochemistry.",
      "Develop and defend a doctoral research proposal.",
      "Demonstrate mastery of relevant scientific literature.",
      "Conduct independent and methodologically rigorous research.",
      "Generate and critically evaluate original scientific findings.",
      "Produce scholarly research outputs appropriate to doctoral standards.",
      "Defend the originality, validity and significance of the research contribution.",
    ],
    [
      {
        title: "Doctoral Research Conceptualisation",
        topics: [
          "Identification of major unresolved biochemical questions",
          "Critical synthesis of international research literature",
          "Establishment of research originality and significance",
          "Formulation of advanced research hypotheses",
          "Development of conceptual and theoretical frameworks",
          "Doctoral proposal preparation and defence",
        ],
      },
      {
        title: "Independent Research Execution",
        topics: [
          "Development of advanced experimental protocols",
          "Selection and validation of research methods",
          "Laboratory and computational research implementation",
          "Management of complex research datasets",
          "Troubleshooting and methodological refinement",
          "Research reproducibility and quality assurance",
        ],
      },
      {
        title: "Advanced Research Analysis",
        topics: [
          "Advanced statistical and computational analysis",
          "Integration of biochemical evidence",
          "Interpretation of complex experimental findings",
          "Critical evaluation of alternative explanations",
          "Assessment of research limitations",
          "Establishment of scientific conclusions",
        ],
      },
      {
        title: "Original Knowledge and Scholarly Contribution",
        topics: [
          "Establishment of original scientific findings",
          "Comparison with existing scientific knowledge",
          "Development of new biochemical models or mechanisms",
          "Scientific manuscript preparation",
          "Scholarly publication and peer review",
          "Conference presentation and academic dissemination",
        ],
      },
      {
        title: "Doctoral Dissertation and Defence",
        topics: [
          "Doctoral thesis structure and organisation",
          "Critical discussion of original findings",
          "Research ethics and academic integrity",
          "Preparation of doctoral examination materials",
          "Oral defence and scientific argumentation",
          "Response to examination questions and corrections",
        ],
      },
    ],
    [
      "Day and Gastel — How to Write and Publish a Scientific Paper",
      "Creswell and Creswell — Research Design",
      "Relevant current peer-reviewed biochemical research literature",
    ]
  ),
];