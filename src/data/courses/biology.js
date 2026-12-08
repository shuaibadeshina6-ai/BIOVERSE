import { COURSE_REQUIREMENTS } from "../curriculumStructure.js";

const createCourse = (code, title, academicLevel, creditUnits, description, learningOutcomes, modules, references) => ({
  id: `bio-${code.toLowerCase().replace(/\s+/g, "-")}`,
  code,
  title,
  discipline: "Biology",
  disciplineId: "biology",
  academicLevel,
  creditUnits,
  description,
  learningOutcomes,
  modules,
  assessmentStructure: {
    continuousAssessment: 30,
    examination: 70,
    components: [
      { name: "Assignments and Practical Reports", percentage: 10 },
      { name: "Tests and Quizzes", percentage: 10 },
      { name: "Practical Assessment", percentage: 10 },
      { name: "Final Examination", percentage: 70 },
    ],
  },
  references,
});

export const biologyCourses = [
  createCourse(
    "BIO 101",
    "Principles and Foundations of Biology",
    "100L", 3,
    "An introduction to the scope, principles, history and scientific foundations of biology, including the characteristics, organisation and diversity of living organisms.",
    [
      "Define biology and explain its major branches.",
      "Describe the characteristics of living organisms.",
      "Explain levels of biological organisation.",
      "Discuss the principles of cell theory.",
      "Explain basic biological processes.",
      "Apply scientific methods to biological investigations."
    ],
    [
      { title: "Introduction to Biology", topics: ["Definition and scope of biology", "Historical development of biological science", "Major branches of biology", "Biology and other scientific disciplines", "Importance of biological knowledge"] },
      { title: "Characteristics of Life", topics: ["Cellular organisation", "Metabolism", "Growth and development", "Reproduction", "Responsiveness and adaptation", "Homeostasis"] },
      { title: "Levels of Biological Organisation", topics: ["Atoms and molecules", "Organelles and cells", "Tissues and organs", "Organ systems and organisms", "Populations, communities and ecosystems", "Biosphere"] },
      { title: "Foundations of Cell Theory", topics: ["Historical development of cell theory", "Cell theory principles", "Prokaryotic and eukaryotic cells", "Unicellular and multicellular organisms", "Limitations and modern extensions of cell theory"] },
      { title: "Fundamental Biological Processes", topics: ["Nutrition", "Respiration and energy transformation", "Transport and excretion", "Reproduction and inheritance", "Growth and differentiation"] },
      { title: "Scientific Methods in Biology", topics: ["Observation and scientific questions", "Hypothesis formulation", "Experimental design", "Variables and controls", "Data collection and interpretation", "Scientific communication"] }
    ],
    ["Campbell et al. — Biology", "Raven et al. — Biology", "Sadava et al. — Life: The Science of Biology", "OpenStax — Biology 2e"]
  ),

  createCourse(
    "BIO 102",
    "Biological Diversity and Classification",
    "100L", 3,
    "An introduction to the diversity of life, principles of biological classification, taxonomy, nomenclature and evolutionary relationships among organisms.",
    [
      "Explain biological diversity and its significance.",
      "Describe the principles of taxonomy and systematics.",
      "Apply the basic rules of binomial nomenclature.",
      "Compare major groups of living organisms.",
      "Interpret simple evolutionary relationships.",
      "Explain the importance of biodiversity conservation."
    ],
    [
      { title: "Understanding Biological Diversity", topics: ["Concept and dimensions of biodiversity", "Genetic diversity", "Species diversity", "Ecosystem diversity", "Patterns of biodiversity"] },
      { title: "Taxonomy and Systematics", topics: ["History of biological classification", "Taxonomy and systematics", "Taxonomic hierarchy", "Species concepts", "Identification and classification"] },
      { title: "Biological Nomenclature", topics: ["Scientific naming conventions", "Binomial nomenclature", "Rules of biological naming", "Taxonomic authorities", "International nomenclature codes"] },
      { title: "Major Groups of Life", topics: ["Bacteria and Archaea", "Protists", "Fungi", "Plants", "Animals", "Comparative characteristics of major groups"] },
      { title: "Evolutionary Relationships", topics: ["Common ancestry", "Homologous and analogous features", "Cladistics", "Phylogenetic trees", "Molecular evidence of relationships"] },
      { title: "Biodiversity and Conservation", topics: ["Ecological and economic importance", "Threats to biodiversity", "Habitat loss and fragmentation", "Endangered species", "Conservation principles"] }
    ],
    ["Campbell et al. — Biology", "Raven et al. — Biology", "Hickman et al. — Integrated Principles of Zoology", "Simpson — Plant Systematics"]
  ),

  createCourse(
    "BIO 103",
    "Introduction to Cell Structure and Function",
    "100L", 3,
    "A foundational study of cellular organisation, membrane structure, organelles, cellular transport, energy transformation and cell division.",
    [
      "Explain the cell theory.",
      "Compare prokaryotic and eukaryotic cells.",
      "Identify major cellular organelles and their functions.",
      "Explain membrane transport mechanisms.",
      "Describe the cell cycle and cell division.",
      "Relate cellular structure to biological function."
    ],
    [
      { title: "Cell Biology Foundations", topics: ["Cell theory", "Cell size and organisation", "Microscopy and cell observation", "Cell diversity", "Structure-function relationships"] },
      { title: "Prokaryotic and Eukaryotic Cells", topics: ["Bacterial cell organisation", "Archaeal cell features", "Plant cells", "Animal cells", "Comparative cellular structures"] },
      { title: "Cellular Organelles", topics: ["Nucleus and nucleolus", "Mitochondria", "Chloroplasts", "Ribosomes", "Endoplasmic reticulum", "Golgi apparatus", "Lysosomes and peroxisomes"] },
      { title: "Cell Membranes and Transport", topics: ["Phospholipid bilayer", "Fluid mosaic model", "Membrane proteins", "Simple and facilitated diffusion", "Osmosis", "Active transport", "Endocytosis and exocytosis"] },
      { title: "Cellular Energy and Metabolism", topics: ["ATP and energy coupling", "Enzymes and metabolism", "Cellular respiration overview", "Photosynthesis overview", "Mitochondrial and chloroplast functions"] },
      { title: "Cell Growth and Division", topics: ["Cell cycle", "Interphase", "Mitosis", "Meiosis", "Cytokinesis", "Cell differentiation and programmed cell death"] }
    ],
    ["Alberts et al. — Molecular Biology of the Cell", "Lodish et al. — Molecular Cell Biology", "Campbell et al. — Biology", "OpenStax — Biology 2e"]
  ),

  createCourse(
    "BIO 104",
    "Principles of Genetics and Heredity",
    "100L", 3,
    "An introduction to inheritance, chromosomes, genes, Mendelian principles, genetic variation and the molecular foundations of heredity.",
    [
      "Define genetics and heredity.",
      "Explain the relationship between genes, DNA and chromosomes.",
      "State and apply Mendel's principles of inheritance.",
      "Distinguish genotype from phenotype.",
      "Explain basic patterns of inheritance.",
      "Describe the sources of genetic variation."
    ],
    [
      { title: "Foundations of Genetics", topics: ["History and scope of genetics", "Heredity and variation", "Genes and alleles", "Genotype and phenotype", "Chromosomes and inheritance"] },
      { title: "Mendelian Genetics", topics: ["Gregor Mendel's experiments", "Law of segregation", "Law of independent assortment", "Monohybrid crosses", "Dihybrid crosses", "Punnett squares"] },
      { title: "Patterns of Inheritance", topics: ["Dominance and recessiveness", "Incomplete dominance", "Codominance", "Multiple alleles", "Sex-linked inheritance", "Pedigree analysis"] },
      { title: "Chromosomes and Cell Division", topics: ["Chromosome structure", "Homologous chromosomes", "Mitosis and inheritance", "Meiosis and segregation", "Crossing over"] },
      { title: "Molecular Basis of Heredity", topics: ["DNA structure", "Genes and genetic information", "DNA replication overview", "RNA and protein synthesis overview", "Gene expression"] },
      { title: "Genetic Variation", topics: ["Mutation", "Recombination", "Independent assortment", "Environmental influences", "Genetic variation in populations"] }
    ],
    ["Pierce — Genetics: A Conceptual Approach", "Griffiths et al. — An Introduction to Genetic Analysis", "Snustad and Simmons — Principles of Genetics", "Campbell et al. — Biology"]
  ),

  createCourse(
    "BIO 105",
    "Principles of Ecology and Environmental Biology",
    "100L", 3,
    "An introduction to ecological principles, organism-environment interactions, ecosystems, population dynamics, energy flow and environmental challenges.",
    [
      "Define ecology and environmental biology.",
      "Explain levels of ecological organisation.",
      "Distinguish biotic and abiotic environmental factors.",
      "Describe ecosystem structure and function.",
      "Explain basic population dynamics.",
      "Discuss human impacts and environmental conservation."
    ],
    [
      { title: "Foundations of Ecology", topics: ["Definition and scope of ecology", "Historical development", "Organismal ecology", "Population ecology", "Community ecology", "Ecosystem ecology"] },
      { title: "Environmental Factors", topics: ["Temperature and light", "Water availability", "Soil properties", "Nutrients and minerals", "Biotic interactions", "Organismal adaptations"] },
      { title: "Ecosystem Structure", topics: ["Producers and consumers", "Decomposers", "Food chains and food webs", "Trophic levels", "Ecological pyramids", "Habitat and ecological niches"] },
      { title: "Energy Flow and Nutrient Cycling", topics: ["Primary productivity", "Energy transfer", "Carbon cycle", "Nitrogen cycle", "Phosphorus cycle", "Decomposition"] },
      { title: "Population and Community Ecology", topics: ["Population size and density", "Population growth", "Carrying capacity", "Competition and predation", "Mutualism and parasitism", "Community succession"] },
      { title: "Environmental Challenges", topics: ["Pollution", "Climate change", "Deforestation", "Habitat destruction", "Biodiversity loss", "Environmental management and conservation"] }
    ],
    ["Begon, Townsend and Harper — Ecology: From Individuals to Ecosystems", "Odum and Barrett — Fundamentals of Ecology", "Molles — Ecology: Concepts and Applications", "Campbell et al. — Biology"]
  ),

  createCourse(
    "BIO 106",
    "Evolutionary Biology and the Origin of Life",
    "100L", 3,
    "An introduction to the origin and history of life, evolutionary theories, natural selection, adaptation, speciation and evidence for biological evolution.",
    [
      "Explain major scientific hypotheses concerning the origin of life.",
      "Describe the historical development of evolutionary thought.",
      "Explain natural selection and other evolutionary mechanisms.",
      "Identify major evidence supporting evolution.",
      "Explain adaptation and speciation.",
      "Interpret basic evolutionary relationships."
    ],
    [
      { title: "Origin and Early History of Life", topics: ["Scientific study of life's origins", "Early Earth conditions", "Chemical evolution hypotheses", "Origin of biological molecules", "Protocell models", "Early microbial life"] },
      { title: "History of Evolutionary Thought", topics: ["Early ideas about species", "Lamarckian theory", "Darwin and Wallace", "Natural selection", "Modern evolutionary synthesis"] },
      { title: "Mechanisms of Evolution", topics: ["Mutation", "Natural selection", "Genetic drift", "Gene flow", "Recombination", "Non-random mating"] },
      { title: "Evidence for Evolution", topics: ["Fossil record", "Comparative anatomy", "Embryological evidence", "Biogeography", "Molecular and genetic evidence", "Observed evolutionary change"] },
      { title: "Adaptation and Speciation", topics: ["Natural and sexual selection", "Adaptive traits", "Reproductive isolation", "Allopatric speciation", "Sympatric speciation", "Adaptive radiation"] },
      { title: "Evolutionary History and Classification", topics: ["Phylogeny and common ancestry", "Evolutionary trees", "Major transitions in life's history", "Extinction and diversification", "Human evolution overview", "Evolution and biodiversity"] }
    ],
    ["Futuyma and Kirkpatrick — Evolution", "Ridley — Evolution", "Coyne and Orr — Speciation", "Campbell et al. — Biology"]
  ),
  createCourse(
    "BIO 201",
    "Molecular Biology and Gene Expression",
    "200L", 3,
    "A study of the molecular organisation of genetic material and the mechanisms of DNA replication, transcription, translation, gene regulation and molecular inheritance.",
    [
      "Explain DNA and RNA structures.",
      "Describe DNA replication and repair.",
      "Explain transcription and RNA processing.",
      "Describe translation and protein synthesis.",
      "Compare gene regulation in prokaryotes and eukaryotes.",
      "Discuss molecular mechanisms of genetic variation."
    ],
    [
      { title: "Molecular Foundations of Life", topics: ["Chemical structure of nucleic acids", "Nucleotide composition", "DNA double helix", "RNA structure and types", "Chromatin and genome organisation"] },
      { title: "DNA Replication", topics: ["Semiconservative replication", "Origins of replication", "DNA polymerases", "Leading and lagging strands", "Okazaki fragments", "Replication accuracy"] },
      { title: "DNA Repair and Recombination", topics: ["DNA damage", "Mismatch repair", "Base and nucleotide excision repair", "Double-strand break repair", "Homologous recombination", "Consequences of repair defects"] },
      { title: "Transcription and RNA Processing", topics: ["RNA polymerases", "Transcription initiation", "Elongation and termination", "Promoters and transcription factors", "RNA capping and polyadenylation", "RNA splicing"] },
      { title: "Translation and Protein Synthesis", topics: ["Genetic code", "Ribosome structure", "tRNA function", "Translation initiation", "Elongation and termination", "Protein folding and modification"] },
      { title: "Regulation of Gene Expression", topics: ["Operon models", "Transcriptional regulation", "Enhancers and silencers", "Epigenetic regulation", "RNA interference", "Environmental control of gene expression"] }
    ],
    ["Watson et al. — Molecular Biology of the Gene", "Alberts et al. — Molecular Biology of the Cell", "Lodish et al. — Molecular Cell Biology", "Pierce — Genetics: A Conceptual Approach"]
  ),

  createCourse(
    "BIO 202",
    "Biological Chemistry and Metabolism",
    "200L", 3,
    "An examination of the chemical principles underlying living systems, biological macromolecules, enzymes, metabolic pathways and energy transformations.",
    [
      "Describe the chemical basis of biological systems.",
      "Explain the structure and functions of biological macromolecules.",
      "Discuss enzyme activity and regulation.",
      "Explain major metabolic pathways.",
      "Describe cellular energy transformation.",
      "Relate metabolism to organismal function."
    ],
    [
      { title: "Chemical Foundations of Biology", topics: ["Atoms, ions and molecules", "Chemical bonds", "Water and biological systems", "Acids, bases and buffers", "pH and biological stability"] },
      { title: "Biological Macromolecules", topics: ["Carbohydrates", "Lipids", "Proteins and amino acids", "Nucleic acids", "Macromolecular structure-function relationships"] },
      { title: "Enzymes and Catalysis", topics: ["Enzyme structure", "Active sites", "Activation energy", "Michaelis-Menten concepts", "Enzyme inhibition", "Allosteric regulation and cofactors"] },
      { title: "Carbohydrate Metabolism", topics: ["Glycolysis", "Pyruvate oxidation", "Citric acid cycle", "Gluconeogenesis", "Glycogen metabolism", "Pentose phosphate pathway"] },
      { title: "Lipid and Protein Metabolism", topics: ["Fatty acid oxidation", "Fatty acid synthesis", "Ketone body metabolism", "Amino acid catabolism", "Urea cycle", "Protein turnover"] },
      { title: "Bioenergetics and Metabolic Regulation", topics: ["ATP production", "Electron transport chain", "Oxidative phosphorylation", "Chemiosmosis", "Metabolic integration", "Hormonal regulation of metabolism"] }
    ],
    ["Nelson and Cox — Lehninger Principles of Biochemistry", "Berg, Tymoczko, Gatto and Stryer — Biochemistry", "Voet and Voet — Biochemistry", "Campbell and Farrell — Biochemistry"]
  ),

  createCourse(
    "BIO 203",
    "Plant and Animal Structure and Organisation",
    "200L", 3,
    "A comparative study of the structural organisation of plants and animals, including tissues, organs, organ systems and adaptations to different environments.",
    [
      "Compare plant and animal cellular organisation.",
      "Describe major plant and animal tissues.",
      "Explain tissue differentiation and specialisation.",
      "Compare major organ systems.",
      "Relate biological structures to their functions.",
      "Explain structural adaptations to environmental conditions."
    ],
    [
      { title: "Comparative Biological Organisation", topics: ["Levels of structural organisation", "Plant and animal cells", "Cell differentiation", "Tissue organisation", "Organ and system organisation"] },
      { title: "Plant Tissues and Anatomy", topics: ["Meristematic tissues", "Epidermal tissues", "Ground tissues", "Vascular tissues", "Root, stem and leaf anatomy", "Secondary growth overview"] },
      { title: "Animal Tissues and Histology", topics: ["Epithelial tissue", "Connective tissue", "Muscular tissue", "Nervous tissue", "Tissue specialisation", "Histological methods"] },
      { title: "Plant Organ Systems", topics: ["Root systems", "Shoot systems", "Leaf structure", "Vascular transport", "Reproductive structures", "Plant structural adaptations"] },
      { title: "Animal Organ Systems", topics: ["Digestive systems", "Respiratory systems", "Circulatory systems", "Excretory systems", "Nervous and endocrine systems", "Reproductive systems"] },
      { title: "Comparative Adaptations", topics: ["Aquatic adaptations", "Terrestrial adaptations", "Desert adaptations", "Structural responses to environmental stress", "Evolutionary modification of structures", "Structure-function integration"] }
    ],
    ["Evert and Eichhorn — Raven Biology of Plants", "Mauseth — Botany: An Introduction to Plant Biology", "Mescher — Junqueira's Basic Histology", "Hickman et al. — Integrated Principles of Zoology"]
  ),

  createCourse(
    "BIO 204",
    "Principles of Physiology and Homeostasis",
    "200L", 3,
    "An integrated introduction to the physiological processes that maintain living systems, including membrane function, transport, coordination, metabolism and homeostatic regulation.",
    [
      "Explain the principles of physiological regulation.",
      "Describe membrane potentials and transport.",
      "Explain nervous and hormonal coordination.",
      "Discuss mechanisms of temperature and fluid regulation.",
      "Describe major physiological systems.",
      "Analyse basic homeostatic feedback mechanisms."
    ],
    [
      { title: "Foundations of Physiology", topics: ["Scope of physiology", "Structure-function relationships", "Internal environments", "Homeostasis", "Negative and positive feedback"] },
      { title: "Membrane Physiology", topics: ["Membrane permeability", "Diffusion and osmosis", "Active transport", "Ion channels", "Resting membrane potential", "Action potentials"] },
      { title: "Nervous and Endocrine Coordination", topics: ["Neuronal communication", "Synaptic transmission", "Neurotransmitters", "Hormone signalling", "Endocrine feedback", "Integration of nervous and hormonal responses"] },
      { title: "Transport and Exchange", topics: ["Circulatory principles", "Gas exchange", "Nutrient transport", "Water and ion balance", "Waste removal", "Transport adaptations"] },
      { title: "Energy Balance and Temperature Regulation", topics: ["Metabolic rate", "Energy expenditure", "Thermoregulation", "Endothermy and ectothermy", "Physiological stress responses", "Acclimatisation"] },
      { title: "Integrated Homeostatic Systems", topics: ["Blood glucose regulation", "Osmoregulation", "Acid-base balance", "Cardiovascular regulation", "Respiratory regulation", "Physiological responses to environmental change"] }
    ],
    ["Silverthorn — Human Physiology: An Integrated Approach", "Sherwood — Human Physiology: From Cells to Systems", "Hill, Wyse and Anderson — Animal Physiology", "Guyton and Hall — Textbook of Medical Physiology"]
  ),

  createCourse(
    "BIO 205",
    "Population Biology and Community Ecology",
    "200L", 3,
    "An advanced introduction to the dynamics of biological populations, species interactions, community structure, ecological succession and the processes shaping ecological communities.",
    [
      "Analyse population structure and growth.",
      "Explain density-dependent and density-independent regulation.",
      "Describe species interactions.",
      "Interpret ecological competition and predation.",
      "Explain community assembly and succession.",
      "Apply ecological models to population and conservation problems."
    ],
    [
      { title: "Population Structure and Demography", topics: ["Population size and density", "Age structure", "Sex ratios", "Birth and mortality rates", "Life tables", "Survivorship curves"] },
      { title: "Population Growth and Regulation", topics: ["Exponential growth", "Logistic growth", "Carrying capacity", "Density dependence", "Density independence", "Population fluctuations"] },
      { title: "Species Interactions", topics: ["Interspecific competition", "Predation", "Herbivory", "Parasitism", "Mutualism", "Commensalism"] },
      { title: "Community Structure", topics: ["Species richness and evenness", "Dominance and diversity", "Food webs", "Trophic interactions", "Keystone species", "Ecological niches"] },
      { title: "Community Assembly and Succession", topics: ["Colonisation", "Primary succession", "Secondary succession", "Facilitation and inhibition", "Disturbance and recovery", "Community stability"] },
      { title: "Ecological Models and Applications", topics: ["Population growth models", "Predator-prey models", "Competition models", "Species distribution", "Invasive species", "Ecological restoration and management"] }
    ],
    ["Begon, Townsend and Harper — Ecology: From Individuals to Ecosystems", "Krebs — Ecology: The Experimental Analysis of Distribution and Abundance", "Molles — Ecology: Concepts and Applications", "Gotelli — A Primer of Ecology"]
  ),

  createCourse(
    "BIO 206",
    "Evolution, Systematics and Phylogenetics",
    "200L", 3,
    "A study of evolutionary processes, population-level change, biological systematics and the reconstruction and interpretation of evolutionary relationships using morphological and molecular evidence.",
    [
      "Explain population-level evolutionary change.",
      "Analyse natural selection and genetic drift.",
      "Describe mechanisms of speciation.",
      "Explain principles of biological systematics.",
      "Interpret phylogenetic trees.",
      "Compare morphological and molecular approaches to evolutionary reconstruction."
    ],
    [
      { title: "Population Genetics Foundations", topics: ["Allele and genotype frequencies", "Hardy-Weinberg principle", "Conditions for genetic equilibrium", "Population variation", "Genetic structure"] },
      { title: "Evolutionary Mechanisms", topics: ["Natural selection", "Genetic drift", "Gene flow", "Mutation", "Non-random mating", "Sexual selection"] },
      { title: "Adaptation and Speciation", topics: ["Adaptive evolution", "Fitness and selection coefficients", "Reproductive isolation", "Allopatric speciation", "Sympatric speciation", "Hybridisation"] },
      { title: "Systematics and Classification", topics: ["Taxonomy and systematics", "Species concepts", "Character selection", "Homology and homoplasy", "Cladistic principles", "Classification systems"] },
      { title: "Phylogenetic Reconstruction", topics: ["Phylogenetic trees", "Cladograms and evolutionary hypotheses", "Maximum parsimony", "Distance-based methods", "Likelihood and Bayesian approaches", "Tree interpretation"] },
      { title: "Molecular Evolution and Applications", topics: ["Molecular clocks", "DNA sequence comparison", "Molecular markers", "Comparative genomics", "Biogeography", "Conservation and evolutionary applications"] }
    ],
    ["Futuyma and Kirkpatrick — Evolution", "Hartl and Clark — Principles of Population Genetics", "Hall — Phylogenetic Trees Made Easy", "Baum and Smith — Tree Thinking"]
  ),
  createCourse(
    "BIO 301",
    "Advanced Cell Biology and Cellular Signalling",
    "300L", 3,
    "An advanced examination of cellular architecture, intracellular organisation, membrane dynamics, signal transduction, cell-cycle regulation and cellular responses to environmental and molecular signals.",
    [
      "Analyse the structural and functional organisation of eukaryotic cells.",
      "Explain intracellular trafficking and membrane dynamics.",
      "Describe major cellular signalling pathways.",
      "Analyse cell-cycle regulation and checkpoints.",
      "Explain mechanisms of apoptosis and cellular senescence.",
      "Evaluate cellular responses to environmental and molecular stress."
    ],
    [
      { title: "Advanced Cellular Architecture", topics: ["Membrane compartmentalisation", "Cytoskeletal organisation", "Cellular polarity", "Organelle interactions", "Nuclear architecture", "Cellular organisation and function"] },
      { title: "Intracellular Transport and Membrane Dynamics", topics: ["Vesicular transport", "Endocytosis and exocytosis", "Protein sorting", "Endoplasmic reticulum quality control", "Golgi trafficking", "Lysosomal pathways"] },
      { title: "Cellular Communication", topics: ["Receptor-mediated signalling", "G-protein-coupled receptors", "Receptor tyrosine kinases", "Second messengers", "Calcium signalling", "Signal amplification and termination"] },
      { title: "Cell-Cycle Regulation", topics: ["Cyclins and cyclin-dependent kinases", "Cell-cycle checkpoints", "DNA damage responses", "Mitotic regulation", "Cell-cycle dysregulation", "Cancer-related signalling"] },
      { title: "Cell Death and Cellular Ageing", topics: ["Apoptosis", "Necrosis", "Autophagy", "Caspase activation", "Cellular senescence", "Programmed cell death in development"] },
      { title: "Cellular Stress and Adaptation", topics: ["Oxidative stress", "Endoplasmic reticulum stress", "Heat-shock responses", "Hypoxia responses", "Cellular repair mechanisms", "Experimental investigation of cell function"] }
    ],
    ["Alberts et al. — Molecular Biology of the Cell", "Lodish et al. — Molecular Cell Biology", "Pollard et al. — Cell Biology", "Karp — Cell and Molecular Biology"]
  ),

  createCourse(
    "BIO 302",
    "Developmental Biology and Organismal Differentiation",
    "300L", 3,
    "A study of the cellular, molecular and genetic mechanisms governing fertilisation, embryogenesis, tissue differentiation, organ formation, growth and regeneration across living organisms.",
    [
      "Explain the principles of developmental biology.",
      "Describe fertilisation and early embryonic development.",
      "Analyse mechanisms of cell differentiation.",
      "Explain developmental signalling and gene regulation.",
      "Compare major patterns of plant and animal development.",
      "Discuss developmental abnormalities and regeneration."
    ],
    [
      { title: "Foundations of Developmental Biology", topics: ["Historical foundations", "Developmental principles", "Cell potency", "Developmental genes", "Embryonic and post-embryonic development"] },
      { title: "Fertilisation and Early Development", topics: ["Gametogenesis", "Sperm-egg interaction", "Fertilisation mechanisms", "Cleavage", "Blastulation", "Gastrulation"] },
      { title: "Cell Fate and Differentiation", topics: ["Cell determination", "Differential gene expression", "Stem-cell biology", "Induction and competence", "Cell lineage", "Tissue differentiation"] },
      { title: "Pattern Formation and Organogenesis", topics: ["Embryonic axes", "Morphogen gradients", "Homeotic genes", "Neural development", "Organ formation", "Developmental signalling pathways"] },
      { title: "Plant Development and Growth", topics: ["Plant embryogenesis", "Meristem development", "Root and shoot formation", "Plant hormones", "Flower development", "Environmental control of development"] },
      { title: "Developmental Disorders and Regeneration", topics: ["Congenital developmental abnormalities", "Genetic causes of developmental disorders", "Tissue regeneration", "Developmental plasticity", "Evolution of developmental mechanisms", "Experimental developmental biology"] }
    ],
    ["Gilbert and Barresi — Developmental Biology", "Wolpert et al. — Principles of Development", "Slack — Essential Developmental Biology", "Taiz et al. — Plant Physiology and Development"]
  ),

  createCourse(
    "BIO 303",
    "Advanced Genetics and Molecular Inheritance",
    "300L", 3,
    "An advanced study of chromosome behaviour, gene interaction, genome organisation, molecular inheritance, mutation, recombination and the genetic basis of complex biological traits.",
    [
      "Analyse chromosome organisation and inheritance.",
      "Explain molecular mechanisms of mutation and recombination.",
      "Interpret complex inheritance patterns.",
      "Explain gene interactions and genetic mapping.",
      "Discuss epigenetic inheritance.",
      "Evaluate modern methods of genetic investigation."
    ],
    [
      { title: "Chromosome Organisation and Behaviour", topics: ["Chromatin structure", "Chromosome packaging", "Centromeres and telomeres", "Meiotic chromosome behaviour", "Chromosomal segregation", "Structural chromosome abnormalities"] },
      { title: "Gene Interaction and Inheritance", topics: ["Allelic interactions", "Epistasis", "Complementation", "Pleiotropy", "Polygenic inheritance", "Quantitative traits"] },
      { title: "Mutation and Genome Variation", topics: ["Point mutations", "Insertions and deletions", "Chromosomal mutations", "Transposable elements", "Mutagenesis", "DNA repair and mutation rates"] },
      { title: "Recombination and Genetic Mapping", topics: ["Crossing over", "Linkage analysis", "Recombination frequencies", "Two-point mapping", "Three-point mapping", "Interference and coincidence"] },
      { title: "Epigenetics and Gene Regulation", topics: ["DNA methylation", "Histone modifications", "Chromatin remodelling", "Genomic imprinting", "Non-coding RNA", "Environmental epigenetic influences"] },
      { title: "Modern Genetic Investigation", topics: ["Polymerase chain reaction", "DNA sequencing", "Genetic markers", "Genome-wide association studies", "Functional genomics", "Genetic data interpretation"] }
    ],
    ["Griffiths et al. — An Introduction to Genetic Analysis", "Pierce — Genetics: A Conceptual Approach", "Hartwell et al. — Genetics: From Genes to Genomes", "Klug et al. — Concepts of Genetics"]
  ),

  createCourse(
    "BIO 304",
    "Advanced Ecosystem Ecology and Biogeochemical Cycles",
    "300L", 3,
    "An advanced examination of ecosystem processes, productivity, energy transfer, nutrient cycling, ecosystem stability, environmental disturbance and interactions between biological and physical systems.",
    [
      "Analyse ecosystem structure and functioning.",
      "Explain primary productivity and energy budgets.",
      "Evaluate major biogeochemical cycles.",
      "Explain ecosystem stability and resilience.",
      "Analyse ecological responses to disturbance.",
      "Apply ecosystem principles to environmental management."
    ],
    [
      { title: "Ecosystem Theory and Organisation", topics: ["Ecosystem concepts", "Biotic and abiotic components", "Ecosystem boundaries", "Ecological networks", "Ecosystem classification", "Ecosystem services"] },
      { title: "Productivity and Energy Flow", topics: ["Gross primary productivity", "Net primary productivity", "Secondary productivity", "Energy transfer efficiency", "Trophic dynamics", "Ecological energy budgets"] },
      { title: "Biogeochemical Cycling", topics: ["Carbon cycling", "Nitrogen transformations", "Phosphorus cycling", "Sulphur cycling", "Water cycle", "Microbial roles in nutrient cycling"] },
      { title: "Ecosystem Regulation and Stability", topics: ["Ecosystem feedbacks", "Ecological resistance", "Ecological resilience", "Stability and biodiversity", "Food-web regulation", "Ecosystem thresholds"] },
      { title: "Disturbance and Global Change", topics: ["Natural disturbances", "Human-induced disturbances", "Climate change", "Land-use change", "Eutrophication", "Ecosystem degradation"] },
      { title: "Ecosystem Assessment and Management", topics: ["Ecological monitoring", "Ecosystem indicators", "Nutrient budgets", "Restoration ecology", "Environmental impact assessment", "Sustainable ecosystem management"] }
    ],
    ["Odum and Barrett — Fundamentals of Ecology", "Chapin, Matson and Vitousek — Principles of Terrestrial Ecosystem Ecology", "Schlesinger and Bernhardt — Biogeochemistry", "Begon, Townsend and Harper — Ecology"]
  ),

  createCourse(
    "BIO 305",
    "Population Genetics and Evolutionary Processes",
    "300L", 3,
    "A quantitative study of genetic variation within and among populations, evolutionary forces, population structure, adaptation, molecular evolution and the genetic foundations of biodiversity.",
    [
      "Apply Hardy-Weinberg principles to population data.",
      "Calculate allele and genotype frequencies.",
      "Analyse natural selection and genetic drift.",
      "Explain population differentiation and gene flow.",
      "Interpret molecular evidence of evolution.",
      "Evaluate genetic processes influencing biodiversity."
    ],
    [
      { title: "Population Genetic Foundations", topics: ["Alleles and genotype frequencies", "Hardy-Weinberg equilibrium", "Assumptions of equilibrium", "Genetic variation", "Population sampling", "Basic population genetic calculations"] },
      { title: "Natural Selection and Adaptation", topics: ["Selection coefficients", "Directional selection", "Stabilising selection", "Disruptive selection", "Balancing selection", "Fitness and adaptation"] },
      { title: "Genetic Drift and Population Structure", topics: ["Random genetic drift", "Founder effect", "Population bottlenecks", "Effective population size", "Inbreeding", "Population subdivision"] },
      { title: "Gene Flow and Speciation", topics: ["Migration and gene flow", "Genetic differentiation", "F-statistics introduction", "Reproductive isolation", "Hybrid zones", "Genetic basis of speciation"] },
      { title: "Molecular Evolution", topics: ["Molecular clocks", "Neutral theory", "Synonymous and nonsynonymous substitutions", "Molecular phylogenetics", "Sequence variation", "Comparative molecular evolution"] },
      { title: "Evolutionary Genetics Applications", topics: ["Conservation genetics", "Genetic diversity assessment", "Population viability", "Evolution of resistance", "Domestication and artificial selection", "Evolutionary data analysis"] }
    ],
    ["Hartl and Clark — Principles of Population Genetics", "Hedrick — Genetics of Populations", "Futuyma and Kirkpatrick — Evolution", "Lynch and Walsh — Genetics and Analysis of Quantitative Traits"]
  ),

  createCourse(
    "BIO 306",
    "Conservation Biology and Biodiversity Management",
    "300L", 3,
    "An integrated study of biodiversity, extinction processes, conservation genetics, protected areas, ecosystem restoration, conservation policy and sustainable management of biological resources.",
    [
      "Explain the scientific foundations of conservation biology.",
      "Assess threats to species and ecosystems.",
      "Analyse extinction risk and population viability.",
      "Explain the role of genetics in conservation.",
      "Evaluate protected-area and restoration strategies.",
      "Develop evidence-based biodiversity management approaches."
    ],
    [
      { title: "Foundations of Conservation Biology", topics: ["Scope and development of conservation biology", "Biodiversity values", "Species and ecosystem conservation", "Conservation priorities", "Ethical foundations of conservation"] },
      { title: "Threats to Biodiversity", topics: ["Habitat destruction", "Habitat fragmentation", "Overexploitation", "Invasive species", "Pollution", "Climate change and extinction"] },
      { title: "Population and Extinction Biology", topics: ["Small population problems", "Minimum viable populations", "Population viability analysis", "Extinction vortices", "Demographic stochasticity", "Risk assessment"] },
      { title: "Conservation Genetics", topics: ["Genetic diversity", "Inbreeding depression", "Genetic rescue", "Gene flow management", "Population connectivity", "Genetic monitoring"] },
      { title: "Conservation Strategies", topics: ["In-situ conservation", "Ex-situ conservation", "Protected-area design", "Wildlife corridors", "Community-based conservation", "Species recovery programmes"] },
      { title: "Restoration and Conservation Governance", topics: ["Ecological restoration", "Habitat rehabilitation", "Environmental legislation", "International conservation agreements", "Conservation economics", "Monitoring and evaluation"] }
    ],
    ["Primack — Essentials of Conservation Biology", "Groom, Meffe and Carroll — Principles of Conservation Biology", "Sodhi and Ehrlich — Conservation Biology for All", "Hunter and Gibbs — Fundamentals of Conservation Biology"]
  ),
  createCourse(
    "BIO 401",
    "Advanced Molecular Genetics and Genomics",
    "400L", 3,
    "An advanced exploration of genome organisation, gene regulation, genome variation, sequencing technologies, functional genomics and molecular approaches to understanding biological systems.",
    [
      "Analyse genome structure and organisation.",
      "Evaluate mechanisms of gene regulation.",
      "Explain modern genome sequencing approaches.",
      "Interpret genomic variation and gene annotation.",
      "Discuss functional genomics techniques.",
      "Evaluate applications and limitations of genomic technologies."
    ],
    [
      { title: "Genome Organisation and Architecture", topics: ["Genome size and complexity", "Gene and intergenic regions", "Repetitive DNA", "Chromatin organisation", "Structural genome variation", "Comparative genome architecture"] },
      { title: "Advanced Gene Regulation", topics: ["Transcriptional regulatory networks", "Enhancers and silencers", "Chromatin remodelling", "Epigenetic regulation", "Non-coding RNA", "Three-dimensional genome organisation"] },
      { title: "Genome Sequencing Technologies", topics: ["Sanger sequencing", "Next-generation sequencing", "Short-read sequencing", "Long-read sequencing", "Whole-genome sequencing", "Targeted sequencing strategies"] },
      { title: "Genome Annotation and Variation", topics: ["Gene prediction", "Functional annotation", "Single-nucleotide variants", "Insertions and deletions", "Copy-number variation", "Structural variants"] },
      { title: "Functional Genomics", topics: ["Transcriptomics", "Proteomics", "Metabolomics", "RNA sequencing", "Gene expression profiling", "CRISPR-based functional analysis"] },
      { title: "Genomic Applications and Interpretation", topics: ["Comparative genomics", "Genome-wide association studies", "Precision biology", "Disease-associated variants", "Agricultural genomics", "Ethical and technical limitations"] }
    ],
    ["Brown — Genomes", "Watson et al. — Molecular Biology of the Gene", "Alberts et al. — Molecular Biology of the Cell", "Strachan and Read — Human Molecular Genetics"]
  ),

  createCourse(
    "BIO 402",
    "Systems Biology and Integrative Biological Networks",
    "400L", 3,
    "An integrative study of biological systems through networks, mathematical modelling, dynamic interactions, systems-level data and computational approaches to understanding complex biological behaviour.",
    [
      "Explain the principles of systems biology.",
      "Represent biological interactions as networks.",
      "Interpret biological feedback and regulatory systems.",
      "Apply mathematical models to biological processes.",
      "Integrate molecular and physiological datasets.",
      "Evaluate systems-level approaches to biological research."
    ],
    [
      { title: "Foundations of Systems Biology", topics: ["Reductionist and systems approaches", "Biological complexity", "Emergent properties", "System boundaries", "Hierarchical organisation", "Systems biology research design"] },
      { title: "Biological Networks", topics: ["Gene regulatory networks", "Protein interaction networks", "Metabolic networks", "Signalling networks", "Network topology", "Network motifs"] },
      { title: "Mathematical Modelling", topics: ["Variables and parameters", "Ordinary differential equations", "Steady-state analysis", "Dynamic systems", "Model assumptions", "Biological interpretation of model outputs"] },
      { title: "Feedback and Regulatory Dynamics", topics: ["Positive feedback", "Negative feedback", "Feedforward regulation", "Oscillatory behaviour", "Robustness and sensitivity", "Biological control systems"] },
      { title: "Multi-Omics Integration", topics: ["Genomics and transcriptomics", "Proteomics", "Metabolomics", "Data normalisation", "Multi-layer network analysis", "Biological data integration"] },
      { title: "Systems Biology Applications", topics: ["Metabolic engineering", "Disease systems biology", "Developmental networks", "Ecological systems modelling", "Synthetic biology", "Reproducibility and model validation"] }
    ],
    ["Kitano — Foundations of Systems Biology", "Alon — An Introduction to Systems Biology", "Klipp et al. — Systems Biology in Practice", "Ingalls — Mathematical Modeling in Systems Biology"]
  ),

  createCourse(
    "BIO 403",
    "Advanced Environmental Biology and Global Change",
    "400L", 3,
    "An advanced examination of biological responses to global environmental change, climate systems, pollution, ecosystem transformation, environmental risk and sustainable biological management.",
    [
      "Analyse biological responses to environmental change.",
      "Explain climate-related effects on organisms and ecosystems.",
      "Evaluate pollution and environmental toxicology concepts.",
      "Interpret ecological consequences of land-use change.",
      "Assess environmental risks using biological indicators.",
      "Develop science-based environmental management strategies."
    ],
    [
      { title: "Global Environmental Change", topics: ["Global change science", "Climate system fundamentals", "Greenhouse effect", "Climate variability", "Global environmental trends", "Biological vulnerability"] },
      { title: "Biological Responses to Climate Change", topics: ["Species distribution shifts", "Phenological changes", "Thermal stress", "Ocean warming and acidification", "Adaptation and acclimatisation", "Ecological tipping points"] },
      { title: "Pollution and Biological Effects", topics: ["Air pollution", "Water pollution", "Soil contamination", "Persistent organic pollutants", "Heavy metal contamination", "Biological effects of pollutants"] },
      { title: "Land-Use Change and Ecosystem Transformation", topics: ["Deforestation", "Agricultural intensification", "Urbanisation", "Habitat fragmentation", "Desertification", "Freshwater and coastal ecosystem change"] },
      { title: "Environmental Monitoring and Risk Assessment", topics: ["Bioindicators", "Biomonitoring", "Environmental sampling", "Exposure assessment", "Ecological risk assessment", "Environmental impact assessment"] },
      { title: "Sustainability and Environmental Management", topics: ["Ecosystem-based management", "Nature-based solutions", "Climate adaptation", "Mitigation strategies", "Environmental governance", "Sustainable development"] }
    ],
    ["Begon, Townsend and Harper — Ecology: From Individuals to Ecosystems", "Schlesinger and Bernhardt — Biogeochemistry", "IPCC — Assessment Reports", "Newman — Fundamentals of Ecotoxicology"]
  ),

  createCourse(
    "BIO 404",
    "Advanced Research Methods and Experimental Biology",
    "400L", 3,
    "A practical and theoretical examination of experimental design, sampling, measurement, biological instrumentation, quantitative analysis, scientific reporting and research ethics.",
    [
      "Formulate testable biological research questions.",
      "Design controlled biological experiments.",
      "Select appropriate sampling methods.",
      "Apply statistical methods to biological datasets.",
      "Evaluate research validity and reproducibility.",
      "Prepare scientific reports and research proposals."
    ],
    [
      { title: "Scientific Research Foundations", topics: ["Research philosophy", "Scientific reasoning", "Research questions and objectives", "Hypothesis development", "Literature review", "Research gaps and significance"] },
      { title: "Experimental Design", topics: ["Independent and dependent variables", "Controls and treatments", "Randomisation", "Replication", "Factorial designs", "Bias and confounding variables"] },
      { title: "Biological Sampling and Measurement", topics: ["Population sampling", "Random and stratified sampling", "Sample-size considerations", "Measurement accuracy", "Precision and calibration", "Quality assurance"] },
      { title: "Laboratory and Field Methods", topics: ["Microscopy", "Spectrophotometry", "Chromatography", "Molecular biology techniques", "Field observation", "Biosafety and specimen handling"] },
      { title: "Biostatistics and Data Analysis", topics: ["Descriptive statistics", "Probability and distributions", "Hypothesis testing", "Correlation and regression", "Analysis of variance", "Graphical presentation and interpretation"] },
      { title: "Scientific Communication and Research Ethics", topics: ["Scientific report structure", "Research proposals", "Citation and referencing", "Data integrity", "Authorship and plagiarism", "Research ethics and reproducibility"] }
    ],
    ["Zar — Biostatistical Analysis", "Quinn and Keough — Experimental Design and Data Analysis for Biologists", "Gotelli and Ellison — A Primer of Ecological Statistics", "Creswell and Creswell — Research Design"]
  ),

  createCourse(
    "BIO 405",
    "Advanced Biotechnology and Biological Applications",
    "400L", 3,
    "An advanced introduction to the principles and applications of biotechnology, genetic engineering, molecular tools, tissue culture, bioprocessing and emerging biological technologies.",
    [
      "Explain major biotechnology principles and methods.",
      "Evaluate genetic engineering techniques.",
      "Describe plant and animal tissue culture applications.",
      "Explain industrial and environmental biotechnology.",
      "Analyse biotechnological applications in health and agriculture.",
      "Evaluate biosafety, ethical and regulatory concerns."
    ],
    [
      { title: "Foundations of Modern Biotechnology", topics: ["Historical development", "Traditional and modern biotechnology", "Biological production systems", "Biotechnology sectors", "Research and industrial applications", "Technology assessment"] },
      { title: "Genetic Engineering and Molecular Tools", topics: ["Restriction enzymes", "DNA ligation", "Recombinant DNA technology", "Cloning vectors", "Polymerase chain reaction", "Genome editing principles"] },
      { title: "Plant and Animal Biotechnology", topics: ["Plant tissue culture", "Micropropagation", "Somatic embryogenesis", "Animal cell culture", "Transgenic organisms", "Applications in agriculture and research"] },
      { title: "Industrial and Environmental Biotechnology", topics: ["Fermentation technology", "Bioreactors", "Enzyme technology", "Bioremediation", "Waste treatment", "Bioenergy and bioproducts"] },
      { title: "Medical and Molecular Biotechnology", topics: ["Molecular diagnostics", "Recombinant proteins", "Vaccine technologies", "Gene therapy principles", "Cell-based therapies", "Biopharmaceutical production"] },
      { title: "Biosafety, Ethics and Regulation", topics: ["Genetically modified organisms", "Risk assessment", "Containment and biosafety", "Bioethics", "Intellectual property", "Biotechnology regulation and public engagement"] }
    ],
    ["Brown — Gene Cloning and DNA Analysis", "Primrose and Twyman — Principles of Gene Manipulation and Genomics", "Glick, Pasternak and Patten — Molecular Biotechnology", "Smith — Biotechnology"]
  ),

  createCourse(
    "BIO 406",
    "Biodiversity Assessment and Ecological Restoration",
    "400L", 3,
    "An advanced study of biodiversity measurement, ecological survey methods, conservation planning, restoration principles, habitat recovery and evaluation of ecosystem rehabilitation.",
    [
      "Apply quantitative methods for biodiversity assessment.",
      "Design ecological surveys and monitoring programmes.",
      "Interpret species richness and diversity indices.",
      "Explain ecological restoration principles.",
      "Evaluate habitat rehabilitation strategies.",
      "Develop monitoring frameworks for restoration success."
    ],
    [
      { title: "Biodiversity Assessment Principles", topics: ["Biodiversity indicators", "Species richness and evenness", "Alpha, beta and gamma diversity", "Taxonomic and functional diversity", "Biodiversity inventories", "Conservation status assessment"] },
      { title: "Ecological Survey Techniques", topics: ["Quadrat sampling", "Transect sampling", "Capture-mark-recapture", "Remote sensing", "Environmental DNA introduction", "Sampling bias and survey limitations"] },
      { title: "Quantitative Biodiversity Analysis", topics: ["Shannon diversity index", "Simpson diversity index", "Species accumulation curves", "Rarefaction", "Community similarity", "Statistical comparison of communities"] },
      { title: "Principles of Ecological Restoration", topics: ["Ecological degradation", "Reference ecosystems", "Restoration targets", "Natural regeneration", "Assisted restoration", "Restoration planning"] },
      { title: "Habitat Rehabilitation Strategies", topics: ["Forest restoration", "Grassland restoration", "Wetland restoration", "Freshwater restoration", "Coastal and marine restoration", "Invasive species management"] },
      { title: "Restoration Monitoring and Evaluation", topics: ["Ecological success indicators", "Soil and vegetation recovery", "Species reintroduction", "Ecosystem function recovery", "Long-term monitoring", "Restoration reporting and adaptive management"] }
    ],
    ["Primack — Essentials of Conservation Biology", "Krebs — Ecological Methodology", "Magurran — Measuring Biological Diversity", "Perrow and Davy — Handbook of Ecological Restoration"]
  ),
  createCourse(
    "BIO 501",
    "Advanced Research Design and Methodology in Biological Sciences",
    "500L-600L", 3,
    "An advanced examination of research philosophy, experimental design, quantitative and qualitative methods, scientific reproducibility, research governance and independent biological investigation.",
    [
      "Develop advanced research questions and hypotheses.",
      "Design rigorous biological investigations.",
      "Select appropriate analytical methods.",
      "Critically evaluate scientific literature.",
      "Apply research ethics and integrity principles.",
      "Develop defensible postgraduate research proposals."
    ],
    [
      { title: "Advanced Research Philosophy", topics: ["Scientific epistemology", "Research paradigms", "Inductive and deductive reasoning", "Mechanistic and systems explanations", "Evidence and scientific uncertainty", "Interdisciplinary research"] },
      { title: "Advanced Research Design", topics: ["Experimental and observational studies", "Randomised designs", "Factorial experiments", "Longitudinal research", "Comparative studies", "Mixed-method approaches"] },
      { title: "Advanced Sampling and Measurement", topics: ["Sampling theory", "Power analysis", "Sample-size determination", "Measurement validity", "Reliability and calibration", "Sources of systematic and random error"] },
      { title: "Advanced Biostatistical Analysis", topics: ["Generalised linear models", "Multivariate analysis", "Mixed-effects models", "Survival analysis", "Bayesian approaches", "Statistical assumptions and diagnostics"] },
      { title: "Research Governance and Integrity", topics: ["Research ethics approval", "Responsible conduct of research", "Data management", "Authorship and publication ethics", "Research misconduct", "Open science and reproducibility"] },
      { title: "Postgraduate Research Development", topics: ["Critical literature synthesis", "Identifying research gaps", "Proposal development", "Research budgeting", "Thesis structure", "Scientific presentation and defence"] }
    ],
    ["Quinn and Keough — Experimental Design and Data Analysis for Biologists", "Zar — Biostatistical Analysis", "Creswell and Creswell — Research Design", "Day and Gastel — How to Write and Publish a Scientific Paper"]
  ),

  createCourse(
    "BIO 502",
    "Advanced Molecular and Cellular Systems",
    "500L-600L", 3,
    "An integrated postgraduate study of molecular interactions, cellular regulatory networks, organelle communication, molecular signalling, gene regulation and emerging experimental approaches in cell biology.",
    [
      "Evaluate advanced molecular mechanisms governing cellular function.",
      "Analyse cellular regulatory networks.",
      "Interpret molecular and cellular experimental evidence.",
      "Explain interactions between organelles and signalling pathways.",
      "Critically assess emerging cellular research technologies.",
      "Develop molecular hypotheses for biological investigation."
    ],
    [
      { title: "Advanced Molecular Organisation", topics: ["Genome architecture", "Chromatin dynamics", "Molecular complexes", "Protein interaction networks", "RNA-protein interactions", "Macromolecular assemblies"] },
      { title: "Cellular Regulatory Networks", topics: ["Gene regulatory networks", "Transcriptional control", "Post-transcriptional regulation", "Epigenetic regulation", "Post-translational regulation", "Network robustness"] },
      { title: "Advanced Cell Signalling", topics: ["Receptor signalling", "Kinase cascades", "Calcium-dependent signalling", "Nuclear receptor pathways", "Signal integration", "Pathway cross-talk"] },
      { title: "Organelle Communication and Homeostasis", topics: ["Mitochondrial dynamics", "Endoplasmic reticulum function", "Organelle contact sites", "Autophagy", "Proteostasis", "Cellular stress responses"] },
      { title: "Advanced Experimental Technologies", topics: ["Live-cell imaging", "Fluorescence microscopy", "Single-cell analysis", "CRISPR-based investigation", "Proteomic approaches", "Molecular interaction analysis"] },
      { title: "Molecular Systems Research", topics: ["Experimental hypothesis development", "Molecular pathway reconstruction", "Systems-level interpretation", "Data integration", "Research limitations", "Emerging directions in cell biology"] }
    ],
    ["Alberts et al. — Molecular Biology of the Cell", "Lodish et al. — Molecular Cell Biology", "Watson et al. — Molecular Biology of the Gene", "Pollard et al. — Cell Biology"]
  ),

  createCourse(
    "BIO 503",
    "Advanced Evolutionary and Population Biology",
    "500L-600L", 3,
    "An advanced study of evolutionary theory, quantitative population biology, adaptation, evolutionary dynamics, species interactions, phylogenetic inference and contemporary evolutionary research.",
    [
      "Critically evaluate modern evolutionary theory.",
      "Analyse quantitative evolutionary processes.",
      "Interpret complex population genetic patterns.",
      "Evaluate models of adaptation and speciation.",
      "Integrate ecological and evolutionary explanations.",
      "Develop research questions in evolutionary biology."
    ],
    [
      { title: "Contemporary Evolutionary Theory", topics: ["Modern evolutionary synthesis", "Extended evolutionary synthesis debates", "Natural selection and fitness", "Neutral and nearly neutral evolution", "Multilevel selection", "Evolutionary constraints"] },
      { title: "Advanced Quantitative Genetics", topics: ["Quantitative genetic variation", "Heritability", "Breeder's equation", "Genetic covariance", "Selection gradients", "Evolutionary response to selection"] },
      { title: "Advanced Population Dynamics", topics: ["Structured population models", "Density dependence", "Metapopulation theory", "Dispersal and connectivity", "Demographic stochasticity", "Population persistence"] },
      { title: "Speciation and Macroevolution", topics: ["Speciation mechanisms", "Reproductive isolation", "Hybridisation", "Adaptive radiation", "Macroevolutionary patterns", "Extinction and diversification"] },
      { title: "Phylogenetics and Comparative Evolution", topics: ["Molecular phylogenetics", "Phylogenetic comparative methods", "Ancestral-state reconstruction", "Molecular dating", "Trait evolution", "Historical biogeography"] },
      { title: "Evolutionary Research Applications", topics: ["Evolution of disease resistance", "Conservation evolution", "Evolutionary responses to climate change", "Experimental evolution", "Evolutionary medicine", "Research proposal development"] }
    ],
    ["Futuyma and Kirkpatrick — Evolution", "Hartl and Clark — Principles of Population Genetics", "Lynch and Walsh — Genetics and Analysis of Quantitative Traits", "Freckleton and Jetz — Comparative Methods in Evolutionary Biology"]
  ),

  createCourse(
    "BIO 504",
    "Advanced Ecosystem Science and Global Biogeochemistry",
    "500L-600L", 3,
    "A postgraduate examination of ecosystem processes, global biogeochemical cycles, ecosystem modelling, climate interactions, ecological feedbacks and the biological consequences of global environmental change.",
    [
      "Analyse ecosystem processes at multiple spatial and temporal scales.",
      "Evaluate global nutrient and energy cycles.",
      "Interpret ecosystem-climate feedback mechanisms.",
      "Assess ecosystem modelling approaches.",
      "Evaluate environmental change using biological evidence.",
      "Develop integrated ecosystem research strategies."
    ],
    [
      { title: "Advanced Ecosystem Theory", topics: ["Ecosystem organisation", "Hierarchical ecological processes", "Emergent ecosystem properties", "Ecosystem stability", "Ecological resilience", "Cross-scale interactions"] },
      { title: "Global Biogeochemical Cycles", topics: ["Global carbon cycle", "Nitrogen transformations", "Phosphorus limitation", "Sulphur cycling", "Trace-element cycling", "Human alteration of nutrient cycles"] },
      { title: "Climate-Ecosystem Interactions", topics: ["Carbon-climate feedbacks", "Vegetation-climate interactions", "Soil carbon dynamics", "Ocean biogeochemistry", "Permafrost and carbon release", "Ecosystem responses to extreme events"] },
      { title: "Ecosystem Modelling", topics: ["Process-based models", "Dynamic vegetation models", "Nutrient cycling models", "Ecosystem productivity models", "Model calibration", "Uncertainty and sensitivity analysis"] },
      { title: "Global Change Ecology", topics: ["Climate-driven distribution changes", "Biodiversity responses", "Ecosystem transformation", "Land-use effects", "Novel ecosystems", "Ecological tipping points"] },
      { title: "Ecosystem Research and Management", topics: ["Long-term ecological monitoring", "Ecosystem services assessment", "Restoration at landscape scales", "Nature-based climate solutions", "Integrated ecosystem management", "Research synthesis and policy communication"] }
    ],
    ["Chapin, Matson and Vitousek — Principles of Terrestrial Ecosystem Ecology", "Schlesinger and Bernhardt — Biogeochemistry", "Canadell and Pataki — Terrestrial Ecosystems in a Changing World", "IPCC — Assessment Reports"]
  ),

  createCourse(
    "BIO 505",
    "Advanced Conservation Science and Biodiversity Policy",
    "500L-600L", 3,
    "An advanced interdisciplinary study of conservation science, biodiversity governance, conservation planning, population viability, ecological economics, restoration and international environmental policy.",
    [
      "Evaluate advanced conservation frameworks.",
      "Analyse extinction risk and population viability.",
      "Integrate ecological and socioeconomic evidence.",
      "Assess conservation policies and governance structures.",
      "Develop biodiversity management strategies.",
      "Critically evaluate conservation interventions."
    ],
    [
      { title: "Advanced Conservation Science", topics: ["Conservation biology foundations", "Conservation prioritisation", "Biodiversity representation", "Ecological integrity", "Conservation evidence", "Adaptive conservation management"] },
      { title: "Population Viability and Species Recovery", topics: ["Population viability analysis", "Demographic modelling", "Genetic viability", "Species recovery planning", "Reintroduction biology", "Conservation translocations"] },
      { title: "Landscape and Ecosystem Conservation", topics: ["Landscape connectivity", "Protected-area networks", "Corridor design", "Community-based conservation", "Ecosystem restoration", "Transboundary conservation"] },
      { title: "Conservation Governance and Policy", topics: ["National biodiversity strategies", "Convention on Biological Diversity", "CITES", "Ramsar Convention", "International environmental governance", "Policy implementation"] },
      { title: "Conservation Economics and Society", topics: ["Ecosystem valuation", "Natural capital", "Conservation incentives", "Human-wildlife conflict", "Indigenous and local knowledge", "Environmental justice"] },
      { title: "Conservation Evaluation and Research", topics: ["Conservation effectiveness", "Monitoring frameworks", "Evidence-based interventions", "Conservation impact assessment", "Policy evaluation", "Independent conservation research"] }
    ],
    ["Primack — Essentials of Conservation Biology", "Groom, Meffe and Carroll — Principles of Conservation Biology", "Sodhi and Ehrlich — Conservation Biology for All", "Convention on Biological Diversity — Global Biodiversity Framework"]
  ),

  createCourse(
    "BIO 506",
    "Advanced Integrative and Interdisciplinary Biological Science",
    "500L-600L", 3,
    "An integrative postgraduate course connecting molecular biology, cellular systems, physiology, ecology, evolution and computational approaches to investigate complex biological problems.",
    [
      "Integrate concepts across major biological disciplines.",
      "Analyse multilevel biological interactions.",
      "Evaluate interdisciplinary scientific evidence.",
      "Apply systems thinking to complex biological problems.",
      "Assess emerging biological technologies.",
      "Develop an independent interdisciplinary research framework."
    ],
    [
      { title: "Integrative Biological Principles", topics: ["Biological hierarchy", "Molecular-to-organismal relationships", "Structure-function integration", "Biological regulation", "Evolutionary constraints", "Emergent properties"] },
      { title: "Molecular and Cellular Integration", topics: ["Gene networks and cellular function", "Cellular metabolism", "Signal integration", "Cellular adaptation", "Molecular stress responses", "Cellular communication"] },
      { title: "Organismal and Physiological Integration", topics: ["Physiological coordination", "Homeostatic systems", "Development and differentiation", "Environmental physiology", "Organismal adaptation", "Physiological trade-offs"] },
      { title: "Ecological and Evolutionary Integration", topics: ["Organism-environment interactions", "Evolutionary ecology", "Population processes", "Community dynamics", "Ecosystem functioning", "Biodiversity and resilience"] },
      { title: "Computational and Emerging Biology", topics: ["Biological data integration", "Systems biology", "Computational modelling", "Synthetic biology", "Multi-omics approaches", "Artificial intelligence in biological research"] },
      { title: "Interdisciplinary Research Development", topics: ["Complex biological problem formulation", "Cross-disciplinary literature synthesis", "Research design", "Evidence integration", "Scientific uncertainty", "Research proposal and presentation"] }
    ],
    ["Alberts et al. — Molecular Biology of the Cell", "Campbell et al. — Biology", "Kitano — Foundations of Systems Biology", "Futuyma and Kirkpatrick — Evolution"]
  ),
  createCourse(
    "BIO 601",
    "Frontiers in Theoretical and Experimental Biology",
    "PHD", 3,
    "A doctoral-level examination of contemporary theoretical and experimental approaches in biological science, emphasising original research, conceptual innovation, critical analysis and the development of new scientific knowledge.",
    [
      "Critically evaluate frontier theories in biological science.",
      "Develop original and testable research hypotheses.",
      "Design advanced experimental investigations.",
      "Integrate theoretical and empirical evidence.",
      "Evaluate methodological limitations and scientific uncertainty.",
      "Defend original biological research arguments."
    ],
    [
      { title: "Frontiers in Biological Theory", topics: ["Contemporary biological paradigms", "Complexity and emergence", "Evolutionary theory debates", "Biological organisation", "Integrative theoretical frameworks", "Unresolved questions in modern biology"] },
      { title: "Advanced Experimental Foundations", topics: ["Experimental innovation", "Causal inference", "Advanced controls and validation", "Experimental reproducibility", "Methodological triangulation", "Limitations of experimental models"] },
      { title: "Original Hypothesis Development", topics: ["Research problem identification", "Critical literature synthesis", "Conceptual model construction", "Hypothesis generation", "Falsifiability and testability", "Predictions and alternative explanations"] },
      { title: "Advanced Research Design", topics: ["Novel experimental approaches", "Complex factorial designs", "Longitudinal investigations", "Multi-scale studies", "Interdisciplinary methodology", "Research feasibility and risk"] },
      { title: "Scientific Argumentation and Evidence", topics: ["Evidence hierarchies", "Causal and correlational reasoning", "Competing hypotheses", "Scientific uncertainty", "Critical peer evaluation", "Research interpretation"] },
      { title: "Doctoral Research Development", topics: ["Original research proposal", "Research ethics", "Data stewardship", "Publication strategy", "Thesis development", "Doctoral defence and scientific communication"] }
    ],
    ["Kuhn — The Structure of Scientific Revolutions", "Popper — The Logic of Scientific Discovery", "Day and Gastel — How to Write and Publish a Scientific Paper", "Relevant current peer-reviewed primary research literature"]
  ),

  createCourse(
    "BIO 602",
    "Advanced Evolutionary Theory and Comparative Genomics",
    "PHD", 3,
    "A doctoral-level investigation of evolutionary mechanisms, comparative genomics, phylogenomic reconstruction, molecular adaptation, evolutionary development and unresolved questions in evolutionary science.",
    [
      "Critically evaluate advanced evolutionary theories.",
      "Analyse comparative genomic evidence.",
      "Assess phylogenomic inference methods.",
      "Investigate molecular signatures of adaptation.",
      "Evaluate evolutionary-developmental relationships.",
      "Develop original evolutionary research hypotheses."
    ],
    [
      { title: "Frontiers in Evolutionary Theory", topics: ["Modern evolutionary synthesis", "Contemporary extensions and debates", "Multilevel selection", "Developmental constraints", "Niche construction", "Evolutionary predictability"] },
      { title: "Comparative Genomics", topics: ["Genome evolution", "Gene duplication and loss", "Synteny and genome rearrangement", "Comparative genome annotation", "Orthology and paralogy", "Genome-wide evolutionary patterns"] },
      { title: "Phylogenomics and Evolutionary Inference", topics: ["Phylogenomic datasets", "Gene-tree and species-tree conflict", "Incomplete lineage sorting", "Horizontal gene transfer", "Molecular dating", "Phylogenomic uncertainty"] },
      { title: "Molecular Adaptation and Selection", topics: ["Positive selection", "Purifying selection", "Balancing selection", "Molecular convergence", "Adaptive introgression", "Genomic signatures of adaptation"] },
      { title: "Evolutionary Developmental Biology", topics: ["Evolution of developmental pathways", "Gene regulatory evolution", "Developmental modularity", "Morphological innovation", "Evolution of body plans", "Genotype-phenotype relationships"] },
      { title: "Original Evolutionary Research", topics: ["Research gap identification", "Comparative research design", "Evolutionary model selection", "Reproducible genomic analysis", "Critical interpretation", "Original doctoral research development"] }
    ],
    ["Futuyma and Kirkpatrick — Evolution", "Graur — Molecular and Genome Evolution", "Nei and Kumar — Molecular Evolution and Phylogenetics", "Relevant current peer-reviewed evolutionary genomics literature"]
  ),

  createCourse(
    "BIO 603",
    "Advanced Systems Biology, Network Theory and Computational Modelling",
    "PHD", 3,
    "A doctoral-level study of complex biological networks, mathematical and computational modelling, multi-omics integration, dynamic systems, uncertainty quantification and predictive biological research.",
    [
      "Develop mathematical representations of biological systems.",
      "Critically assess network inference methods.",
      "Integrate complex biological datasets.",
      "Evaluate dynamic and stochastic models.",
      "Assess uncertainty and model identifiability.",
      "Design original computational systems biology research."
    ],
    [
      { title: "Advanced Systems Theory", topics: ["Complex adaptive systems", "Emergence and self-organisation", "Nonlinear biological dynamics", "Hierarchical systems", "Robustness and resilience", "Systems-level causality"] },
      { title: "Advanced Network Theory", topics: ["Network topology", "Weighted and directed networks", "Network motifs", "Community detection", "Network centrality", "Dynamic biological networks"] },
      { title: "Mathematical and Computational Modelling", topics: ["Nonlinear differential equations", "Stochastic modelling", "Agent-based models", "Constraint-based modelling", "Parameter estimation", "Model identifiability"] },
      { title: "Multi-Omics and Data Integration", topics: ["Integrated genomics", "Transcriptomic networks", "Proteomic interaction systems", "Metabolic modelling", "Single-cell multi-omics", "Data harmonisation"] },
      { title: "Predictive Systems Biology", topics: ["Model validation", "Sensitivity analysis", "Uncertainty quantification", "Machine learning integration", "Predictive biological modelling", "Experimental model refinement"] },
      { title: "Original Computational Research", topics: ["Research question development", "Novel model construction", "Computational reproducibility", "Open research workflows", "Critical model evaluation", "Original doctoral research outputs"] }
    ],
    ["Alon — An Introduction to Systems Biology", "Ingalls — Mathematical Modeling in Systems Biology", "Newman — Networks", "Relevant current peer-reviewed computational biology literature"]
  ),

  createCourse(
    "BIO 604",
    "Frontiers in Global Ecology and Earth System Biology",
    "PHD", 3,
    "A doctoral-level examination of global ecological processes, Earth system interactions, biodiversity dynamics, ecosystem-climate feedbacks, ecological forecasting and biological responses to planetary change.",
    [
      "Critically analyse Earth system biological processes.",
      "Evaluate global ecological datasets and models.",
      "Investigate biodiversity responses to planetary change.",
      "Assess ecosystem-climate feedback mechanisms.",
      "Develop ecological forecasting approaches.",
      "Formulate original research on global biological change."
    ],
    [
      { title: "Earth System Biology", topics: ["Earth system components", "Biosphere-atmosphere interactions", "Biological regulation of Earth systems", "Global biogeochemical processes", "Planetary boundaries", "Earth system feedbacks"] },
      { title: "Global Biodiversity Dynamics", topics: ["Global biodiversity patterns", "Extinction and diversification", "Biogeographical change", "Community reorganisation", "Functional biodiversity", "Global conservation challenges"] },
      { title: "Ecosystem-Climate Feedbacks", topics: ["Carbon cycle-climate interactions", "Vegetation-climate feedbacks", "Ocean biological processes", "Soil carbon dynamics", "Extreme climate events", "Ecosystem tipping points"] },
      { title: "Ecological Forecasting and Modelling", topics: ["Species distribution models", "Dynamic ecosystem models", "Climate scenario analysis", "Forecast uncertainty", "Model-data integration", "Ecological early-warning systems"] },
      { title: "Planetary Change and Biological Responses", topics: ["Climate change biology", "Land-use transformation", "Global pollution", "Biological invasions", "Freshwater and marine change", "Adaptation and ecological resilience"] },
      { title: "Original Earth System Research", topics: ["Global research synthesis", "Long-term ecological datasets", "Cross-scale research design", "Research uncertainty", "Policy-relevant biological evidence", "Doctoral research development"] }
    ],
    ["Chapin, Matson and Vitousek — Principles of Terrestrial Ecosystem Ecology", "Schlesinger and Bernhardt — Biogeochemistry", "IPCC — Assessment Reports", "Relevant current peer-reviewed Earth system science literature"]
  ),

  createCourse(
    "BIO 605",
    "Advanced Conservation Genomics and Biodiversity Futures",
    "PHD", 3,
    "A doctoral-level investigation of conservation genomics, evolutionary rescue, population persistence, biodiversity futures, genomic monitoring and the integration of molecular evidence into conservation decisions.",
    [
      "Critically evaluate conservation genomics methods.",
      "Analyse genomic factors affecting population persistence.",
      "Assess evolutionary rescue and adaptive potential.",
      "Integrate genomic and ecological conservation evidence.",
      "Evaluate biodiversity policy using scientific research.",
      "Develop original conservation research frameworks."
    ],
    [
      { title: "Frontiers in Conservation Genomics", topics: ["Conservation genomic foundations", "Population genomic structure", "Genomic diversity", "Landscape genomics", "Genomic monitoring", "Technical and interpretative limitations"] },
      { title: "Evolutionary Potential and Population Persistence", topics: ["Adaptive genetic variation", "Inbreeding and genetic load", "Effective population size", "Genetic rescue", "Evolutionary rescue", "Long-term population viability"] },
      { title: "Genomics in Species Recovery", topics: ["Threatened population assessment", "Conservation translocations", "Assisted gene flow", "Captive breeding genetics", "Reintroduction planning", "Genomic decision support"] },
      { title: "Biodiversity Futures", topics: ["Future extinction risk", "Climate-driven range shifts", "Habitat connectivity", "Emerging conservation threats", "Ecosystem transformation", "Global biodiversity scenarios"] },
      { title: "Conservation Policy and Governance", topics: ["International biodiversity frameworks", "Genetic resource governance", "Conservation legislation", "Indigenous knowledge and rights", "Conservation finance", "Science-policy integration"] },
      { title: "Original Conservation Research", topics: ["Research gap identification", "Genomic conservation study design", "Ecological-genomic integration", "Conservation intervention evaluation", "Research ethics", "Original doctoral research and publication"] }
    ],
    ["Frankham, Ballou and Briscoe — Introduction to Conservation Genetics", "Allendorf, Luikart and Aitken — Conservation and the Genetics of Populations", "Primack — Essentials of Conservation Biology", "Relevant current peer-reviewed conservation genomics literature"]
  ),

  createCourse(
    "BIO 606",
    "Emerging Frontiers and Independent Doctoral Research in Biology",
    "PHD", 3,
    "A culminating doctoral course focused on emerging biological technologies, interdisciplinary scientific innovation, critical research synthesis, independent hypothesis development and the production and defence of original biological knowledge.",
    [
      "Evaluate emerging frontiers across biological disciplines.",
      "Critically synthesise interdisciplinary research evidence.",
      "Identify significant unresolved biological questions.",
      "Develop original and feasible doctoral research.",
      "Evaluate ethical and societal implications of biological innovation.",
      "Communicate and defend independent scientific contributions."
    ],
    [
      { title: "Emerging Frontiers in Biological Science", topics: ["Synthetic biology", "Single-cell and spatial biology", "Advanced genome engineering", "Systems and network biology", "Evolutionary developmental biology", "Emerging interdisciplinary discoveries"] },
      { title: "Advanced Biological Technologies", topics: ["Long-read and real-time sequencing", "Single-cell omics", "Spatial transcriptomics", "Advanced imaging", "High-throughput experimentation", "Artificial intelligence in biological discovery"] },
      { title: "Critical Research Synthesis", topics: ["Advanced systematic reviews", "Evidence synthesis", "Research controversy analysis", "Methodological comparison", "Meta-analysis principles", "Research uncertainty and knowledge gaps"] },
      { title: "Original Research Development", topics: ["Independent research problem formulation", "Novel hypothesis development", "Theoretical framework construction", "Advanced research design", "Feasibility and risk evaluation", "Originality assessment"] },
      { title: "Research Ethics and Scientific Responsibility", topics: ["Advanced research integrity", "Responsible biotechnology", "Biosafety and biosecurity principles", "Environmental and societal implications", "Responsible data and AI use", "Public communication of science"] },
      { title: "Doctoral Research Communication and Defence", topics: ["Thesis development", "High-quality scientific publication", "Peer-review responses", "Conference presentation", "Scientific argumentation", "Viva voce and research defence"] }
    ],
    ["Alberts et al. — Molecular Biology of the Cell", "Day and Gastel — How to Write and Publish a Scientific Paper", "National Academies — Fostering Integrity in Research", "Relevant current peer-reviewed literature across biological sciences"]
  ),
];

export default biologyCourses;