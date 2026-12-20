import createLesson from "../../lessonStructure.js";

// BIOVERSE — Batch 05: first 100 Biochemistry lessons, aligned to BCH101–BCH105.
const topics = [
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Definition, history and scope of biochemistry",
    "serial": 1
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Relationship between biochemistry and other biological sciences",
    "serial": 2
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Chemical elements in living organisms",
    "serial": 3
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "The organisation of living matter",
    "serial": 4
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Chemical bonds and molecular interactions",
    "serial": 5
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Molecular structure of water",
    "serial": 6
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Hydrogen bonding",
    "serial": 7
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Water as a biological solvent",
    "serial": 8
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Acids, bases and pH",
    "serial": 9
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Buffer systems in biological environments",
    "serial": 10
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Carbohydrates and their biological functions",
    "serial": 11
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Lipids and biological membranes",
    "serial": 12
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Proteins and amino acids",
    "serial": 13
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Nucleic acids",
    "serial": 14
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Vitamins and minerals",
    "serial": 15
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Introduction to cellular metabolism",
    "serial": 16
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Biological energy and ATP",
    "serial": 17
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Enzymes and biological catalysis",
    "serial": 18
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Anabolism and catabolism",
    "serial": 19
  },
  {
    "courseCode": "BCH101",
    "courseTitle": "Introduction to Biochemistry",
    "academicLevel": "100L",
    "title": "Applications of biochemistry in everyday life",
    "serial": 20
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Fundamental particles of the atom",
    "serial": 1
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Atomic number and mass number",
    "serial": 2
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Isotopes and their applications",
    "serial": 3
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Electronic configuration",
    "serial": 4
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Quantum numbers and atomic orbitals",
    "serial": 5
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Periodic classification of elements",
    "serial": 6
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Periodic trends",
    "serial": 7
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Ionic and covalent bonding",
    "serial": 8
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Coordinate covalent bonding",
    "serial": 9
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Intermolecular forces",
    "serial": 10
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Molecular geometry and polarity",
    "serial": 11
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Chemical equations and balancing",
    "serial": 12
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Mole concept",
    "serial": 13
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Stoichiometry",
    "serial": 14
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Limiting reagents",
    "serial": 15
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Concentration and dilution calculations",
    "serial": 16
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Oxidation and reduction",
    "serial": 17
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Chemical equilibrium",
    "serial": 18
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Equilibrium constants",
    "serial": 19
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Le Chatelier's principle",
    "serial": 20
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Acids and bases",
    "serial": 21
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Reaction rates",
    "serial": 22
  },
  {
    "courseCode": "BCH102",
    "courseTitle": "General Chemistry for Biochemistry",
    "academicLevel": "100L",
    "title": "Factors affecting reaction kinetics",
    "serial": 23
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Characteristics of living organisms",
    "serial": 1
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Levels of biological organisation",
    "serial": 2
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Cell theory",
    "serial": 3
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Classification of living organisms",
    "serial": 4
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Introduction to biological evolution",
    "serial": 5
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Prokaryotic cell organisation",
    "serial": 6
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Eukaryotic cell organisation",
    "serial": 7
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Plasma membrane",
    "serial": 8
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Nucleus and nucleolus",
    "serial": 9
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Mitochondria",
    "serial": 10
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Endoplasmic reticulum and Golgi apparatus",
    "serial": 11
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Lysosomes, peroxisomes and ribosomes",
    "serial": 12
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Diffusion and facilitated diffusion",
    "serial": 13
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Osmosis",
    "serial": 14
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Active transport",
    "serial": 15
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Endocytosis and exocytosis",
    "serial": 16
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Membrane permeability",
    "serial": 17
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Cellular respiration",
    "serial": 18
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Photosynthesis overview",
    "serial": 19
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Cell growth and division",
    "serial": 20
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Cellular communication",
    "serial": 21
  },
  {
    "courseCode": "BCH103",
    "courseTitle": "Fundamentals of Biology and Cell Science",
    "academicLevel": "100L",
    "title": "Introduction to cell differentiation",
    "serial": 22
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Algebraic expressions and equations",
    "serial": 1
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Indices and logarithms",
    "serial": 2
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Scientific notation",
    "serial": 3
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Ratios and proportions",
    "serial": 4
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Percentages and significant figures",
    "serial": 5
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Mole and molar mass calculations",
    "serial": 6
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Molarity and molality",
    "serial": 7
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Normality and percentage concentrations",
    "serial": 8
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Dilution calculations",
    "serial": 9
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Preparation of laboratory solutions",
    "serial": 10
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "pH and logarithmic calculations",
    "serial": 11
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Types of scientific data",
    "serial": 12
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Mean, median and mode",
    "serial": 13
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Range and variance",
    "serial": 14
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Standard deviation",
    "serial": 15
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Standard error",
    "serial": 16
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Frequency distributions",
    "serial": 17
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Tables and graphical representation",
    "serial": 18
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Scatter plots",
    "serial": 19
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Correlation concepts",
    "serial": 20
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Experimental variation",
    "serial": 21
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Measurement errors",
    "serial": 22
  },
  {
    "courseCode": "BCH104",
    "courseTitle": "Mathematics and Statistics for Biochemists",
    "academicLevel": "100L",
    "title": "Introduction to probability",
    "serial": 23
  },
  {
    "courseCode": "BCH105",
    "courseTitle": "Physics for Biological Sciences",
    "academicLevel": "100L",
    "title": "Fundamental and derived quantities",
    "serial": 1
  },
  {
    "courseCode": "BCH105",
    "courseTitle": "Physics for Biological Sciences",
    "academicLevel": "100L",
    "title": "SI units and dimensional analysis",
    "serial": 2
  },
  {
    "courseCode": "BCH105",
    "courseTitle": "Physics for Biological Sciences",
    "academicLevel": "100L",
    "title": "Motion, force and energy",
    "serial": 3
  },
  {
    "courseCode": "BCH105",
    "courseTitle": "Physics for Biological Sciences",
    "academicLevel": "100L",
    "title": "Work and power",
    "serial": 4
  },
  {
    "courseCode": "BCH105",
    "courseTitle": "Physics for Biological Sciences",
    "academicLevel": "100L",
    "title": "Pressure and its biological significance",
    "serial": 5
  },
  {
    "courseCode": "BCH105",
    "courseTitle": "Physics for Biological Sciences",
    "academicLevel": "100L",
    "title": "Temperature and heat",
    "serial": 6
  },
  {
    "courseCode": "BCH105",
    "courseTitle": "Physics for Biological Sciences",
    "academicLevel": "100L",
    "title": "Heat transfer",
    "serial": 7
  },
  {
    "courseCode": "BCH105",
    "courseTitle": "Physics for Biological Sciences",
    "academicLevel": "100L",
    "title": "Specific heat capacity",
    "serial": 8
  },
  {
    "courseCode": "BCH105",
    "courseTitle": "Physics for Biological Sciences",
    "academicLevel": "100L",
    "title": "Laws of thermodynamics",
    "serial": 9
  },
  {
    "courseCode": "BCH105",
    "courseTitle": "Physics for Biological Sciences",
    "academicLevel": "100L",
    "title": "Energy transformations in living systems",
    "serial": 10
  },
  {
    "courseCode": "BCH105",
    "courseTitle": "Physics for Biological Sciences",
    "academicLevel": "100L",
    "title": "Properties of fluids",
    "serial": 11
  },
  {
    "courseCode": "BCH105",
    "courseTitle": "Physics for Biological Sciences",
    "academicLevel": "100L",
    "title": "Density and viscosity",
    "serial": 12
  }
];

const referencesByCourse = {
  BCH101: ["Nelson and Cox — Lehninger Principles of Biochemistry", "Berg, Tymoczko, Gatto and Stryer — Biochemistry"],
  BCH102: ["Brown, LeMay et al. — Chemistry: The Central Science", "Atkins and Jones — Chemical Principles"],
  BCH103: ["Alberts et al. — Molecular Biology of the Cell", "Urry et al. — Campbell Biology"],
  BCH104: ["Zar — Biostatistical Analysis", "Daniel and Cross — Biostatistics: A Foundation for Analysis in the Health Sciences"],
  BCH105: ["Halliday, Resnick and Walker — Fundamentals of Physics", "Cameron — Physics of the Body"]
};

const explainTopic = (topic) => {
  const t = topic.title.toLowerCase();
  const course = topic.courseCode;
  if (/water|hydrogen bond|solvent|acid|base|buffer|ph/.test(t)) return "Water is a polar molecule whose partial charges support hydrogen bonding, hydration and the hydrophobic effect. These properties influence molecular solubility, protein conformation, membrane organisation and reaction rates. Acid–base behaviour is described by proton donation and acceptance, while buffers moderate changes in hydrogen-ion activity. In biological systems, these principles help maintain conditions compatible with enzyme activity and cellular homeostasis.";
  if (/carbohydrate/.test(t)) return "Carbohydrates are polyhydroxy aldehydes or ketones and compounds that yield them on hydrolysis. Their monosaccharide units can form glycosidic bonds to produce disaccharides and polysaccharides. Structure determines properties such as solubility, digestibility and biological recognition. In cells, carbohydrates serve as fuels, energy stores and structural or recognition molecules.";
  if (/lipid|membrane/.test(t)) return "Lipids comprise chemically diverse hydrophobic or amphipathic molecules, including fatty acids, triacylglycerols, phospholipids and sterols. Amphipathic membrane lipids self-assemble in aqueous environments, creating barriers with selective permeability. Lipid composition affects membrane fluidity, signalling and energy storage; the behaviour depends on chain length, saturation and head-group chemistry.";
  if (/protein|amino acid/.test(t)) return "Proteins are polymers of amino acids linked by peptide bonds. Their primary sequence constrains local secondary structures and the three-dimensional fold, which in turn determines binding, catalysis, transport and structural functions. Amino-acid side chains contribute charge, polarity, hydrophobicity and reactivity. Changes in pH, temperature or solvent conditions can alter folding and activity.";
  if (/nucleic acid|dna|rna/.test(t)) return "Nucleic acids are polymers of nucleotides joined by phosphodiester bonds. DNA provides long-term genetic information storage, while diverse RNA molecules participate in information transfer, regulation and catalysis. Base pairing and strand polarity support replication and transcription. Their chemical stability and interactions with proteins are central to inheritance and gene expression.";
  if (/enzyme|catalysis/.test(t)) return "Enzymes accelerate reactions by stabilising transition states and lowering activation-energy barriers without changing the reaction's equilibrium position. Substrate binding occurs at an active site whose geometry and chemical environment support catalysis. Reaction velocity depends on substrate availability, enzyme concentration, temperature, pH and regulatory molecules.";
  if (/atp|energy|metabolism|anabolism|catabolism|respiration|photosynthesis/.test(t)) return "Cellular metabolism consists of interconnected reactions that transform matter and energy. Catabolic pathways release usable energy and generate precursors, while anabolic pathways consume energy and reducing power to build cellular components. ATP couples energy-releasing processes to energy-requiring work. Pathway direction and rate are controlled by enzyme activity, substrate supply and cellular signals.";
  if (/atom|isotope|quantum|electron|periodic/.test(t)) return "Atomic behaviour is determined by a positively charged nucleus and electrons occupying quantised energy states. Proton number defines the element, while neutron number distinguishes isotopes. Electron configuration explains chemical periodicity, valence and bonding. These features determine how elements participate in the molecular interactions that sustain biological chemistry.";
  if (/bond|intermolecular|geometry|polarity/.test(t)) return "Chemical bonding reflects electrostatic interactions and the distribution of electrons. Covalent bonds involve shared electron pairs, ionic interactions arise from charge attraction, and weaker intermolecular forces include hydrogen bonding, dipole interactions and dispersion forces. Molecular geometry and polarity determine reactivity, solubility, molecular recognition and macromolecular structure.";
  if (/equation|stoichiometry|mole|reagent|concentration|dilution|solution|normality|molarity|molality/.test(t)) return "Quantitative chemical analysis uses balanced reaction equations and defined amount-of-substance relationships. The mole connects particle number to measurable mass; concentration expresses the amount of solute relative to solution or solvent. Correct unit conversion, significant figures and identification of the limiting reactant are essential for reliable preparation and interpretation of biochemical experiments.";
  if (/equilibrium|le chatelier|reaction rate|kinetic|oxidation|reduction|acid|base/.test(t)) return "Chemical reactions are governed by thermodynamic favourability and kinetic barriers. At equilibrium, forward and reverse reaction rates are equal, although molecular exchange continues. Reaction rates depend on concentration, temperature, catalysts and reaction mechanism. Redox reactions involve electron transfer and are especially important in biological energy conversion.";
  if (/cell|organelle|nucleus|mitochondria|reticulum|golgi|lysosome|peroxisome|ribosome|prokaryot|eukaryot/.test(t)) return "Cells are organised systems in which specialised structures coordinate information processing, energy conversion, biosynthesis and transport. Prokaryotic cells lack a membrane-bound nucleus, whereas eukaryotic cells compartmentalise many functions in membrane-bound organelles. Organelles work as an integrated network rather than as isolated units.";
  if (/diffusion|osmosis|transport|permeability|endocytosis|exocytosis/.test(t)) return "Movement across biological membranes depends on concentration or electrochemical gradients, membrane composition and transport proteins. Passive transport proceeds down a gradient without direct metabolic energy input; active transport uses energy to move substances against a gradient. Vesicular transport moves larger cargo through membrane budding and fusion.";
  if (/statistic|mean|median|mode|variance|standard deviation|standard error|probability|correlation|scatter|frequency|data|graph|measurement|error|variation/.test(t)) return "Quantitative interpretation begins by identifying the type, scale and distribution of the data. Descriptive statistics summarise central tendency and dispersion, while graphs reveal patterns, outliers and relationships. Sampling variation and measurement uncertainty must be distinguished from biological effects. Statistical association alone does not establish causation.";
  if (/algebra|index|logarithm|notation|ratio|percentage|significant figure/.test(t)) return "Mathematical representation allows biochemical quantities to be compared, transformed and calculated consistently. Algebra expresses relationships among variables, indices and logarithms simplify multiplicative or exponential relationships, and scientific notation handles very large or small values. Correct rounding and significant figures communicate the precision justified by measurements.";
  if (/physics|unit|dimension|motion|force|work|power|pressure|temperature|heat|fluid|density|viscosity|surface tension|reflection|refraction|lens|microscopy|electricity|radiation/.test(t)) return "Physical principles explain how matter and energy behave in biological systems and laboratory instruments. Quantities must be expressed in consistent SI units, and relationships among force, energy, pressure, heat, fluid flow, optics and electricity can be applied to biological examples. The usefulness of a physical model depends on its assumptions and the scale of the system.";
  if (/characteristic|organisation|classification|evolution/.test(t)) return "Living systems exhibit cellular organisation, energy transformation, information storage, regulation, growth and reproduction, together with the capacity for populations to evolve. Biological classification organises diversity using shared characteristics and evolutionary relationships. No single feature should be used in isolation when comparing complex organisms.";
  return "This topic connects a defined scientific concept to the organisation and function of biological systems. Understanding requires precise terminology, identification of the relevant structures or variables, explanation of the underlying process and interpretation of evidence. The concept should be related to experimental observation and to its significance in biochemical or biological contexts.";
};

const mechanismFor = (topic) => {
  const t = topic.title.toLowerCase();
  if (/buffer|acid|base|ph/.test(t)) return ["A proton donor or acceptor changes the hydrogen-ion balance of the solution.", "Conjugate acid–base pairs participate in reversible proton transfer.", "The ratio of conjugate base to weak acid determines buffer pH within its effective range.", "Buffer capacity is finite and depends on total buffer concentration."];
  if (/enzyme|catalysis/.test(t)) return ["Substrate encounters and binds the enzyme's active site.", "Binding positions reactive groups and may induce conformational adjustment.", "Catalytic residues or cofactors stabilise the transition state.", "Products are released and the enzyme can enter another catalytic cycle."];
  if (/diffusion|osmosis|transport|permeability/.test(t)) return ["A concentration or electrochemical gradient provides the driving force.", "The membrane's lipid phase and transport proteins determine permeability.", "Net movement continues until the gradient is reduced or balanced by other forces.", "Cells regulate gradients through channels, carriers and energy-dependent pumps."];
  if (/respiration|photosynthesis|metabolism|atp|energy/.test(t)) return ["Substrates enter a sequence of enzyme-catalysed reactions.", "Electrons or chemical groups are transferred between intermediates and cofactors.", "Energy is conserved in ATP, ion gradients or reduced coenzymes.", "Regulatory steps coordinate pathway flux with cellular demand."];
  if (/equilibrium|reaction rate|kinetic/.test(t)) return ["Reactants collide with suitable orientation and sufficient energy.", "The reaction proceeds through a transition state or intermediate.", "Temperature, concentration and catalysts influence the rate.", "At equilibrium, forward and reverse rates are equal."];
  if (/cell|organelle|nucleus|mitochondria|reticulum|golgi|lysosome|ribosome/.test(t)) return ["Cellular components establish specialised compartments or functional surfaces.", "Molecules are targeted, transported or retained through recognition signals.", "Local enzymes and molecular machines carry out the relevant process.", "Products and signals are coordinated with other cellular compartments."];
  if (/statistic|data|mean|variance|probability|correlation|measurement/.test(t)) return ["A defined variable is measured using an appropriate sampling design.", "Raw observations are checked, coded and summarised.", "A statistical measure or model quantifies the pattern and uncertainty.", "Interpretation is checked against assumptions, sample size and biological context."];
  if (/atom|electron|bond|molecule|isotope|periodic/.test(t)) return ["Nuclear charge and electron arrangement determine atomic properties.", "Valence electrons participate in bonding and chemical interactions.", "The resulting molecular structure determines polarity and reactivity.", "These properties influence behaviour in aqueous biological environments."];
  return ["Identify the relevant biological or chemical system and its starting conditions.", "Describe the structures, particles or variables that interact.", "Explain the sequence of changes using established scientific principles.", "Relate the outcome to measurable properties or biological function."];
};

const formulaFor = (topic) => {
  const t = topic.title.toLowerCase();
  if (/ph|acid|base/.test(t)) return ["pH = −log₁₀[H⁺]", "Henderson–Hasselbalch: pH = pKa + log₁₀([A⁻]/[HA])", "Use activities rather than concentrations for rigorous non-ideal solutions."];
  if (/dilution/.test(t)) return ["C₁V₁ = C₂V₂", "The relationship assumes the amount of solute is conserved during dilution."];
  if (/molarity/.test(t)) return ["M = n/V", "n = m/Mᵣ; V is expressed in litres for molarity."];
  if (/mole|stoichiometry|reagent/.test(t)) return ["n = m/Mᵣ", "For aA + bB → products, compare n(A)/a with n(B)/b to identify the limiting reactant."];
  if (/mean|average/.test(t)) return ["x̄ = Σxᵢ/n"];
  if (/variance/.test(t)) return ["Sample variance: s² = Σ(xᵢ − x̄)²/(n − 1)"];
  if (/standard deviation/.test(t)) return ["s = √s²"];
  if (/standard error/.test(t)) return ["SE = s/√n"];
  if (/percentage/.test(t)) return ["Percentage = (part/whole) × 100%"];
  if (/density/.test(t)) return ["ρ = m/V"];
  if (/pressure/.test(t)) return ["P = F/A"];
  if (/work|power/.test(t)) return ["W = Fd cos θ", "P = W/t"];
  if (/heat|specific heat/.test(t)) return ["q = mcΔT"];
  if (/force/.test(t)) return ["F = ma"];
  if (/velocity|motion/.test(t)) return ["v = Δx/Δt", "a = Δv/Δt"];
  if (/concentration/.test(t)) return ["Concentration = amount of solute / defined volume or mass of solution."];
  return ["Use a balanced symbolic relationship, define every variable and state the units.", "Where no single equation applies, use dimensional analysis to check consistency."];
};

const buildLesson = (topic) => {
  const explanation = explainTopic(topic);
  const mechanisms = mechanismFor(topic);
  const equations = formulaFor(topic);
  const focus = topic.title;
  return createLesson({
    id: `${topic.courseCode.toLowerCase()}-bch-b05-${String(topic.serial).padStart(2,"0")}`,
    courseCode: topic.courseCode,
    courseTitle: topic.courseTitle,
    discipline: "Biochemistry",
    disciplineId: "biochemistry",
    academicLevel: topic.academicLevel,
    title: focus,
    isDetailed: true,
    learningObjectives: [
      `Define and accurately explain ${focus.toLowerCase()}.`,
      `Describe the main structures, variables or principles involved in ${focus.toLowerCase()}.`,
      `Explain the underlying mechanism and interpret its significance in biological systems.`,
      "Apply the concept to a basic biochemical, laboratory or biological example.",
      "Recognise common sources of error or oversimplification when interpreting the topic."
    ],
    keyConcepts: [
      `${focus}: the central concept and its accepted scientific meaning.`,
      "Structure–function relationship: molecular or physical properties influence biological outcomes.",
      "System context: the concept operates within interacting cellular, chemical or environmental conditions.",
      "Evidence and measurement: observations require suitable methods, controls and units.",
      "Biological relevance: the concept contributes to cellular function, laboratory analysis or health."
    ],
    detailedExplanation: [
      `Introduction: ${focus} is an important component of ${topic.courseTitle.toLowerCase()}. It should be understood using precise definitions and by distinguishing the central principle from related terms.`,
      explanation,
      `Interpretation: when studying ${focus.toLowerCase()}, identify the relevant entities, conditions and measurable outcomes. Compare the expected behaviour with observations, state assumptions and avoid extending a conclusion beyond the evidence.`,
      `Biochemical significance: the concept contributes to the understanding of molecular structure, cellular organisation, metabolism or quantitative laboratory work. Its application depends on the biological context and the conditions under which it is examined.`
    ],
    scientificMechanisms: mechanisms,
    equationsAndFormulas: equations,
    scientificExamples: [
      `A teaching example involving ${focus.toLowerCase()} can be analysed by identifying the starting conditions, applying the governing principle and predicting the measurable outcome.`,
      "In a biochemical laboratory, a related observation should be recorded with units, controls, replicate measurements and a clear statement of uncertainty.",
      "A biological example should connect the underlying principle to a real cellular, molecular or physiological function."
    ],
    realWorldApplications: [
      "Biochemical laboratory practice: supports correct experimental design, measurement and interpretation.",
      "Medicine and health sciences: provides a scientific basis for understanding normal physiology and selected disease-related changes.",
      "Research and biotechnology: informs the selection of methods, interpretation of results and development of biological applications."
    ],
    diagramsAndIllustrations: [
      {type:"flowchart",title:`Conceptual sequence for ${focus}`,steps:[`Define the system and the question concerning ${focus.toLowerCase()}.`,"Identify relevant components, conditions and variables.", "Apply the governing scientific principle or mechanism.", "Measure or predict the outcome and interpret it in context."]},
      {type:"comparison",title:`Key distinctions when studying ${focus}`,items:[{label:"Core principle",description:"The defining scientific rule or relationship."},{label:"Mechanism",description:"How the interacting components produce the observed outcome."},{label:"Evidence",description:"The observations and measurements used to support an explanation."},{label:"Application",description:"How the concept is used in a biological or laboratory setting."}]}
    ],
    commonMisconceptions: [
      `Treating ${focus.toLowerCase()} as an isolated fact rather than a concept governed by conditions and interactions.`,
      "Assuming that correlation or an observed pattern automatically establishes a causal mechanism.",
      "Ignoring units, experimental controls, measurement uncertainty or the assumptions behind a model.",
      "Applying a simplified teaching model as though it describes every biological system without exceptions."
    ],
    revisionQuestions: [
      `Define ${focus.toLowerCase()} and explain its importance.`,
      `Describe the main principles or components involved in ${focus.toLowerCase()}.`,
      "Explain one mechanism or sequence that helps account for the observed behaviour.",
      "Give one biochemical or biological example and interpret its significance.",
      "Identify one limitation, misconception or source of experimental error relevant to the topic."
    ],
    lessonSummary: [
      `${focus} is understood by combining its definition, underlying principles and biological context.`,
      "Mechanistic explanations connect interacting components to measurable outcomes.",
      "Reliable application requires suitable evidence, correct units and awareness of assumptions."
    ],
    references: referencesByCourse[topic.courseCode]
  });
};

export const biochemistryBatch05Lessons = topics.map(buildLesson);
export default biochemistryBatch05Lessons;
