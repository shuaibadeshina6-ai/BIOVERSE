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
      "Class tests",
      "Final examination",
    ],
  },
  references,
});

// ======================================================
// 100 LEVEL — FOUNDATIONS OF BIOCHEMISTRY
// ======================================================

export const biochemistryCourses = [
  createCourse(
    "BCH101",
    "Introduction to Biochemistry",
    "100L",
    3,
    "Introduces the chemical foundations of life and the molecular components responsible for the structure and activities of living organisms.",
    [
      "Define biochemistry and explain its scope.",
      "Describe the chemical basis of living systems.",
      "Identify major classes of biological molecules.",
      "Explain the relationship between molecular structure and biological function.",
      "Discuss the importance of biochemistry in medicine and life sciences.",
    ],
    [
      {
        title: "Foundations of Biochemistry",
        topics: [
          "Definition, history and scope of biochemistry",
          "Biochemistry and related biological sciences",
          "Chemical elements in living organisms",
          "Water and the chemistry of life",
          "Chemical bonds and molecular interactions",
        ],
      },
      {
        title: "Biological Molecules",
        topics: [
          "Carbohydrates",
          "Lipids",
          "Proteins",
          "Nucleic acids",
          "Vitamins and minerals",
        ],
      },
      {
        title: "Biochemistry in Living Systems",
        topics: [
          "Cellular organisation and chemical composition",
          "Biological energy",
          "Enzymes as biological catalysts",
          "Introduction to metabolism",
          "Applications of biochemistry in health and agriculture",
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
    "Examines chemical principles that underpin biological processes, including atomic structure, chemical bonding, reactions, equilibrium and solution chemistry.",
    [
      "Explain atomic structure and chemical bonding.",
      "Interpret chemical equations and reactions.",
      "Perform basic chemical calculations.",
      "Explain chemical equilibrium and reaction rates.",
      "Relate general chemistry to biological systems.",
    ],
    [
      {
        title: "Atomic and Molecular Chemistry",
        topics: [
          "Atomic structure and electron configuration",
          "Periodic properties of elements",
          "Ionic and covalent bonding",
          "Molecular geometry and polarity",
          "Intermolecular forces",
        ],
      },
      {
        title: "Chemical Reactions and Calculations",
        topics: [
          "Chemical equations and stoichiometry",
          "Mole concept and molar mass",
          "Concentration calculations",
          "Acid-base reactions",
          "Oxidation-reduction reactions",
        ],
      },
      {
        title: "Chemical Equilibrium",
        topics: [
          "Chemical equilibrium",
          "Equilibrium constants",
          "Reaction kinetics",
          "Chemical energetics",
          "Applications to biological chemistry",
        ],
      },
    ],
    [
      "Brown et al. — Chemistry: The Central Science",
      "Atkins and Jones — Chemical Principles",
    ]
  ),

  createCourse(
    "BCH103",
    "Biological Chemistry of Water and Solutions",
    "100L",
    2,
    "Explores the chemical and physical properties of water, aqueous solutions, pH, buffers and their significance in biological systems.",
    [
      "Explain the molecular structure and properties of water.",
      "Describe the importance of hydrogen bonding.",
      "Calculate solution concentrations.",
      "Explain pH and buffer systems.",
      "Discuss the role of water in biological reactions.",
    ],
    [
      {
        title: "Water as a Biological Molecule",
        topics: [
          "Molecular structure of water",
          "Polarity and hydrogen bonding",
          "Cohesion and adhesion",
          "Specific heat capacity",
          "Water as a biological solvent",
        ],
      },
      {
        title: "Aqueous Solutions",
        topics: [
          "Solutes and solvents",
          "Molarity and molality",
          "Percentage concentrations",
          "Dilution calculations",
          "Solubility and solution behaviour",
        ],
      },
      {
        title: "Acids, Bases and Buffers",
        topics: [
          "Acid-base concepts",
          "pH and pOH",
          "Weak acids and bases",
          "Buffer systems",
          "Physiological importance of pH regulation",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Berg et al. — Biochemistry",
    ]
  ),

  createCourse(
    "BCH104",
    "Introduction to Biomolecules",
    "100L",
    3,
    "Introduces the structures, properties, classification and biological functions of carbohydrates, lipids, proteins and nucleic acids.",
    [
      "Classify major biological molecules.",
      "Describe the chemical structures of biomolecules.",
      "Explain the functions of biological macromolecules.",
      "Differentiate monomers and polymers.",
      "Relate biomolecular structures to their biological roles.",
    ],
    [
      {
        title: "Carbohydrates and Lipids",
        topics: [
          "Monosaccharides and disaccharides",
          "Polysaccharides",
          "Carbohydrate classification",
          "Fatty acids and triacylglycerols",
          "Phospholipids and steroids",
        ],
      },
      {
        title: "Proteins and Amino Acids",
        topics: [
          "Amino acid structure",
          "Classification of amino acids",
          "Peptide bonds",
          "Protein structure",
          "Biological functions of proteins",
        ],
      },
      {
        title: "Nucleic Acids",
        topics: [
          "Nucleotide structure",
          "DNA organisation",
          "RNA structure and types",
          "Nucleic acid functions",
          "Introduction to molecular information storage",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Berg et al. — Biochemistry",
    ]
  ),

  createCourse(
    "BCH105",
    "Introduction to Biochemistry Laboratory",
    "100L",
    2,
    "Introduces basic laboratory procedures, chemical measurements, solution preparation and qualitative analysis of biological materials.",
    [
      "Apply basic laboratory safety procedures.",
      "Prepare simple laboratory solutions.",
      "Use common laboratory equipment.",
      "Explain principles of qualitative biochemical tests.",
      "Record and interpret basic laboratory observations.",
    ],
    [
      {
        title: "Laboratory Safety and Equipment",
        topics: [
          "Biochemistry laboratory safety",
          "Personal protective equipment",
          "Laboratory glassware",
          "Balances and measuring instruments",
          "Laboratory documentation",
        ],
      },
      {
        title: "Solution Preparation",
        topics: [
          "Preparation of molar solutions",
          "Percentage solutions",
          "Serial dilution principles",
          "pH measurement",
          "Buffer preparation principles",
        ],
      },
      {
        title: "Introduction to Biochemical Analysis",
        topics: [
          "Qualitative tests for carbohydrates",
          "Protein detection principles",
          "Lipid identification",
          "Introduction to colorimetry",
          "Observation and result interpretation",
        ],
      },
    ],
    [
      "Plummer — An Introduction to Practical Biochemistry",
      "Wilson and Walker — Principles and Techniques of Biochemistry and Molecular Biology",
    ]
  ),

  createCourse(
    "BCH106",
    "Biochemistry, Nutrition and Human Health",
    "100L",
    2,
    "Examines the biochemical foundations of nutrition, nutrient utilisation, energy requirements and the relationship between nutrition and human health.",
    [
      "Identify essential nutrients.",
      "Explain the biochemical roles of nutrients.",
      "Describe basic processes of digestion and absorption.",
      "Discuss energy balance and metabolism.",
      "Relate nutritional deficiencies to biochemical changes.",
    ],
    [
      {
        title: "Nutrients and Their Functions",
        topics: [
          "Carbohydrates in nutrition",
          "Dietary proteins and amino acids",
          "Dietary lipids",
          "Vitamins and minerals",
          "Water and electrolyte balance",
        ],
      },
      {
        title: "Digestion and Absorption",
        topics: [
          "Overview of digestion",
          "Carbohydrate digestion",
          "Protein digestion",
          "Lipid digestion",
          "Nutrient absorption",
        ],
      },
      {
        title: "Nutrition and Health",
        topics: [
          "Energy requirements",
          "Basal metabolic rate",
          "Nutritional deficiency",
          "Malnutrition and metabolic consequences",
          "Introduction to nutritional assessment",
        ],
      },
    ],
    [
      "Gropper and Smith — Advanced Nutrition and Human Metabolism",
      "Nelson and Cox — Lehninger Principles of Biochemistry",
    ]
  ),

  // ======================================================
  // 200 LEVEL — INTERMEDIATE BIOCHEMISTRY
  // ======================================================

  createCourse(
    "BCH201",
    "Carbohydrate Biochemistry",
    "200L",
    3,
    "Examines carbohydrate structure, classification, chemical properties, metabolism and physiological importance.",
    [
      "Classify carbohydrates based on structure.",
      "Explain monosaccharide stereochemistry.",
      "Describe glycosidic bond formation.",
      "Compare major polysaccharides.",
      "Relate carbohydrate structure to biological function.",
    ],
    [
      {
        title: "Carbohydrate Structure and Classification",
        topics: [
          "Monosaccharide classification",
          "Aldoses and ketoses",
          "D and L configurations",
          "Anomers and epimers",
          "Ring formation and mutarotation",
        ],
      },
      {
        title: "Complex Carbohydrates",
        topics: [
          "Disaccharides and glycosidic bonds",
          "Starch structure",
          "Glycogen structure",
          "Cellulose and structural polysaccharides",
          "Glycoproteins and glycolipids",
        ],
      },
      {
        title: "Carbohydrates in Biological Systems",
        topics: [
          "Carbohydrates as energy sources",
          "Structural roles of carbohydrates",
          "Cell recognition and signalling",
          "Carbohydrate digestion",
          "Introduction to carbohydrate metabolism",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Berg et al. — Biochemistry",
    ]
  ),

  createCourse(
    "BCH202",
    "Protein Biochemistry",
    "200L",
    3,
    "Studies amino acid chemistry, peptide bonds, protein structure, folding, classification and the relationship between protein structure and function.",
    [
      "Describe the chemical structure of amino acids.",
      "Explain peptide bond formation.",
      "Differentiate levels of protein structure.",
      "Discuss protein folding and denaturation.",
      "Explain the functional importance of proteins.",
    ],
    [
      {
        title: "Amino Acid Chemistry",
        topics: [
          "General structure of amino acids",
          "Classification of amino acids",
          "Acid-base properties",
          "Isoelectric point",
          "Peptide bond formation",
        ],
      },
      {
        title: "Protein Structure",
        topics: [
          "Primary structure",
          "Secondary structure",
          "Tertiary structure",
          "Quaternary structure",
          "Forces stabilising protein structure",
        ],
      },
      {
        title: "Protein Function and Behaviour",
        topics: [
          "Protein folding",
          "Denaturation and renaturation",
          "Structural proteins",
          "Transport and storage proteins",
          "Protein purification principles",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Berg et al. — Biochemistry",
    ]
  ),

  createCourse(
    "BCH203",
    "Lipid Biochemistry",
    "200L",
    3,
    "Examines lipid structure, classification, biological functions, membrane organisation and the biochemical principles of lipid digestion and transport.",
    [
      "Classify major lipid groups.",
      "Explain fatty acid structure and properties.",
      "Describe membrane lipid organisation.",
      "Discuss lipid digestion and transport.",
      "Explain the physiological roles of lipids.",
    ],
    [
      {
        title: "Lipid Structure and Classification",
        topics: [
          "Fatty acid structure",
          "Saturated and unsaturated fatty acids",
          "Triacylglycerols",
          "Phospholipids",
          "Steroids and sterols",
        ],
      },
      {
        title: "Lipids in Biological Membranes",
        topics: [
          "Membrane lipid bilayers",
          "Membrane fluidity",
          "Membrane asymmetry",
          "Lipid-protein interactions",
          "Biological membrane functions",
        ],
      },
      {
        title: "Lipid Digestion and Transport",
        topics: [
          "Dietary lipid digestion",
          "Bile salts and emulsification",
          "Lipoproteins",
          "Lipid transport",
          "Physiological importance of lipids",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Devlin — Textbook of Biochemistry with Clinical Correlations",
    ]
  ),

  createCourse(
    "BCH204",
    "Enzymology",
    "200L",
    3,
    "Examines enzymes as biological catalysts, including their structures, mechanisms of action, kinetics, regulation and inhibition.",
    [
      "Explain the catalytic properties of enzymes.",
      "Describe enzyme-substrate interactions.",
      "Interpret basic enzyme kinetic relationships.",
      "Differentiate types of enzyme inhibition.",
      "Explain enzyme regulation.",
    ],
    [
      {
        title: "Enzyme Structure and Function",
        topics: [
          "Definition and classification of enzymes",
          "Active sites",
          "Enzyme-substrate complexes",
          "Cofactors and coenzymes",
          "Models of enzyme specificity",
        ],
      },
      {
        title: "Enzyme Kinetics",
        topics: [
          "Factors affecting enzyme activity",
          "Initial reaction velocity",
          "Michaelis-Menten equation",
          "Km and Vmax",
          "Lineweaver-Burk plots and their limitations",
        ],
      },
      {
        title: "Enzyme Regulation",
        topics: [
          "Competitive inhibition",
          "Non-competitive inhibition",
          "Uncompetitive inhibition",
          "Allosteric regulation",
          "Covalent modification",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Copeland — Enzymes: A Practical Introduction to Structure, Mechanism, and Data Analysis",
    ]
  ),

  createCourse(
    "BCH205",
    "Bioenergetics and Biological Thermodynamics",
    "200L",
    3,
    "Explores the thermodynamic principles governing biological reactions, energy transformation, ATP production and energy coupling in living systems.",
    [
      "Explain the laws of thermodynamics.",
      "Define free energy and its biological importance.",
      "Explain ATP structure and energy transfer.",
      "Interpret energy changes in biochemical reactions.",
      "Describe energy coupling in metabolism.",
    ],
    [
      {
        title: "Thermodynamic Foundations",
        topics: [
          "First law of thermodynamics",
          "Second law of thermodynamics",
          "Entropy and enthalpy",
          "Gibbs free energy",
          "Spontaneous and non-spontaneous reactions",
        ],
      },
      {
        title: "Biological Energy Transfer",
        topics: [
          "ATP structure and function",
          "High-energy phosphate compounds",
          "Energy coupling",
          "Oxidation-reduction reactions",
          "Electron carriers",
        ],
      },
      {
        title: "Energy Conversion",
        topics: [
          "Biological oxidation",
          "Electron transport principles",
          "Chemiosmosis",
          "Proton motive force",
          "Introduction to oxidative phosphorylation",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Berg et al. — Biochemistry",
    ]
  ),

  createCourse(
    "BCH206",
    "Nucleic Acid Biochemistry",
    "200L",
    3,
    "Examines the chemical structures, properties and biological functions of DNA and RNA, including the molecular principles of genetic information storage and transfer.",
    [
      "Describe nucleotide structure.",
      "Differentiate DNA and RNA.",
      "Explain nucleic acid organisation.",
      "Describe the principles of DNA replication.",
      "Explain the biological roles of major RNA types.",
    ],
    [
      {
        title: "Nucleotide Chemistry",
        topics: [
          "Nitrogenous bases",
          "Nucleosides and nucleotides",
          "Phosphodiester bonds",
          "Nucleotide derivatives",
          "Nucleic acid chemical properties",
        ],
      },
      {
        title: "DNA and RNA Structure",
        topics: [
          "DNA double helix",
          "DNA structural organisation",
          "RNA structure and types",
          "Complementary base pairing",
          "Chromatin and chromosome organisation",
        ],
      },
      {
        title: "Genetic Information",
        topics: [
          "DNA replication principles",
          "Transcription",
          "RNA processing",
          "Genetic code",
          "Introduction to protein synthesis",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Watson et al. — Molecular Biology of the Gene",
    ]
  ),

  // PART 2 CONTINUES WITH BCH301–BCH406.
];  // ======================================================
  // 300 LEVEL — ADVANCED UNDERGRADUATE BIOCHEMISTRY
  // ======================================================

  createCourse(
    "BCH301",
    "Carbohydrate Metabolism",
    "300L",
    3,
    "Examines the major pathways of carbohydrate metabolism, their regulation, energy yields and physiological significance.",
    [
      "Explain glycolysis and its regulation.",
      "Describe gluconeogenesis.",
      "Analyse glycogen metabolism.",
      "Explain the pentose phosphate pathway.",
      "Compare carbohydrate metabolism in different physiological conditions.",
    ],
    [
      {
        title: "Glycolysis and Glucose Oxidation",
        topics: [
          "Glycolytic pathway and its reactions",
          "Energy investment and payoff phases",
          "Regulation of glycolysis",
          "Aerobic and anaerobic glycolysis",
          "Pyruvate oxidation",
        ],
      },
      {
        title: "Gluconeogenesis and Glycogen Metabolism",
        topics: [
          "Gluconeogenic substrates",
          "Gluconeogenesis pathway",
          "Glycogen synthesis",
          "Glycogen breakdown",
          "Hormonal regulation",
        ],
      },
      {
        title: "Alternative Carbohydrate Pathways",
        topics: [
          "Pentose phosphate pathway",
          "Uronic acid pathway",
          "Fructose and galactose metabolism",
          "Metabolic integration",
          "Clinical significance of carbohydrate disorders",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Berg et al. — Biochemistry",
    ]
  ),

  createCourse(
    "BCH302",
    "Lipid Metabolism",
    "300L",
    3,
    "Explores lipid digestion, mobilisation, oxidation, synthesis, transport and regulation in living organisms.",
    [
      "Explain fatty acid oxidation.",
      "Describe fatty acid biosynthesis.",
      "Analyse ketone body metabolism.",
      "Explain cholesterol metabolism.",
      "Discuss lipid metabolic disorders.",
    ],
    [
      {
        title: "Lipid Digestion and Mobilisation",
        topics: [
          "Dietary lipid digestion",
          "Lipid absorption",
          "Lipoprotein metabolism",
          "Hormone-sensitive lipase",
          "Fatty acid mobilisation",
        ],
      },
      {
        title: "Fatty Acid Metabolism",
        topics: [
          "Beta-oxidation",
          "Energy yield calculations",
          "Fatty acid biosynthesis",
          "Regulation of fatty acid metabolism",
          "Ketogenesis and ketolysis",
        ],
      },
      {
        title: "Advanced Lipid Metabolism",
        topics: [
          "Cholesterol biosynthesis",
          "Cholesterol transport",
          "Phospholipid metabolism",
          "Eicosanoid synthesis",
          "Dyslipidaemia and metabolic disorders",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Devlin — Textbook of Biochemistry with Clinical Correlations",
    ]
  ),

  createCourse(
    "BCH303",
    "Protein and Amino Acid Metabolism",
    "300L",
    3,
    "Studies protein turnover, amino acid degradation and biosynthesis, nitrogen metabolism, urea formation and related metabolic disorders.",
    [
      "Explain protein digestion and turnover.",
      "Describe amino acid catabolism.",
      "Explain transamination and deamination.",
      "Describe the urea cycle.",
      "Relate amino acid metabolism to clinical conditions.",
    ],
    [
      {
        title: "Protein Turnover",
        topics: [
          "Protein digestion and absorption",
          "Protein synthesis and degradation",
          "Ubiquitin-proteasome system",
          "Nitrogen balance",
          "Protein nutritional requirements",
        ],
      },
      {
        title: "Amino Acid Catabolism",
        topics: [
          "Transamination",
          "Oxidative deamination",
          "Decarboxylation",
          "Glucogenic and ketogenic amino acids",
          "Ammonia metabolism",
        ],
      },
      {
        title: "Nitrogen Metabolism",
        topics: [
          "Urea cycle reactions",
          "Regulation of the urea cycle",
          "Amino acid biosynthesis",
          "Inborn errors of amino acid metabolism",
          "Clinical biochemical interpretation",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Berg et al. — Biochemistry",
    ]
  ),

  createCourse(
    "BCH304",
    "Molecular Biology and Gene Expression",
    "300L",
    3,
    "Examines the molecular mechanisms governing genetic information storage, replication, transcription, RNA processing and translation.",
    [
      "Explain DNA replication mechanisms.",
      "Describe transcription and its regulation.",
      "Explain RNA processing.",
      "Describe translation and protein synthesis.",
      "Analyse molecular mechanisms of gene regulation.",
    ],
    [
      {
        title: "DNA Replication and Repair",
        topics: [
          "Semiconservative DNA replication",
          "Replication enzymes",
          "Leading and lagging strands",
          "DNA damage and repair",
          "Replication regulation",
        ],
      },
      {
        title: "Transcription and RNA Processing",
        topics: [
          "RNA polymerases",
          "Transcription initiation and termination",
          "RNA splicing",
          "RNA modifications",
          "Post-transcriptional regulation",
        ],
      },
      {
        title: "Translation and Gene Regulation",
        topics: [
          "Genetic code",
          "Ribosome structure",
          "Translation initiation, elongation and termination",
          "Protein targeting",
          "Gene expression regulation",
        ],
      },
    ],
    [
      "Watson et al. — Molecular Biology of the Gene",
      "Alberts et al. — Molecular Biology of the Cell",
    ]
  ),

  createCourse(
    "BCH305",
    "Clinical Biochemistry",
    "300L",
    3,
    "Introduces biochemical investigations used in clinical practice, including metabolic markers, laboratory measurements and interpretation of biochemical changes associated with disease.",
    [
      "Explain the role of clinical biochemistry.",
      "Identify major biochemical investigations.",
      "Interpret basic laboratory findings in context.",
      "Discuss biochemical changes associated with disease.",
      "Explain principles of clinical laboratory quality assurance.",
    ],
    [
      {
        title: "Clinical Biochemistry Foundations",
        topics: [
          "Clinical laboratory organisation",
          "Specimen collection and handling principles",
          "Reference intervals",
          "Analytical methods",
          "Pre-analytical and analytical variables",
        ],
      },
      {
        title: "Organ Function and Biochemical Markers",
        topics: [
          "Liver function investigations",
          "Renal function investigations",
          "Cardiac biomarkers",
          "Glucose and diabetes investigations",
          "Lipid profile interpretation",
        ],
      },
      {
        title: "Clinical Interpretation",
        topics: [
          "Electrolyte and acid-base disorders",
          "Enzyme biomarkers",
          "Metabolic disorders",
          "Quality control",
          "Clinical interpretation and limitations",
        ],
      },
    ],
    [
      "Burtis and Bruns — Tietz Fundamentals of Clinical Chemistry and Molecular Diagnostics",
      "Marshall et al. — Clinical Chemistry",
    ]
  ),

  createCourse(
    "BCH306",
    "Biochemistry Laboratory Techniques",
    "300L",
    3,
    "Develops practical understanding of biochemical measurement, separation, purification and analytical techniques used in modern biochemical laboratories.",
    [
      "Explain principles of common biochemical analytical methods.",
      "Describe chromatography and electrophoresis.",
      "Interpret spectrophotometric measurements.",
      "Explain protein and nucleic acid analysis.",
      "Evaluate laboratory accuracy and precision.",
    ],
    [
      {
        title: "Analytical Foundations",
        topics: [
          "Laboratory calibration",
          "Accuracy and precision",
          "Spectrophotometry",
          "Colorimetry",
          "Standard curves and quantitative analysis",
        ],
      },
      {
        title: "Separation Techniques",
        topics: [
          "Paper chromatography",
          "Thin-layer chromatography",
          "Column chromatography",
          "Gel electrophoresis",
          "Protein separation principles",
        ],
      },
      {
        title: "Advanced Laboratory Methods",
        topics: [
          "Protein quantification",
          "Nucleic acid analysis",
          "Centrifugation",
          "Enzyme activity assays",
          "Laboratory quality control and safety",
        ],
      },
    ],
    [
      "Wilson and Walker — Principles and Techniques of Biochemistry and Molecular Biology",
      "Plummer — An Introduction to Practical Biochemistry",
    ]
  ),

  // ======================================================
  // 400 LEVEL — SPECIALISED BIOCHEMISTRY
  // ======================================================

  createCourse(
    "BCH401",
    "Advanced Enzymology and Enzyme Regulation",
    "400L",
    3,
    "Investigates advanced enzyme mechanisms, catalytic strategies, kinetic analysis, allosteric control and enzyme regulation in complex biological systems.",
    [
      "Analyse enzyme catalytic mechanisms.",
      "Interpret advanced enzyme kinetic models.",
      "Evaluate enzyme inhibition mechanisms.",
      "Explain allosteric regulation.",
      "Discuss applications of enzymes in research and industry.",
    ],
    [
      {
        title: "Advanced Enzyme Mechanisms",
        topics: [
          "Catalytic strategies",
          "Transition-state stabilisation",
          "Acid-base catalysis",
          "Covalent catalysis",
          "Metal ion catalysis",
        ],
      },
      {
        title: "Advanced Enzyme Kinetics",
        topics: [
          "Steady-state kinetics",
          "Multi-substrate reactions",
          "Cooperativity",
          "Allosteric enzymes",
          "Kinetic data analysis",
        ],
      },
      {
        title: "Enzyme Regulation and Applications",
        topics: [
          "Feedback inhibition",
          "Covalent modification",
          "Enzyme regulation in metabolism",
          "Industrial enzymes",
          "Enzyme-based diagnostics",
        ],
      },
    ],
    [
      "Copeland — Enzymes: A Practical Introduction to Structure, Mechanism, and Data Analysis",
      "Fersht — Structure and Mechanism in Protein Science",
    ]
  ),

  createCourse(
    "BCH402",
    "Advanced Molecular Biochemistry",
    "400L",
    3,
    "Examines molecular interactions and regulatory mechanisms underlying cellular processes, including protein function, nucleic acid interactions and molecular signalling.",
    [
      "Explain advanced molecular interactions.",
      "Analyse protein structure-function relationships.",
      "Discuss molecular recognition and signalling.",
      "Evaluate current molecular biochemistry research.",
    ],
    [
      {
        title: "Protein Structure and Molecular Function",
        topics: [
          "Protein folding and stability",
          "Protein domains and motifs",
          "Protein-protein interactions",
          "Structure-function relationships",
          "Protein misfolding and aggregation",
        ],
      },
      {
        title: "Nucleic Acid Interactions",
        topics: [
          "DNA-protein interactions",
          "RNA structure and function",
          "Regulatory RNA molecules",
          "Chromatin organisation",
          "Epigenetic mechanisms",
        ],
      },
      {
        title: "Molecular Signalling",
        topics: [
          "Receptor-ligand interactions",
          "Signal transduction",
          "Protein phosphorylation",
          "Second messengers",
          "Molecular regulation of cellular responses",
        ],
      },
    ],
    [
      "Alberts et al. — Molecular Biology of the Cell",
      "Nelson and Cox — Lehninger Principles of Biochemistry",
    ]
  ),

  createCourse(
    "BCH403",
    "Hormonal and Metabolic Regulation",
    "400L",
    3,
    "Explores endocrine regulation of metabolism, hormonal signalling and the integration of metabolic pathways across tissues and physiological states.",
    [
      "Explain major hormonal signalling pathways.",
      "Describe hormonal regulation of metabolism.",
      "Compare metabolic states in feeding and fasting.",
      "Analyse endocrine-metabolic relationships.",
      "Discuss biochemical mechanisms of metabolic disorders.",
    ],
    [
      {
        title: "Hormonal Signalling",
        topics: [
          "Hormone classification",
          "Peptide and steroid hormones",
          "Membrane and intracellular receptors",
          "Second messenger systems",
          "Signal amplification",
        ],
      },
      {
        title: "Integrated Metabolism",
        topics: [
          "Fed-state metabolism",
          "Fasting metabolism",
          "Starvation adaptation",
          "Exercise and metabolism",
          "Tissue-specific metabolic regulation",
        ],
      },
      {
        title: "Metabolic Disorders",
        topics: [
          "Insulin resistance",
          "Diabetes mellitus",
          "Metabolic syndrome",
          "Thyroid-related metabolic changes",
          "Biochemical approaches to metabolic assessment",
        ],
      },
    ],
    [
      "Murray et al. — Harper's Illustrated Biochemistry",
      "Nelson and Cox — Lehninger Principles of Biochemistry",
    ]
  ),

  createCourse(
    "BCH404",
    "Immunochemistry",
    "400L",
    3,
    "Examines the molecular and chemical foundations of immune recognition, antigen-antibody interactions, immunological reactions and diagnostic applications.",
    [
      "Explain the molecular structure of antibodies.",
      "Analyse antigen-antibody interactions.",
      "Describe immunochemical reaction principles.",
      "Explain applications of immunoassays.",
      "Interpret basic immunochemical results.",
    ],
    [
      {
        title: "Molecular Foundations of Immunochemistry",
        topics: [
          "Immunoglobulin structure",
          "Antigen structure",
          "Antibody diversity",
          "Antigen-binding interactions",
          "Affinity and avidity",
        ],
      },
      {
        title: "Immunochemical Reactions",
        topics: [
          "Precipitation reactions",
          "Agglutination reactions",
          "Complement fixation principles",
          "Immunodiffusion",
          "Immunoelectrophoresis",
        ],
      },
      {
        title: "Immunochemical Applications",
        topics: [
          "Enzyme-linked immunosorbent assay",
          "Immunoblotting",
          "Immunofluorescence",
          "Diagnostic immunoassays",
          "Interpretation and quality control",
        ],
      },
    ],
    [
      "Abbas, Lichtman and Pillai — Cellular and Molecular Immunology",
      "Nelson and Cox — Lehninger Principles of Biochemistry",
    ]
  ),

  createCourse(
    "BCH405",
    "Clinical and Molecular Diagnostics",
    "400L",
    3,
    "Examines biochemical and molecular diagnostic approaches for assessing disease processes, including biomarker measurement and molecular analysis.",
    [
      "Explain biochemical diagnostic principles.",
      "Evaluate clinical biomarkers.",
      "Describe molecular diagnostic methods.",
      "Interpret diagnostic results critically.",
      "Discuss limitations of laboratory investigations.",
    ],
    [
      {
        title: "Biochemical Diagnostics",
        topics: [
          "Diagnostic biomarkers",
          "Enzyme-based investigations",
          "Metabolic biomarkers",
          "Organ function testing",
          "Reference intervals and clinical decision limits",
        ],
      },
      {
        title: "Molecular Diagnostics",
        topics: [
          "DNA and RNA analysis",
          "Polymerase chain reaction",
          "Quantitative molecular assays",
          "Molecular disease markers",
          "Genetic testing principles",
        ],
      },
      {
        title: "Diagnostic Interpretation",
        topics: [
          "Sensitivity and specificity",
          "Predictive values",
          "Analytical interference",
          "Quality assurance",
          "Clinical interpretation and limitations",
        ],
      },
    ],
    [
      "Burtis and Bruns — Tietz Fundamentals of Clinical Chemistry and Molecular Diagnostics",
      "Wilson and Walker — Principles and Techniques of Biochemistry and Molecular Biology",
    ]
  ),

  createCourse(
    "BCH406",
    "Biochemical Toxicology",
    "400L",
    3,
    "Studies the biochemical effects of toxic substances, mechanisms of cellular injury, xenobiotic metabolism and laboratory approaches to toxicological investigation.",
    [
      "Explain biochemical mechanisms of toxicity.",
      "Describe xenobiotic metabolism.",
      "Discuss oxidative stress and cellular injury.",
      "Explain principles of toxicological assessment.",
      "Evaluate biochemical evidence of toxic exposure.",
    ],
    [
      {
        title: "Foundations of Biochemical Toxicology",
        topics: [
          "Toxic substances and exposure",
          "Dose-response relationships",
          "Toxicokinetics and toxicodynamics",
          "Absorption, distribution and elimination",
          "Factors affecting toxic responses",
        ],
      },
      {
        title: "Mechanisms of Toxicity",
        topics: [
          "Phase I and Phase II biotransformation",
          "Reactive metabolites",
          "Oxidative stress",
          "Mitochondrial dysfunction",
          "Cellular injury and apoptosis",
        ],
      },
      {
        title: "Toxicological Assessment",
        topics: [
          "Biochemical biomarkers of exposure",
          "Biomarkers of effect",
          "Principles of laboratory toxicology",
          "Environmental toxicants",
          "Risk assessment and research ethics",
        ],
      },
    ],
    [
      "Klaassen — Casarett and Doull's Toxicology",
      "Timbrell — Principles of Biochemical Toxicology",
    ]
  ),

  // PART 3 CONTINUES WITH BCH501–BCH706 AND FINAL EXPORTS.
  // ======================================================
  // 500–600 LEVEL — POSTGRADUATE BIOCHEMISTRY
  // ======================================================

  createCourse(
    "BCH501",
    "Advanced Metabolic Biochemistry",
    "500L–600L",
    4,
    "Provides an advanced examination of metabolic networks, pathway integration, metabolic regulation and biochemical adaptations in health and disease.",
    [
      "Analyse metabolic networks and their regulation.",
      "Evaluate metabolic flux and pathway integration.",
      "Explain tissue-specific metabolic adaptation.",
      "Interpret advanced metabolic research.",
    ],
    [
      {
        title: "Metabolic Network Organisation",
        topics: [
          "Integrated metabolic pathways",
          "Metabolic flux",
          "Compartmentalisation",
          "Metabolic control analysis",
          "Systems-level metabolic regulation",
        ],
      },
      {
        title: "Physiological Metabolic Adaptation",
        topics: [
          "Fed and fasting transitions",
          "Prolonged starvation",
          "Exercise metabolism",
          "Pregnancy and metabolic adaptation",
          "Tissue-specific metabolic specialisation",
        ],
      },
      {
        title: "Metabolism in Disease",
        topics: [
          "Cancer metabolism",
          "Metabolic syndrome",
          "Mitochondrial disorders",
          "Metabolic inflammation",
          "Emerging metabolic therapies",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Murray et al. — Harper's Illustrated Biochemistry",
    ]
  ),

  createCourse(
    "BCH502",
    "Advanced Protein Biochemistry and Proteomics",
    "500L–600L",
    4,
    "Explores protein structure, folding, post-translational modifications, protein interactions and modern proteomic approaches.",
    [
      "Evaluate advanced protein structural principles.",
      "Explain protein folding and quality control.",
      "Describe major proteomics workflows.",
      "Interpret protein expression and interaction data.",
    ],
    [
      {
        title: "Protein Structure and Dynamics",
        topics: [
          "Protein conformational landscapes",
          "Protein stability and folding",
          "Molecular chaperones",
          "Protein aggregation",
          "Structure determination approaches",
        ],
      },
      {
        title: "Protein Modification and Function",
        topics: [
          "Phosphorylation",
          "Glycosylation",
          "Ubiquitination",
          "Protein trafficking",
          "Protein interaction networks",
        ],
      },
      {
        title: "Proteomics",
        topics: [
          "Protein extraction and preparation",
          "Mass spectrometry principles",
          "Protein identification",
          "Quantitative proteomics",
          "Proteomic data interpretation",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Wilson and Walker — Principles and Techniques of Biochemistry and Molecular Biology",
    ]
  ),

  createCourse(
    "BCH503",
    "Advanced Molecular Genetics and Epigenetics",
    "500L–600L",
    4,
    "Examines molecular mechanisms of genome regulation, epigenetic inheritance, chromatin organisation and genetic control of cellular function.",
    [
      "Analyse advanced mechanisms of gene regulation.",
      "Explain epigenetic modifications.",
      "Evaluate genome organisation and stability.",
      "Interpret molecular genetics research.",
    ],
    [
      {
        title: "Genome Organisation",
        topics: [
          "Chromosome architecture",
          "Chromatin remodelling",
          "Genome organisation",
          "DNA replication control",
          "Genome stability",
        ],
      },
      {
        title: "Epigenetic Regulation",
        topics: [
          "DNA methylation",
          "Histone modifications",
          "Non-coding RNAs",
          "Epigenetic inheritance",
          "Environmental influences on gene regulation",
        ],
      },
      {
        title: "Advanced Molecular Genetics",
        topics: [
          "Gene regulatory networks",
          "Genome editing principles",
          "Functional genomics",
          "Genetic variation and disease",
          "Critical analysis of molecular genetics literature",
        ],
      },
    ],
    [
      "Watson et al. — Molecular Biology of the Gene",
      "Allis et al. — Epigenetics",
    ]
  ),

  createCourse(
    "BCH504",
    "Advanced Clinical and Translational Biochemistry",
    "500L–600L",
    4,
    "Connects biochemical discoveries with clinical investigation, biomarker development, disease mechanisms and translational research.",
    [
      "Evaluate advanced biochemical biomarkers.",
      "Explain translational research principles.",
      "Analyse biochemical mechanisms of disease.",
      "Assess evidence supporting clinical applications.",
    ],
    [
      {
        title: "Advanced Clinical Biomarkers",
        topics: [
          "Biomarker discovery",
          "Biomarker validation",
          "Molecular and metabolic biomarkers",
          "Analytical performance",
          "Clinical decision-making",
        ],
      },
      {
        title: "Biochemical Mechanisms of Disease",
        topics: [
          "Metabolic disease mechanisms",
          "Molecular basis of inherited disorders",
          "Inflammation and biochemical signalling",
          "Oxidative injury",
          "Biochemical changes in organ dysfunction",
        ],
      },
      {
        title: "Translational Research",
        topics: [
          "From laboratory discovery to clinical application",
          "Clinical study design",
          "Diagnostic validation",
          "Evidence evaluation",
          "Research ethics and responsible reporting",
        ],
      },
    ],
    [
      "Burtis and Bruns — Tietz Fundamentals of Clinical Chemistry and Molecular Diagnostics",
      "Devlin — Textbook of Biochemistry with Clinical Correlations",
    ]
  ),

  createCourse(
    "BCH505",
    "Advanced Biochemical Research Methods",
    "500L–600L",
    4,
    "Develops advanced research competence in experimental design, biochemical measurement, statistical analysis, scientific writing and research reproducibility.",
    [
      "Design rigorous biochemical experiments.",
      "Select suitable analytical techniques.",
      "Evaluate experimental data statistically.",
      "Prepare scientific research reports.",
      "Apply research ethics and reproducibility principles.",
    ],
    [
      {
        title: "Research Design",
        topics: [
          "Research questions and hypotheses",
          "Experimental and observational designs",
          "Variables and controls",
          "Sampling strategies",
          "Sample size and statistical power",
        ],
      },
      {
        title: "Advanced Analytical Methods",
        topics: [
          "Spectroscopic techniques",
          "Chromatographic methods",
          "Electrophoretic methods",
          "Immunochemical techniques",
          "Method validation",
        ],
      },
      {
        title: "Data Analysis and Communication",
        topics: [
          "Descriptive and inferential statistics",
          "Data visualisation",
          "Interpretation of experimental results",
          "Scientific manuscript preparation",
          "Research integrity and reproducibility",
        ],
      },
    ],
    [
      "Wilson and Walker — Principles and Techniques of Biochemistry and Molecular Biology",
      "Harris — Quantitative Chemical Analysis",
    ]
  ),

  createCourse(
    "BCH506",
    "Industrial and Applied Biochemistry",
    "500L–600L",
    4,
    "Examines the application of biochemical principles in industrial production, biotechnology, food processing, pharmaceuticals and environmental management.",
    [
      "Explain industrial biochemical processes.",
      "Evaluate enzyme and microbial applications.",
      "Describe bioprocess optimisation.",
      "Discuss biochemical approaches to environmental challenges.",
    ],
    [
      {
        title: "Industrial Biochemical Processes",
        topics: [
          "Industrial enzymes",
          "Fermentation principles",
          "Bioreactor fundamentals",
          "Bioprocess monitoring",
          "Process optimisation",
        ],
      },
      {
        title: "Applied Biochemistry",
        topics: [
          "Food and nutritional biotechnology",
          "Pharmaceutical applications",
          "Biochemical product development",
          "Industrial quality control",
          "Biocatalysis",
        ],
      },
      {
        title: "Environmental and Emerging Applications",
        topics: [
          "Bioremediation",
          "Waste treatment",
          "Bioenergy",
          "Green biochemical technologies",
          "Industrial sustainability",
        ],
      },
    ],
    [
      "Buchholz, Kasche and Bornscheuer — Biocatalysts and Enzyme Technology",
      "Stanbury, Whitaker and Hall — Principles of Fermentation Technology",
    ]
  ),

  // ======================================================
  // PhD — DOCTORAL BIOCHEMISTRY
  // ======================================================

  createCourse(
    "BCH701",
    "Frontiers in Contemporary Biochemistry",
    "PhD",
    5,
    "Critically examines emerging biochemical discoveries, unresolved scientific questions and frontier research across molecular, cellular and systems biochemistry.",
    [
      "Critically evaluate contemporary biochemical literature.",
      "Identify unresolved biochemical research questions.",
      "Compare competing scientific models.",
      "Develop evidence-based research arguments.",
    ],
    [
      {
        title: "Emerging Biochemical Concepts",
        topics: [
          "Current developments in metabolic research",
          "Molecular mechanisms of cellular adaptation",
          "Biochemical regulation of complex systems",
          "Emerging protein and RNA biology",
          "New directions in structural biochemistry",
        ],
      },
      {
        title: "Critical Literature Evaluation",
        topics: [
          "Evaluating primary research",
          "Assessing experimental validity",
          "Identifying methodological limitations",
          "Comparing conflicting findings",
          "Evidence synthesis",
        ],
      },
      {
        title: "Research Frontier Development",
        topics: [
          "Identifying knowledge gaps",
          "Developing researchable questions",
          "Constructing testable hypotheses",
          "Scientific argumentation",
          "Research proposal development",
        ],
      },
    ],
    [
      "Current peer-reviewed biochemical research literature",
      "Nelson and Cox — Lehninger Principles of Biochemistry",
    ]
  ),

  createCourse(
    "BCH702",
    "Doctoral Research Design and Experimental Strategy",
    "PhD",
    5,
    "Develops the ability to formulate original biochemical research questions and construct rigorous, reproducible experimental strategies.",
    [
      "Develop original research hypotheses.",
      "Design advanced biochemical experiments.",
      "Justify methodological choices.",
      "Evaluate experimental limitations.",
      "Develop a defensible doctoral research proposal.",
    ],
    [
      {
        title: "Original Research Development",
        topics: [
          "Identifying research gaps",
          "Research problem formulation",
          "Hypothesis development",
          "Theoretical frameworks",
          "Research significance",
        ],
      },
      {
        title: "Experimental Strategy",
        topics: [
          "Experimental model selection",
          "Controls and replication",
          "Analytical method selection",
          "Statistical design",
          "Contingency planning",
        ],
      },
      {
        title: "Research Governance",
        topics: [
          "Research ethics",
          "Data management",
          "Laboratory safety",
          "Reproducibility",
          "Proposal defence",
        ],
      },
    ],
    [
      "Current research-methodology literature",
      "Peer-reviewed experimental biochemistry studies",
    ]
  ),

  createCourse(
    "BCH703",
    "Advanced Systems and Computational Biochemistry",
    "PhD",
    5,
    "Explores computational and systems-level approaches for understanding biochemical networks, molecular interactions and complex biological behaviour.",
    [
      "Analyse biochemical systems using computational approaches.",
      "Interpret molecular and metabolic network models.",
      "Evaluate computational predictions.",
      "Integrate experimental and computational evidence.",
    ],
    [
      {
        title: "Systems Biochemistry",
        topics: [
          "Biochemical network architecture",
          "Metabolic network modelling",
          "Network regulation",
          "Systems-level interpretation",
          "Multi-omics integration",
        ],
      },
      {
        title: "Computational Methods",
        topics: [
          "Molecular modelling principles",
          "Protein structure prediction concepts",
          "Molecular interaction analysis",
          "Computational data processing",
          "Model evaluation",
        ],
      },
      {
        title: "Research Applications",
        topics: [
          "Computational drug discovery",
          "Metabolic pathway reconstruction",
          "Systems pharmacology",
          "Predictive modelling limitations",
          "Experimental validation",
        ],
      },
    ],
    [
      "Current systems biology and computational biochemistry literature",
      "Alberts et al. — Molecular Biology of the Cell",
    ]
  ),

  createCourse(
    "BCH704",
    "Advanced Biochemical Signalling and Disease Mechanisms",
    "PhD",
    5,
    "Investigates complex molecular signalling networks and their roles in disease development, cellular adaptation and therapeutic intervention.",
    [
      "Critically analyse complex signalling networks.",
      "Evaluate molecular mechanisms of disease.",
      "Design experiments investigating signalling pathways.",
      "Assess emerging therapeutic strategies.",
    ],
    [
      {
        title: "Advanced Signalling Networks",
        topics: [
          "Receptor signalling systems",
          "Signal integration and cross-talk",
          "Protein kinase networks",
          "Feedback and feedforward regulation",
          "Spatial and temporal signalling",
        ],
      },
      {
        title: "Disease-Associated Biochemistry",
        topics: [
          "Cancer signalling",
          "Metabolic disease pathways",
          "Neurodegenerative biochemical mechanisms",
          "Inflammatory signalling",
          "Cellular stress responses",
        ],
      },
      {
        title: "Therapeutic Research",
        topics: [
          "Molecular targets",
          "Target validation",
          "Drug-response mechanisms",
          "Experimental therapeutic evaluation",
          "Translational limitations",
        ],
      },
    ],
    [
      "Current molecular and cellular biochemistry research literature",
      "Abbas, Lichtman and Pillai — Cellular and Molecular Immunology",
    ]
  ),

  createCourse(
    "BCH705",
    "Advanced Omics and Molecular Research",
    "PhD",
    5,
    "Examines advanced genomic, transcriptomic, proteomic and metabolomic approaches for investigating biological systems and discovering molecular mechanisms.",
    [
      "Compare major omics technologies.",
      "Evaluate omics experimental design.",
      "Interpret high-dimensional molecular datasets.",
      "Integrate multi-omics evidence.",
      "Address ethical and reproducibility challenges.",
    ],
    [
      {
        title: "Omics Technologies",
        topics: [
          "Genomics and genome sequencing",
          "Transcriptomics",
          "Proteomics",
          "Metabolomics",
          "Emerging molecular profiling methods",
        ],
      },
      {
        title: "Data Analysis and Integration",
        topics: [
          "Experimental design for omics",
          "Quality control",
          "Statistical analysis",
          "Multi-omics integration",
          "Biological interpretation",
        ],
      },
      {
        title: "Advanced Research Applications",
        topics: [
          "Disease biomarker discovery",
          "Molecular classification",
          "Precision medicine research",
          "Functional validation",
          "Data sharing and research ethics",
        ],
      },
    ],
    [
      "Current genomics, proteomics and metabolomics literature",
      "Wilson and Walker — Principles and Techniques of Biochemistry and Molecular Biology",
    ]
  ),

  createCourse(
    "BCH706",
    "Doctoral Thesis Development and Research Defence",
    "PhD",
    5,
    "Supports the development, execution, communication and defence of an original doctoral research contribution in biochemistry.",
    [
      "Develop a coherent doctoral research programme.",
      "Execute and document original research.",
      "Interpret and defend research findings.",
      "Prepare scholarly publications.",
      "Demonstrate research independence and integrity.",
    ],
    [
      {
        title: "Doctoral Research Execution",
        topics: [
          "Research planning and milestones",
          "Experimental implementation",
          "Data documentation",
          "Troubleshooting and optimisation",
          "Research supervision and accountability",
        ],
      },
      {
        title: "Thesis Development",
        topics: [
          "Literature review",
          "Methodology documentation",
          "Results presentation",
          "Discussion and scientific interpretation",
          "Limitations and future directions",
        ],
      },
      {
        title: "Scholarly Communication and Defence",
        topics: [
          "Scientific manuscript preparation",
          "Publication ethics",
          "Conference presentation",
          "Thesis examination",
          "Oral defence and response to criticism",
        ],
      },
    ],
    [
      "Current peer-reviewed biochemical research literature",
      "Institutional doctoral research and thesis guidelines",
    ]
  ),
];

export const biochemistryCurriculumSummary = {
  discipline: "Biochemistry",
  disciplineId: "biochemistry",
  totalCourses: biochemistryCourses.length,
  academicLevels: {
    "100L": 6,
    "200L": 6,
    "300L": 6,
    "400L": 6,
    "500L–600L": 6,
    PhD: 6,
  },
  status: "Proposed academic curriculum",
};

export default biochemistryCourses;