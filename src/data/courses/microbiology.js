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
  id: `mic-${code.toLowerCase()}`,
  code,
  title,
  discipline: "Microbiology",
  disciplineId: "microbiology",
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

export const microbiologyCourses = [
  createCourse(
    "MIC101",
    "Introduction to Microbiology",
    "100L",
    3,
    "Introduces the history, scope, principles and applications of microbiology, including the diversity of microorganisms and their importance in health, agriculture, industry and the environment.",
    [
      "Define microbiology and explain its major branches.",
      "Describe the historical development of microbiology.",
      "Identify the major groups of microorganisms.",
      "Explain the beneficial and harmful activities of microorganisms.",
      "Describe the basic principles of microbial investigation.",
    ],
    [
      {
        title: "Foundations and History of Microbiology",
        lessons: [
          {
            title: "Meaning, Scope and Importance of Microbiology",
            content: "Microbiology is the scientific study of organisms and biological agents that are too small to be examined adequately with the unaided eye. It includes bacteria, archaea, fungi, protozoa, microscopic algae and viruses. Microbiology contributes to medicine, food production, agriculture, biotechnology and environmental management.",
          },
          {
            title: "Historical Development of Microbiology",
            content: "The development of microbiology involved advances in microscopy, experimental science and the germ theory of disease. Important milestones include Robert Hooke's observations of microscopic structures, Antonie van Leeuwenhoek's observations of microorganisms, Louis Pasteur's experiments on fermentation and spontaneous generation, and Robert Koch's work connecting particular microorganisms with particular diseases.",
          },
          {
            title: "Major Branches of Microbiology",
            content: "Major branches include bacteriology, virology, mycology, parasitology, immunology, medical microbiology, food microbiology, industrial microbiology, agricultural microbiology and environmental microbiology. Each branch investigates a different aspect of microorganisms and their interactions.",
          },
        ],
      },
      {
        title: "Microbial Diversity and Classification",
        lessons: [
          {
            title: "Major Groups of Microorganisms",
            content: "Microorganisms include prokaryotic organisms such as bacteria and archaea, eukaryotic microorganisms such as fungi, protozoa and microscopic algae, and acellular infectious agents such as viruses. These groups differ in cellular organisation, metabolism, reproduction and genetic organisation.",
          },
          {
            title: "Prokaryotic and Eukaryotic Microorganisms",
            content: "Prokaryotic cells lack a membrane-bound nucleus and membrane-bound organelles. Eukaryotic cells possess a nucleus and specialised organelles. Bacteria and archaea are prokaryotes, while fungi, protozoa and algae are eukaryotes.",
          },
          {
            title: "Microbial Classification and Nomenclature",
            content: "Classification groups microorganisms according to shared characteristics and evolutionary relationships. Scientific names generally use binomial nomenclature, consisting of a genus name followed by a species name. Genus names begin with a capital letter, while species names begin with a lowercase letter.",
          },
        ],
      },
      {
        title: "Microorganisms and Human Society",
        lessons: [
          {
            title: "Beneficial Activities of Microorganisms",
            content: "Microorganisms are used in food fermentation, antibiotic production, enzyme manufacture, sewage treatment, nutrient cycling and biotechnology. Examples include yeast in bread production, lactic acid bacteria in yoghurt production and decomposer bacteria in nutrient recycling.",
          },
          {
            title: "Microorganisms and Disease",
            content: "Some microorganisms cause infectious diseases by entering a host, multiplying and damaging tissues or disrupting normal physiological processes. Pathogenicity depends on microbial properties, host susceptibility and environmental conditions.",
          },
          {
            title: "Microbiology in Agriculture and Industry",
            content: "Microorganisms support soil fertility through decomposition and nitrogen fixation. Industrial microbiology uses selected microorganisms to produce antibiotics, organic acids, enzymes, fermented foods and other useful products.",
          },
        ],
      },
      {
        title: "Introduction to Microbiology Laboratory",
        lessons: [
          {
            title: "Laboratory Safety and Good Laboratory Practice",
            content: "Microbiology laboratories require appropriate personal protective equipment, hand hygiene, safe specimen handling, proper disinfection and responsible waste disposal. Eating, drinking and mouth pipetting are prohibited. Laboratory procedures must follow the institution's biosafety rules.",
          },
          {
            title: "Basic Microbiology Laboratory Equipment",
            content: "Common equipment includes microscopes, inoculating loops, Petri dishes, test tubes, pipettes, incubators, autoclaves and weighing balances. Each instrument has a specific function and must be operated and maintained correctly.",
          },
          {
            title: "Introduction to Microscopy",
            content: "Microscopy allows microorganisms and cellular structures to be examined at magnifications beyond unaided human vision. Light microscopes use visible light and lenses. Magnification increases apparent size, while resolution determines the ability to distinguish two closely spaced points.",
          },
        ],
      },
    ],
    [
      "Tortora, Funke and Case — Microbiology: An Introduction",
      "Madigan et al. — Brock Biology of Microorganisms",
      "Willey, Sherwood and Woolverton — Prescott's Microbiology",
    ]
  ),

  createCourse(
    "MIC102",
    "General Biology for Microbiologists",
    "100L",
    3,
    "Provides foundational biological knowledge required for understanding microorganisms, including cell biology, genetics, evolution, biological organisation and the relationships between living organisms.",
    [
      "Explain the characteristics of living organisms.",
      "Compare prokaryotic and eukaryotic cells.",
      "Describe the structure and functions of major cell organelles.",
      "Explain basic principles of heredity and evolution.",
      "Relate general biological principles to microorganisms.",
    ],
    [
      {
        title: "Principles of Biology",
        lessons: [
          {
            title: "Characteristics of Living Organisms",
            content: "Living organisms exhibit cellular organisation, metabolism, growth, reproduction, response to stimuli, homeostasis and adaptation. These characteristics provide a framework for distinguishing living systems from non-living matter.",
          },
          {
            title: "Levels of Biological Organisation",
            content: "Biological organisation ranges from molecules and organelles to cells, tissues, organs, organ systems, organisms, populations, communities and ecosystems. Microbiology investigates organisms and biological processes at cellular and molecular scales.",
          },
          {
            title: "Unity and Diversity of Life",
            content: "Living organisms share fundamental features such as genetic information, cellular organisation and energy transformations, but differ in their structures, lifestyles, evolutionary histories and ecological roles.",
          },
        ],
      },
      {
        title: "Cell Structure and Organisation",
        lessons: [
          {
            title: "The Cell Theory",
            content: "Cell theory states that living organisms are composed of cells, the cell is the basic structural and functional unit of life, and new cells arise from pre-existing cells. This theory provides a foundation for modern biology and microbiology.",
          },
          {
            title: "Prokaryotic and Eukaryotic Cells",
            content: "Prokaryotic cells generally have simpler internal organisation and lack a membrane-bound nucleus. Eukaryotic cells contain a nucleus and specialised organelles. These differences influence cellular activities, reproduction and responses to environmental conditions.",
          },
          {
            title: "Cell Organelles and Their Functions",
            content: "Eukaryotic cells contain organelles such as mitochondria, endoplasmic reticulum, Golgi apparatus, lysosomes and ribosomes. These structures perform specialised functions including energy production, protein synthesis, processing and intracellular transport.",
          },
        ],
      },
      {
        title: "Biological Molecules and Metabolism",
        lessons: [
          {
            title: "Carbohydrates, Lipids and Proteins",
            content: "Carbohydrates provide energy and structural materials. Lipids contribute to membranes and energy storage. Proteins perform catalytic, structural, transport, regulatory and defensive functions. These molecules are essential to microbial growth and survival.",
          },
          {
            title: "Nucleic Acids",
            content: "DNA stores hereditary information, while RNA participates in gene expression and protein synthesis. Nucleic acids consist of nucleotide units containing a sugar, phosphate group and nitrogenous base.",
          },
          {
            title: "Introduction to Metabolism",
            content: "Metabolism includes all chemical reactions occurring within living cells. Catabolic pathways break down molecules and release energy, while anabolic pathways use energy to build cellular components.",
          },
        ],
      },
      {
        title: "Genetics, Evolution and Ecology",
        lessons: [
          {
            title: "Basic Principles of Heredity",
            content: "Heredity is the transmission of biological information from one generation to another. Genes are functional units of hereditary information, and variations in genetic material contribute to differences among organisms.",
          },
          {
            title: "Introduction to Evolution",
            content: "Evolution describes changes in inherited characteristics of populations across generations. Mutation, natural selection, genetic drift and gene flow contribute to evolutionary change. Microbial populations can evolve rapidly under changing environmental conditions.",
          },
          {
            title: "Ecological Relationships",
            content: "Organisms interact with one another and their environments through competition, predation, mutualism, commensalism and parasitism. Microorganisms are essential participants in ecosystems and global nutrient cycles.",
          },
        ],
      },
    ],
    [
      "Campbell et al. — Biology",
      "Urry et al. — Campbell Biology",
      "Alberts et al. — Molecular Biology of the Cell",
    ]
  ),

  createCourse(
    "MIC103",
    "General Chemistry for Microbiology",
    "100L",
    3,
    "Introduces chemical principles that explain the composition, reactions and behaviour of substances in living systems, including atomic structure, chemical bonding, solutions, acids, bases and reaction energetics.",
    [
      "Describe atomic structure and chemical elements.",
      "Explain chemical bonding and molecular interactions.",
      "Perform basic chemical calculations.",
      "Explain acids, bases, pH and buffer systems.",
      "Relate chemical principles to microbial processes.",
    ],
    [
      {
        title: "Atomic Structure and Chemical Bonding",
        lessons: [
          {
            title: "Structure of the Atom",
            content: "Atoms consist of protons and neutrons in a nucleus, surrounded by electrons. The number of protons determines the atomic number and identifies the element. Electron arrangement influences chemical behaviour and bonding.",
          },
          {
            title: "Periodic Classification of Elements",
            content: "The periodic table organises elements according to atomic number and recurring chemical properties. Elements in the same group often show related chemical behaviour because of similarities in their outer electron configurations.",
          },
          {
            title: "Chemical Bonds and Molecular Structure",
            content: "Ionic bonding involves electrostatic attraction between oppositely charged ions. Covalent bonding involves shared electron pairs. Hydrogen bonds and other intermolecular forces influence the structures and properties of biological molecules.",
          },
        ],
      },
      {
        title: "Chemical Reactions and Calculations",
        lessons: [
          {
            title: "Chemical Equations and Stoichiometry",
            content: "Chemical equations represent chemical reactions using formulas and coefficients. Balanced equations obey conservation of mass. Stoichiometry uses mole relationships to calculate quantities of reactants and products.",
          },
          {
            title: "Concentration of Solutions",
            content: "Solution concentration describes the amount of solute present in a given quantity of solution. Common expressions include molarity, mass concentration and percentage concentration. Accurate concentration calculations are important in preparing laboratory reagents and culture media.",
          },
          {
            title: "Oxidation and Reduction",
            content: "Oxidation involves loss of electrons or an increase in oxidation state, while reduction involves gain of electrons or a decrease in oxidation state. Redox reactions are central to cellular respiration and microbial energy generation.",
          },
        ],
      },
      {
        title: "Acids, Bases and Chemical Equilibrium",
        lessons: [
          {
            title: "Acids and Bases",
            content: "Acids donate protons in the Brønsted–Lowry model, while bases accept protons. Acid-base reactions influence biological systems, laboratory solutions and microbial growth environments.",
          },
          {
            title: "The pH Scale",
            content: "pH is defined as the negative base-ten logarithm of hydrogen ion activity. In dilute aqueous solutions, it is commonly approximated using hydrogen ion concentration. Changes in pH can affect enzyme activity, membrane function and microbial growth.",
          },
          {
            title: "Buffers and Biological Systems",
            content: "Buffers resist sudden changes in pH by accepting or releasing protons. Biological buffer systems help maintain conditions required for normal cellular processes.",
          },
        ],
      },
      {
        title: "Chemical Energetics and Biological Applications",
        lessons: [
          {
            title: "Energy Changes in Chemical Reactions",
            content: "Chemical reactions may release energy or require energy input. Enthalpy describes heat changes at constant pressure, while Gibbs free energy helps determine the thermodynamic favourability of a process under specified conditions.",
          },
          {
            title: "Chemical Equilibrium",
            content: "Chemical equilibrium occurs when forward and reverse reaction rates are equal. The equilibrium position can change in response to concentration, pressure and temperature according to Le Chatelier's principle.",
          },
          {
            title: "Chemical Foundations of Life",
            content: "Water, ions, organic molecules and chemical interactions make biological processes possible. The chemical properties of water and biomolecules influence microbial structure, metabolism and environmental survival.",
          },
        ],
      },
    ],
    [
      "Brown et al. — Chemistry: The Central Science",
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Berg, Tymoczko and Stryer — Biochemistry",
    ]
  ),  createCourse(
    "MIC104",
    "Introduction to Biological Chemistry",
    "100L",
    3,
    "Examines the chemical composition of living organisms and introduces the structure, properties and biological functions of water, carbohydrates, lipids, proteins, nucleic acids, vitamins and minerals.",
    [
      "Identify the major chemical components of living cells.",
      "Explain the structures and functions of biological molecules.",
      "Describe the role of water in biological systems.",
      "Explain enzyme functions at an introductory level.",
      "Relate biomolecular properties to microbial activities.",
    ],
    [
      {
        title: "Chemical Composition of Living Cells",
        lessons: [
          {
            title: "Elements of Biological Importance",
            content: "Living organisms contain elements such as carbon, hydrogen, oxygen, nitrogen, phosphorus and sulfur. These elements form the structural and functional components of cells and biological molecules.",
          },
          {
            title: "Water and Biological Systems",
            content: "Water is a polar molecule capable of forming hydrogen bonds. Its solvent properties, thermal characteristics and participation in chemical reactions make it essential for cellular processes and microbial habitats.",
          },
          {
            title: "Inorganic Ions and Minerals",
            content: "Mineral ions such as sodium, potassium, calcium, magnesium, phosphate and iron support osmotic balance, enzyme activity, structural stability and electron-transfer processes.",
          },
        ],
      },
      {
        title: "Carbohydrates and Lipids",
        lessons: [
          {
            title: "Structure and Classification of Carbohydrates",
            content: "Carbohydrates include monosaccharides, disaccharides and polysaccharides. Glucose is an important energy source, while polysaccharides such as glycogen and starch function in energy storage.",
          },
          {
            title: "Biological Functions of Carbohydrates",
            content: "Carbohydrates provide energy, contribute to cell structures and participate in molecular recognition. Microorganisms use different carbohydrates as substrates for growth and energy production.",
          },
          {
            title: "Lipids and Biological Membranes",
            content: "Lipids include triglycerides, phospholipids, steroids and other hydrophobic molecules. Phospholipids form the basic framework of biological membranes, while other lipids function in energy storage and signalling.",
          },
        ],
      },
      {
        title: "Proteins and Enzymes",
        lessons: [
          {
            title: "Amino Acids and Protein Structure",
            content: "Proteins are polymers of amino acids linked by peptide bonds. Their structure can be described at primary, secondary, tertiary and quaternary levels. Protein structure determines many biological functions.",
          },
          {
            title: "Biological Functions of Proteins",
            content: "Proteins act as enzymes, structural components, transporters, receptors, regulators and defence molecules. Microbial cells depend on proteins for metabolism, movement, replication and environmental responses.",
          },
          {
            title: "Introduction to Enzymes",
            content: "Enzymes are biological catalysts that increase reaction rates by lowering activation energy. Enzyme activity is influenced by temperature, pH, substrate concentration and inhibitors.",
          },
        ],
      },
      {
        title: "Nucleic Acids, Vitamins and Coenzymes",
        lessons: [
          {
            title: "DNA and RNA",
            content: "DNA stores hereditary information, while RNA performs roles in gene expression, protein synthesis and regulation. Their nucleotide structures and complementary base pairing are central to molecular biology.",
          },
          {
            title: "Vitamins and Coenzymes",
            content: "Vitamins are organic compounds required in small quantities for normal metabolism. Several vitamins or their derivatives form coenzymes that assist enzymes in biochemical reactions.",
          },
          {
            title: "Biological Molecules in Microbial Life",
            content: "Microorganisms synthesise, modify and utilise biological molecules to obtain energy, build cellular structures, reproduce and respond to environmental changes.",
          },
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Berg, Tymoczko and Stryer — Biochemistry",
      "Murray et al. — Harper's Illustrated Biochemistry",
    ]
  ),

  createCourse(
    "MIC105",
    "Basic Mathematics and Statistics for Microbiology",
    "100L",
    2,
    "Develops the mathematical and statistical skills needed to interpret microbiological measurements, perform laboratory calculations, analyse experimental data and communicate scientific findings.",
    [
      "Perform basic algebraic and logarithmic calculations.",
      "Convert between scientific units.",
      "Calculate means, medians and measures of variation.",
      "Interpret tables, graphs and basic statistical summaries.",
      "Apply mathematical reasoning to microbiological examples.",
    ],
    [
      {
        title: "Mathematical Foundations",
        lessons: [
          {
            title: "Numbers, Ratios and Proportions",
            content: "Ratios compare quantities, while proportions express equivalent relationships. These concepts are used in dilution calculations, reagent preparation, microbial counts and comparison of experimental results.",
          },
          {
            title: "Scientific Notation and Significant Figures",
            content: "Scientific notation expresses very large or small numbers using powers of ten. Significant figures communicate the precision of measurements and help prevent false precision in laboratory calculations.",
          },
          {
            title: "Units and Dimensional Analysis",
            content: "Dimensional analysis uses units to check and organise calculations. Microbiology frequently uses units such as micrometres, millilitres, grams per litre and colony-forming units per millilitre.",
          },
        ],
      },
      {
        title: "Algebra and Logarithms",
        lessons: [
          {
            title: "Basic Algebraic Expressions",
            content: "Algebra represents relationships using variables, constants and mathematical operations. Rearranging equations is useful for solving concentration, growth and dilution problems.",
          },
          {
            title: "Exponents and Logarithms",
            content: "Exponents describe repeated multiplication, while logarithms are the inverse operation. Logarithmic scales are important in microbial population analysis, pH calculations and interpreting growth data.",
          },
          {
            title: "Practical Laboratory Calculations",
            content: "Laboratory calculations include determining final concentrations, preparing solutions, calculating dilution factors and converting measured quantities into standard units.",
          },
        ],
      },
      {
        title: "Descriptive Statistics",
        lessons: [
          {
            title: "Organisation and Presentation of Data",
            content: "Data can be organised in frequency tables and presented using bar charts, histograms, line graphs and scatter plots. Appropriate presentation helps reveal patterns and unusual observations.",
          },
          {
            title: "Measures of Central Tendency",
            content: "The mean is the arithmetic average, the median is the middle observation in an ordered dataset, and the mode is the most frequently occurring value. Each describes a different aspect of a dataset.",
          },
          {
            title: "Measures of Dispersion",
            content: "Range, variance and standard deviation describe the spread of observations. Dispersion measures help assess variability in microbial counts and laboratory measurements.",
          },
        ],
      },
      {
        title: "Introduction to Experimental Statistics",
        lessons: [
          {
            title: "Sampling and Experimental Variables",
            content: "Sampling involves selecting observations from a population. Variables may be qualitative or quantitative, and careful experimental design helps reduce bias and improve reliability.",
          },
          {
            title: "Introduction to Probability",
            content: "Probability describes the likelihood of an event. Basic probability concepts support interpretation of uncertainty and variation in biological observations.",
          },
          {
            title: "Interpreting Scientific Results",
            content: "Scientific interpretation considers the size, variability and limitations of observations. Statistical summaries should be interpreted alongside biological context rather than treated as proof by themselves.",
          },
        ],
      },
    ],
    [
      "Zar — Biostatistical Analysis",
      "Daniel — Biostatistics: A Foundation for Analysis in the Health Sciences",
      "Motulsky — Intuitive Biostatistics",
    ]
  ),

  createCourse(
    "MIC106",
    "Introduction to Scientific Methods and Laboratory Skills",
    "100L",
    2,
    "Introduces scientific reasoning, experimental design, measurement, documentation, laboratory ethics and essential practical skills required for safe and reliable microbiological investigations.",
    [
      "Explain the stages of the scientific method.",
      "Distinguish observations, hypotheses and scientific conclusions.",
      "Describe basic experimental designs and controls.",
      "Demonstrate responsible laboratory documentation.",
      "Explain laboratory safety, ethics and quality practices.",
    ],
    [
      {
        title: "Scientific Thinking and Investigation",
        lessons: [
          {
            title: "Nature of Scientific Knowledge",
            content: "Science is a systematic approach to understanding the natural world through observation, evidence, testing and critical evaluation. Scientific explanations remain open to revision when stronger evidence becomes available.",
          },
          {
            title: "Observation, Questions and Hypotheses",
            content: "Scientific investigations often begin with observations and questions. A hypothesis is a testable proposed explanation that can be examined through appropriate evidence and experimentation.",
          },
          {
            title: "Variables and Experimental Controls",
            content: "An independent variable is deliberately changed, while a dependent variable is measured. Controlled variables are kept as consistent as possible. Positive and negative controls help assess whether an experiment is functioning appropriately.",
          },
        ],
      },
      {
        title: "Experimental Design and Measurement",
        lessons: [
          {
            title: "Planning a Scientific Experiment",
            content: "A sound experiment begins with a clear research question, a testable hypothesis, defined variables, appropriate controls, a suitable method and a plan for recording and analysing observations.",
          },
          {
            title: "Accuracy, Precision and Reliability",
            content: "Accuracy describes closeness to an accepted value, while precision describes consistency among repeated measurements. Reliability concerns whether a method produces dependable results under appropriate conditions.",
          },
          {
            title: "Errors and Uncertainty",
            content: "Measurement errors may be systematic or random. Recognising uncertainty, calibrating equipment and repeating measurements improve the quality and interpretation of scientific results.",
          },
        ],
      },
      {
        title: "Laboratory Practice and Documentation",
        lessons: [
          {
            title: "Laboratory Records and Scientific Notebooks",
            content: "A laboratory notebook should record dates, objectives, materials, procedures, observations, measurements, calculations, results and deviations from planned methods. Records should be clear, accurate and made promptly.",
          },
          {
            title: "Scientific Communication",
            content: "Scientific reports communicate research questions, methods, results and interpretations. Tables, figures and references should be used accurately and consistently.",
          },
          {
            title: "Research Integrity and Ethics",
            content: "Scientific integrity requires honest reporting, accurate data handling, appropriate acknowledgement of sources and avoidance of fabrication, falsification and plagiarism.",
          },
        ],
      },
      {
        title: "Microbiology Laboratory Safety",
        lessons: [
          {
            title: "Risk Assessment and Biosafety",
            content: "Risk assessment identifies potential hazards, evaluates exposure and considers appropriate control measures. Microbiology work must follow institutional biosafety procedures and use facilities suitable for the organisms and activities involved.",
          },
          {
            title: "Personal Protective Equipment and Hygiene",
            content: "Laboratory coats, gloves and eye protection are used according to assessed risks. Hand hygiene, appropriate work practices and careful handling reduce accidental exposure and contamination.",
          },
          {
            title: "Disinfection, Waste and Incident Reporting",
            content: "Disinfection reduces or eliminates many harmful microorganisms on surfaces, while sterilisation aims to eliminate all forms of microbial life. Laboratory waste must be segregated and treated according to approved procedures. Incidents must be reported promptly.",
          },
        ],
      },
    ],
    [
      "Cappuccino and Welsh — Microbiology: A Laboratory Manual",
      "Leboffe and Pierce — Microbiology: Laboratory Theory and Application",
      "World Health Organization — Laboratory Biosafety Manual",
    ]
  ),  createCourse(
    "MIC201",
    "Microbial Diversity and Systematics",
    "200L",
    3,
    "Examines microbial diversity, taxonomy, systematics, classification and evolutionary relationships among bacteria, archaea, fungi, protozoa, algae and viruses.",
    [
      "Explain microbial taxonomy and systematics.",
      "Compare major microbial groups.",
      "Describe principles of microbial classification.",
      "Explain microbial identification methods.",
      "Interpret basic microbial evolutionary relationships.",
    ],
    [
      {
        title: "Principles of Microbial Taxonomy",
        lessons: [
          {
            title: "Taxonomy, Classification and Nomenclature",
            content: "Microbial taxonomy involves classification, nomenclature and identification. Classification organises organisms into groups, nomenclature provides standard scientific names, and identification determines the identity of an unknown organism using appropriate evidence.",
          },
          {
            title: "Phenotypic and Genotypic Classification",
            content: "Phenotypic classification uses observable characteristics such as morphology, staining reactions, physiology and biochemical properties. Genotypic classification examines genetic information and can reveal relationships that are not obvious from physical characteristics alone.",
          },
          {
            title: "Modern Microbial Systematics",
            content: "Modern systematics combines morphological, physiological, biochemical and molecular evidence to understand microbial diversity and evolutionary relationships. Phylogenetic analysis is particularly important in modern microbial classification.",
          },
        ],
      },
      {
        title: "Diversity of Prokaryotes",
        lessons: [
          {
            title: "Bacterial Diversity",
            content: "Bacteria display extensive diversity in shape, metabolism, cell wall composition, environmental requirements and ecological roles. They occupy terrestrial, aquatic, host-associated and extreme environments.",
          },
          {
            title: "Archaea and Their Characteristics",
            content: "Archaea are prokaryotic organisms distinct from bacteria in several molecular and biochemical features. They include methanogens, extreme halophiles and thermophiles, although many archaea also inhabit ordinary environments.",
          },
          {
            title: "Major Bacterial Groups",
            content: "Bacterial groups may be studied through their cell wall characteristics, physiology, evolutionary relationships and ecological functions. Examples include Proteobacteria, Firmicutes, Actinobacteria and Cyanobacteria under commonly used traditional groupings.",
          },
        ],
      },
      {
        title: "Diversity of Eukaryotic Microorganisms",
        lessons: [
          {
            title: "Fungal Diversity",
            content: "Fungi include yeasts, moulds and mushrooms. They are eukaryotic organisms that obtain nutrients through absorption and possess cell walls typically containing chitin and other polysaccharides.",
          },
          {
            title: "Protozoan Diversity",
            content: "Protozoa are diverse eukaryotic microorganisms, many of which are motile and heterotrophic. Some are free-living, while others are parasites of humans, animals or plants.",
          },
          {
            title: "Microscopic Algae",
            content: "Microscopic algae are photosynthetic eukaryotes found in aquatic and moist environments. They contribute to primary production and oxygen generation and form important components of aquatic food webs.",
          },
        ],
      },
      {
        title: "Microbial Identification and Phylogeny",
        lessons: [
          {
            title: "Morphological and Biochemical Identification",
            content: "Microorganisms can be identified through cell shape, arrangement, staining characteristics, colony morphology and biochemical reactions. Reliable identification often requires several complementary tests.",
          },
          {
            title: "Molecular Identification",
            content: "Molecular identification uses nucleic acid sequences and other genetic markers to distinguish organisms. The 16S ribosomal RNA gene is widely used in bacterial and archaeal identification, while other markers are suitable for different microbial groups.",
          },
          {
            title: "Introduction to Phylogenetic Trees",
            content: "Phylogenetic trees represent proposed evolutionary relationships. Branching patterns indicate hypotheses about common ancestry, while sequence comparison helps estimate relationships among organisms.",
          },
        ],
      },
    ],
    [
      "Bergey's Manual of Systematics of Archaea and Bacteria",
      "Madigan et al. — Brock Biology of Microorganisms",
      "Willey, Sherwood and Woolverton — Prescott's Microbiology",
    ]
  ),

  createCourse(
    "MIC202",
    "Microbial Cell Biology and Ultrastructure",
    "200L",
    3,
    "Explores the structural organisation, molecular architecture and functions of microbial cells, including cell envelopes, membranes, cytoplasm, genetic material, ribosomes, surface structures and cellular organisation.",
    [
      "Describe bacterial and archaeal cell structures.",
      "Explain the functions of microbial cell components.",
      "Compare bacterial, archaeal and eukaryotic cell envelopes.",
      "Explain membrane transport and cellular organisation.",
      "Relate cell structure to microbial physiology.",
    ],
    [
      {
        title: "Prokaryotic Cell Organisation",
        lessons: [
          {
            title: "General Structure of a Prokaryotic Cell",
            content: "A typical prokaryotic cell contains a plasma membrane, cytoplasm, ribosomes and a nucleoid containing genetic material. Many also possess a cell wall, capsule, flagella, pili or other specialised structures.",
          },
          {
            title: "Bacterial Cell Shapes and Arrangements",
            content: "Common bacterial shapes include cocci, bacilli, vibrios and spiral forms. Cells may occur singly, in pairs, chains, clusters or other arrangements depending on their division pattern and cellular associations.",
          },
          {
            title: "Cytoplasm, Nucleoid and Ribosomes",
            content: "The cytoplasm contains enzymes, metabolites, ribosomes and other cellular components. The nucleoid contains the bacterial chromosome, while 70S ribosomes carry out protein synthesis.",
          },
        ],
      },
      {
        title: "Cell Envelope and Surface Structures",
        lessons: [
          {
            title: "Bacterial Cell Wall",
            content: "Most bacteria possess a cell wall containing peptidoglycan, which helps maintain cell shape and resist osmotic pressure. Differences in cell wall architecture contribute to the distinction between Gram-positive and Gram-negative bacteria.",
          },
          {
            title: "Gram-Positive and Gram-Negative Envelopes",
            content: "Gram-positive bacteria generally possess a thick peptidoglycan layer and teichoic acids. Gram-negative bacteria possess a thinner peptidoglycan layer within a periplasmic space and an outer membrane containing lipopolysaccharide.",
          },
          {
            title: "Capsules, Slime Layers and Biofilms",
            content: "Capsules and slime layers are extracellular materials that can protect microbial cells and support attachment. Biofilms are organised microbial communities embedded in extracellular material and attached to surfaces or interfaces.",
          },
        ],
      },
      {
        title: "Cell Membranes and Transport",
        lessons: [
          {
            title: "Structure of Microbial Membranes",
            content: "Microbial membranes contain lipids and proteins arranged to form selective barriers. Membranes regulate movement of substances and participate in energy generation, signalling and transport.",
          },
          {
            title: "Passive and Active Transport",
            content: "Passive transport moves substances down their concentration or electrochemical gradients without direct energy expenditure. Active transport moves substances against gradients using energy from ATP, ion gradients or other coupled processes.",
          },
          {
            title: "Membrane Transport Systems",
            content: "Transport systems include channels, carriers, pumps and group translocation mechanisms. These systems allow microorganisms to obtain nutrients, remove waste and maintain internal conditions.",
          },
        ],
      },
      {
        title: "Specialised Microbial Structures",
        lessons: [
          {
            title: "Flagella and Motility",
            content: "Flagella are structures used by many microorganisms for movement. Bacterial flagella commonly rotate and can support chemotaxis, allowing cells to respond to chemical gradients.",
          },
          {
            title: "Pili, Fimbriae and Attachment",
            content: "Fimbriae and pili are surface structures involved in attachment, interactions with host tissues and, in some bacteria, DNA transfer during conjugation.",
          },
          {
            title: "Endospores and Survival Structures",
            content: "Some bacteria produce highly resistant endospores that help them survive unfavourable environmental conditions. Endospores are dormant survival structures rather than reproductive structures.",
          },
        ],
      },
    ],
    [
      "Madigan et al. — Brock Biology of Microorganisms",
      "Alberts et al. — Molecular Biology of the Cell",
      "Willey, Sherwood and Woolverton — Prescott's Microbiology",
    ]
  ),

  createCourse(
    "MIC203",
    "Microbial Physiology and Metabolism",
    "200L",
    3,
    "Studies the physiological processes and metabolic pathways that support microbial growth, energy generation, nutrient utilisation, cellular maintenance and environmental adaptation.",
    [
      "Explain microbial growth and nutritional requirements.",
      "Describe major microbial energy pathways.",
      "Compare aerobic and anaerobic metabolism.",
      "Explain the roles of enzymes in microbial metabolism.",
      "Interpret the effects of environmental factors on microbial physiology.",
    ],
    [
      {
        title: "Microbial Nutrition and Growth",
        lessons: [
          {
            title: "Nutritional Requirements of Microorganisms",
            content: "Microorganisms require sources of carbon, nitrogen, sulfur, phosphorus, minerals and trace elements. Some also require vitamins, amino acids or other growth factors that they cannot synthesise sufficiently.",
          },
          {
            title: "Nutritional Classification of Microorganisms",
            content: "Microorganisms can be classified according to their sources of energy, electrons and carbon. Phototrophs obtain energy from light, chemotrophs from chemical compounds, autotrophs use carbon dioxide as a principal carbon source, and heterotrophs obtain carbon from organic compounds.",
          },
          {
            title: "Microbial Growth and Growth Measurement",
            content: "Microbial growth usually refers to an increase in cell number or biomass. Growth can be assessed through viable counts, direct cell counts, turbidity measurements and other appropriate methods, each with specific limitations.",
          },
        ],
      },
      {
        title: "Microbial Growth Kinetics",
        lessons: [
          {
            title: "The Bacterial Growth Curve",
            content: "A typical batch culture growth curve contains lag, exponential, stationary and death phases. These phases reflect changes in cell adaptation, division, nutrient availability and accumulation of waste products.",
          },
          {
            title: "Generation Time and Growth Rate",
            content: "Generation time is the time required for a microbial population to double under specified conditions. During exponential growth, population size increases geometrically and can be represented mathematically using the number of generations.",
          },
          {
            title: "Factors Affecting Microbial Growth",
            content: "Growth is influenced by temperature, pH, water availability, oxygen concentration, nutrient supply, salinity and inhibitory substances. Different organisms possess different tolerance ranges and optima.",
          },
        ],
      },
      {
        title: "Energy Generation and Catabolism",
        lessons: [
          {
            title: "Enzymes and Metabolic Pathways",
            content: "Metabolic pathways consist of linked biochemical reactions catalysed by enzymes. Enzyme regulation helps cells coordinate energy production, biosynthesis and responses to changing environmental conditions.",
          },
          {
            title: "Glycolysis and Fermentation",
            content: "Glycolysis converts glucose into pyruvate while generating ATP and reduced electron carriers. Fermentation regenerates oxidised electron carriers using organic molecules as electron acceptors and produces characteristic end products.",
          },
          {
            title: "Aerobic and Anaerobic Respiration",
            content: "Aerobic respiration uses oxygen as the terminal electron acceptor. Anaerobic respiration uses other external electron acceptors, such as nitrate or sulfate, depending on the organism and available conditions.",
          },
        ],
      },
      {
        title: "Biosynthesis and Metabolic Regulation",
        lessons: [
          {
            title: "Anabolism and Cellular Biosynthesis",
            content: "Anabolism uses energy and precursor molecules to synthesise cellular components such as proteins, nucleic acids, lipids and cell wall materials. These processes support growth, repair and reproduction.",
          },
          {
            title: "Metabolic Regulation",
            content: "Microorganisms regulate metabolic pathways through enzyme activity, gene expression, feedback inhibition and other mechanisms. Regulation prevents unnecessary resource expenditure and supports adaptation.",
          },
          {
            title: "Metabolic Adaptation to the Environment",
            content: "Microorganisms adjust metabolic activities in response to nutrient availability, oxygen levels, temperature and other environmental conditions. Metabolic flexibility contributes to microbial survival in diverse habitats.",
          },
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Madigan et al. — Brock Biology of Microorganisms",
      "Gottschalk — Bacterial Metabolism",
    ]
  ),  createCourse(
    "MIC204",
    "Microbial Genetics",
    "200L",
    3,
    "Introduces the molecular basis of heredity in microorganisms, including DNA structure, genome organisation, DNA replication, gene expression, mutation, genetic recombination and mechanisms of genetic exchange.",
    [
      "Describe the structure and organisation of microbial genomes.",
      "Explain DNA replication and repair.",
      "Describe transcription and translation.",
      "Explain mutation and genetic variation.",
      "Compare mechanisms of horizontal gene transfer.",
    ],
    [
      {
        title: "Molecular Foundations of Microbial Genetics",
        lessons: [
          {
            title: "DNA as Genetic Material",
            content: "DNA is the hereditary material in most cellular organisms. It stores biological information in the sequence of its nucleotide bases. Complementary base pairing between adenine and thymine, and between guanine and cytosine, contributes to DNA stability and accurate replication.",
          },
          {
            title: "DNA Structure and Organisation",
            content: "DNA consists of two antiparallel polynucleotide strands arranged in a double helix. In bacteria, the chromosome is commonly circular and located in the nucleoid region. Many bacteria also contain plasmids, which are independently replicating DNA molecules.",
          },
          {
            title: "RNA Structure and Functions",
            content: "RNA usually consists of a single polynucleotide strand and contains ribose and uracil. Messenger RNA carries coding information, transfer RNA delivers amino acids during translation, and ribosomal RNA forms an important structural and catalytic component of ribosomes.",
          },
        ],
      },
      {
        title: "DNA Replication and Repair",
        lessons: [
          {
            title: "Principles of DNA Replication",
            content: "DNA replication is generally semiconservative: each daughter DNA molecule contains one parental strand and one newly synthesised strand. Replication requires a template, primers, nucleotides and specialised enzymes.",
          },
          {
            title: "Enzymes Involved in DNA Replication",
            content: "DNA helicases separate strands, primases synthesise RNA primers, DNA polymerases extend new DNA strands, and ligases join DNA fragments. Topoisomerases help manage DNA twisting and tension during replication.",
          },
          {
            title: "DNA Damage and Repair",
            content: "DNA may be damaged by radiation, chemicals and errors during replication. Repair systems recognise and correct many forms of damage, helping preserve genetic stability. Failure of repair can increase mutation rates.",
          },
        ],
      },
      {
        title: "Gene Expression",
        lessons: [
          {
            title: "Transcription",
            content: "Transcription is the synthesis of RNA using DNA as a template. RNA polymerase recognises promoter sequences, initiates RNA synthesis, elongates the transcript and eventually terminates transcription.",
          },
          {
            title: "The Genetic Code and Translation",
            content: "The genetic code relates nucleotide triplets called codons to amino acids or translation signals. During translation, ribosomes read messenger RNA while transfer RNAs deliver amino acids to form a polypeptide.",
          },
          {
            title: "Regulation of Gene Expression",
            content: "Microorganisms regulate gene expression in response to environmental conditions and cellular needs. Regulatory proteins, RNA molecules and changes in transcription influence which proteins are produced and in what quantities.",
          },
        ],
      },
      {
        title: "Mutation and Genetic Exchange",
        lessons: [
          {
            title: "Types and Causes of Mutation",
            content: "Mutations are heritable changes in genetic material. They include substitutions, insertions, deletions and larger chromosomal changes. Mutations may occur spontaneously or following exposure to mutagenic agents.",
          },
          {
            title: "Transformation, Transduction and Conjugation",
            content: "Transformation involves uptake of external DNA, transduction involves DNA transfer mediated by bacteriophages, and conjugation involves direct cell-to-cell transfer of genetic material. These mechanisms contribute to genetic diversity.",
          },
          {
            title: "Genetic Variation and Antibiotic Resistance",
            content: "Genetic variation can arise through mutation and horizontal gene transfer. Under antimicrobial selection, organisms carrying advantageous resistance determinants may become more common in a population.",
          },
        ],
      },
    ],
    [
      "Snyder and Champness — Molecular Genetics of Bacteria",
      "Snyder et al. — Molecular Genetics of Bacteria",
      "Madigan et al. — Brock Biology of Microorganisms",
    ]
  ),

  createCourse(
    "MIC205",
    "Microbial Ecology and Environmental Microbiology",
    "200L",
    3,
    "Examines the distribution, abundance, interactions and ecological functions of microorganisms in terrestrial, aquatic, atmospheric and host-associated environments, including their roles in nutrient cycling and environmental sustainability.",
    [
      "Explain microbial ecology and environmental microbiology.",
      "Describe microbial communities and ecological interactions.",
      "Explain microbial roles in biogeochemical cycles.",
      "Discuss microorganisms in soil and aquatic environments.",
      "Evaluate microbial applications in environmental management.",
    ],
    [
      {
        title: "Foundations of Microbial Ecology",
        lessons: [
          {
            title: "Scope and Principles of Microbial Ecology",
            content: "Microbial ecology studies microorganisms in relation to their environments and to other organisms. It investigates microbial distribution, abundance, diversity, activity and contributions to ecosystem processes.",
          },
          {
            title: "Microbial Habitats and Niches",
            content: "Microorganisms inhabit soil, freshwater, marine environments, sediments, air, extreme environments and living hosts. An ecological niche describes the environmental conditions and resources associated with an organism's survival and activity.",
          },
          {
            title: "Microbial Communities and Biodiversity",
            content: "Microbial communities consist of populations of different microorganisms interacting within a shared environment. Their diversity influences ecosystem stability, nutrient transformations and responses to environmental changes.",
          },
        ],
      },
      {
        title: "Microbial Interactions",
        lessons: [
          {
            title: "Mutualism and Commensalism",
            content: "Mutualism describes interactions in which both partners benefit, while commensalism describes interactions in which one partner benefits without a substantial effect on the other. Such relationships occur in soil, aquatic environments and host-associated microbiomes.",
          },
          {
            title: "Competition, Predation and Parasitism",
            content: "Microorganisms compete for nutrients and space. Some are consumed by microbial predators, while others exploit host organisms through parasitic relationships. These interactions influence community structure and population dynamics.",
          },
          {
            title: "Biofilms and Microbial Communities",
            content: "Biofilms are structured communities of microorganisms attached to surfaces and embedded in extracellular polymeric substances. They occur in natural and engineered environments and influence microbial survival, nutrient exchange and surface interactions.",
          },
        ],
      },
      {
        title: "Microorganisms in Biogeochemical Cycles",
        lessons: [
          {
            title: "Microbial Carbon Cycle",
            content: "Microorganisms participate in carbon fixation, decomposition, respiration and methane production or consumption. Their activities influence carbon movement between organisms, soil, water and the atmosphere.",
          },
          {
            title: "Nitrogen Cycle and Nitrogen-Fixing Microorganisms",
            content: "Microorganisms drive nitrogen fixation, ammonification, nitrification and denitrification. Nitrogen-fixing organisms convert atmospheric nitrogen into biologically usable forms, supporting soil fertility and ecosystem productivity.",
          },
          {
            title: "Sulfur and Phosphorus Transformations",
            content: "Microorganisms participate in sulfur oxidation and reduction and in phosphorus mineralisation and solubilisation. These transformations influence nutrient availability and ecosystem functioning.",
          },
        ],
      },
      {
        title: "Applied Environmental Microbiology",
        lessons: [
          {
            title: "Microorganisms in Wastewater Treatment",
            content: "Wastewater treatment uses microbial communities to degrade organic matter and transform nutrients. Biological treatment systems depend on controlled microbial activity and appropriate environmental conditions.",
          },
          {
            title: "Bioremediation and Pollution Control",
            content: "Bioremediation uses microorganisms or their biological activities to reduce, transform or remove contaminants. Its success depends on contaminant properties, microbial capability and environmental conditions.",
          },
          {
            title: "Microbial Indicators of Environmental Quality",
            content: "Selected microorganisms can indicate faecal contamination and other forms of environmental pollution. Microbial monitoring supports water quality assessment, public health protection and environmental management.",
          },
        ],
      },
    ],
    [
      "Maier, Pepper and Gerba — Environmental Microbiology",
      "Atlas and Bartha — Microbial Ecology: Fundamentals and Applications",
      "Madigan et al. — Brock Biology of Microorganisms",
    ]
  ),

  createCourse(
    "MIC206",
    "Basic Immunology and Host-Microbe Interactions",
    "200L",
    3,
    "Introduces the immune system and its interactions with microorganisms, including innate and adaptive immunity, immune cells, antibodies, antigens, inflammation, host defence and microbial strategies for persistence.",
    [
      "Describe the organisation of the immune system.",
      "Compare innate and adaptive immune responses.",
      "Explain the roles of antibodies and immune cells.",
      "Describe inflammation and immune recognition.",
      "Explain basic mechanisms of host-microbe interactions.",
    ],
    [
      {
        title: "Foundations of Immunology",
        lessons: [
          {
            title: "Meaning and Importance of Immunology",
            content: "Immunology is the study of the immune system and its responses to foreign substances, pathogens and abnormal cells. Immune defence protects the body while maintaining tolerance to its own tissues and many harmless environmental substances.",
          },
          {
            title: "Organs and Tissues of the Immune System",
            content: "Primary lymphoid organs include the bone marrow and thymus, where immune cells develop and mature. Secondary lymphoid organs include lymph nodes, spleen and mucosa-associated lymphoid tissues, where immune responses are initiated and coordinated.",
          },
          {
            title: "Cells of the Immune System",
            content: "Immune cells include neutrophils, macrophages, dendritic cells, natural killer cells, B lymphocytes and T lymphocytes. Each cell type contributes different functions to recognition, defence, regulation and immune memory.",
          },
        ],
      },
      {
        title: "Innate Immunity",
        lessons: [
          {
            title: "Physical and Chemical Barriers",
            content: "The skin, mucous membranes, antimicrobial substances and normal microbiota provide important barriers against infection. These defences limit pathogen entry and support protection at body surfaces.",
          },
          {
            title: "Phagocytosis and Natural Killer Cells",
            content: "Phagocytic cells such as neutrophils and macrophages engulf and destroy microorganisms. Natural killer cells recognise and eliminate certain infected or abnormal host cells without requiring the same antigen-specific recognition used by conventional T lymphocytes.",
          },
          {
            title: "Inflammation and Complement",
            content: "Inflammation is a coordinated response to tissue injury or infection. It involves chemical mediators, increased vascular permeability and recruitment of immune cells. The complement system supports microbial destruction, inflammation and immune recognition.",
          },
        ],
      },
      {
        title: "Adaptive Immunity",
        lessons: [
          {
            title: "Antigens and Antibodies",
            content: "An antigen is a substance recognised by components of the immune system. Antibodies are proteins produced by plasma cells that bind specific antigenic structures and help neutralise or eliminate targets.",
          },
          {
            title: "B-Lymphocyte and Antibody Responses",
            content: "B lymphocytes can differentiate into antibody-secreting plasma cells and memory B cells. Antibodies can neutralise toxins and viruses, promote phagocytosis and activate complement.",
          },
          {
            title: "T-Lymphocyte Responses",
            content: "Helper T cells coordinate immune responses through cell interactions and signalling molecules. Cytotoxic T cells can destroy infected host cells displaying appropriate antigenic peptides.",
          },
        ],
      },
      {
        title: "Host-Microbe Relationships",
        lessons: [
          {
            title: "Normal Microbiota and Host Health",
            content: "Normal microbiota occupy body sites such as the skin, gastrointestinal tract and oral cavity. They can support digestion, contribute to immune development and restrict the establishment of some harmful microorganisms.",
          },
          {
            title: "Microbial Pathogenicity and Host Defence",
            content: "Microbial pathogenicity depends on microbial traits and host factors. Adhesion, invasion, toxin production and immune evasion may contribute to disease, while host barriers and immune responses limit infection.",
          },
          {
            title: "Immunological Memory and Vaccination",
            content: "Adaptive immunity can generate memory cells that respond more rapidly during subsequent exposure to a recognised antigen. Vaccination uses this principle to prepare immune defences against specific infectious diseases.",
          },
        ],
      },
    ],
    [
      "Abbas, Lichtman and Pillai — Cellular and Molecular Immunology",
      "Murphy and Weaver — Janeway's Immunobiology",
      "Tortora, Funke and Case — Microbiology: An Introduction",
    ]
  ),  createCourse(
    "MIC301",
    "Medical and Clinical Microbiology",
    "300L",
    3,
    "Examines microorganisms associated with human infectious diseases, clinical specimen investigation, laboratory diagnosis, pathogenic mechanisms, antimicrobial susceptibility and infection prevention.",
    [
      "Explain the principles of medical microbiology.",
      "Describe major groups of human pathogens.",
      "Explain clinical specimen collection and diagnostic principles.",
      "Interpret basic microbiological laboratory findings.",
      "Discuss infection prevention and antimicrobial susceptibility.",
    ],
    [
      {
        title: "Foundations of Medical Microbiology",
        lessons: [
          {
            title: "Scope of Medical and Clinical Microbiology",
            content: "Medical microbiology investigates microorganisms that cause human disease and the methods used to detect, identify, prevent and control infections. Clinical microbiology applies these principles to patient specimens and diagnostic laboratory investigations.",
          },
          {
            title: "Infection, Colonisation and Disease",
            content: "Colonisation refers to the presence and multiplication of microorganisms without necessarily causing tissue damage. Infection involves microbial invasion or multiplication in a host, while infectious disease occurs when infection produces clinically significant tissue damage or disturbed function.",
          },
          {
            title: "Sources and Transmission of Infection",
            content: "Infections may spread through direct contact, indirect contact, respiratory particles, contaminated food or water, vectors and other routes. Understanding transmission supports infection prevention and public health interventions.",
          },
        ],
      },
      {
        title: "Bacterial Pathogens and Disease",
        lessons: [
          {
            title: "Important Gram-Positive Pathogens",
            content: "Medically important Gram-positive bacteria include species of Staphylococcus, Streptococcus, Enterococcus, Bacillus and Clostridium. Their clinical significance depends on the species, virulence factors, site of infection and host condition.",
          },
          {
            title: "Important Gram-Negative Pathogens",
            content: "Gram-negative pathogens include members of Enterobacterales, Pseudomonas, Neisseria and other groups. They are associated with infections affecting the urinary tract, respiratory system, bloodstream, gastrointestinal tract and other body sites.",
          },
          {
            title: "Bacterial Virulence and Pathogenesis",
            content: "Virulence factors include adhesins, capsules, toxins, enzymes and mechanisms for immune evasion. These features can support microbial attachment, tissue invasion, nutrient acquisition and disease development.",
          },
        ],
      },
      {
        title: "Clinical Specimens and Laboratory Diagnosis",
        lessons: [
          {
            title: "Clinical Specimen Types and Principles",
            content: "Clinical specimens include blood, urine, stool, respiratory samples, wound material and other body fluids or tissues. Specimen selection depends on the suspected infection, and correct collection and transport are essential for reliable results.",
          },
          {
            title: "Microscopy and Staining in Diagnosis",
            content: "Microscopy can provide rapid preliminary information about microorganisms and inflammatory cells. Gram staining and other appropriate staining methods help guide further investigation but must be interpreted alongside clinical and laboratory findings.",
          },
          {
            title: "Culture and Identification Principles",
            content: "Culture involves growing microorganisms under appropriate laboratory conditions. Colony characteristics, microscopy, biochemical tests and validated identification systems may be combined to identify clinically significant organisms.",
          },
        ],
      },
      {
        title: "Antimicrobial Susceptibility and Infection Control",
        lessons: [
          {
            title: "Principles of Antimicrobial Susceptibility Testing",
            content: "Antimicrobial susceptibility testing evaluates whether microorganisms are inhibited by selected antimicrobial agents under standardised laboratory conditions. Results support clinical decisions when interpreted using current validated standards.",
          },
          {
            title: "Antimicrobial Resistance in Clinical Practice",
            content: "Antimicrobial resistance occurs when microorganisms survive or grow despite exposure to drugs that would normally inhibit them. Resistance may arise through mutation or acquisition of resistance genes and can spread within and between microbial populations.",
          },
          {
            title: "Hospital Infection Prevention",
            content: "Infection prevention includes hand hygiene, appropriate personal protective equipment, environmental cleaning, safe specimen handling, sterilisation and isolation measures when indicated. These practices reduce transmission within healthcare settings.",
          },
        ],
      },
    ],
    [
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
      "Mahon, Lehman and Manuselis — Textbook of Diagnostic Microbiology",
      "Jawetz, Melnick and Adelberg — Medical Microbiology",
    ]
  ),

  createCourse(
    "MIC302",
    "Virology",
    "300L",
    3,
    "Provides an in-depth introduction to viruses, their structures, classification, replication, genetics, host interactions, pathogenesis, laboratory diagnosis and prevention of viral infections.",
    [
      "Describe viral structure and classification.",
      "Explain viral replication cycles.",
      "Discuss viral genetics and variation.",
      "Explain mechanisms of viral pathogenesis.",
      "Describe principles of viral diagnosis and prevention.",
    ],
    [
      {
        title: "Fundamentals of Virology",
        lessons: [
          {
            title: "Nature and Characteristics of Viruses",
            content: "Viruses are acellular infectious agents that require living host cells for replication. They contain genetic material, either DNA or RNA, enclosed within a protein capsid and sometimes surrounded by a lipid envelope.",
          },
          {
            title: "Viral Structure and Components",
            content: "The viral capsid protects the genome and contributes to attachment and entry. Enveloped viruses possess a lipid membrane containing viral proteins. Viral genomes vary in size, structure, polarity and organisation.",
          },
          {
            title: "Classification of Viruses",
            content: "Viruses can be classified according to genome type, replication strategy, capsid structure, envelope status, host range and evolutionary relationships. The Baltimore system groups viruses according to their methods of messenger RNA production.",
          },
        ],
      },
      {
        title: "Viral Replication",
        lessons: [
          {
            title: "Attachment and Entry",
            content: "Viral attachment occurs when viral surface structures bind suitable receptors on a host cell. Entry may occur through membrane fusion, endocytosis or other mechanisms depending on the virus and host cell.",
          },
          {
            title: "Genome Replication and Protein Synthesis",
            content: "After entry, viral genomes are replicated and viral proteins are produced using host machinery and, in some cases, virus-encoded enzymes. Replication strategies differ between DNA and RNA viruses.",
          },
          {
            title: "Assembly, Maturation and Release",
            content: "New viral components are assembled into particles that undergo maturation. Viruses may leave cells through lysis, budding or other release mechanisms, depending on their structure and replication strategy.",
          },
        ],
      },
      {
        title: "Viral Genetics and Pathogenesis",
        lessons: [
          {
            title: "Viral Mutation and Genetic Variation",
            content: "Viral genetic variation can arise through mutation, recombination and reassortment in viruses with segmented genomes. These processes can influence viral evolution, host adaptation and antigenic properties.",
          },
          {
            title: "Mechanisms of Viral Pathogenesis",
            content: "Viral disease may result from direct cell damage, altered host cell function, immune-mediated tissue injury or persistent infection. Disease severity depends on viral properties, host immunity and other factors.",
          },
          {
            title: "Persistent, Latent and Chronic Infections",
            content: "Some viruses establish persistent infections in which viral material remains in the host for extended periods. Latent infections involve periods of limited viral activity followed by possible reactivation, while chronic infections involve prolonged production or presence of virus.",
          },
        ],
      },
      {
        title: "Viral Diagnosis and Prevention",
        lessons: [
          {
            title: "Laboratory Diagnosis of Viral Infections",
            content: "Viral diagnosis may use nucleic acid amplification, antigen detection, antibody testing, virus isolation and other validated methods. The appropriate method depends on the infection, specimen, timing and diagnostic purpose.",
          },
          {
            title: "Antiviral Drugs",
            content: "Antiviral medicines target selected stages of viral replication, such as entry, genome replication, protein processing or release. Drug selection depends on the virus, clinical situation and current treatment guidance.",
          },
          {
            title: "Vaccines and Viral Disease Prevention",
            content: "Vaccines stimulate immune responses that can reduce the risk or severity of selected viral diseases. Public health measures, surveillance and infection prevention also contribute to viral disease control.",
          },
        ],
      },
    ],
    [
      "Flint et al. — Principles of Virology",
      "Knipe and Howley — Fields Virology",
      "Carter and Saunders — Virology: Principles and Applications",
    ]
  ),

  createCourse(
    "MIC303",
    "Mycology and Parasitology",
    "300L",
    3,
    "Studies medically and environmentally important fungi and parasites, including their classification, morphology, life cycles, host interactions, disease mechanisms, laboratory identification and control.",
    [
      "Classify major groups of fungi and parasites.",
      "Describe fungal and parasitic structures and life cycles.",
      "Explain medically important fungal and parasitic diseases.",
      "Discuss laboratory diagnosis and identification principles.",
      "Evaluate prevention and control strategies.",
    ],
    [
      {
        title: "Fundamentals of Medical Mycology",
        lessons: [
          {
            title: "Introduction to Fungi",
            content: "Fungi are eukaryotic organisms that obtain nutrients through absorption. They include yeasts, moulds and dimorphic fungi. Fungal cell walls commonly contain chitin and glucans, while their membranes contain ergosterol.",
          },
          {
            title: "Fungal Morphology and Classification",
            content: "Yeasts are generally unicellular, while moulds grow as branching filaments called hyphae. Hyphae collectively form a mycelium. Fungi may be classified using morphology, reproductive structures, molecular features and evolutionary relationships.",
          },
          {
            title: "Fungal Reproduction",
            content: "Fungi reproduce through sexual and asexual processes. Reproductive structures and spores vary among fungal groups and are important in identification, dispersal and survival.",
          },
        ],
      },
      {
        title: "Fungal Diseases and Diagnosis",
        lessons: [
          {
            title: "Superficial and Cutaneous Mycoses",
            content: "Superficial and cutaneous fungal infections affect outer layers of skin, hair and nails. Dermatophytes are fungi that utilise keratin and commonly cause infections of keratinised tissues.",
          },
          {
            title: "Subcutaneous and Systemic Mycoses",
            content: "Subcutaneous mycoses generally follow implantation of fungal material into tissues, while systemic mycoses can involve deeper organs. Disease patterns depend on fungal species, exposure and host immunity.",
          },
          {
            title: "Laboratory Diagnosis of Fungal Infections",
            content: "Fungal diagnosis may involve direct microscopy, appropriate staining, culture, antigen detection, molecular tests and histopathology. Specimen quality and clinical context are essential for interpretation.",
          },
        ],
      },
      {
        title: "Fundamentals of Parasitology",
        lessons: [
          {
            title: "Introduction to Parasites and Hosts",
            content: "Parasitology studies organisms that live in or on hosts and obtain resources at the host's expense. Parasites include protozoa, helminths and arthropods of medical importance.",
          },
          {
            title: "Protozoan Parasites",
            content: "Protozoan parasites are unicellular eukaryotes with diverse structures and life cycles. Important groups include amoebae, flagellates, ciliates and apicomplexan parasites.",
          },
          {
            title: "Helminths and Arthropod Parasites",
            content: "Helminths are parasitic worms that include nematodes, cestodes and trematodes. Arthropods such as ticks, mites, lice and mosquitoes may act as parasites or vectors of infectious agents.",
          },
        ],
      },
      {
        title: "Parasite Life Cycles and Control",
        lessons: [
          {
            title: "Host Relationships and Parasite Life Cycles",
            content: "Parasite life cycles may involve one or several hosts. Definitive hosts support sexual reproduction in the parasite, while intermediate hosts support developmental stages or asexual multiplication in many life cycles.",
          },
          {
            title: "Laboratory Diagnosis of Parasitic Infections",
            content: "Parasitic infections may be investigated through microscopy, antigen detection, molecular testing, serology and other appropriate methods. The specimen and diagnostic approach depend on the suspected parasite and infection site.",
          },
          {
            title: "Prevention and Control of Mycoses and Parasitic Diseases",
            content: "Prevention may include sanitation, safe water, food hygiene, vector control, appropriate personal protection, early diagnosis and suitable treatment. Effective control often requires coordinated clinical and public health measures.",
          },
        ],
      },
    ],
    [
      "Larone — Medically Important Fungi",
      "Garcia — Diagnostic Medical Parasitology",
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
    ]
  ),  createCourse(
    "MIC304",
    "Food and Dairy Microbiology",
    "300L",
    3,
    "Examines microorganisms associated with food and dairy products, including food spoilage, foodborne diseases, fermentation, food preservation, microbial quality assessment and food safety management.",
    [
      "Explain the role of microorganisms in food systems.",
      "Identify major food spoilage microorganisms.",
      "Describe important foodborne pathogens and diseases.",
      "Explain microbial food preservation methods.",
      "Discuss microbiological quality control and food safety.",
    ],
    [
      {
        title: "Microbiology of Food Systems",
        lessons: [
          {
            title: "Introduction to Food Microbiology",
            content: "Food microbiology studies microorganisms associated with food production, processing, storage and consumption. Microorganisms may be beneficial, harmless or harmful depending on the organism, food environment and conditions of handling.",
          },
          {
            title: "Sources of Food Contamination",
            content: "Food contamination may originate from soil, water, animals, humans, equipment, processing environments and packaging materials. Poor hygiene, inadequate processing and improper storage can increase microbial contamination.",
          },
          {
            title: "Factors Affecting Microbial Growth in Food",
            content: "Microbial growth in food is influenced by temperature, pH, water activity, oxygen availability, nutrient composition, preservatives and competing microorganisms. Understanding these factors helps predict spoilage and control foodborne hazards.",
          },
        ],
      },
      {
        title: "Food Spoilage and Foodborne Disease",
        lessons: [
          {
            title: "Microbial Food Spoilage",
            content: "Food spoilage occurs when microbial or biochemical activities make food unacceptable. Changes may include unpleasant odours, off-flavours, slime formation, gas production, discoloration and texture changes.",
          },
          {
            title: "Important Foodborne Bacteria",
            content: "Important foodborne bacterial hazards include Salmonella, pathogenic Escherichia coli, Listeria monocytogenes, Campylobacter and Staphylococcus aureus. Their effects vary and may involve intestinal infection or toxin-mediated illness.",
          },
          {
            title: "Foodborne Viruses, Fungi and Toxins",
            content: "Foodborne viruses such as norovirus and hepatitis A virus can spread through contaminated food and water. Certain fungi produce mycotoxins, while bacterial toxins may cause illness even when viable bacterial cells are no longer present.",
          },
        ],
      },
      {
        title: "Food Fermentation and Dairy Microbiology",
        lessons: [
          {
            title: "Principles of Food Fermentation",
            content: "Food fermentation uses the metabolic activities of selected microorganisms to produce desirable changes in flavour, texture, acidity and preservation. Fermentation can also influence nutritional properties and product stability.",
          },
          {
            title: "Microbiology of Milk and Dairy Products",
            content: "Milk contains nutrients that can support microbial growth. Its microbiological quality is affected by animal health, milking hygiene, storage conditions and processing. Pasteurisation reduces specified microbial hazards but does not make milk sterile.",
          },
          {
            title: "Yoghurt, Cheese and Fermented Dairy Products",
            content: "Lactic acid bacteria are important in yoghurt and many cheese production processes. They convert lactose into lactic acid, contributing to acidity, texture, flavour development and microbial stability.",
          },
        ],
      },
      {
        title: "Food Preservation and Safety Management",
        lessons: [
          {
            title: "Physical Methods of Food Preservation",
            content: "Physical preservation methods include heating, refrigeration, freezing, drying, filtration and irradiation where permitted. These methods control microorganisms by killing cells, slowing growth or reducing microbial contamination.",
          },
          {
            title: "Chemical and Biological Preservation",
            content: "Chemical preservatives and biological control substances can inhibit selected microorganisms. Examples include organic acids, salt, approved preservatives and bacteriocins such as nisin. Their effectiveness depends on the food system and target organisms.",
          },
          {
            title: "Food Safety Systems and Quality Control",
            content: "Food safety management uses hazard identification, preventive controls, hygiene programmes, monitoring and verification. Hazard Analysis and Critical Control Points provides a systematic framework for controlling significant food safety hazards.",
          },
        ],
      },
    ],
    [
      "Jay, Loessner and Golden — Modern Food Microbiology",
      "Adams and Moss — Food Microbiology",
      "Frazier and Westhoff — Food Microbiology",
    ]
  ),

  createCourse(
    "MIC305",
    "Industrial Microbiology and Fermentation Technology",
    "300L",
    3,
    "Studies the use of microorganisms and their metabolic products in industrial production, including fermentation processes, industrial enzymes, antibiotics, organic acids, bioreactor systems and product recovery.",
    [
      "Explain the principles of industrial microbiology.",
      "Describe industrially important microorganisms and products.",
      "Explain batch, fed-batch and continuous fermentation.",
      "Describe bioreactor components and operating principles.",
      "Explain downstream processing and product quality control.",
    ],
    [
      {
        title: "Foundations of Industrial Microbiology",
        lessons: [
          {
            title: "Scope and Applications of Industrial Microbiology",
            content: "Industrial microbiology uses microorganisms, cells or biological systems to manufacture useful products and carry out controlled processes. Applications include food production, pharmaceuticals, enzymes, biofuels, chemicals and environmental biotechnology.",
          },
          {
            title: "Selection of Industrial Microorganisms",
            content: "Industrial strains are selected for productivity, genetic stability, growth characteristics, safety and suitability for large-scale cultivation. Organisms may be isolated from nature or developed through appropriate strain-improvement methods.",
          },
          {
            title: "Microbial Strain Improvement",
            content: "Strain improvement aims to enhance desirable properties such as product yield, growth rate, substrate utilisation and tolerance to process conditions. Modern approaches include classical selection and validated genetic engineering techniques.",
          },
        ],
      },
      {
        title: "Fermentation Processes",
        lessons: [
          {
            title: "Principles of Microbial Fermentation",
            content: "Industrial fermentation involves cultivating microorganisms or using their enzymes under controlled conditions to produce a desired product. Process performance depends on the organism, medium, operating conditions and product characteristics.",
          },
          {
            title: "Batch, Fed-Batch and Continuous Systems",
            content: "Batch fermentation operates with a defined initial medium and no routine addition of fresh nutrient feed during cultivation. Fed-batch systems receive nutrients during operation, while continuous systems receive fresh medium and remove culture at controlled rates.",
          },
          {
            title: "Fermentation Media and Nutrient Formulation",
            content: "Fermentation media supply carbon, nitrogen, minerals, growth factors and other required nutrients. Media formulation affects microbial growth, product formation, process cost and downstream processing.",
          },
        ],
      },
      {
        title: "Bioreactor Design and Operation",
        lessons: [
          {
            title: "Bioreactor Components",
            content: "A bioreactor is a controlled vessel or system designed to support biological processes. Components may include a vessel, agitation system, aeration system, temperature control, sensors, sampling ports and process monitoring equipment.",
          },
          {
            title: "Oxygen Transfer and Mixing",
            content: "Aerobic fermentation requires adequate oxygen transfer from gas to liquid and then to microbial cells. Mixing helps distribute nutrients, oxygen and heat, while excessive agitation may damage sensitive organisms or increase energy costs.",
          },
          {
            title: "Monitoring and Process Control",
            content: "Fermentation monitoring may include temperature, pH, dissolved oxygen, agitation, aeration, biomass and product concentration. Process control helps maintain conditions that support productivity and reproducibility.",
          },
        ],
      },
      {
        title: "Industrial Products and Recovery",
        lessons: [
          {
            title: "Microbial Production of Antibiotics and Enzymes",
            content: "Microorganisms are used to produce antibiotics and industrial enzymes. Product formation depends on strain characteristics, nutrient availability, process conditions and regulatory mechanisms controlling biosynthesis.",
          },
          {
            title: "Production of Organic Acids and Other Biochemicals",
            content: "Microbial processes can produce organic acids, amino acids, solvents, vitamins and other useful chemicals. Product selection and process design depend on the organism and the required commercial specifications.",
          },
          {
            title: "Downstream Processing and Product Quality",
            content: "Downstream processing includes separation, concentration, purification and formulation of products after biological production. Quality control evaluates identity, purity, potency, consistency and compliance with relevant standards.",
          },
        ],
      },
    ],
    [
      "Stanbury, Whitaker and Hall — Principles of Fermentation Technology",
      "Demain and Davies — Manual of Industrial Microbiology and Biotechnology",
      "Waites et al. — Industrial Microbiology: An Introduction",
    ]
  ),

  createCourse(
    "MIC306",
    "Microbial Techniques and Diagnostic Laboratory Methods",
    "300L",
    3,
    "Develops the theoretical understanding of microbiological laboratory methods used for isolation, cultivation, enumeration, staining, identification, quality assurance and diagnostic investigation.",
    [
      "Explain principles of aseptic technique and contamination control.",
      "Describe microbial cultivation and isolation methods.",
      "Explain staining and microscopy techniques.",
      "Compare microbial enumeration methods.",
      "Discuss diagnostic laboratory quality assurance.",
    ],
    [
      {
        title: "Aseptic Technique and Laboratory Preparation",
        lessons: [
          {
            title: "Principles of Aseptic Technique",
            content: "Aseptic technique is a set of practices used to prevent unwanted contamination of specimens, cultures, personnel and laboratory environments. It involves appropriate preparation, sterile materials, controlled handling and compliance with laboratory biosafety procedures.",
          },
          {
            title: "Sterilisation and Disinfection",
            content: "Sterilisation aims to eliminate all forms of microbial life, including bacterial endospores. Disinfection reduces or eliminates many harmful microorganisms on inanimate surfaces, while antisepsis applies antimicrobial measures to living tissue.",
          },
          {
            title: "Culture Media and Their Functions",
            content: "Culture media supply nutrients and suitable conditions for microbial growth. Media may be classified as general-purpose, enriched, selective, differential, transport or enrichment media according to their functions.",
          },
        ],
      },
      {
        title: "Microbial Cultivation and Isolation",
        lessons: [
          {
            title: "Principles of Microbial Cultivation",
            content: "Cultivation involves providing appropriate nutrients and environmental conditions for microbial growth. Requirements vary among organisms and may include specific temperature, pH, oxygen availability and growth factors.",
          },
          {
            title: "Isolation of Pure Cultures",
            content: "A pure culture contains a single microbial species or strain. Isolation methods are used to separate microorganisms from mixed populations for further study and identification. Culture purity must be assessed using suitable evidence.",
          },
          {
            title: "Colony Morphology and Interpretation",
            content: "Colonies can differ in size, shape, margin, elevation, colour, texture and other visible features. Colony morphology provides preliminary information but cannot establish species identity on its own.",
          },
        ],
      },
      {
        title: "Microscopy and Staining",
        lessons: [
          {
            title: "Light Microscopy and Resolution",
            content: "Light microscopy uses lenses and visible light to examine cells and microorganisms. Resolution describes the ability to distinguish closely spaced structures, while magnification describes apparent enlargement.",
          },
          {
            title: "Simple, Differential and Special Staining",
            content: "Simple staining uses a single dye to highlight cell morphology. Differential staining distinguishes groups of organisms, while special staining methods demonstrate structures such as capsules, endospores or flagella.",
          },
          {
            title: "Interpretation of Microscopic Findings",
            content: "Microscopic interpretation considers staining reactions, cell shape, arrangement, background material and specimen quality. Findings should be correlated with culture, clinical information and other diagnostic evidence.",
          },
        ],
      },
      {
        title: "Enumeration, Identification and Quality Assurance",
        lessons: [
          {
            title: "Microbial Enumeration Principles",
            content: "Microbial enumeration estimates the number of microorganisms in a sample. Methods include viable plate counts, direct microscopic counts, membrane filtration and indirect measurements such as turbidity. Each method measures a different aspect of microbial abundance.",
          },
          {
            title: "Biochemical and Molecular Identification",
            content: "Microbial identification may combine biochemical reactions, antigen detection, molecular tests and validated automated systems. The choice of method depends on the organism, specimen and diagnostic purpose.",
          },
          {
            title: "Quality Assurance and Laboratory Documentation",
            content: "Quality assurance includes standard operating procedures, equipment maintenance, appropriate controls, staff competence, documentation and review of results. These practices support accuracy, reliability and traceability in microbiological investigations.",
          },
        ],
      },
    ],
    [
      "Cappuccino and Welsh — Microbiology: A Laboratory Manual",
      "Mahon, Lehman and Manuselis — Textbook of Diagnostic Microbiology",
      "Tille — Bailey and Scott's Diagnostic Microbiology",
    ]
  ),  
createCourse(
    "MIC401",
    "Advanced Medical Microbiology",
    "400L",
    3,
    "Provides advanced study of microbial pathogens, host-pathogen relationships, infectious disease mechanisms, clinical investigation, diagnostic interpretation and contemporary approaches to infection management.",
    [
      "Analyse mechanisms of microbial pathogenesis.",
      "Explain advanced host-pathogen interactions.",
      "Evaluate clinical microbiological findings.",
      "Discuss emerging and re-emerging infectious diseases.",
      "Evaluate infection prevention and control strategies.",
    ],
    [
      {
        title: "Advanced Principles of Pathogenesis",
        lessons: [
          {
            title: "Pathogenicity and Virulence",
            content: "Pathogenicity is the capacity of an organism to cause disease, while virulence describes the relative degree of disease-causing ability. Virulence depends on microbial characteristics, host susceptibility and environmental conditions.",
          },
          {
            title: "Adhesion, Colonisation and Invasion",
            content: "Pathogens may use adhesins, surface proteins and other structures to attach to host tissues. Colonisation can be followed by invasion of tissues or spread through body compartments, depending on the organism and infection site.",
          },
          {
            title: "Toxins and Host Tissue Damage",
            content: "Microbial toxins include exotoxins and endotoxin-associated effects. Toxins can interfere with cellular signalling, protein synthesis, membrane integrity or immune responses, contributing to clinical disease.",
          },
        ],
      },
      {
        title: "Host-Pathogen Interactions",
        lessons: [
          {
            title: "Innate Immune Recognition of Pathogens",
            content: "The innate immune system recognises conserved microbial structures through pattern-recognition receptors. These interactions activate inflammatory pathways, antimicrobial mechanisms and signals that help initiate adaptive immunity.",
          },
          {
            title: "Immune Evasion and Intracellular Survival",
            content: "Some pathogens avoid immune clearance through antigenic variation, interference with immune signalling, resistance to antimicrobial mechanisms or survival within host cells. These strategies can contribute to persistent or recurrent infection.",
          },
          {
            title: "Immunopathology and Disease Severity",
            content: "Host immune responses are essential for controlling infection but may also contribute to tissue damage. Excessive inflammation, immune-mediated injury and dysregulated responses can influence disease severity.",
          },
        ],
      },
      {
        title: "Clinical Investigation and Advanced Diagnosis",
        lessons: [
          {
            title: "Selection and Interpretation of Clinical Specimens",
            content: "Specimen selection depends on the suspected infection, anatomical site and diagnostic question. Collection quality, timing, transport and prior antimicrobial exposure can influence laboratory findings.",
          },
          {
            title: "Advanced Microbial Identification",
            content: "Advanced identification approaches include automated biochemical systems, mass spectrometry, nucleic acid amplification and sequence-based methods. Results require appropriate validation and interpretation.",
          },
          {
            title: "Molecular Epidemiology and Outbreak Investigation",
            content: "Molecular epidemiology uses genetic and laboratory evidence to investigate relationships among infectious agents. It can support outbreak investigation, transmission analysis and surveillance when combined with epidemiological data.",
          },
        ],
      },
      {
        title: "Emerging Infections and Infection Control",
        lessons: [
          {
            title: "Emerging and Re-Emerging Infectious Diseases",
            content: "Emerging infections may arise through microbial evolution, ecological change, animal-human transmission, population movement and other factors. Re-emerging infections may increase again because of changes in immunity, public health systems or environmental conditions.",
          },
          {
            title: "Healthcare-Associated Infections",
            content: "Healthcare-associated infections occur during the provision of healthcare and may involve resistant bacteria, viruses, fungi or other pathogens. Prevention requires surveillance, hygiene, appropriate isolation and safe clinical practices.",
          },
          {
            title: "Antimicrobial Stewardship and Infection Prevention",
            content: "Antimicrobial stewardship promotes responsible antimicrobial use through appropriate selection, dosing, duration and review. Infection prevention combines surveillance, standard precautions and targeted control measures to reduce transmission.",
          },
        ],
      },
    ],
    [
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
      "Bennett, Dolin and Blaser — Mandell, Douglas, and Bennett's Principles and Practice of Infectious Diseases",
      "Mahon, Lehman and Manuselis — Textbook of Diagnostic Microbiology",
    ]
  ),

  createCourse(
    "MIC402",
    "Advanced Microbial Genetics and Genomics",
    "400L",
    3,
    "Examines advanced microbial genetics, genome organisation, gene regulation, genetic recombination, genome evolution, molecular analysis and the application of genomic knowledge to microbiological research.",
    [
      "Analyse microbial genome organisation and evolution.",
      "Explain advanced mechanisms of gene regulation.",
      "Evaluate microbial genetic variation and recombination.",
      "Interpret basic microbial genomic data.",
      "Discuss applications of genomics in microbiology.",
    ],
    [
      {
        title: "Advanced Microbial Genome Organisation",
        lessons: [
          {
            title: "Bacterial and Archaeal Genome Architecture",
            content: "Prokaryotic genomes vary in size, structure, gene density and organisation. Many bacteria possess a principal chromosome and may also contain plasmids, genomic islands and other mobile genetic elements.",
          },
          {
            title: "Mobile Genetic Elements",
            content: "Mobile genetic elements include insertion sequences, transposons, integrons and bacteriophages. They can influence genome organisation, gene expression and the movement of traits such as antimicrobial resistance.",
          },
          {
            title: "Comparative Microbial Genomics",
            content: "Comparative genomics examines similarities and differences among microbial genomes. It can identify conserved genes, lineage-specific genes, genome rearrangements and possible evolutionary relationships.",
          },
        ],
      },
      {
        title: "Advanced Gene Regulation",
        lessons: [
          {
            title: "Transcriptional Regulatory Networks",
            content: "Microbial transcription is controlled by regulatory proteins, promoter architecture, sigma factors and environmental signals. Regulatory networks coordinate expression of genes involved in metabolism, stress responses and adaptation.",
          },
          {
            title: "Operons and Global Regulation",
            content: "Operons organise related genes under shared regulatory control. Global regulatory systems coordinate many genes in response to environmental or physiological changes, enabling efficient resource use and adaptation.",
          },
          {
            title: "Post-Transcriptional and Translational Regulation",
            content: "Gene expression can also be regulated through RNA stability, small regulatory RNAs, riboswitches, translation efficiency and protein turnover. These mechanisms provide additional control over cellular activities.",
          },
        ],
      },
      {
        title: "Genetic Recombination and Genome Evolution",
        lessons: [
          {
            title: "Homologous and Site-Specific Recombination",
            content: "Homologous recombination involves exchange between similar DNA sequences, while site-specific recombination occurs at defined recognition sites. These processes contribute to DNA repair, genome rearrangement and genetic diversity.",
          },
          {
            title: "Horizontal Gene Transfer and Evolution",
            content: "Horizontal gene transfer moves genetic material between organisms outside direct parent-to-offspring inheritance. It can rapidly introduce new metabolic capabilities, virulence traits and resistance determinants.",
          },
          {
            title: "Evolution of Microbial Populations",
            content: "Microbial populations evolve through mutation, selection, recombination, genetic drift and gene flow. Short generation times and large population sizes can permit rapid evolutionary change.",
          },
        ],
      },
      {
        title: "Genomic Analysis and Applications",
        lessons: [
          {
            title: "Genome Sequencing and Assembly Concepts",
            content: "Genome sequencing determines nucleotide order, while assembly reconstructs longer genomic sequences from shorter reads. Assembly quality depends on read length, coverage, sequencing accuracy and genome complexity.",
          },
          {
            title: "Functional Genomics and Annotation",
            content: "Functional genomics examines gene activity and biological roles across genomes. Genome annotation identifies genes and predicts their functions using sequence evidence, databases and computational methods.",
          },
          {
            title: "Genomics in Clinical and Environmental Microbiology",
            content: "Microbial genomics supports pathogen surveillance, outbreak investigation, resistance research, environmental studies and discovery of useful biological functions. Interpretation requires appropriate quality control and biological context.",
          },
        ],
      },
    ],
    [
      "Snyder and Champness — Molecular Genetics of Bacteria",
      "Brown — Genomes",
      "Madigan et al. — Brock Biology of Microorganisms",
    ]
  ),

  createCourse(
    "MIC403",
    "Industrial and Applied Microbiology",
    "400L",
    3,
    "Examines advanced industrial applications of microorganisms, including commercial fermentation, microbial products, bioprocess optimisation, industrial enzymes, biotechnology, quality systems and sustainable production.",
    [
      "Evaluate industrially important microbial systems.",
      "Explain advanced fermentation and bioprocess principles.",
      "Analyse microbial product development and recovery.",
      "Discuss industrial quality assurance and biosafety.",
      "Evaluate sustainable applications of industrial microbiology.",
    ],
    [
      {
        title: "Advanced Industrial Microbiology",
        lessons: [
          {
            title: "Industrial Microbial Systems",
            content: "Industrial microbial systems use selected organisms, microbial communities or biological products to manufacture useful materials. Their performance depends on strain characteristics, process design, nutrient supply and environmental control.",
          },
          {
            title: "Industrial Strain Development",
            content: "Industrial strain development seeks organisms with improved productivity, stability, substrate utilisation and process tolerance. Approaches include screening, selection, adaptive improvement and appropriate genetic engineering.",
          },
          {
            title: "Industrial Microbial Product Development",
            content: "Product development begins with defining the desired product and selecting a suitable biological production system. Feasibility, production cost, product recovery, safety and regulatory requirements influence commercial viability.",
          },
        ],
      },
      {
        title: "Advanced Bioprocess Engineering",
        lessons: [
          {
            title: "Bioreactor Design and Scale-Up",
            content: "Bioreactor scale-up transfers a biological process from small systems to larger production volumes. Important considerations include mixing, oxygen transfer, heat removal, shear conditions, process control and reproducibility.",
          },
          {
            title: "Bioprocess Kinetics and Optimisation",
            content: "Bioprocess kinetics describes relationships among microbial growth, substrate consumption and product formation. Process optimisation uses experimental and analytical methods to improve yield, productivity and resource efficiency.",
          },
          {
            title: "Process Monitoring and Control",
            content: "Industrial processes may be monitored using temperature, pH, dissolved oxygen, pressure, flow rate, biomass and product concentration. Monitoring and control systems help maintain defined operating conditions.",
          },
        ],
      },
      {
        title: "Industrial Microbial Products",
        lessons: [
          {
            title: "Antibiotics and Pharmaceutical Products",
            content: "Microorganisms produce many clinically important antimicrobial compounds and other pharmaceutical products. Industrial development requires suitable production strains, process consistency, purification and quality evaluation.",
          },
          {
            title: "Industrial Enzymes and Organic Acids",
            content: "Microbial enzymes are used in food processing, detergents, textiles, pharmaceuticals and biotechnology. Microbial organic acids have applications in food preservation, chemical manufacturing and other industries.",
          },
          {
            title: "Biofuels and Biobased Chemicals",
            content: "Microbial processes can convert renewable feedstocks into ethanol, organic acids, biogas and other useful products. Process sustainability depends on feedstock selection, energy use, product recovery and environmental impact.",
          },
        ],
      },
      {
        title: "Industrial Quality, Safety and Sustainability",
        lessons: [
          {
            title: "Industrial Microbiology Quality Systems",
            content: "Industrial quality systems use documented procedures, validated processes, traceability, process monitoring and product testing to maintain consistency. Requirements vary according to product type and applicable regulations.",
          },
          {
            title: "Biosafety and Biocontainment in Production",
            content: "Industrial biological production requires risk assessment, containment appropriate to the organism and process, waste management and worker protection. Biosafety controls should be integrated into process design and operational procedures.",
          },
          {
            title: "Sustainable Industrial Biotechnology",
            content: "Sustainable industrial biotechnology seeks to reduce waste, energy consumption and environmental impact while improving resource efficiency. Life-cycle thinking helps evaluate the wider consequences of biological production systems.",
          },
        ],
      },
    ],
    [
      "Stanbury, Whitaker and Hall — Principles of Fermentation Technology",
      "Demain and Davies — Manual of Industrial Microbiology and Biotechnology",
      "Waites et al. — Industrial Microbiology: An Introduction",
    ]
  ),  createCourse(
    "MIC404",
    "Advanced Food and Dairy Microbiology",
    "400L",
    3,
    "Explores advanced microbial ecology of foods, foodborne pathogens, fermented food systems, predictive microbiology, food preservation technologies, food safety management and microbiological quality assurance.",
    [
      "Evaluate microbial behaviour in complex food systems.",
      "Analyse foodborne pathogens and their mechanisms of disease.",
      "Explain advanced food fermentation processes.",
      "Evaluate preservation and microbial control technologies.",
      "Apply principles of food safety and quality management.",
    ],
    [
      {
        title: "Advanced Food Microbial Ecology",
        lessons: [
          {
            title: "Microbial Communities in Food",
            content: "Foods contain microbial communities influenced by raw materials, processing, storage and environmental conditions. Interactions among microorganisms may involve competition, cooperation, inhibition and metabolic exchange.",
          },
          {
            title: "Food Spoilage Ecology",
            content: "Food spoilage depends on the interaction between microbial populations and food properties. Specific spoilage organisms may dominate under particular storage conditions, producing metabolites that change flavour, odour, colour and texture.",
          },
          {
            title: "Predictive Food Microbiology",
            content: "Predictive microbiology uses mathematical models to estimate microbial growth, survival or inactivation under defined conditions. Models support food safety decisions but require validation in the actual food product.",
          },
        ],
      },
      {
        title: "Foodborne Pathogens and Risk Assessment",
        lessons: [
          {
            title: "Pathogen Survival in Food Systems",
            content: "Foodborne pathogens may survive processing, storage and environmental stresses. Their behaviour depends on food composition, acidity, water activity, temperature and interactions with other microorganisms.",
          },
          {
            title: "Foodborne Outbreak Investigation",
            content: "Outbreak investigations combine clinical information, food histories, laboratory testing, epidemiological analysis and environmental assessment. The goal is to identify likely sources and transmission pathways and prevent further exposure.",
          },
          {
            title: "Microbial Risk Assessment",
            content: "Microbial risk assessment evaluates hazards through hazard identification, exposure assessment, dose-response assessment and risk characterisation. It provides a structured basis for food safety decisions.",
          },
        ],
      },
      {
        title: "Advanced Fermentation and Preservation",
        lessons: [
          {
            title: "Starter Cultures and Their Selection",
            content: "Starter cultures are selected microorganisms used to produce predictable fermentation outcomes. Selection considers safety, technological performance, flavour development, acid production and stability during production and storage.",
          },
          {
            title: "Protective Cultures and Bacteriocins",
            content: "Protective cultures and bacteriocins can inhibit undesirable microorganisms in selected food systems. Their effectiveness depends on the target organism, food composition, processing conditions and regulatory approval.",
          },
          {
            title: "Emerging Food Preservation Technologies",
            content: "Emerging preservation approaches include high-pressure processing, pulsed electric fields and other non-thermal technologies. Their effectiveness and suitability depend on the food matrix, target microorganisms and product quality requirements.",
          },
        ],
      },
      {
        title: "Food Safety and Quality Assurance",
        lessons: [
          {
            title: "HACCP and Preventive Food Safety Systems",
            content: "Hazard Analysis and Critical Control Points identifies significant food safety hazards and establishes controls at critical stages. Effective implementation requires prerequisite hygiene programmes, monitoring, corrective actions and verification.",
          },
          {
            title: "Microbiological Standards and Testing",
            content: "Microbiological criteria define acceptable levels or absence requirements for specified microorganisms in particular foods. Testing methods must be suitable, validated and interpreted according to applicable standards.",
          },
          {
            title: "Food Safety Auditing and Traceability",
            content: "Food safety auditing evaluates whether procedures and controls are implemented effectively. Traceability systems help track ingredients and products through supply chains, supporting investigation, withdrawal and recall when necessary.",
          },
        ],
      },
    ],
    [
      "Jay, Loessner and Golden — Modern Food Microbiology",
      "Adams and Moss — Food Microbiology",
      "Doyle and Buchanan — Food Microbiology: Fundamentals and Frontiers",
    ]
  ),

  createCourse(
    "MIC405",
    "Microbial Biotechnology and Genetic Engineering",
    "400L",
    3,
    "Examines the application of molecular biology and genetic engineering to microbial systems, including recombinant DNA technology, microbial expression systems, genome editing, synthetic biology, biopharmaceutical production and biotechnology ethics.",
    [
      "Explain principles of recombinant DNA technology.",
      "Evaluate microbial expression systems.",
      "Describe major genome engineering approaches.",
      "Discuss applications of microbial biotechnology.",
      "Evaluate biosafety, ethical and regulatory considerations.",
    ],
    [
      {
        title: "Molecular Foundations of Genetic Engineering",
        lessons: [
          {
            title: "Recombinant DNA Technology",
            content: "Recombinant DNA technology combines DNA sequences from different sources to create a new genetic construct. It supports the study of gene function and the development of organisms capable of producing useful biological products.",
          },
          {
            title: "Vectors and Expression Constructs",
            content: "Vectors are DNA molecules used to introduce and maintain genetic material in a host. Expression constructs contain regulatory and coding elements required for controlled production of a target RNA or protein.",
          },
          {
            title: "Host Systems for Recombinant Expression",
            content: "Microbial expression hosts include bacteria, yeasts and other microorganisms. Host selection depends on protein complexity, folding, post-translational modifications, production yield and downstream processing requirements.",
          },
        ],
      },
      {
        title: "Microbial Genetic Engineering",
        lessons: [
          {
            title: "Gene Cloning and Functional Analysis",
            content: "Gene cloning produces copies of a selected DNA sequence for further investigation or expression. Functional analysis examines how genes and their products contribute to microbial structure, metabolism and behaviour.",
          },
          {
            title: "Genome Editing Concepts",
            content: "Genome editing refers to targeted changes in genetic material. Tools such as CRISPR-associated systems have expanded research possibilities, although their application requires attention to specificity, delivery, unintended effects and regulatory requirements.",
          },
          {
            title: "Metabolic Engineering",
            content: "Metabolic engineering modifies cellular pathways to improve production of desired compounds. It involves understanding pathway regulation, metabolic flux, cellular resource allocation and the effects of genetic changes on overall cell performance.",
          },
        ],
      },
      {
        title: "Applications of Microbial Biotechnology",
        lessons: [
          {
            title: "Recombinant Proteins and Biopharmaceuticals",
            content: "Engineered microbial systems can produce selected proteins, enzymes and pharmaceutical intermediates. Product development requires appropriate expression, purification, characterisation, quality control and regulatory compliance.",
          },
          {
            title: "Agricultural and Environmental Biotechnology",
            content: "Microbial biotechnology contributes to biofertilisers, biopesticides, pollutant degradation and nutrient cycling. Applications must be evaluated for effectiveness, ecological effects and biosafety.",
          },
          {
            title: "Microbial Biosensors and Diagnostic Applications",
            content: "Microbial biosensors use biological recognition or microbial responses to detect selected substances. Their design may combine biological components with signal-transduction and measurement systems.",
          },
        ],
      },
      {
        title: "Synthetic Biology, Ethics and Biosafety",
        lessons: [
          {
            title: "Introduction to Synthetic Biology",
            content: "Synthetic biology applies engineering principles to biological systems through the design and construction of biological components and pathways. It aims to create predictable functions while recognising the complexity of living systems.",
          },
          {
            title: "Biosafety and Biosecurity Considerations",
            content: "Biotechnology research requires risk assessment, containment, responsible material management and appropriate oversight. Biosafety focuses on preventing accidental exposure or release, while biosecurity addresses risks of misuse or unauthorised access.",
          },
          {
            title: "Ethical and Regulatory Issues",
            content: "Genetic engineering raises questions about environmental effects, human and animal health, ownership, access, public participation and responsible innovation. Research and commercial applications must comply with relevant laws and institutional oversight.",
          },
        ],
      },
    ],
    [
      "Glick, Pasternak and Patten — Molecular Biotechnology",
      "Brown — Gene Cloning and DNA Analysis",
      "Snyder and Champness — Molecular Genetics of Bacteria",
    ]
  ),

  createCourse(
    "MIC406",
    "Antimicrobial Agents, Resistance and Stewardship",
    "400L",
    3,
    "Provides an advanced understanding of antimicrobial drug classes, mechanisms of action, microbial resistance, susceptibility testing, resistance surveillance, antimicrobial stewardship and infection control.",
    [
      "Classify major antimicrobial agents by mechanism of action.",
      "Explain microbial mechanisms of antimicrobial resistance.",
      "Interpret antimicrobial susceptibility testing concepts.",
      "Evaluate resistance surveillance and stewardship strategies.",
      "Discuss infection control approaches to resistant organisms.",
    ],
    [
      {
        title: "Antimicrobial Agents and Their Targets",
        lessons: [
          {
            title: "Classification of Antimicrobial Agents",
            content: "Antimicrobial agents may be classified by their chemical structure, spectrum of activity and cellular targets. Major groups include agents that interfere with cell wall synthesis, protein synthesis, nucleic acid processes or essential metabolic pathways.",
          },
          {
            title: "Inhibition of Cell Wall and Membrane Functions",
            content: "Some antimicrobial agents interfere with bacterial cell wall construction or membrane integrity. Their effects depend on the target structure, organism susceptibility and the ability of the agent to reach its site of action.",
          },
          {
            title: "Inhibition of Protein and Nucleic Acid Synthesis",
            content: "Several antimicrobial classes act on bacterial ribosomes, DNA replication or RNA synthesis. Selective toxicity arises from differences between microbial targets and corresponding structures or processes in host cells.",
          },
        ],
      },
      {
        title: "Mechanisms of Antimicrobial Resistance",
        lessons: [
          {
            title: "Intrinsic and Acquired Resistance",
            content: "Intrinsic resistance is an inherent property of a microbial species, while acquired resistance develops through genetic changes or acquisition of resistance determinants. Both can influence treatment outcomes.",
          },
          {
            title: "Enzymatic Inactivation and Target Modification",
            content: "Microorganisms may produce enzymes that inactivate antimicrobial agents or alter the drug's target so that binding becomes less effective. These mechanisms can reduce susceptibility to one or multiple agents.",
          },
          {
            title: "Efflux Pumps, Reduced Permeability and Biofilms",
            content: "Efflux systems transport certain antimicrobial compounds out of microbial cells, while reduced permeability limits entry. Biofilms can also increase tolerance through complex community structures and physiological differences among cells.",
          },
        ],
      },
      {
        title: "Antimicrobial Susceptibility and Surveillance",
        lessons: [
          {
            title: "Principles of Susceptibility Testing",
            content: "Antimicrobial susceptibility testing evaluates how microorganisms respond to selected antimicrobial agents under standardised laboratory conditions. Results support clinical decisions when interpreted using current validated standards.",
          },
          {
            title: "Minimum Inhibitory Concentration and Interpretation",
            content: "The minimum inhibitory concentration is the lowest tested concentration of an antimicrobial agent that prevents visible microbial growth under defined conditions. Interpretation requires appropriate quality control and relevant clinical breakpoints.",
          },
          {
            title: "Resistance Surveillance and Molecular Detection",
            content: "Resistance surveillance monitors patterns of antimicrobial susceptibility across populations and settings. Molecular methods can identify selected resistance genes, but detection of a gene does not always predict the full resistance phenotype.",
          },
        ],
      },
      {
        title: "Stewardship and Infection Prevention",
        lessons: [
          {
            title: "Principles of Antimicrobial Stewardship",
            content: "Antimicrobial stewardship promotes appropriate antimicrobial selection, dosing, route and duration. It aims to improve patient outcomes while reducing unnecessary exposure and slowing the development and spread of resistance.",
          },
          {
            title: "Healthcare and Community Resistance Control",
            content: "Resistance control requires coordinated action in healthcare facilities, communities, agriculture and the environment. Measures include infection prevention, surveillance, responsible antimicrobial use and public education.",
          },
          {
            title: "One Health and the Future of Antimicrobial Resistance",
            content: "The One Health approach recognises connections among human, animal and environmental health. Addressing antimicrobial resistance requires collaboration across sectors, reliable surveillance and sustained research and policy action.",
          },
        ],
      },
    ],
    [
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
      "Bennett, Dolin and Blaser — Mandell, Douglas, and Bennett's Principles and Practice of Infectious Diseases",
      "World Health Organization — Antimicrobial Resistance Resources",
    ]
  ),  createCourse(
    "MIC501",
    "Advanced Microbial Physiology and Biochemistry",
    "500L–600L",
    3,
    "Provides an advanced understanding of microbial cellular physiology, metabolic regulation, bioenergetics, stress adaptation, microbial interactions and biochemical mechanisms underlying microbial growth and survival.",
    [
      "Analyse advanced microbial metabolic pathways.",
      "Explain regulation of microbial energy metabolism.",
      "Evaluate microbial responses to environmental stress.",
      "Interpret biochemical mechanisms of microbial adaptation.",
      "Relate microbial physiology to research and biotechnology.",
    ],
    [
      {
        title: "Advanced Microbial Metabolism",
        lessons: [
          {
            title: "Integration of Central Metabolic Pathways",
            content: "Microbial metabolism integrates glycolysis, the pentose phosphate pathway, the tricarboxylic acid cycle and other pathways to generate energy and biosynthetic precursors. Their relative activities depend on nutrient availability, oxygen conditions and cellular demands.",
          },
          {
            title: "Metabolic Flux and Cellular Resource Allocation",
            content: "Metabolic flux describes the rate at which metabolites move through biochemical pathways. Cells regulate flux to balance energy production, precursor supply, growth and product formation. Flux analysis can help researchers understand metabolic limitations.",
          },
          {
            title: "Regulation of Carbon and Nitrogen Metabolism",
            content: "Microorganisms regulate carbon and nitrogen utilisation through transcriptional, enzymatic and signalling mechanisms. These controls coordinate nutrient uptake, biosynthesis and energy generation in response to changing environmental conditions.",
          },
        ],
      },
      {
        title: "Microbial Bioenergetics",
        lessons: [
          {
            title: "Electron Transport and Energy Conservation",
            content: "Microbial electron transport chains transfer electrons through membrane-associated carriers. The energy released can establish electrochemical gradients that drive ATP synthesis and other cellular processes.",
          },
          {
            title: "Oxidative and Substrate-Level Phosphorylation",
            content: "Substrate-level phosphorylation forms ATP through direct transfer of a phosphate group to ADP. Oxidative phosphorylation uses energy from electron transport and a proton motive force to drive ATP synthesis.",
          },
          {
            title: "Alternative Energy Metabolism",
            content: "Microorganisms can conserve energy through aerobic respiration, anaerobic respiration and fermentation. The available electron donors, electron acceptors and environmental conditions determine which pathways can operate.",
          },
        ],
      },
      {
        title: "Microbial Stress Physiology",
        lessons: [
          {
            title: "Heat, Cold and Osmotic Stress Responses",
            content: "Microorganisms respond to temperature and osmotic stress through changes in membrane composition, protein stability, compatible solutes and stress-response gene expression. These adaptations influence survival and growth.",
          },
          {
            title: "Oxidative Stress and Antioxidant Systems",
            content: "Reactive oxygen species can damage DNA, proteins and membrane lipids. Microorganisms use antioxidant enzymes and protective molecules to limit oxidative damage and maintain cellular function.",
          },
          {
            title: "Starvation and Persistence",
            content: "Nutrient limitation can trigger reduced growth, metabolic reorganisation, stress resistance and persistence. Some microbial populations contain cells that survive adverse conditions and later resume growth when conditions improve.",
          },
        ],
      },
      {
        title: "Advanced Physiological Research",
        lessons: [
          {
            title: "Physiological Characterisation of Microorganisms",
            content: "Physiological characterisation examines growth patterns, substrate utilisation, metabolic products and responses to environmental conditions. Experimental design should include suitable controls, replication and reliable measurement methods.",
          },
          {
            title: "Systems Biology and Microbial Physiology",
            content: "Systems biology combines genomic, transcriptomic, proteomic and metabolomic information to investigate cellular functions. Integrated analysis can reveal relationships among genes, proteins, metabolites and microbial phenotypes.",
          },
          {
            title: "Research Applications in Microbial Physiology",
            content: "Microbial physiology research contributes to biotechnology, infection biology, environmental microbiology and industrial process development. Research questions may investigate metabolic regulation, stress tolerance or improved biological production.",
          },
        ],
      },
    ],
    [
      "Madigan et al. — Brock Biology of Microorganisms",
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Moat, Foster and Spector — Microbial Physiology",
    ]
  ),

  createCourse(
    "MIC502",
    "Advanced Medical and Clinical Microbiology",
    "500L–600L",
    3,
    "Provides postgraduate-level analysis of infectious disease mechanisms, advanced clinical diagnostics, microbial epidemiology, healthcare-associated infections, antimicrobial resistance and evidence-based infection management.",
    [
      "Critically analyse microbial pathogenesis and disease progression.",
      "Evaluate advanced clinical microbiology diagnostic methods.",
      "Interpret epidemiological evidence in infectious disease investigations.",
      "Assess antimicrobial resistance and infection control strategies.",
      "Develop research questions in medical microbiology.",
    ],
    [
      {
        title: "Advanced Infectious Disease Mechanisms",
        lessons: [
          {
            title: "Molecular Determinants of Pathogenesis",
            content: "Microbial pathogenesis involves coordinated interactions among microbial virulence factors, host tissues and immune responses. Molecular determinants may include adhesins, toxins, secretion systems, enzymes and mechanisms of immune evasion.",
          },
          {
            title: "Host Susceptibility and Disease Outcomes",
            content: "Disease outcomes vary according to host genetics, age, immune status, underlying conditions, microbiome composition and exposure characteristics. Understanding these variables is essential when interpreting differences in clinical severity.",
          },
          {
            title: "Persistent, Latent and Recurrent Infections",
            content: "Some pathogens establish long-term relationships with their hosts through persistence, latency or repeated cycles of infection. These states may involve immune evasion, altered gene expression or protected microbial reservoirs.",
          },
        ],
      },
      {
        title: "Advanced Clinical Microbiology Diagnostics",
        lessons: [
          {
            title: "Molecular Diagnostic Platforms",
            content: "Molecular diagnostics detect microbial nucleic acids or specific genetic markers. Techniques include polymerase chain reaction, quantitative PCR, sequencing and other validated amplification platforms. Interpretation must consider specimen quality and clinical context.",
          },
          {
            title: "Mass Spectrometry and Automated Identification",
            content: "Mass spectrometry-based microbial identification can compare protein profiles with reference databases. Automated identification systems combine selected biochemical or other analytical reactions to support routine laboratory identification.",
          },
          {
            title: "Diagnostic Accuracy and Test Evaluation",
            content: "Diagnostic test evaluation considers sensitivity, specificity, predictive values, likelihood ratios and reproducibility. Predictive values are influenced by disease prevalence, while test selection should reflect the clinical question.",
          },
        ],
      },
      {
        title: "Clinical Epidemiology and Infection Surveillance",
        lessons: [
          {
            title: "Epidemiological Measures in Infectious Disease",
            content: "Infectious disease epidemiology uses incidence, prevalence, attack rates, mortality measures and other indicators to describe disease patterns. The choice of measure depends on the population, study design and research objective.",
          },
          {
            title: "Healthcare-Associated Infection Surveillance",
            content: "Surveillance systems collect and analyse information on infections associated with healthcare. Reliable surveillance requires standard case definitions, consistent data collection, appropriate denominators and feedback to healthcare teams.",
          },
          {
            title: "Outbreak Analysis and Molecular Epidemiology",
            content: "Outbreak analysis combines descriptive epidemiology, laboratory evidence and investigation of possible exposure sources. Molecular epidemiology can help assess genetic relatedness among isolates, but findings must be interpreted alongside epidemiological evidence.",
          },
        ],
      },
      {
        title: "Research and Clinical Decision-Making",
        lessons: [
          {
            title: "Evidence-Based Clinical Microbiology",
            content: "Evidence-based clinical microbiology integrates laboratory findings, patient information, clinical guidelines and research evidence. Results should be communicated clearly, with attention to uncertainty and limitations.",
          },
          {
            title: "Antimicrobial Resistance in Clinical Practice",
            content: "Clinical resistance assessment requires interpretation of susceptibility results, resistance mechanisms, infection site and patient factors. Laboratory findings support clinical decisions but must be considered within the full clinical picture.",
          },
          {
            title: "Research Priorities in Medical Microbiology",
            content: "Research priorities include improved diagnostics, pathogen surveillance, antimicrobial resistance, vaccine development and understanding host-pathogen interactions. A strong research question should be relevant, answerable and supported by an appropriate methodology.",
          },
        ],
      },
    ],
    [
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
      "Mahon, Lehman and Manuselis — Textbook of Diagnostic Microbiology",
      "Bennett, Dolin and Blaser — Mandell, Douglas, and Bennett's Principles and Practice of Infectious Diseases",
    ]
  ),

  createCourse(
    "MIC503",
    "Advanced Virology and Viral Pathogenesis",
    "500L–600L",
    3,
    "Examines advanced viral molecular biology, replication strategies, virus-host interactions, viral evolution, pathogenesis, antiviral immunity, emerging viral diseases and contemporary approaches to virological research.",
    [
      "Analyse advanced viral genome organisation and replication.",
      "Explain molecular mechanisms of viral pathogenesis.",
      "Evaluate host immune responses to viral infection.",
      "Discuss viral evolution and emergence.",
      "Assess contemporary approaches to antiviral research.",
    ],
    [
      {
        title: "Advanced Viral Molecular Biology",
        lessons: [
          {
            title: "Viral Genome Organisation and Diversity",
            content: "Viral genomes may consist of DNA or RNA and may be single-stranded or double-stranded, linear or circular, and segmented or non-segmented. Genome organisation influences replication strategy, gene expression and evolutionary potential.",
          },
          {
            title: "Viral Replication Strategies",
            content: "Viruses use host cellular machinery and virus-encoded proteins to replicate their genomes and produce viral components. Replication strategies differ among viral groups and depend on genome type and the location of replication.",
          },
          {
            title: "Viral Assembly, Maturation and Release",
            content: "New viral particles are assembled from viral genomes and structural proteins. Maturation may involve cleavage or structural rearrangements, while release can occur through cell lysis, budding or other mechanisms.",
          },
        ],
      },
      {
        title: "Virus-Host Interactions and Pathogenesis",
        lessons: [
          {
            title: "Viral Attachment and Cellular Entry",
            content: "Viral infection begins when viral proteins interact with compatible host-cell receptors or attachment factors. Entry may occur through membrane fusion, endocytosis or other mechanisms, depending on the virus and host cell.",
          },
          {
            title: "Viral Tropism and Tissue Damage",
            content: "Viral tropism describes the preference of a virus for particular host species, tissues or cell types. It is influenced by receptor availability, intracellular compatibility and host defence mechanisms. Tissue damage may result from direct viral effects or immune-mediated injury.",
          },
          {
            title: "Viral Persistence and Latency",
            content: "Some viruses establish persistent infections with continued or intermittent production of viral material. Others enter latency, maintaining their genomes in host cells with limited gene expression before possible reactivation.",
          },
        ],
      },
      {
        title: "Antiviral Immunity and Viral Evolution",
        lessons: [
          {
            title: "Innate and Adaptive Antiviral Responses",
            content: "Innate antiviral defence includes interferon signalling, natural killer cell activity and intracellular restriction mechanisms. Adaptive immunity involves virus-specific antibodies and T lymphocytes that contribute to viral control and immune memory.",
          },
          {
            title: "Viral Mutation, Recombination and Reassortment",
            content: "Viral genetic variation can arise through mutation, recombination and, in segmented viruses, reassortment. These processes contribute to adaptation, antigenic change and the emergence of variants with altered biological properties.",
          },
          {
            title: "Immune Evasion and Antigenic Variation",
            content: "Viruses may evade host immunity by changing antigenic structures, interfering with antigen presentation, modifying immune signalling or establishing persistent infection. These mechanisms influence disease progression and vaccine effectiveness.",
          },
        ],
      },
      {
        title: "Emerging Viruses and Virological Research",
        lessons: [
          {
            title: "Emerging and Re-Emerging Viral Diseases",
            content: "Viral emergence is influenced by ecological disruption, animal-human interactions, travel, population density and viral evolution. Surveillance and interdisciplinary research are essential for identifying and responding to emerging threats.",
          },
          {
            title: "Antiviral Drug and Vaccine Research",
            content: "Antiviral research targets stages of the viral life cycle, including attachment, entry, genome replication, protein processing and release. Vaccine research aims to induce protective immune responses while evaluating safety and effectiveness.",
          },
          {
            title: "Advanced Virological Research Methods",
            content: "Virological research may involve molecular detection, genome sequencing, serology, cell-based assays and computational analysis. Research design must address biosafety, appropriate controls, reproducibility and ethical requirements.",
          },
        ],
      },
    ],
    [
      "Flint et al. — Principles of Virology",
      "Knipe and Howley — Fields Virology",
      "Carter and Saunders — Virology: Principles and Applications",
    ]
  ),  createCourse(
    "MIC504",
    "Advanced Environmental and Aquatic Microbiology",
    "500L–600L",
    3,
    "Examines microbial ecology in terrestrial and aquatic environments, biogeochemical cycling, microbial communities, environmental monitoring, water quality, pollution, bioremediation and microbial responses to environmental change.",
    [
      "Analyse microbial community structures in environmental systems.",
      "Explain microbial contributions to biogeochemical cycles.",
      "Evaluate microbial indicators of environmental quality.",
      "Discuss microbial pollution and bioremediation.",
      "Design research approaches for environmental microbiology.",
    ],
    [
      {
        title: "Advanced Environmental Microbial Ecology",
        lessons: [
          {
            title: "Structure of Environmental Microbial Communities",
            content: "Environmental microbial communities contain bacteria, archaea, fungi, viruses and microbial eukaryotes. Their composition and activity are influenced by nutrient availability, temperature, pH, moisture, oxygen and interactions with other organisms.",
          },
          {
            title: "Microbial Diversity and Community Dynamics",
            content: "Microbial diversity includes variation in species, genes and ecological functions. Community dynamics involve changes in abundance and activity over time in response to environmental conditions, disturbances and biological interactions.",
          },
          {
            title: "Microbial Adaptation to Extreme Environments",
            content: "Extremophilic microorganisms survive in environments with unusual temperature, salinity, acidity, pressure or other challenging conditions. Their adaptations may involve specialised enzymes, membrane structures and cellular protective systems.",
          },
        ],
      },
      {
        title: "Microorganisms in Biogeochemical Cycles",
        lessons: [
          {
            title: "Microbial Carbon Cycling",
            content: "Microorganisms participate in carbon fixation, decomposition, respiration and methane production or consumption. Their activities influence carbon movement through ecosystems and contribute to global climate processes.",
          },
          {
            title: "Microbial Nitrogen Cycling",
            content: "Microorganisms drive nitrogen transformations including nitrogen fixation, ammonification, nitrification, denitrification and anammox. These processes determine nitrogen availability and influence soil fertility and aquatic nutrient conditions.",
          },
          {
            title: "Sulfur and Phosphorus Transformations",
            content: "Microorganisms participate in sulfur oxidation and reduction, as well as phosphorus solubilisation and mineralisation. These activities influence nutrient availability, sediment chemistry and ecosystem productivity.",
          },
        ],
      },
      {
        title: "Aquatic Microbiology and Water Quality",
        lessons: [
          {
            title: "Microbial Ecology of Freshwater and Marine Systems",
            content: "Aquatic microbial communities occur in rivers, lakes, wetlands, oceans and sediments. Their distribution is influenced by salinity, light, nutrient concentrations, water movement and interactions within aquatic food webs.",
          },
          {
            title: "Microbial Indicators of Water Quality",
            content: "Indicator organisms are used to assess possible faecal contamination and the effectiveness of water treatment. Interpretation depends on sampling quality, indicator selection, analytical methods and relevant water quality standards.",
          },
          {
            title: "Microbiology of Wastewater Treatment",
            content: "Wastewater treatment uses microbial communities to remove organic matter and transform nutrients. Biological treatment systems depend on microbial activity, process conditions, oxygen supply and appropriate operational control.",
          },
        ],
      },
      {
        title: "Environmental Pollution and Research",
        lessons: [
          {
            title: "Microbial Degradation of Environmental Pollutants",
            content: "Microorganisms can transform or degrade selected organic pollutants through enzymatic and metabolic processes. The rate and extent of degradation depend on pollutant chemistry, microbial capability and environmental conditions.",
          },
          {
            title: "Bioremediation and Environmental Biotechnology",
            content: "Bioremediation uses biological systems to reduce, remove or transform environmental contaminants. Approaches may involve naturally occurring microbial communities or selected organisms, with careful evaluation of effectiveness and ecological risks.",
          },
          {
            title: "Environmental Monitoring and Research Design",
            content: "Environmental microbiology research combines field sampling, laboratory analysis and data interpretation. Good study design considers representative sampling, controls, replication, contamination prevention and suitable statistical methods.",
          },
        ],
      },
    ],
    [
      "Atlas and Bartha — Microbial Ecology: Fundamentals and Applications",
      "Maier, Pepper and Gerba — Environmental Microbiology",
      "Madigan et al. — Brock Biology of Microorganisms",
    ]
  ),

  createCourse(
    "MIC505",
    "Advanced Industrial Microbiology and Biotechnology",
    "500L–600L",
    3,
    "Explores postgraduate applications of microbial biotechnology in industrial production, advanced fermentation, metabolic engineering, bioprocess development, scale-up, product recovery, industrial sustainability and innovation.",
    [
      "Evaluate advanced microbial production systems.",
      "Analyse fermentation performance and process optimisation.",
      "Explain metabolic engineering for industrial applications.",
      "Assess downstream processing and product quality.",
      "Develop research approaches for industrial biotechnology.",
    ],
    [
      {
        title: "Advanced Industrial Microbial Systems",
        lessons: [
          {
            title: "Microbial Cell Factories",
            content: "Microbial cell factories are biological systems engineered or selected to manufacture useful products. Their performance depends on host physiology, genetic stability, pathway design, nutrient availability and process conditions.",
          },
          {
            title: "Host Selection and Production Performance",
            content: "Industrial host selection considers productivity, growth characteristics, safety, substrate utilisation, genetic stability and product quality. No single host is ideal for every production objective.",
          },
          {
            title: "Strain Stability and Production Consistency",
            content: "Strain stability is essential for reproducible industrial production. Genetic changes, selective pressures and process conditions can influence production performance over repeated cultivation cycles.",
          },
        ],
      },
      {
        title: "Advanced Fermentation and Bioprocess Optimisation",
        lessons: [
          {
            title: "Bioprocess Kinetics and Productivity",
            content: "Bioprocess analysis examines microbial growth, substrate consumption and product formation over time. Parameters such as specific growth rate, yield coefficient and volumetric productivity help evaluate process performance.",
          },
          {
            title: "Experimental Design and Process Optimisation",
            content: "Design of experiments provides a systematic way to investigate how process variables influence biological production. Statistical approaches can identify important factors and interactions while reducing unnecessary experimental effort.",
          },
          {
            title: "Scale-Up Challenges in Industrial Fermentation",
            content: "Scale-up introduces changes in mixing, oxygen transfer, heat removal and environmental gradients. A successful scale-up strategy must consider biological performance as well as engineering and economic constraints.",
          },
        ],
      },
      {
        title: "Metabolic Engineering and Bioproduct Development",
        lessons: [
          {
            title: "Engineering Microbial Metabolic Pathways",
            content: "Metabolic engineering modifies cellular pathways to improve production of selected compounds. It requires knowledge of pathway regulation, metabolic flux, competing reactions and cellular resource limitations.",
          },
          {
            title: "Microbial Production of High-Value Compounds",
            content: "Microbial systems can produce enzymes, organic acids, amino acids, vitamins, pharmaceutical intermediates and other high-value compounds. Production strategies depend on the target molecule and suitable biological host.",
          },
          {
            title: "Synthetic Biology in Industrial Production",
            content: "Synthetic biology combines genetic design, biological engineering and computational tools to develop new or improved biological functions. Industrial applications require evaluation of performance, stability, safety and economic feasibility.",
          },
        ],
      },
      {
        title: "Downstream Processing and Industrial Translation",
        lessons: [
          {
            title: "Recovery and Purification of Bioproducts",
            content: "Downstream processing separates desired products from cells, culture media and unwanted materials. The sequence of separation, concentration and purification steps depends on product location, stability and required purity.",
          },
          {
            title: "Industrial Quality and Regulatory Considerations",
            content: "Industrial biotechnology products must meet defined quality requirements. Manufacturing systems may require process validation, documentation, traceability, contamination control and compliance with relevant regulatory standards.",
          },
          {
            title: "Techno-Economic and Sustainability Evaluation",
            content: "Techno-economic evaluation examines the costs and commercial feasibility of a production process. Sustainability assessment considers energy, water, feedstocks, emissions, waste generation and the broader environmental impact.",
          },
        ],
      },
    ],
    [
      "Stanbury, Whitaker and Hall — Principles of Fermentation Technology",
      "Demain and Davies — Manual of Industrial Microbiology and Biotechnology",
      "Glick, Pasternak and Patten — Molecular Biotechnology",
    ]
  ),

  createCourse(
    "MIC506",
    "Advanced Antimicrobial Research and Resistance",
    "500L–600L",
    3,
    "Examines advanced antimicrobial resistance mechanisms, resistance evolution, surveillance, antimicrobial discovery, experimental evaluation, stewardship research and interdisciplinary approaches to addressing antimicrobial resistance.",
    [
      "Critically analyse molecular mechanisms of antimicrobial resistance.",
      "Evaluate the evolution and spread of resistance determinants.",
      "Discuss approaches to antimicrobial discovery and evaluation.",
      "Interpret antimicrobial resistance surveillance evidence.",
      "Develop research questions addressing antimicrobial resistance.",
    ],
    [
      {
        title: "Molecular and Genetic Basis of Resistance",
        lessons: [
          {
            title: "Genetic Determinants of Antimicrobial Resistance",
            content: "Resistance determinants may be encoded on chromosomes, plasmids and other mobile genetic elements. Their expression and distribution influence microbial susceptibility and the spread of resistance within and between populations.",
          },
          {
            title: "Regulation and Evolution of Resistance",
            content: "Resistance can emerge through mutation, selection and acquisition of genetic material. Regulatory changes may alter the expression of resistance genes, while antimicrobial exposure can favour organisms with survival advantages.",
          },
          {
            title: "Multidrug Resistance and Co-Resistance",
            content: "Multidrug resistance describes reduced susceptibility to multiple antimicrobial categories. Co-resistance may occur when different resistance determinants are carried together, allowing selection for one trait to maintain others.",
          },
        ],
      },
      {
        title: "Resistance Transmission and Epidemiology",
        lessons: [
          {
            title: "Horizontal Transfer of Resistance Genes",
            content: "Resistance genes can move between microorganisms through transformation, transduction and conjugation. Mobile genetic elements can facilitate this transfer and contribute to the spread of resistance across microbial populations.",
          },
          {
            title: "Clonal Spread and Resistance Dissemination",
            content: "Resistant strains can spread through transmission of successful microbial lineages. Understanding clonal spread requires combining epidemiological information with suitable molecular typing or genomic evidence.",
          },
          {
            title: "Global and One Health Resistance Surveillance",
            content: "Antimicrobial resistance surveillance examines resistance patterns across human, animal, food and environmental systems. One Health approaches support coordinated interpretation and response across sectors.",
          },
        ],
      },
      {
        title: "Antimicrobial Discovery and Evaluation",
        lessons: [
          {
            title: "Sources of New Antimicrobial Compounds",
            content: "Potential antimicrobial compounds may originate from microorganisms, plants, synthetic chemistry and computationally guided discovery. Candidate selection requires evidence of biological activity, selectivity and potential safety.",
          },
          {
            title: "Laboratory Evaluation of Antimicrobial Activity",
            content: "Laboratory evaluation may include standardised susceptibility assays, minimum inhibitory concentration determination and selected studies of antimicrobial interactions. Results require appropriate controls and validated interpretation criteria.",
          },
          {
            title: "Challenges in Antimicrobial Development",
            content: "Antimicrobial development faces challenges involving toxicity, pharmacological properties, resistance emergence, clinical effectiveness, manufacturing cost and commercial incentives. Promising laboratory findings do not automatically establish clinical usefulness.",
          },
        ],
      },
      {
        title: "Research, Stewardship and Policy",
        lessons: [
          {
            title: "Research Design in Antimicrobial Resistance",
            content: "Resistance research may involve surveillance studies, molecular characterisation, laboratory experiments, systematic reviews and intervention evaluations. Research questions should be clearly defined, with suitable sampling, controls and analytical methods.",
          },
          {
            title: "Antimicrobial Stewardship Research",
            content: "Stewardship research evaluates interventions designed to improve antimicrobial use. Outcomes may include prescribing quality, patient outcomes, resistance patterns and healthcare costs.",
          },
          {
            title: "Policy and Future Research Directions",
            content: "Responses to antimicrobial resistance require coordinated policy, infection prevention, surveillance, responsible antimicrobial use and innovation. Research priorities include new therapies, diagnostics, vaccines and improved understanding of resistance transmission.",
          },
        ],
      },
    ],
    [
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
      "Bennett, Dolin and Blaser — Mandell, Douglas, and Bennett's Principles and Practice of Infectious Diseases",
      "World Health Organization — Global Action Plan on Antimicrobial Resistance",
    ]
  ),  createCourse(
    "MIC701",
    "Advanced Research Methods in Microbiology",
    "PhD",
    4,
    "Develops advanced research competence in microbiology, covering research philosophy, critical literature evaluation, hypothesis development, experimental design, advanced data analysis, scientific integrity and independent research planning.",
    [
      "Critically evaluate research paradigms and methodologies.",
      "Develop original and testable microbiological research hypotheses.",
      "Design rigorous and reproducible research investigations.",
      "Evaluate advanced statistical and analytical approaches.",
      "Prepare defensible doctoral research proposals.",
    ],
    [
      {
        title: "Research Philosophy and Scientific Inquiry",
        lessons: [
          {
            title: "Nature and Philosophy of Scientific Research",
            content: "Scientific research is a systematic process of generating and evaluating knowledge through observation, experimentation, analysis and critical reasoning. Research philosophy examines assumptions about reality, knowledge and the methods through which scientific claims can be justified.",
          },
          {
            title: "Quantitative, Qualitative and Mixed Methods",
            content: "Quantitative research uses numerical measurements and statistical analysis. Qualitative research investigates experiences, meanings and processes, while mixed-methods research integrates both approaches to address complex research questions.",
          },
          {
            title: "Developing Original Research Questions",
            content: "A strong research question identifies a meaningful knowledge gap and establishes what an investigation intends to discover. It should be clear, focused, researchable and supported by existing scientific evidence.",
          },
        ],
      },
      {
        title: "Literature Review and Research Development",
        lessons: [
          {
            title: "Critical Evaluation of Scientific Literature",
            content: "Critical literature evaluation examines research objectives, study design, sample selection, analytical methods, findings, limitations and relevance. Researchers must distinguish strong evidence from unsupported interpretations and recognise conflicting findings.",
          },
          {
            title: "Systematic and Scoping Reviews",
            content: "Systematic reviews use predefined methods to identify, select and evaluate relevant studies addressing a specific question. Scoping reviews map the extent and nature of available evidence and identify areas requiring further investigation.",
          },
          {
            title: "Identifying Knowledge Gaps and Research Novelty",
            content: "A research gap is an unanswered or inadequately addressed question in existing knowledge. Research novelty may arise from new evidence, improved methods, new theoretical explanations or application of established knowledge to an unexplored context.",
          },
        ],
      },
      {
        title: "Advanced Experimental Design",
        lessons: [
          {
            title: "Hypothesis Development and Variable Identification",
            content: "A scientific hypothesis proposes a testable explanation or prediction. Research variables include independent, dependent and controlled variables, and their relationships should be defined before data collection.",
          },
          {
            title: "Sampling, Replication and Experimental Controls",
            content: "Sampling determines how study materials or participants are selected. Replication helps estimate variability and improve confidence in findings, while appropriate controls help distinguish experimental effects from background influences.",
          },
          {
            title: "Reproducibility and Research Validation",
            content: "Reproducibility requires transparent methods, reliable measurements, appropriate documentation and accessible analytical procedures. Validation examines whether methods and findings perform as intended under defined conditions.",
          },
        ],
      },
      {
        title: "Advanced Data Analysis and Research Communication",
        lessons: [
          {
            title: "Statistical Reasoning and Model Selection",
            content: "Statistical analysis should follow the research question, study design, data structure and assumptions of the selected method. Researchers must distinguish statistical significance from biological importance and avoid conclusions unsupported by the data.",
          },
          {
            title: "Interpretation of Complex Research Findings",
            content: "Research interpretation integrates statistical results, biological mechanisms, previous literature and study limitations. Alternative explanations and potential sources of bias should be considered before drawing conclusions.",
          },
          {
            title: "Doctoral Proposal and Research Defence",
            content: "A doctoral proposal presents the research problem, justification, literature foundation, objectives, hypotheses, methodology, analytical plan and expected contribution. A strong defence demonstrates command of the subject and the ability to justify methodological decisions.",
          },
        ],
      },
    ],
    [
      "Creswell and Creswell — Research Design",
      "Hulley et al. — Designing Clinical Research",
      "Day and Gastel — How to Write and Publish a Scientific Paper",
    ]
  ),

  createCourse(
    "MIC702",
    "Advanced Microbial Genomics and Bioinformatics",
    "PhD",
    4,
    "Provides doctoral-level training in microbial genome analysis, comparative genomics, metagenomics, transcriptomics, phylogenomics, computational biology and interpretation of large-scale microbial datasets.",
    [
      "Critically evaluate microbial genomic research.",
      "Explain advanced sequencing and genome analysis principles.",
      "Interpret comparative and functional genomic findings.",
      "Evaluate metagenomic and transcriptomic datasets.",
      "Develop computational approaches to microbiological research questions.",
    ],
    [
      {
        title: "Advanced Genomic Technologies",
        lessons: [
          {
            title: "Next-Generation and Long-Read Sequencing",
            content: "High-throughput sequencing technologies generate large volumes of nucleotide sequence data. Short-read platforms provide substantial sequencing depth, while long-read technologies can improve resolution of repetitive regions and complex genome structures.",
          },
          {
            title: "Sequencing Quality and Experimental Design",
            content: "Sequencing quality assessment considers read accuracy, coverage, contamination, duplication and sample representation. Appropriate experimental design includes biological replication, suitable controls and clearly defined sequencing objectives.",
          },
          {
            title: "Genome Assembly and Quality Assessment",
            content: "Genome assembly reconstructs genomic sequences from sequencing reads. Assembly evaluation considers completeness, fragmentation, contamination and consistency with expected biological characteristics.",
          },
        ],
      },
      {
        title: "Comparative and Functional Genomics",
        lessons: [
          {
            title: "Comparative Genome Analysis",
            content: "Comparative genomics investigates similarities and differences among microbial genomes. It can reveal conserved genes, genome rearrangements, gene gain and loss, evolutionary relationships and adaptations to different environments.",
          },
          {
            title: "Genome Annotation and Functional Prediction",
            content: "Genome annotation identifies genes and predicts their functions using sequence characteristics, databases and comparative evidence. Functional predictions require critical evaluation because sequence similarity does not always establish biological function.",
          },
          {
            title: "Phylogenomics and Evolutionary Inference",
            content: "Phylogenomics uses genomic information to investigate evolutionary relationships. Reliable inference requires appropriate sequence selection, alignment, evolutionary models and evaluation of uncertainty.",
          },
        ],
      },
      {
        title: "Metagenomics and Transcriptomics",
        lessons: [
          {
            title: "Shotgun Metagenomic Analysis",
            content: "Shotgun metagenomics examines genetic material recovered from environmental or host-associated microbial communities. It can reveal community composition and functional potential without requiring cultivation of every organism.",
          },
          {
            title: "16S rRNA and Marker-Gene Approaches",
            content: "Marker-gene sequencing uses selected genetic regions to investigate microbial community composition. The 16S rRNA gene is widely used for bacterial and archaeal studies, although primer choice and reference databases influence the results.",
          },
          {
            title: "Microbial Transcriptomics",
            content: "Transcriptomics examines RNA molecules expressed under defined conditions. It can reveal changes in gene expression, stress responses and metabolic activity, but RNA abundance does not always correspond directly to protein abundance or biological function.",
          },
        ],
      },
      {
        title: "Computational Microbiology and Research Applications",
        lessons: [
          {
            title: "Bioinformatics Workflows and Reproducibility",
            content: "Bioinformatics workflows combine computational tools for sequence processing, quality assessment, analysis and visualisation. Reproducible workflows require documented software versions, parameters, input data and analytical decisions.",
          },
          {
            title: "Genomic Epidemiology and Pathogen Surveillance",
            content: "Genomic epidemiology combines microbial genome data with epidemiological information to investigate transmission and population structure. Genomic similarity alone does not establish direct transmission without supporting contextual evidence.",
          },
          {
            title: "Integrative Multi-Omics Research",
            content: "Multi-omics research combines genomic, transcriptomic, proteomic and metabolomic information to investigate biological systems. Integration requires careful attention to data quality, experimental design, statistical methods and biological interpretation.",
          },
        ],
      },
    ],
    [
      "Brown — Genomes",
      "Lesk — Introduction to Bioinformatics",
      "Peplies et al. — Microbial Genomics and Bioinformatics research literature",
    ]
  ),

  createCourse(
    "MIC703",
    "Advanced Host-Microbe Interactions",
    "PhD",
    4,
    "Investigates molecular, cellular and ecological relationships between microorganisms and their hosts, including immune recognition, microbiome dynamics, microbial colonisation, immune regulation, symbiosis and disease-associated interactions.",
    [
      "Critically analyse molecular host-microbe interactions.",
      "Evaluate host immune responses to microbial communities.",
      "Explain microbiome structure and functional relationships.",
      "Assess mechanisms of microbial colonisation and immune modulation.",
      "Develop research approaches for host-microbe interaction studies.",
    ],
    [
      {
        title: "Molecular Foundations of Host-Microbe Interactions",
        lessons: [
          {
            title: "Recognition of Microbial Structures by Host Cells",
            content: "Host cells recognise microorganisms through pattern-recognition receptors that detect conserved microbial structures. These interactions initiate signalling pathways involved in inflammation, antimicrobial defence and immune coordination.",
          },
          {
            title: "Microbial Adhesion and Host Receptor Interactions",
            content: "Microorganisms may attach to host tissues through specific interactions between microbial surface structures and host molecules. These interactions influence colonisation, tissue preference and the early stages of infection.",
          },
          {
            title: "Host Cellular Signalling During Infection",
            content: "Microbial recognition can activate intracellular signalling pathways that regulate cytokine production, antimicrobial responses, cell survival and immune-cell recruitment. Pathogens may manipulate these pathways to promote their survival.",
          },
        ],
      },
      {
        title: "Microbiome Biology and Community Function",
        lessons: [
          {
            title: "Human and Animal Microbiome Organisation",
            content: "The microbiome includes microorganisms and their genetic and functional contributions within a particular environment. Host-associated microbiomes vary across anatomical sites and are influenced by diet, age, genetics, environment and medication exposure.",
          },
          {
            title: "Microbial Interactions and Community Stability",
            content: "Microbial communities are shaped by competition, cooperation, cross-feeding and environmental selection. Community stability depends on ecological interactions, resource availability and the ability of populations to recover from disturbance.",
          },
          {
            title: "Dysbiosis and Host Health",
            content: "Dysbiosis describes an altered microbial community associated with changes in composition or function. Associations between dysbiosis and disease require careful interpretation because changes may be causes, consequences or correlates of altered host physiology.",
          },
        ],
      },
      {
        title: "Immune Regulation and Microbial Adaptation",
        lessons: [
          {
            title: "Innate and Adaptive Immune Regulation",
            content: "Host-microbe relationships involve interactions between innate and adaptive immunity. Antigen-presenting cells, T lymphocytes, B lymphocytes and soluble immune mediators contribute to tolerance, protection and inflammatory regulation.",
          },
          {
            title: "Immune Tolerance and Beneficial Microorganisms",
            content: "Some host-associated microorganisms contribute to immune development and regulation. Host tolerance helps maintain beneficial relationships while preserving the ability to respond to harmful pathogens.",
          },
          {
            title: "Microbial Strategies for Immune Modulation",
            content: "Microorganisms may influence host immunity through secreted molecules, surface structures, metabolic products and interactions with immune cells. These effects may promote colonisation, persistence or disease depending on the biological context.",
          },
        ],
      },
      {
        title: "Advanced Research in Host-Microbe Biology",
        lessons: [
          {
            title: "Experimental Models of Host-Microbe Interactions",
            content: "Research models include cell cultures, organoids, animal models and carefully designed human studies. Each model captures selected aspects of host biology and has limitations that must be considered when interpreting results.",
          },
          {
            title: "Microbiome Data Analysis and Interpretation",
            content: "Microbiome research requires appropriate sampling, contamination control, sequencing quality assessment and statistical analysis. Researchers should account for compositional data properties, confounding factors and multiple comparisons.",
          },
          {
            title: "Translational Research and Therapeutic Applications",
            content: "Host-microbe research may inform probiotics, microbiome-based interventions, vaccines and new approaches to infection management. Translation requires evidence of safety, effectiveness, biological mechanisms and reproducibility.",
          },
        ],
      },
    ],
    [
      "Huffnagle and Noverr — The Microbiota in Health and Disease",
      "Kuby — Immunology",
      "Madigan et al. — Brock Biology of Microorganisms",
    ]
  ),  createCourse(
    "MIC704",
    "Advanced Microbial Pathogenesis and Infectious Disease",
    "PhD",
    4,
    "Provides advanced doctoral study of microbial disease mechanisms, pathogen evolution, host damage, immune evasion, infectious disease epidemiology, emerging pathogens and translational research in infectious disease biology.",
    [
      "Critically evaluate molecular mechanisms of microbial pathogenesis.",
      "Analyse pathogen evolution and adaptation.",
      "Explain interactions between virulence and host immunity.",
      "Evaluate evidence from infectious disease research.",
      "Develop original research questions in microbial pathogenesis.",
    ],
    [
      {
        title: "Advanced Molecular Pathogenesis",
        lessons: [
          {
            title: "Molecular Architecture of Virulence",
            content: "Virulence is influenced by coordinated microbial traits that support attachment, invasion, nutrient acquisition, immune evasion and transmission. The contribution of individual factors depends on the organism, host and infection environment.",
          },
          {
            title: "Secretion Systems and Host Cell Manipulation",
            content: "Some bacteria use specialised secretion systems to deliver proteins into host cells or surrounding environments. These proteins may alter host signalling, cellular structure, immune responses and intracellular survival.",
          },
          {
            title: "Pathogen-Induced Cellular Damage",
            content: "Pathogens can damage host tissues through toxins, enzymes, nutrient competition, cell invasion and disruption of normal cellular processes. Host inflammatory responses may also contribute to tissue injury.",
          },
        ],
      },
      {
        title: "Pathogen Evolution and Disease Emergence",
        lessons: [
          {
            title: "Evolution of Virulence and Transmission",
            content: "Pathogen evolution reflects interactions among genetic variation, selection, transmission opportunities and host environments. Increased virulence does not necessarily increase transmission, and evolutionary outcomes depend on ecological and biological trade-offs.",
          },
          {
            title: "Host Adaptation and Cross-Species Transmission",
            content: "Cross-species transmission occurs when a pathogen moves into a new host species. Successful establishment depends on compatibility with host receptors, cellular processes, immune defences and opportunities for onward transmission.",
          },
          {
            title: "Emergence of Novel Infectious Diseases",
            content: "Disease emergence may result from ecological disruption, microbial evolution, changes in host susceptibility and increased contact between populations. Surveillance and interdisciplinary investigation help identify emerging threats.",
          },
        ],
      },
      {
        title: "Host Damage and Disease Progression",
        lessons: [
          {
            title: "Inflammation and Immunopathology",
            content: "Inflammation contributes to pathogen control through immune-cell recruitment and antimicrobial activity. Excessive or prolonged inflammation may cause tissue injury, organ dysfunction and complications.",
          },
          {
            title: "Immune Evasion and Persistent Infection",
            content: "Pathogens may avoid immune clearance through antigenic variation, intracellular survival, immune suppression or persistence in protected anatomical sites. These mechanisms influence chronic and recurrent infections.",
          },
          {
            title: "Determinants of Disease Severity",
            content: "Disease severity reflects pathogen characteristics, host immunity, genetic factors, comorbidities, infection site and environmental influences. Research must consider these variables when comparing disease outcomes.",
          },
        ],
      },
      {
        title: "Doctoral Research in Infectious Disease",
        lessons: [
          {
            title: "Integrating Laboratory and Epidemiological Evidence",
            content: "Infectious disease research benefits from combining laboratory findings with clinical and epidemiological evidence. Integrated analysis can improve understanding of transmission, pathogen characteristics and disease outcomes.",
          },
          {
            title: "Critical Appraisal of Pathogenesis Research",
            content: "Critical appraisal examines the strength of experimental evidence, biological relevance of models, validity of measurements and limitations of conclusions. Researchers should distinguish demonstrated mechanisms from hypotheses requiring further testing.",
          },
          {
            title: "Developing Translational Research Questions",
            content: "Translational research connects fundamental discoveries with potential clinical or public health applications. Strong research questions identify a defined problem, an evidence-based rationale and a feasible route for evaluating impact.",
          },
        ],
      },
    ],
    [
      "Bennett, Dolin and Blaser — Mandell, Douglas, and Bennett's Principles and Practice of Infectious Diseases",
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
      "Casadevall and Pirofski — Host-Pathogen Interactions research literature",
    ]
  ),

  createCourse(
    "MIC705",
    "Advanced Microbial Biotechnology and Synthetic Biology",
    "PhD",
    4,
    "Explores original research in microbial biotechnology, synthetic biology, metabolic engineering, biological design, advanced bioprocessing, microbial cell factories, responsible innovation and translational applications.",
    [
      "Critically evaluate current developments in microbial biotechnology.",
      "Explain advanced principles of synthetic biological design.",
      "Analyse microbial metabolic engineering strategies.",
      "Evaluate the feasibility and safety of engineered biological systems.",
      "Develop original biotechnology research proposals.",
    ],
    [
      {
        title: "Advanced Synthetic Biology",
        lessons: [
          {
            title: "Engineering Principles in Biological Systems",
            content: "Synthetic biology applies engineering concepts to biological systems through the design, construction and evaluation of biological components and networks. Biological complexity means that engineered systems require experimental validation and iterative improvement.",
          },
          {
            title: "Biological Parts, Circuits and Genetic Networks",
            content: "Biological parts include promoters, coding sequences, regulatory elements and other functional DNA components. Genetic circuits combine these components to produce defined cellular behaviours, although performance can be influenced by host physiology and environmental conditions.",
          },
          {
            title: "Design-Build-Test-Learn Framework",
            content: "The design-build-test-learn framework organises biological engineering into iterative cycles. Researchers design a system, construct it, test its performance and use the resulting evidence to improve subsequent designs.",
          },
        ],
      },
      {
        title: "Advanced Metabolic Engineering",
        lessons: [
          {
            title: "Metabolic Network Reconstruction",
            content: "Metabolic network reconstruction represents biochemical reactions and relationships among metabolites and enzymes. Genome information, biochemical evidence and experimental measurements can be combined to develop computational models.",
          },
          {
            title: "Metabolic Flux Analysis",
            content: "Metabolic flux analysis estimates the distribution of reaction rates within cellular metabolic networks. It can reveal pathway bottlenecks, competing reactions and changes in cellular metabolism under different conditions.",
          },
          {
            title: "Improving Microbial Production Systems",
            content: "Microbial production systems can be improved by modifying pathway regulation, reducing competing reactions, improving precursor supply and balancing cellular resource allocation. Each intervention requires experimental assessment of its overall effect.",
          },
        ],
      },
      {
        title: "Advanced Bioprocess and Biotechnology Applications",
        lessons: [
          {
            title: "Integrated Biological Production Platforms",
            content: "Integrated production platforms combine engineered organisms, fermentation systems, monitoring technologies and downstream processing. Their design must account for biological performance, product quality and economic feasibility.",
          },
          {
            title: "Microbial Production of Novel Biomaterials",
            content: "Microorganisms can produce biopolymers, biosurfactants, specialised chemicals and other biomaterials. Research evaluates their properties, production efficiency, environmental impact and potential industrial applications.",
          },
          {
            title: "Computational Design and Machine Learning",
            content: "Computational methods and machine learning can support prediction of biological behaviour, identification of useful targets and analysis of complex datasets. Their outputs require validation against reliable experimental evidence.",
          },
        ],
      },
      {
        title: "Responsible Innovation and Doctoral Research",
        lessons: [
          {
            title: "Biosafety and Risk Assessment",
            content: "Engineered biological systems require risk assessment based on organism characteristics, intended use, exposure pathways and possible environmental effects. Appropriate containment and oversight should be established before research begins.",
          },
          {
            title: "Ethical and Regulatory Governance",
            content: "Responsible biotechnology considers human and environmental safety, fairness, transparency, public engagement and regulatory compliance. Researchers must understand relevant institutional and national requirements.",
          },
          {
            title: "Designing Original Synthetic Biology Research",
            content: "Doctoral research in synthetic biology should identify a significant knowledge gap, establish a testable design objective and define measurable outcomes. Research plans must include appropriate controls, validation and consideration of unintended effects.",
          },
        ],
      },
    ],
    [
      "Glick, Pasternak and Patten — Molecular Biotechnology",
      "Endy — Foundations for Engineering Biology",
      "Cameron, Bashor and Collins — A brief history of synthetic biology",
    ]
  ),

  createCourse(
    "MIC706",
    "Doctoral Seminar, Research Ethics and Scientific Publication",
    "PhD",
    4,
    "Develops advanced academic leadership, research ethics, scientific communication, doctoral seminar presentation, publication strategy, peer-review competence, grant writing and independent scholarly contribution in microbiology.",
    [
      "Defend original microbiological research before academic audiences.",
      "Apply ethical principles to advanced scientific investigations.",
      "Prepare manuscripts for peer-reviewed scientific publication.",
      "Critically evaluate peer-review and publication practices.",
      "Communicate original research findings effectively.",
    ],
    [
      {
        title: "Doctoral Scholarship and Academic Communication",
        lessons: [
          {
            title: "The Role of Doctoral Scholarship",
            content: "Doctoral scholarship requires independent thinking, critical engagement with evidence and an original contribution to knowledge. Candidates must demonstrate depth of understanding and the ability to justify research decisions.",
          },
          {
            title: "Scientific Seminar Preparation",
            content: "A scientific seminar should communicate the research problem, background, objectives, methodology, findings and implications in a logical sequence. Visual materials should clarify complex information without replacing scientific explanation.",
          },
          {
            title: "Defending Research Arguments",
            content: "Research defence requires clear reasoning, evidence-based responses and acknowledgement of uncertainty. Candidates should be prepared to explain methodological choices, interpret unexpected findings and recognise limitations.",
          },
        ],
      },
      {
        title: "Research Ethics and Integrity",
        lessons: [
          {
            title: "Principles of Responsible Research",
            content: "Responsible research requires honesty, transparency, accountability, fairness and respect for people, animals and the environment. Ethical review and appropriate oversight must be obtained where required before research activities begin.",
          },
          {
            title: "Plagiarism, Fabrication and Falsification",
            content: "Research misconduct includes plagiarism, fabrication of data and falsification of research records or results. Researchers must maintain accurate records, acknowledge contributions and report findings honestly.",
          },
          {
            title: "Authorship, Data Management and Conflicts of Interest",
            content: "Authorship should reflect meaningful scholarly contributions and follow relevant publication standards. Research data should be managed securely and transparently, while conflicts of interest should be disclosed and appropriately managed.",
          },
        ],
      },
      {
        title: "Scientific Writing and Publication",
        lessons: [
          {
            title: "Structure of a Scientific Manuscript",
            content: "A scientific manuscript commonly includes a title, abstract, introduction, methods, results, discussion and references. Each section serves a distinct purpose and should contribute to a coherent evidence-based argument.",
          },
          {
            title: "Journal Selection and Publication Strategy",
            content: "Journal selection should consider scope, readership, methodological expectations, publication policies and indexing claims. Researchers should avoid predatory journals and verify journal information through reliable sources.",
          },
          {
            title: "Peer Review and Responding to Reviewers",
            content: "Peer review evaluates the quality, originality and suitability of submitted research. Authors should respond to reviewers respectfully, address valid criticisms with evidence and explain clearly when a suggested change is not appropriate.",
          },
        ],
      },
      {
        title: "Grant Writing and Research Leadership",
        lessons: [
          {
            title: "Scientific Grant Proposal Development",
            content: "A grant proposal presents a research problem, rationale, objectives, methods, expected outcomes, timeline and budget. Strong proposals demonstrate scientific significance, feasibility and a clear contribution to the funding priorities.",
          },
          {
            title: "Research Project and Team Management",
            content: "Research leadership involves planning, coordination, supervision, resource management and communication. Effective teams establish responsibilities, timelines, documentation practices and mechanisms for resolving disagreements.",
          },
          {
            title: "Dissemination and Societal Impact of Research",
            content: "Research dissemination communicates findings through publications, conferences, teaching, policy engagement and public outreach. Impact should be evaluated through meaningful contributions to scientific knowledge, practice or society rather than publication counts alone.",
          },
        ],
      },
    ],
    [
      "Day and Gastel — How to Write and Publish a Scientific Paper",
      "Committee on Publication Ethics — Core Practices",
      "Resnik — The Ethics of Science: An Introduction",
    ]
  );

];