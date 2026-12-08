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

// ======================================================
// 100 LEVEL — FOUNDATIONAL MICROBIOLOGY
// ======================================================

export const microbiologyCourses = [
  createCourse(
    "MIC101",
    "Introduction to Microbiology",
    "100L",
    3,
    "Introduces the scope, history, fundamental concepts and importance of microbiology, including the study of microorganisms and their interactions with humans and the environment.",
    [
      "Define microbiology and explain its major branches.",
      "Describe the historical development of microbiology.",
      "Identify major groups of microorganisms.",
      "Explain the importance of microorganisms in everyday life.",
      "Discuss the contributions of important microbiologists.",
    ],
    [
      {
        title: "Foundations of Microbiology",
        topics: [
          "Definition and scope of microbiology",
          "Branches of microbiology",
          "Microorganisms and their characteristics",
          "Microbiology as a biological science",
        ],
      },
      {
        title: "History and Development",
        topics: [
          "Early observations of microorganisms",
          "Antonie van Leeuwenhoek",
          "Louis Pasteur and germ theory",
          "Robert Koch and microbial disease",
          "Development of modern microbiology",
        ],
      },
      {
        title: "Importance of Microorganisms",
        topics: [
          "Microorganisms in medicine",
          "Microorganisms in agriculture",
          "Microorganisms in food production",
          "Environmental and industrial applications",
        ],
      },
    ],
    [
      "Tortora, Funke and Case — Microbiology: An Introduction",
      "Madigan et al. — Brock Biology of Microorganisms",
    ]
  ),

  createCourse(
    "MIC102",
    "Microbial Diversity and Classification",
    "100L",
    3,
    "Explores the diversity of microbial life, major microbial groups and the principles used to classify and identify microorganisms.",
    [
      "Differentiate bacteria, archaea, fungi, protozoa and viruses.",
      "Explain basic principles of biological classification.",
      "Describe major microbial characteristics.",
      "Interpret basic microbial classification systems.",
    ],
    [
      {
        title: "Diversity of Microbial Life",
        topics: [
          "Overview of microbial diversity",
          "Prokaryotic and eukaryotic microorganisms",
          "Bacteria and archaea",
          "Fungi and microscopic algae",
          "Protozoa and viruses",
        ],
      },
      {
        title: "Microbial Classification",
        topics: [
          "Principles of taxonomy",
          "Classification and nomenclature",
          "Phenotypic classification",
          "Molecular approaches to classification",
        ],
      },
      {
        title: "Microbial Identification",
        topics: [
          "Morphological characteristics",
          "Physiological characteristics",
          "Biochemical identification",
          "Introduction to molecular identification",
        ],
      },
    ],
    [
      "Madigan et al. — Brock Biology of Microorganisms",
      "Willey, Sherwood and Woolverton — Prescott's Microbiology",
    ]
  ),

  createCourse(
    "MIC103",
    "Microbial Cell Structure and Organisation",
    "100L",
    3,
    "Examines the structural organisation of microbial cells, focusing on cellular components, their functions and differences between prokaryotic and eukaryotic cells.",
    [
      "Differentiate prokaryotic and eukaryotic cells.",
      "Identify major microbial cell structures.",
      "Explain the functions of cellular components.",
      "Describe bacterial cell wall organisation.",
      "Relate cellular structure to microbial survival.",
    ],
    [
      {
        title: "Cell Organisation",
        topics: [
          "Cell theory and microbial cells",
          "Prokaryotic cell organisation",
          "Eukaryotic cell organisation",
          "Differences between prokaryotic and eukaryotic cells",
        ],
      },
      {
        title: "Bacterial Cell Structure",
        topics: [
          "Cell wall and plasma membrane",
          "Cytoplasm and ribosomes",
          "Nucleoid and plasmids",
          "Capsules and slime layers",
          "Flagella, pili and fimbriae",
        ],
      },
      {
        title: "Eukaryotic Microbial Cells",
        topics: [
          "Fungal cell organisation",
          "Protozoan cell structures",
          "Organelles and their functions",
          "Structural adaptations in microorganisms",
        ],
      },
    ],
    [
      "Tortora, Funke and Case — Microbiology: An Introduction",
      "Alberts et al. — Molecular Biology of the Cell",
    ]
  ),

  createCourse(
    "MIC104",
    "Fundamentals of Microbial Physiology",
    "100L",
    3,
    "Introduces the basic physiological activities of microorganisms, including nutrition, metabolism, growth, environmental responses and survival.",
    [
      "Explain basic microbial nutritional requirements.",
      "Describe the major phases of microbial growth.",
      "Discuss environmental factors affecting microbial growth.",
      "Explain basic microbial metabolic processes.",
    ],
    [
      {
        title: "Microbial Nutrition",
        topics: [
          "Nutritional requirements",
          "Carbon and energy sources",
          "Macronutrients and micronutrients",
          "Nutritional categories of microorganisms",
        ],
      },
      {
        title: "Microbial Growth",
        topics: [
          "Binary fission",
          "Bacterial growth curve",
          "Generation time",
          "Factors affecting microbial growth",
        ],
      },
      {
        title: "Environmental Responses",
        topics: [
          "Temperature and microbial growth",
          "pH and osmotic pressure",
          "Oxygen requirements",
          "Adaptation and microbial survival",
        ],
      },
    ],
    [
      "Madigan et al. — Brock Biology of Microorganisms",
      "Willey, Sherwood and Woolverton — Prescott's Microbiology",
    ]
  ),

  createCourse(
    "MIC105",
    "Introduction to Microbiology Laboratory",
    "100L",
    2,
    "Introduces essential laboratory practices, microscopy, aseptic techniques, basic microbial culture methods and laboratory safety.",
    [
      "Apply basic microbiology laboratory safety procedures.",
      "Explain the principles of microscopy.",
      "Demonstrate the purpose of aseptic techniques.",
      "Describe basic microbial culture procedures.",
      "Recognise common laboratory equipment.",
    ],
    [
      {
        title: "Laboratory Safety and Equipment",
        topics: [
          "Microbiology laboratory rules",
          "Personal protective equipment",
          "Common laboratory equipment",
          "Handling and disposal of biological materials",
        ],
      },
      {
        title: "Microscopy",
        topics: [
          "Principles of light microscopy",
          "Parts of a compound microscope",
          "Magnification and resolution",
          "Microscope handling and maintenance",
        ],
      },
      {
        title: "Basic Laboratory Techniques",
        topics: [
          "Aseptic techniques",
          "Introduction to culture media",
          "Basic staining methods",
          "Introduction to microbial observation",
        ],
      },
    ],
    [
      "Cappuccino and Welsh — Microbiology: A Laboratory Manual",
      "Leboffe and Pierce — Microbiology: Laboratory Theory and Application",
    ]
  ),

  createCourse(
    "MIC106",
    "Microorganisms and Human Society",
    "100L",
    2,
    "Explores the relationships between microorganisms and human society, including beneficial applications, infectious diseases, food production and environmental processes.",
    [
      "Explain beneficial roles of microorganisms.",
      "Describe how microorganisms cause infectious diseases.",
      "Discuss microbial applications in food production.",
      "Explain the environmental importance of microorganisms.",
    ],
    [
      {
        title: "Microorganisms and Human Health",
        topics: [
          "Normal microbiota",
          "Pathogens and infectious diseases",
          "Microorganisms and public health",
          "Basic principles of infection prevention",
        ],
      },
      {
        title: "Microorganisms in Food and Industry",
        topics: [
          "Fermentation",
          "Food preservation",
          "Industrial microbial products",
          "Microorganisms in biotechnology",
        ],
      },
      {
        title: "Microorganisms and the Environment",
        topics: [
          "Decomposition and nutrient cycling",
          "Microorganisms in soil",
          "Wastewater treatment",
          "Bioremediation",
        ],
      },
    ],
    [
      "Madigan et al. — Brock Biology of Microorganisms",
      "Tortora, Funke and Case — Microbiology: An Introduction",
    ]
  ),

  // ======================================================
  // 200 LEVEL — INTERMEDIATE MICROBIOLOGY
  // ======================================================

  createCourse(
    "MIC201",
    "Bacterial Diversity and Systematics",
    "200L",
    3,
    "Studies bacterial diversity, classification, identification and evolutionary relationships.",
    [
      "Explain bacterial taxonomy and nomenclature.",
      "Describe major bacterial groups.",
      "Compare bacterial morphological and biochemical characteristics.",
      "Explain modern bacterial identification methods.",
    ],
    [
      {
        title: "Bacterial Taxonomy",
        topics: [
          "Principles of bacterial classification",
          "Bacterial nomenclature",
          "Taxonomic hierarchy",
          "Phylogenetic classification",
        ],
      },
      {
        title: "Bacterial Diversity",
        topics: [
          "Gram-positive bacteria",
          "Gram-negative bacteria",
          "Acid-fast bacteria",
          "Bacterial morphology and arrangements",
        ],
      },
      {
        title: "Bacterial Identification",
        topics: [
          "Biochemical identification",
          "Culture characteristics",
          "Molecular identification",
          "16S rRNA sequencing",
        ],
      },
    ],
    [
      "Bergey's Manual of Systematics of Archaea and Bacteria",
      "Madigan et al. — Brock Biology of Microorganisms",
    ]
  ),

  createCourse(
    "MIC202",
    "Microbial Genetics",
    "200L",
    3,
    "Introduces genetic organisation, gene expression, mutation, recombination and inheritance in microorganisms.",
    [
      "Describe microbial genetic material.",
      "Explain DNA replication and gene expression.",
      "Discuss mutation and genetic variation.",
      "Explain mechanisms of horizontal gene transfer.",
    ],
    [
      {
        title: "Microbial Genetic Material",
        topics: [
          "DNA and RNA organisation",
          "Bacterial chromosomes",
          "Plasmids and mobile genetic elements",
          "Gene organisation",
        ],
      },
      {
        title: "Gene Expression",
        topics: [
          "DNA replication",
          "Transcription",
          "Translation",
          "Regulation of gene expression",
        ],
      },
      {
        title: "Genetic Variation",
        topics: [
          "Mutation and mutagenesis",
          "Transformation",
          "Transduction",
          "Conjugation",
          "Recombination",
        ],
      },
    ],
    [
      "Snyder and Champness — Molecular Genetics of Bacteria",
      "Madigan et al. — Brock Biology of Microorganisms",
    ]
  ),

  createCourse(
    "MIC203",
    "Microbial Growth and Nutrition",
    "200L",
    3,
    "Examines microbial nutritional requirements, growth kinetics, environmental influences and population dynamics.",
    [
      "Classify microorganisms according to nutritional requirements.",
      "Explain microbial growth kinetics.",
      "Interpret microbial growth curves.",
      "Discuss environmental control of microbial growth.",
    ],
    [
      {
        title: "Microbial Nutritional Requirements",
        topics: [
          "Carbon and nitrogen requirements",
          "Macronutrients and trace elements",
          "Growth factors",
          "Nutritional classifications",
        ],
      },
      {
        title: "Growth Kinetics",
        topics: [
          "Binary fission",
          "Generation time calculations",
          "Growth curve phases",
          "Batch and continuous culture",
        ],
      },
      {
        title: "Environmental Control",
        topics: [
          "Temperature",
          "pH",
          "Water activity",
          "Oxygen availability",
          "Osmotic pressure",
        ],
      },
    ],
    [
      "Madigan et al. — Brock Biology of Microorganisms",
      "Willey, Sherwood and Woolverton — Prescott's Microbiology",
    ]
  ),

  createCourse(
    "MIC204",
    "Microbial Biochemistry and Metabolism",
    "200L",
    3,
    "Explores the biochemical foundations of microbial life, including energy production, enzyme activity and major metabolic pathways.",
    [
      "Explain enzyme function in microbial metabolism.",
      "Describe microbial energy generation.",
      "Compare aerobic and anaerobic respiration.",
      "Explain fermentation pathways.",
      "Relate metabolism to microbial growth.",
    ],
    [
      {
        title: "Biochemical Foundations",
        topics: [
          "Biomolecules in microbial cells",
          "Enzyme structure and function",
          "Enzyme kinetics",
          "Factors affecting enzyme activity",
        ],
      },
      {
        title: "Energy Metabolism",
        topics: [
          "ATP and energy transfer",
          "Glycolysis",
          "Citric acid cycle",
          "Electron transport and oxidative phosphorylation",
        ],
      },
      {
        title: "Alternative Metabolic Pathways",
        topics: [
          "Fermentation",
          "Anaerobic respiration",
          "Chemolithotrophy",
          "Photosynthetic microorganisms",
        ],
      },
    ],
    [
      "Nelson and Cox — Lehninger Principles of Biochemistry",
      "Madigan et al. — Brock Biology of Microorganisms",
    ]
  ),

  createCourse(
    "MIC205",
    "Microbial Ecology",
    "200L",
    3,
    "Studies interactions between microorganisms and their environments, including microbial communities, nutrient cycles and ecosystem processes.",
    [
      "Define microbial ecology.",
      "Explain microbial interactions.",
      "Describe microorganisms in major ecosystems.",
      "Discuss microbial contributions to nutrient cycling.",
    ],
    [
      {
        title: "Ecological Foundations",
        topics: [
          "Microbial habitats",
          "Microbial populations and communities",
          "Environmental adaptation",
          "Ecological niches",
        ],
      },
      {
        title: "Microbial Interactions",
        topics: [
          "Mutualism",
          "Commensalism",
          "Competition",
          "Parasitism",
          "Predation",
        ],
      },
      {
        title: "Microorganisms in Ecosystems",
        topics: [
          "Carbon cycle",
          "Nitrogen cycle",
          "Sulphur cycle",
          "Soil and aquatic microbiology",
        ],
      },
    ],
    [
      "Atlas and Bartha — Microbial Ecology",
      "Madigan et al. — Brock Biology of Microorganisms",
    ]
  ),

  createCourse(
    "MIC206",
    "Fundamentals of Immunology",
    "200L",
    3,
    "Introduces the immune system, host defence mechanisms, immune cells, antibodies and fundamental immune responses.",
    [
      "Describe the organisation of the immune system.",
      "Differentiate innate and adaptive immunity.",
      "Explain antigen-antibody interactions.",
      "Describe major immune cells and their functions.",
    ],
    [
      {
        title: "Immune System Organisation",
        topics: [
          "Primary and secondary lymphoid organs",
          "Immune cells",
          "Physical and chemical barriers",
          "Innate immunity",
        ],
      },
      {
        title: "Adaptive Immunity",
        topics: [
          "B lymphocytes",
          "T lymphocytes",
          "Antibodies and immunoglobulins",
          "Humoral and cell-mediated immunity",
        ],
      },
      {
        title: "Immune Responses",
        topics: [
          "Antigens and antibodies",
          "Antigen presentation",
          "Immunological memory",
          "Introduction to vaccination",
        ],
      },
    ],
    [
      "Abbas, Lichtman and Pillai — Cellular and Molecular Immunology",
      "Murphy and Weaver — Janeway's Immunobiology",
    ]
  ),

  // ======================================================
  // 300 LEVEL — ADVANCED UNDERGRADUATE MICROBIOLOGY
  // ======================================================

  createCourse(
    "MIC301",
    "Medical Microbiology",
    "300L",
    3,
    "Examines microorganisms associated with human diseases, their pathogenic mechanisms, transmission, diagnosis, prevention and control.",
    [
      "Classify medically important microorganisms.",
      "Explain mechanisms of microbial pathogenicity.",
      "Describe routes of disease transmission.",
      "Discuss principles of laboratory diagnosis.",
      "Explain infection prevention and control.",
    ],
    [
      {
        title: "Foundations of Medical Microbiology",
        topics: [
          "Normal microbiota and opportunistic pathogens",
          "Pathogenicity and virulence",
          "Infection and disease",
          "Routes of transmission",
        ],
      },
      {
        title: "Microbial Pathogenesis",
        topics: [
          "Adherence and colonisation",
          "Invasion and tissue damage",
          "Microbial toxins",
          "Host-pathogen interactions",
        ],
      },
      {
        title: "Diagnosis and Control",
        topics: [
          "Clinical specimen principles",
          "Microscopy and culture",
          "Laboratory identification",
          "Infection prevention and control",
        ],
      },
    ],
    [
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
      "Jawetz, Melnick and Adelberg's Medical Microbiology",
    ]
  ),

  createCourse(
    "MIC302",
    "Virology",
    "300L",
    3,
    "Explores viral structure, classification, replication, genetics, pathogenesis and the relationship between viruses and their hosts.",
    [
      "Describe viral structure and classification.",
      "Explain viral replication cycles.",
      "Discuss viral genetics and variation.",
      "Explain mechanisms of viral disease.",
      "Describe principles of antiviral control.",
    ],
    [
      {
        title: "Viral Structure and Classification",
        topics: [
          "General properties of viruses",
          "Capsids and envelopes",
          "Viral genomes",
          "Principles of viral taxonomy",
        ],
      },
      {
        title: "Viral Replication",
        topics: [
          "Attachment and entry",
          "Uncoating",
          "Genome replication",
          "Assembly and release",
        ],
      },
      {
        title: "Viral Pathogenesis and Control",
        topics: [
          "Host-virus interactions",
          "Viral transmission",
          "Antiviral immunity",
          "Vaccines and antiviral medicines",
        ],
      },
    ],
    [
      "Flint et al. — Principles of Virology",
      "Fields Virology",
    ]
  ),

  createCourse(
    "MIC303",
    "Medical Bacteriology",
    "300L",
    3,
    "Studies clinically important bacteria, their characteristics, disease associations, laboratory identification and antimicrobial susceptibility.",
    [
      "Identify major groups of pathogenic bacteria.",
      "Describe bacterial virulence factors.",
      "Relate bacterial characteristics to disease.",
      "Explain principles of bacteriological diagnosis.",
      "Discuss antimicrobial susceptibility testing.",
    ],
    [
      {
        title: "Pathogenic Bacterial Groups",
        topics: [
          "Gram-positive cocci",
          "Gram-negative cocci",
          "Enteric bacteria",
          "Mycobacteria",
          "Other clinically important bacteria",
        ],
      },
      {
        title: "Bacterial Diseases",
        topics: [
          "Respiratory bacterial infections",
          "Gastrointestinal infections",
          "Urinary tract infections",
          "Skin and soft tissue infections",
        ],
      },
      {
        title: "Laboratory Diagnosis",
        topics: [
          "Specimen quality and handling",
          "Culture and identification principles",
          "Biochemical testing",
          "Antimicrobial susceptibility principles",
        ],
      },
    ],
    [
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
      "Jawetz, Melnick and Adelberg's Medical Microbiology",
    ]
  ),

  createCourse(
    "MIC304",
    "Mycology and Fungal Diseases",
    "300L",
    3,
    "Examines fungal biology, classification, morphology, reproduction, ecology and medically important fungal diseases.",
    [
      "Describe fungal cell structure.",
      "Differentiate yeasts, moulds and dimorphic fungi.",
      "Explain fungal reproduction.",
      "Discuss medically important fungal infections.",
      "Describe basic mycological diagnosis.",
    ],
    [
      {
        title: "Fundamentals of Mycology",
        topics: [
          "General characteristics of fungi",
          "Fungal cell structure",
          "Yeasts and moulds",
          "Fungal reproduction and spores",
        ],
      },
      {
        title: "Fungal Diversity and Ecology",
        topics: [
          "Major fungal groups",
          "Fungi in soil and aquatic environments",
          "Fungal symbiosis",
          "Fungi in food and industry",
        ],
      },
      {
        title: "Medical Mycology",
        topics: [
          "Superficial and cutaneous mycoses",
          "Subcutaneous mycoses",
          "Systemic fungal infections",
          "Laboratory diagnosis of fungal disease",
        ],
      },
    ],
    [
      "Larone — Medically Important Fungi",
      "Deacon — Fungal Biology",
    ]
  ),

  createCourse(
    "MIC305",
    "Parasitology and Protozoology",
    "300L",
    3,
    "Studies medically and biologically important parasites, particularly protozoa and helminths, including their life cycles, host relationships and disease effects.",
    [
      "Classify major groups of parasites.",
      "Explain parasite-host relationships.",
      "Describe important parasite life cycles.",
      "Discuss parasitic disease transmission.",
      "Explain principles of parasitological diagnosis.",
    ],
    [
      {
        title: "Principles of Parasitology",
        topics: [
          "Parasite classification",
          "Hosts and vectors",
          "Parasitism and host relationships",
          "Life cycles and transmission",
        ],
      },
      {
        title: "Protozoology",
        topics: [
          "Intestinal protozoa",
          "Blood and tissue protozoa",
          "Protozoan reproduction",
          "Protozoan diseases",
        ],
      },
      {
        title: "Helminthology and Diagnosis",
        topics: [
          "Nematodes",
          "Cestodes",
          "Trematodes",
          "Parasitological specimen examination",
        ],
      },
    ],
    [
      "Roberts and Janovy — Foundations of Parasitology",
      "Garcia — Diagnostic Medical Parasitology",
    ]
  ),

  createCourse(
    "MIC306",
    "Environmental and Water Microbiology",
    "300L",
    3,
    "Explores microorganisms in natural and built environments, water quality, environmental contamination, sanitation and microbial indicators.",
    [
      "Describe microbial communities in environmental systems.",
      "Explain microbial roles in water and soil.",
      "Discuss microbial indicators of water quality.",
      "Explain environmental contamination and remediation.",
      "Describe principles of water microbiological assessment.",
    ],
    [
      {
        title: "Environmental Microbial Communities",
        topics: [
          "Soil microorganisms",
          "Aquatic microorganisms",
          "Airborne microorganisms",
          "Microbial interactions in ecosystems",
        ],
      },
      {
        title: "Water Microbiology",
        topics: [
          "Microbial contamination of water",
          "Indicator organisms",
          "Water quality assessment",
          "Water treatment and disinfection principles",
        ],
      },
      {
        title: "Environmental Health",
        topics: [
          "Wastewater microbiology",
          "Sanitation and public health",
          "Biodegradation",
          "Bioremediation principles",
        ],
      },
    ],
    [
      "Maier, Pepper and Gerba — Environmental Microbiology",
      "Atlas and Bartha — Microbial Ecology",
    ]
  ),

  // ======================================================
  // 400 LEVEL — SPECIALISED MICROBIOLOGY
  // ======================================================

  createCourse(
    "MIC401",
    "Advanced Medical Microbiology",
    "400L",
    3,
    "Provides an advanced examination of infectious agents, disease mechanisms, clinical microbiology and evidence-based approaches to infection diagnosis and control.",
    [
      "Analyse complex host-pathogen interactions.",
      "Evaluate clinical microbiological findings.",
      "Discuss emerging infectious diseases.",
      "Interpret principles of laboratory diagnosis.",
      "Evaluate infection control strategies.",
    ],
    [
      {
        title: "Advanced Pathogenesis",
        topics: [
          "Molecular mechanisms of virulence",
          "Immune evasion",
          "Persistent and latent infections",
          "Polymicrobial infections",
        ],
      },
      {
        title: "Clinical Microbiology",
        topics: [
          "Clinical specimen interpretation",
          "Diagnostic algorithms",
          "Emerging diagnostic technologies",
          "Quality assurance",
        ],
      },
      {
        title: "Infectious Disease Control",
        topics: [
          "Healthcare-associated infections",
          "Surveillance and outbreak investigation",
          "Antimicrobial stewardship",
          "Public health interventions",
        ],
      },
    ],
    [
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
      "Mandell, Douglas, and Bennett's Principles and Practice of Infectious Diseases",
    ]
  ),

  createCourse(
    "MIC402",
    "Advanced Microbial Genetics and Genomics",
    "400L",
    3,
    "Examines advanced microbial genetic systems, genome organisation, gene regulation, genome analysis and applications of microbial genomics.",
    [
      "Analyse microbial genome organisation.",
      "Explain advanced mechanisms of gene regulation.",
      "Discuss genomic variation and evolution.",
      "Evaluate applications of microbial genomics.",
    ],
    [
      {
        title: "Advanced Genetic Regulation",
        topics: [
          "Operons and regulatory networks",
          "Global gene regulation",
          "Small regulatory RNAs",
          "Epigenetic regulation in microorganisms",
        ],
      },
      {
        title: "Microbial Genomics",
        topics: [
          "Genome sequencing concepts",
          "Comparative genomics",
          "Genome annotation",
          "Mobile genetic elements",
        ],
      },
      {
        title: "Genomic Applications",
        topics: [
          "Molecular epidemiology",
          "Genomic surveillance",
          "Functional genomics",
          "Microbial evolution",
        ],
      },
    ],
    [
      "Snyder and Champness — Molecular Genetics of Bacteria",
      "Brown — Genomes",
    ]
  ),

  createCourse(
    "MIC403",
    "Industrial and Applied Microbiology",
    "400L",
    3,
    "Studies the application of microorganisms in industrial production, biotechnology, agriculture, environmental management and commercial processes.",
    [
      "Explain principles of industrial fermentation.",
      "Describe microbial production systems.",
      "Evaluate industrial applications of microorganisms.",
      "Discuss process optimisation and quality control.",
    ],
    [
      {
        title: "Industrial Microorganisms",
        topics: [
          "Selection of industrial strains",
          "Microbial strain improvement",
          "Culture preservation",
          "Industrial fermentation principles",
        ],
      },
      {
        title: "Bioprocessing",
        topics: [
          "Fermentation systems",
  // ======================================================
  // 500L–600L — POSTGRADUATE MICROBIOLOGY
  // ======================================================

  createCourse(
    "MIC501",
    "Advanced Microbial Physiology and Metabolism",
    "500L-600L",
    3,
    "Provides an advanced understanding of microbial physiological systems, metabolic regulation, energy conservation and adaptation to changing environments.",
    [
      "Analyse complex microbial metabolic pathways.",
      "Explain regulation of microbial metabolism.",
      "Evaluate microbial adaptation to environmental stress.",
      "Interpret advanced microbial physiological research.",
    ],
    [
      {
        title: "Advanced Microbial Metabolism",
        topics: [
          "Central metabolic pathways",
          "Metabolic flux and regulation",
          "Alternative energy conservation mechanisms",
          "Microbial metabolic networks",
        ],
      },
      {
        title: "Physiological Adaptation",
        topics: [
          "Stress response systems",
          "Osmotic and oxidative stress",
          "Nutrient limitation",
          "Microbial persistence and dormancy",
        ],
      },
      {
        title: "Research Applications",
        topics: [
          "Metabolic engineering",
          "Systems-level physiology",
          "Experimental approaches",
          "Critical evaluation of research findings",
        ],
      },
    ],
    [
      "Madigan et al. — Brock Biology of Microorganisms",
      "Nelson and Cox — Lehninger Principles of Biochemistry",
    ]
  ),

  createCourse(
    "MIC502",
    "Advanced Immunology and Host-Microbe Interactions",
    "500L-600L",
    3,
    "Investigates advanced immune mechanisms, host-microbe relationships, immune regulation and microbial strategies for influencing host responses.",
    [
      "Analyse advanced innate and adaptive immune mechanisms.",
      "Explain molecular host-pathogen interactions.",
      "Evaluate immune evasion mechanisms.",
      "Discuss immunological research methods.",
    ],
    [
      {
        title: "Advanced Immune Mechanisms",
        topics: [
          "Immune signalling pathways",
          "Cytokines and chemokines",
          "Antigen processing and presentation",
          "Immune regulation and tolerance",
        ],
      },
      {
        title: "Host-Microbe Relationships",
        topics: [
          "Microbiome and host health",
          "Immune evasion",
          "Chronic infection",
          "Host-microbe molecular communication",
        ],
      },
      {
        title: "Advanced Immunological Research",
        topics: [
          "Immunological assays",
          "Flow cytometry principles",
          "Immunological data interpretation",
          "Current research developments",
        ],
      },
    ],
    [
      "Murphy and Weaver — Janeway's Immunobiology",
      "Abbas, Lichtman and Pillai — Cellular and Molecular Immunology",
    ]
  ),

  createCourse(
    "MIC503",
    "Advanced Molecular Diagnostics",
    "500L-600L",
    3,
    "Examines advanced molecular approaches to detecting, identifying and characterising microorganisms, including diagnostic assay development and evaluation.",
    [
      "Explain advanced molecular diagnostic principles.",
      "Compare major nucleic acid detection techniques.",
      "Evaluate diagnostic sensitivity and specificity.",
      "Interpret molecular diagnostic findings.",
    ],
    [
      {
        title: "Molecular Diagnostic Foundations",
        topics: [
          "Nucleic acid extraction principles",
          "PCR and quantitative PCR",
          "Reverse transcription PCR",
          "Molecular probe technologies",
        ],
      },
      {
        title: "Advanced Diagnostic Technologies",
        topics: [
          "Next-generation sequencing",
          "Whole-genome sequencing",
          "Multiplex molecular assays",
          "Molecular epidemiology",
        ],
      },
      {
        title: "Diagnostic Evaluation",
        topics: [
          "Analytical and clinical sensitivity",
          "Specificity and predictive values",
          "Diagnostic quality assurance",
          "Interpretation of molecular results",
        ],
      },
    ],
    [
      "Persing et al. — Molecular Microbiology: Diagnostic Principles and Practice",
      "Green and Sambrook — Molecular Cloning: A Laboratory Manual",
    ]
  ),

  createCourse(
    "MIC504",
    "Microbial Genomics and Bioinformatics",
    "500L-600L",
    3,
    "Explores computational and genomic approaches for analysing microbial genomes, identifying genetic variation and understanding microbial evolution.",
    [
      "Explain microbial genome analysis workflows.",
      "Interpret basic genomic datasets.",
      "Discuss genome assembly and annotation.",
      "Evaluate bioinformatics applications in microbiology.",
    ],
    [
      {
        title: "Microbial Genome Analysis",
        topics: [
          "Genome sequencing technologies",
          "Sequence quality assessment",
          "Genome assembly",
          "Genome annotation",
        ],
      },
      {
        title: "Computational Analysis",
        topics: [
          "Biological sequence databases",
          "Sequence alignment",
          "Phylogenetic analysis",
          "Comparative genomics",
        ],
      },
      {
        title: "Genomics Applications",
        topics: [
          "Microbial outbreak investigation",
          "Antimicrobial resistance genomics",
          "Metagenomics",
          "Microbial evolutionary analysis",
        ],
      },
    ],
    [
      "Mount — Bioinformatics: Sequence and Genome Analysis",
      "Brown — Genomes",
    ]
  ),

  createCourse(
    "MIC505",
    "Advanced Epidemiology of Infectious Diseases",
    "500L-600L",
    3,
    "Examines the distribution, determinants, surveillance and control of infectious diseases using epidemiological principles and research evidence.",
    [
      "Analyse patterns of infectious disease occurrence.",
      "Explain transmission dynamics.",
      "Interpret epidemiological data.",
      "Evaluate outbreak investigation methods.",
      "Discuss One Health approaches to infectious disease control.",
    ],
    [
      {
        title: "Advanced Infectious Disease Epidemiology",
        topics: [
          "Incidence and prevalence",
          "Risk factors and disease determinants",
          "Transmission dynamics",
          "Basic reproductive number",
        ],
      },
      {
        title: "Surveillance and Investigation",
        topics: [
          "Disease surveillance systems",
          "Outbreak investigation principles",
          "Epidemiological study designs",
          "Interpretation of surveillance data",
        ],
      },
      {
        title: "Public Health Applications",
        topics: [
          "Infectious disease prevention",
          "Vaccination strategies",
          "Antimicrobial resistance surveillance",
          "One Health and global health security",
        ],
      },
    ],
    [
      "Nelson and Williams — Infectious Disease Epidemiology",
      "Rothman, Greenland and Lash — Modern Epidemiology",
    ]
  ),

  createCourse(
    "MIC506",
    "Research Methods and Scientific Communication in Microbiology",
    "500L-600L",
    3,
    "Develops advanced research skills, scientific reasoning, experimental design, research ethics, data interpretation and scientific communication.",
    [
      "Develop a scientifically defensible research question.",
      "Design appropriate microbiological investigations.",
      "Evaluate scientific literature critically.",
      "Interpret research data.",
      "Communicate research findings effectively.",
    ],
    [
      {
        title: "Research Design",
        topics: [
          "Research problems and hypotheses",
          "Literature review",
          "Experimental design",
          "Sampling and controls",
        ],
      },
      {
        title: "Research Analysis",
        topics: [
          "Quantitative and qualitative data",
          "Statistical reasoning",
          "Research reproducibility",
          "Scientific interpretation",
        ],
      },
      {
        title: "Scientific Communication",
        topics: [
          "Scientific writing",
          "Research presentations",
          "Publication ethics",
          "Referencing and citation",
          "Research proposal development",
        ],
      },
    ],
    [
      "Creswell and Creswell — Research Design",
      "Day and Gastel — How to Write and Publish a Scientific Paper",
    ]
  ),

  // ======================================================
  // PHD — DOCTORAL MICROBIOLOGY
  // ======================================================

  createCourse(
    "MIC701",
    "Advanced Research Frontiers in Microbiology",
    "PhD",
    3,
    "Critically examines emerging research directions, unresolved scientific questions and advanced theoretical developments across contemporary microbiology.",
    [
      "Critically evaluate contemporary microbiological research.",
      "Identify significant knowledge gaps.",
      "Develop original research questions.",
      "Defend scientific arguments using current evidence.",
    ],
    [
      {
        title: "Emerging Research Areas",
        topics: [
          "Microbial systems biology",
          "Microbiome research",
          "Synthetic microbiology",
          "Emerging infectious diseases",
        ],
      },
      {
        title: "Critical Literature Analysis",
        topics: [
          "Systematic literature evaluation",
          "Research limitations and uncertainty",
          "Conflicting scientific evidence",
          "Identification of research gaps",
        ],
      },
      {
        title: "Scientific Research Development",
        topics: [
          "Original research questions",
          "Research significance",
          "Scientific argumentation",
          "Doctoral seminar presentation",
        ],
      },
    ],
    [
      "Madigan et al. — Brock Biology of Microorganisms",
      "Current peer-reviewed microbiology research literature",
    ]
  ),

  createCourse(
    "MIC702",
    "Doctoral Research Design and Experimental Strategy",
    "PhD",
    3,
    "Develops the advanced methodological and conceptual skills required to design independent, rigorous and reproducible doctoral microbiology research.",
    [
      "Develop original doctoral research designs.",
      "Justify methodological choices.",
      "Evaluate experimental limitations.",
      "Develop reproducible research strategies.",
      "Defend research methodology.",
    ],
    [
      {
        title: "Advanced Research Design",
        topics: [
          "Research paradigms",
          "Hypothesis development",
          "Experimental and observational designs",
          "Methodological justification",
        ],
      },
      {
        title: "Experimental Strategy",
        topics: [
          "Sampling strategies",
          "Controls and replication",
          "Measurement validity",
          "Research bias and uncertainty",
        ],
      },
      {
        title: "Research Integrity",
        topics: [
          "Research ethics",
          "Biosafety and biosecurity principles",
          "Data management",
          "Reproducibility and transparency",
        ],
      },
    ],
    [
      "Creswell and Creswell — Research Design",
      "Montgomery — Design and Analysis of Experiments",
    ]
  ),

  createCourse(
    "MIC703",
    "Advanced Microbial Systems Biology",
    "PhD",
    3,
    "Investigates the integrated behaviour of microbial systems through molecular, computational, mathematical and experimental approaches.",
    [
      "Explain systems-level microbial organisation.",
      "Evaluate microbial interaction networks.",
      "Interpret systems biology models.",
      "Develop research questions using systems approaches.",
    ],
    [
      {
        title: "Systems Biology Foundations",
        topics: [
          "Biological networks",
          "Metabolic network organisation",
          "Gene regulatory networks",
          "Cellular systems integration",
        ],
      },
      {
        title: "Computational and Mathematical Approaches",
        topics: [
          "Network analysis",
          "Mathematical modelling",
          "Computational simulation",
          "Systems-level data integration",
        ],
      },
      {
        title: "Research Applications",
        topics: [
          "Microbial adaptation models",
          "Host-microbe systems",
          "Metabolic systems engineering",
          "Critical assessment of systems biology research",
        ],
      },
    ],
    [
      "Alon — An Introduction to Systems Biology",
      "Klipp et al. — Systems Biology: A Textbook",
    ]
  ),

  createCourse(
    "MIC704",
    "Doctoral Seminar in Microbial Pathogenesis",
    "PhD",
    3,
    "Provides an advanced research-based examination of microbial disease mechanisms, host interactions, pathogenic evolution and current research controversies.",
    [
      "Critically evaluate mechanisms of microbial pathogenesis.",
      "Analyse advanced host-pathogen research.",
      "Develop evidence-based scientific arguments.",
      "Present and defend original research perspectives.",
    ],
    [
      {
        title: "Molecular Pathogenesis",
        topics: [
          "Virulence regulation",
          "Host cell interactions",
          "Microbial immune evasion",
          "Molecular determinants of disease",
        ],
      },
      {
        title: "Research and Scientific Debate",
        topics: [
          "Evaluation of current literature",
          "Conflicting research findings",
          "Research limitations",
          "Scientific debate and argumentation",
        ],
      },
      {
        title: "Doctoral Seminar",
        topics: [
          "Research presentation",
          "Critical peer discussion",
          "Scientific defence",
          "Development of new research hypotheses",
        ],
      },
    ],
    [
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
      "Current peer-reviewed microbial pathogenesis literature",
    ]
  ),

  createCourse(
    "MIC705",
    "Advanced Antimicrobial Resistance Research",
    "PhD",
    3,
    "Examines antimicrobial resistance as an advanced research problem, including its molecular evolution, ecological drivers, genomic surveillance and public health implications.",
    [
      "Analyse molecular mechanisms of antimicrobial resistance.",
      "Evaluate the evolution and spread of resistance.",
      "Interpret antimicrobial resistance research.",
      "Develop original research questions.",
      "Evaluate One Health interventions.",
    ],
    [
      {
        title: "Molecular Resistance Mechanisms",
        topics: [
          "Resistance gene organisation",
          "Mobile genetic elements",
          "Resistance evolution",
          "Molecular mechanisms of resistance",
        ],
      },
      {
        title: "Resistance Surveillance",
        topics: [
          "Genomic surveillance",
          "Population-level resistance patterns",
          "Environmental resistance reservoirs",
          "Epidemiological interpretation",
        ],
      },
      {
        title: "Research and Intervention",
        topics: [
          "Antimicrobial stewardship research",
          "One Health frameworks",
          "Research ethics",
          "Evaluation of intervention evidence",
        ],
      },
    ],
    [
      "Walsh — Antibiotics: Actions, Origins, Resistance",
      "Current peer-reviewed antimicrobial resistance research literature",
    ]
  ),

  createCourse(
    "MIC706",
    "Doctoral Thesis Development and Research Defence",
    "PhD",
    6,
    "Supports the development, execution, documentation and defence of original doctoral research that contributes new knowledge to microbiology.",
    [
      "Develop a defensible doctoral research proposal.",
      "Conduct independent scientific research.",
      "Analyse and interpret original research findings.",
      "Produce a scholarly doctoral thesis.",
      "Defend original research before an academic examination panel.",
    ],
    [
      {
        title: "Doctoral Research Development",
        topics: [
          "Identification of an original research problem",
          "Advanced literature synthesis",
          "Research proposal development",
          "Methodological justification",
        ],
      },
      {
        title: "Research Execution and Analysis",
        topics: [
          "Independent research implementation",
          "Research data management",
          "Advanced data interpretation",
          "Scientific integrity and reproducibility",
        ],
      },
      {
        title: "Thesis and Defence",
        topics: [
          "Thesis organisation and writing",
          "Research publication",
          "Scientific presentation",
          "Doctoral examination and defence",
        ],
      },
    ],
    [
      "Day and Gastel — How to Write and Publish a Scientific Paper",
      "Relevant specialist literature determined by the doctoral research topic",
    ]
  ),
];

// ======================================================
// MICROBIOLOGY CURRICULUM SUMMARY
// ======================================================

export const microbiologyCurriculumSummary = {
  discipline: "Microbiology",
  disciplineId: "microbiology",
  academicLevels: [
    "100L",
    "200L",
    "300L",
    "400L",
    "500L-600L",
    "PhD",
  ],
  totalCourses: microbiologyCourses.length,
  coursesPerLevel: {
    "100L": 6,
    "200L": 6,
    "300L": 6,
    "400L": 6,
    "500L-600L": 6,
    "PhD": 6,
  },
  requirements: COURSE_REQUIREMENTS,
  status: "Proposed academic curriculum",
};

export default microbiologyCourses;