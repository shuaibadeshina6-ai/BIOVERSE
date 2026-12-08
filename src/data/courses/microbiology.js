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

  // ======================================================  createCourse(
    "MIC201",
    "Microbial Diversity",
    "200L",
    3,
    "Explores the diversity, classification, structure, physiology and ecological significance of microorganisms.",
    [
      "Classify major groups of microorganisms.",
      "Compare the structural features of prokaryotic and eukaryotic microorganisms.",
      "Explain microbial diversity and evolution.",
      "Describe the ecological roles of microorganisms.",
      "Discuss modern approaches to microbial classification.",
    ],
    [
      {
        title: "Bacterial Diversity",
        topics: [
          "Major bacterial groups",
          "Bacterial morphology and arrangements",
          "Gram-positive and Gram-negative bacteria",
          "Archaea and their distinctive features",
          "Bacterial taxonomy and identification",
        ],
      },
      {
        title: "Eukaryotic Microorganisms",
        topics: [
          "Fungal diversity and classification",
          "Yeasts and moulds",
          "Protozoan diversity",
          "Microscopic algae",
          "Structural and reproductive differences",
        ],
      },
      {
        title: "Microbial Evolution and Classification",
        topics: [
          "Origin and evolution of microorganisms",
          "Phylogenetic relationships",
          "Three-domain system of classification",
          "16S rRNA and molecular taxonomy",
          "Microbial biodiversity and conservation",
        ],
      },
    ],
    [
      "Madigan et al. — Brock Biology of Microorganisms",
      "Tortora, Funke and Case — Microbiology: An Introduction",
    ]
  ),

  createCourse(
    "MIC202",
    "Microbial Physiology and Metabolism",
    "200L",
    3,
    "Examines microbial cellular functions, nutrient requirements, energy generation, metabolic pathways and environmental influences on microbial activity.",
    [
      "Explain microbial nutritional requirements.",
      "Describe major microbial metabolic pathways.",
      "Compare aerobic and anaerobic energy generation.",
      "Explain the regulation of microbial metabolism.",
      "Relate microbial physiology to growth and survival.",
    ],
    [
      {
        title: "Microbial Nutrition",
        topics: [
          "Macronutrients and micronutrients",
          "Carbon, nitrogen and sulphur requirements",
          "Nutritional classification of microorganisms",
          "Culture media and nutritional conditions",
          "Nutrient uptake and transport systems",
        ],
      },
      {
        title: "Microbial Energy Metabolism",
        topics: [
          "Enzymes and metabolic regulation",
          "Glycolysis and the pentose phosphate pathway",
          "Tricarboxylic acid cycle",
          "Electron transport and oxidative phosphorylation",
          "Fermentation and anaerobic respiration",
        ],
      },
      {
        title: "Physiological Adaptations",
        topics: [
          "Effects of temperature and pH",
          "Osmotic pressure and water activity",
          "Oxygen requirements",
          "Stress responses and cellular adaptation",
          "Metabolic flexibility in microorganisms",
        ],
      },
    ],
    [
      "Madigan et al. — Brock Biology of Microorganisms",
      "Moat, Foster and Spector — Microbial Physiology",
    ]
  ),

  createCourse(
    "MIC203",
    "Microbial Genetics",
    "200L",
    3,
    "Introduces the genetic organisation of microorganisms, DNA replication, gene expression, mutation, recombination and the inheritance of microbial characteristics.",
    [
      "Describe the organisation of microbial genetic material.",
      "Explain DNA replication and gene expression.",
      "Discuss mutation and genetic variation.",
      "Explain mechanisms of genetic recombination.",
      "Describe the importance of plasmids and mobile genetic elements.",
    ],
    [
      {
        title: "Genetic Organisation",
        topics: [
          "Structure and organisation of bacterial chromosomes",
          "Plasmids and extrachromosomal DNA",
          "Genes and operons",
          "DNA replication",
          "DNA repair mechanisms",
        ],
      },
      {
        title: "Gene Expression",
        topics: [
          "Transcription in microorganisms",
          "Translation and protein synthesis",
          "Genetic code",
          "Regulation of gene expression",
          "The lac and trp operon models",
        ],
      },
      {
        title: "Genetic Variation",
        topics: [
          "Spontaneous and induced mutations",
          "Mutagens and mutation detection",
          "Transformation",
          "Transduction and conjugation",
          "Transposons and other mobile genetic elements",
        ],
      },
    ],
    [
      "Snyder and Champness — Molecular Genetics of Bacteria",
      "Madigan et al. — Brock Biology of Microorganisms",
    ]
  ),

  createCourse(
    "MIC204",
    "Environmental Microbiology",
    "200L",
    3,
    "Studies the distribution and activities of microorganisms in natural and human-modified environments, including soil, water and air.",
    [
      "Explain the ecological roles of microorganisms.",
      "Describe microbial communities in different environments.",
      "Discuss microbial participation in biogeochemical cycles.",
      "Explain microbial interactions with plants and animals.",
      "Evaluate the use of microorganisms in environmental management.",
    ],
    [
      {
        title: "Microorganisms in Natural Environments",
        topics: [
          "Soil microbiology",
          "Aquatic microbiology",
          "Airborne microorganisms",
          "Microbial habitats and niches",
          "Factors controlling environmental distribution",
        ],
      },
      {
        title: "Microbial Ecology",
        topics: [
          "Microbial populations and communities",
          "Symbiosis and mutualism",
          "Competition and antagonism",
          "Biofilms and microbial mats",
          "Microbial food webs",
        ],
      },
      {
        title: "Microorganisms and the Environment",
        topics: [
          "Carbon cycle and microbial decomposition",
          "Nitrogen fixation and nitrification",
          "Sulphur and phosphorus cycles",
          "Microbial pollution indicators",
          "Introduction to bioremediation",
        ],
      },
    ],
    [
      "Maier, Pepper and Gerba — Environmental Microbiology",
      "Atlas and Bartha — Microbial Ecology: Fundamentals and Applications",
    ]
  ),

  createCourse(
    "MIC205",
    "Immunology",
    "200L",
    3,
    "Introduces the immune system, host defence mechanisms, immune cells, antibodies, antigens and the relationship between microorganisms and immunity.",
    [
      "Describe the organisation of the immune system.",
      "Differentiate innate and adaptive immunity.",
      "Explain antigen-antibody interactions.",
      "Describe the roles of immune cells.",
      "Discuss immune responses to microbial infections.",
    ],
    [
      {
        title: "Foundations of Immunology",
        topics: [
          "Historical development of immunology",
          "Organs and tissues of the immune system",
          "Innate immunity",
          "Physical and chemical barriers",
          "Inflammation and phagocytosis",
        ],
      },
      {
        title: "Adaptive Immunity",
        topics: [
          "B lymphocytes and antibody production",
          "T lymphocytes and cellular immunity",
          "Antigens and immunogens",
          "Antibody structure and classes",
          "Major histocompatibility complex",
        ],
      },
      {
        title: "Immune Responses and Applications",
        topics: [
          "Antigen-antibody reactions",
          "Complement system",
          "Immunological memory",
          "Vaccination and immunisation",
          "Hypersensitivity and autoimmune reactions",
        ],
      },
    ],
    [
      "Abbas, Lichtman and Pillai — Cellular and Molecular Immunology",
      "Murphy and Weaver — Janeway's Immunobiology",
    ]
  ),

  createCourse(
    "MIC206",
    "Microbiology Practical Techniques II",
    "200L",
    2,
    "Develops practical competence in microbial isolation, identification, staining, cultivation, enumeration and basic laboratory analysis.",
    [
      "Demonstrate aseptic laboratory techniques.",
      "Prepare and use common microbiological media.",
      "Perform standard microbial staining procedures.",
      "Isolate and enumerate microorganisms.",
      "Record and interpret basic laboratory observations.",
    ],
    [
      {
        title: "Cultivation and Isolation",
        topics: [
          "Preparation of culture media",
          "Sterilisation and aseptic handling",
          "Streak plate technique",
          "Spread plate and pour plate methods",
          "Pure culture preparation",
        ],
      },
      {
        title: "Microscopy and Identification",
        topics: [
          "Bright-field microscopy",
          "Simple and differential staining",
          "Gram staining procedure",
          "Endospore and capsule staining",
          "Observation and documentation of cell morphology",
        ],
      },
      {
        title: "Enumeration and Basic Analysis",
        topics: [
          "Serial dilution techniques",
          "Viable plate counts",
          "Colony-forming unit calculations",
          "Basic biochemical identification tests",
          "Laboratory records and result interpretation",
        ],
      },
    ],
    [
      "Cappuccino and Welsh — Microbiology: A Laboratory Manual",
      "Cheesbrough — District Laboratory Practice in Tropical Countries",
    ]
  ),

  createCourse(
    "MIC301",
    "Medical Microbiology",
    "300L",
    3,
    "Examines microorganisms responsible for human diseases, their transmission, pathogenic mechanisms, laboratory diagnosis, prevention and control.",
    [
      "Identify major groups of human pathogens.",
      "Explain mechanisms of microbial pathogenicity.",
      "Describe routes of infection and transmission.",
      "Discuss principles of laboratory diagnosis.",
      "Evaluate methods of infection prevention and control.",
    ],
    [
      {
        title: "Foundations of Medical Microbiology",
        topics: [
          "Normal human microbiota",
          "Pathogenicity and virulence",
          "Host-pathogen relationships",
          "Routes of microbial transmission",
          "Epidemiological concepts in infectious diseases",
        ],
      },
      {
        title: "Bacterial and Viral Diseases",
        topics: [
          "Staphylococcal and streptococcal infections",
          "Mycobacterial diseases",
          "Enteric bacterial infections",
          "Respiratory viral infections",
          "Blood-borne and sexually transmitted viral infections",
        ],
      },
      {
        title: "Diagnosis and Infection Control",
        topics: [
          "Collection and transportation of clinical specimens",
          "Microscopy and culture-based diagnosis",
          "Antigen and antibody detection",
          "Molecular diagnostic methods",
          "Hospital infection prevention and control",
        ],
      },
    ],
    [
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
      "Jawetz, Melnick and Adelberg — Medical Microbiology",
    ]
  ),

  createCourse(
    "MIC302",
    "Virology",
    "300L",
    3,
    "Studies viruses, their structures, classification, replication, genetics, pathogenesis, transmission and methods of laboratory investigation.",
    [
      "Describe the structure and classification of viruses.",
      "Explain viral replication cycles.",
      "Discuss viral genetics and variation.",
      "Describe mechanisms of viral pathogenesis.",
      "Explain principles of viral diagnosis and prevention.",
    ],
    [
      {
        title: "Viral Structure and Classification",
        topics: [
          "General properties of viruses",
          "Viral capsids and envelopes",
          "DNA and RNA virus classification",
          "Viral taxonomy",
          "Bacteriophages and animal viruses",
        ],
      },
      {
        title: "Viral Replication and Genetics",
        topics: [
          "Attachment and entry",
          "Uncoating and genome replication",
          "Viral protein synthesis and assembly",
          "Release of newly formed virions",
          "Mutation, recombination and reassortment",
        ],
      },
      {
        title: "Viral Diseases and Control",
        topics: [
          "Mechanisms of viral pathogenesis",
          "Host immune responses to viral infections",
          "Laboratory diagnosis of viral diseases",
          "Antiviral drugs and their mechanisms",
          "Vaccines and viral disease prevention",
        ],
      },
    ],
    [
      "Flint et al. — Principles of Virology",
      "Knipe and Howley — Fields Virology",
    ]
  ),

  createCourse(
    "MIC303",
    "Mycology",
    "300L",
    3,
    "Examines fungi of medical, agricultural, environmental and industrial importance, including their structure, classification, reproduction and disease-causing potential.",
    [
      "Classify major groups of fungi.",
      "Describe fungal morphology and reproduction.",
      "Explain fungal growth and nutritional requirements.",
      "Discuss medically important fungal infections.",
      "Describe laboratory methods for fungal identification.",
    ],
    [
      {
        title: "Fungal Biology",
        topics: [
          "General characteristics of fungi",
          "Yeasts, moulds and dimorphic fungi",
          "Hyphae and mycelium",
          "Fungal cell structure",
          "Fungal nutrition and growth",
        ],
      },
      {
        title: "Fungal Classification and Reproduction",
        topics: [
          "Principles of fungal taxonomy",
          "Asexual reproduction",
          "Sexual reproduction",
          "Fungal spores and their functions",
          "Environmental factors affecting fungal development",
        ],
      },
      {
        title: "Medical and Applied Mycology",
        topics: [
          "Superficial and cutaneous mycoses",
          "Subcutaneous fungal infections",
          "Systemic and opportunistic mycoses",
          "Laboratory diagnosis of fungal infections",
          "Antifungal agents and resistance",
        ],
      },
    ],
    [
      "Deacon — Fungal Biology",
      "Larone — Medically Important Fungi",
    ]
  ),

  createCourse(
    "MIC304",
    "Parasitology",
    "300L",
    3,
    "Studies medically and veterinary important parasites, their morphology, life cycles, host relationships, transmission, diagnosis and control.",
    [
      "Classify medically important parasites.",
      "Explain parasite life cycles and host relationships.",
      "Identify major protozoan and helminth parasites.",
      "Describe mechanisms of parasitic disease.",
      "Discuss laboratory diagnosis and parasite control.",
    ],
    [
      {
        title: "Principles of Parasitology",
        topics: [
          "Introduction to parasitism",
          "Types of hosts and vectors",
          "Parasite morphology and classification",
          "Life cycles and transmission",
          "Host-parasite interactions",
        ],
      },
      {
        title: "Protozoan and Helminth Parasites",
        topics: [
          "Intestinal protozoa",
          "Blood and tissue protozoa",
          "Nematodes",
          "Cestodes and trematodes",
          "Medically important arthropods",
        ],
      },
      {
        title: "Diagnosis and Control",
        topics: [
          "Collection and preservation of specimens",
          "Microscopic identification of parasites",
          "Laboratory diagnosis of parasitic infections",
          "Vector control and prevention",
          "Public health approaches to parasite management",
        ],
      },
    ],
    [
      "Roberts and Janovy — Foundations of Parasitology",
      "Garcia — Diagnostic Medical Parasitology",
    ]
  ),

  createCourse(
    "MIC305",
    "Epidemiology and Public Health Microbiology",
    "300L",
    3,
    "Explores the distribution and determinants of infectious diseases, disease surveillance, outbreak investigation and the application of microbiology to public health.",
    [
      "Explain fundamental epidemiological concepts.",
      "Calculate and interpret basic disease frequency measures.",
      "Describe infectious disease transmission patterns.",
      "Discuss outbreak investigation and surveillance.",
      "Evaluate public health strategies for infection prevention.",
    ],
    [
      {
        title: "Principles of Epidemiology",
        topics: [
          "History and scope of epidemiology",
          "Incidence and prevalence",
          "Morbidity and mortality",
          "Descriptive and analytical epidemiology",
          "Risk factors and disease determinants",
        ],
      },
      {
        title: "Infectious Disease Epidemiology",
        topics: [
          "Chain of infection",
          "Reservoirs and sources of infection",
          "Modes of transmission",
          "Epidemic, endemic and pandemic patterns",
          "Basic concepts of disease transmission dynamics",
        ],
      },
      {
        title: "Surveillance and Public Health Practice",
        topics: [
          "Disease surveillance systems",
          "Outbreak detection and investigation",
          "Contact tracing principles",
          "Public health microbiology laboratories",
          "Infection prevention and community health education",
        ],
      },
    ],
    [
      "Gordis — Epidemiology",
      "Heymann — Control of Communicable Diseases Manual",
    ]
  ),

  createCourse(
    "MIC306",
    "Microbial Molecular Biology",
    "300L",
    3,
    "Examines molecular mechanisms governing microbial structure, function, gene regulation, genetic exchange and modern molecular approaches to microbial investigation.",
    [
      "Explain molecular organisation in microbial cells.",
      "Describe DNA replication, transcription and translation.",
      "Analyse microbial gene regulation.",
      "Explain molecular mechanisms of genetic exchange.",
      "Discuss applications of molecular techniques in microbiology.",
    ],
    [
      {
        title: "Molecular Organisation",
        topics: [
          "DNA and RNA structure",
          "Microbial chromosome organisation",
          "Plasmids and mobile genetic elements",
          "Genome organisation and gene structure",
          "DNA replication and repair",
        ],
      },
      {
        title: "Gene Expression and Regulation",
        topics: [
          "Transcription and RNA processing",
          "Translation and protein synthesis",
          "Regulatory proteins and operons",
          "Gene expression responses to environmental change",
          "Molecular control of microbial development",
        ],
      },
      {
        title: "Molecular Techniques",
        topics: [
          "DNA extraction and purification",
          "Polymerase chain reaction",
          "Gel electrophoresis",
          "DNA sequencing principles",
          "Introduction to microbial genomics and bioinformatics",
        ],
      },
    ],
    [
      "Snyder and Champness — Molecular Genetics of Bacteria",
      "Brown — Gene Cloning and DNA Analysis",
    ]
  ),

  // ======================================================  createCourse(
    "MIC401",
    "Advanced Medical Microbiology",
    "400L",
    3,
    "Provides advanced study of clinically important microorganisms, infectious disease mechanisms, diagnostic microbiology, emerging infections and contemporary approaches to infection management.",
    [
      "Analyse advanced mechanisms of microbial pathogenesis.",
      "Explain host-pathogen interactions in infectious diseases.",
      "Evaluate modern diagnostic approaches in medical microbiology.",
      "Discuss emerging and re-emerging infectious diseases.",
      "Assess infection prevention and control strategies.",
    ],
    [
      {
        title: "Advanced Pathogenesis",
        topics: [
          "Molecular mechanisms of bacterial virulence",
          "Adherence, invasion and toxin production",
          "Immune evasion and intracellular survival",
          "Biofilms and persistent infections",
          "Host-pathogen interactions",
        ],
      },
      {
        title: "Clinical and Diagnostic Microbiology",
        topics: [
          "Clinical specimen selection and processing",
          "Advanced bacterial identification",
          "Molecular diagnostic methods",
          "Serological and immunological diagnosis",
          "Interpretation of clinical microbiology results",
        ],
      },
      {
        title: "Emerging Infections and Control",
        topics: [
          "Emerging and re-emerging infectious diseases",
          "Healthcare-associated infections",
          "Infection prevention and control",
          "Antimicrobial resistance in clinical settings",
          "Public health responses to infectious disease threats",
        ],
      },
    ],
    [
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
      "Mahon, Lehman and Manuselis — Textbook of Diagnostic Microbiology",
    ]
  ),

  createCourse(
    "MIC402",
    "Advanced Microbial Genetics and Genomics",
    "400L",
    3,
    "Explores advanced microbial genetics, genome organisation, gene regulation, genomics, molecular evolution and computational approaches to microbial research.",
    [
      "Analyse advanced mechanisms of microbial gene regulation.",
      "Explain microbial genome organisation and evolution.",
      "Discuss modern genomic and sequencing technologies.",
      "Interpret basic microbial genomic data.",
      "Evaluate applications of genomics in microbiological research.",
    ],
    [
      {
        title: "Advanced Microbial Genetics",
        topics: [
          "Regulation of complex microbial gene networks",
          "Signal transduction and gene expression",
          "Horizontal gene transfer",
          "Mobile genetic elements and genome plasticity",
          "Molecular mechanisms of microbial adaptation",
        ],
      },
      {
        title: "Microbial Genomics",
        topics: [
          "Whole-genome organisation",
          "Comparative microbial genomics",
          "Genome sequencing technologies",
          "Genome annotation",
          "Functional genomics and transcriptomics",
        ],
      },
      {
        title: "Bioinformatics and Applications",
        topics: [
          "Introduction to biological sequence databases",
          "Sequence alignment principles",
          "Phylogenetic analysis",
          "Genomic approaches to pathogen identification",
          "Applications of genomics in microbial biotechnology",
        ],
      },
    ],
    [
      "Brown — Gene Cloning and DNA Analysis",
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
      "Assess the economic and environmental importance of microbial industries.",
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
          "Batch, fed-batch and continuous fermentation",
          "Bioreactor components and operation",
          "Process monitoring and optimisation",
        ],
      },
      {
        title: "Industrial Applications",
        topics: [
          "Production of enzymes and organic acids",
          "Antibiotic and pharmaceutical production",
          "Food and beverage biotechnology",
          "Microbial biofertilisers and biopesticides",
          "Waste treatment and bioremediation",
        ],
      },
    ],
    [
      "Waites et al. — Industrial Microbiology: An Introduction",
      "Stanbury, Whitaker and Hall — Principles of Fermentation Technology",
    ]
  ),

  createCourse(
    "MIC404",
    "Food and Dairy Microbiology",
    "400L",
    3,
    "Examines microorganisms associated with food production, food spoilage, foodborne diseases, dairy processing, preservation and food safety management.",
    [
      "Identify important food-associated microorganisms.",
      "Explain microbial food spoilage mechanisms.",
      "Analyse the microbiology of fermented dairy products.",
      "Evaluate food preservation methods.",
      "Discuss food safety and quality assurance.",
    ],
    [
      {
        title: "Microbiology of Food",
        topics: [
          "Sources of food contamination",
          "Food-associated bacteria, fungi and viruses",
          "Factors affecting microbial growth in food",
          "Food spoilage and deterioration",
        ],
      },
      {
        title: "Dairy Microbiology",
        topics: [
          "Microbial composition of milk",
          "Milk-borne microorganisms",
          "Pasteurisation and microbial control",
          "Yoghurt and cheese fermentation",
          "Starter cultures and their applications",
        ],
      },
      {
        title: "Food Safety and Preservation",
        topics: [
          "Foodborne infections and intoxications",
          "Thermal and non-thermal preservation",
          "HACCP principles",
          "Microbiological examination of food",
          "Food quality assurance and regulatory standards",
        ],
      },
    ],
    [
      "Adams and Moss — Food Microbiology",
      "Jay, Loessner and Golden — Modern Food Microbiology",
    ]
  ),

  createCourse(
    "MIC405",
    "Microbial Biotechnology and Genetic Engineering",
    "400L",
    3,
    "Explores the use of microorganisms and molecular techniques in biotechnology, recombinant DNA technology, genetic engineering and the development of useful biological products.",
    [
      "Explain fundamental principles of microbial biotechnology.",
      "Describe recombinant DNA technology.",
      "Evaluate microbial expression systems.",
      "Discuss applications of genetic engineering.",
      "Assess ethical and biosafety considerations in biotechnology.",
    ],
    [
      {
        title: "Foundations of Microbial Biotechnology",
        topics: [
          "History and scope of microbial biotechnology",
          "Microorganisms as biological production systems",
          "Selection and improvement of microbial strains",
          "Biotechnology research and development",
        ],
      },
      {
        title: "Genetic Engineering",
        topics: [
          "Restriction enzymes and DNA ligases",
          "Cloning vectors and plasmids",
          "Recombinant DNA construction",
          "Transformation and gene expression",
          "Introduction to genome editing",
        ],
      },
      {
        title: "Applications and Biosafety",
        topics: [
          "Production of recombinant proteins",
          "Microbial production of vaccines and enzymes",
          "Agricultural and environmental biotechnology",
          "Industrial biotechnology",
          "Biosafety, bioethics and responsible innovation",
        ],
      },
    ],
    [
      "Brown — Gene Cloning and DNA Analysis",
      "Glick, Pasternak and Patten — Molecular Biotechnology",
    ]
  ),

  createCourse(
    "MIC406",
    "Antimicrobial Agents and Resistance",
    "400L",
    3,
    "Examines antimicrobial agents, their mechanisms of action, microbial resistance, susceptibility testing and strategies for responsible antimicrobial use.",
    [
      "Classify major groups of antimicrobial agents.",
      "Explain mechanisms of antimicrobial action.",
      "Describe mechanisms of microbial resistance.",
      "Interpret antimicrobial susceptibility testing concepts.",
      "Evaluate antimicrobial stewardship strategies.",
    ],
    [
      {
        title: "Antimicrobial Agents",
        topics: [
          "Historical development of antimicrobial therapy",
          "Major classes of antibacterial agents",
          "Antifungal and antiviral agents",
          "Mechanisms of selective toxicity",
          "Principles of antimicrobial combination therapy",
        ],
      },
      {
        title: "Antimicrobial Resistance",
        topics: [
          "Intrinsic and acquired resistance",
          "Enzymatic drug inactivation",
          "Alteration of antimicrobial targets",
          "Efflux pumps and reduced permeability",
          "Horizontal gene transfer and resistance dissemination",
        ],
      },
      {
        title: "Susceptibility Testing and Stewardship",
        topics: [
          "Principles of antimicrobial susceptibility testing",
          "Minimum inhibitory concentration",
          "Interpretation of susceptibility results",
          "Antimicrobial stewardship",
          "Surveillance and public health responses",
        ],
      },
    ],
    [
      "Walsh — Antibiotics: Actions, Origins, Resistance",
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
    ]
  ),

  // ======================================================
  // 500L–600L — POSTGRADUATE MICROBIOLOGY
  // ======================================================  createCourse(
    "MIC501",
    "Advanced Microbial Physiology and Biochemistry",
    "500L–600L",
    3,
    "Provides advanced understanding of microbial cellular physiology, biochemical pathways, metabolic regulation and molecular adaptation.",
    [
      "Analyse advanced microbial metabolic pathways.",
      "Explain regulation of microbial cellular processes.",
      "Evaluate microbial adaptation to environmental stress.",
      "Discuss biochemical approaches to microbial investigation.",
      "Apply physiological principles to microbiological research.",
    ],
    [
      {
        title: "Advanced Microbial Metabolism",
        topics: [
          "Central metabolic pathways",
          "Metabolic flux and regulation",
          "Energy conservation and electron transport",
          "Microbial fermentation pathways",
          "Metabolic engineering principles",
        ],
      },
      {
        title: "Cellular Physiology",
        topics: [
          "Membrane transport and cellular energetics",
          "Microbial signalling systems",
          "Cellular stress responses",
          "Growth regulation and differentiation",
          "Microbial adaptation to extreme environments",
        ],
      },
      {
        title: "Research Applications",
        topics: [
          "Advanced microbial physiological measurements",
          "Metabolomics and microbial profiling",
          "Experimental approaches to metabolic studies",
          "Data interpretation in microbial physiology",
          "Research applications in biotechnology",
        ],
      },
    ],
    [
      "Moat, Foster and Spector — Microbial Physiology",
      "Madigan et al. — Brock Biology of Microorganisms",
    ]
  ),

  createCourse(
    "MIC502",
    "Advanced Medical and Clinical Microbiology",
    "500L–600L",
    3,
    "Examines advanced clinical microbiology, infectious disease mechanisms, diagnostic technologies, clinical interpretation and contemporary challenges in infectious disease management.",
    [
      "Critically evaluate clinical microbial pathogenesis.",
      "Analyse advanced diagnostic microbiology techniques.",
      "Interpret clinical microbiological findings.",
      "Evaluate emerging infectious disease challenges.",
      "Discuss research developments in clinical microbiology.",
    ],
    [
      {
        title: "Advanced Clinical Pathogenesis",
        topics: [
          "Molecular mechanisms of microbial disease",
          "Host-pathogen interactions",
          "Immune evasion and persistent infections",
          "Microbial virulence regulation",
          "Polymicrobial infections",
        ],
      },
      {
        title: "Advanced Diagnostic Microbiology",
        topics: [
          "Molecular diagnostic platforms",
          "Mass spectrometry in microbial identification",
          "Advanced culture and identification methods",
          "Clinical interpretation of laboratory findings",
          "Diagnostic accuracy and quality assurance",
        ],
      },
      {
        title: "Contemporary Clinical Challenges",
        topics: [
          "Emerging and re-emerging infections",
          "Healthcare-associated infections",
          "Antimicrobial resistance surveillance",
          "Clinical microbiology research",
          "Evidence-based infection management",
        ],
      },
    ],
    [
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
      "Mahon, Lehman and Manuselis — Textbook of Diagnostic Microbiology",
    ]
  ),

  createCourse(
    "MIC503",
    "Advanced Virology and Viral Pathogenesis",
    "500L–600L",
    3,
    "Explores advanced viral molecular biology, replication strategies, pathogenesis, host-virus interactions, emerging viruses and modern antiviral research.",
    [
      "Analyse advanced viral replication mechanisms.",
      "Explain molecular determinants of viral pathogenesis.",
      "Evaluate host-virus interactions.",
      "Discuss contemporary antiviral research.",
      "Critically assess methods used in virological investigation.",
    ],
    [
      {
        title: "Molecular Virology",
        topics: [
          "Advanced viral genome organisation",
          "Regulation of viral gene expression",
          "RNA virus replication strategies",
          "DNA virus replication strategies",
          "Viral evolution and molecular variation",
        ],
      },
      {
        title: "Viral Pathogenesis",
        topics: [
          "Viral entry and tissue tropism",
          "Host immune responses to viral infection",
          "Mechanisms of immune evasion",
          "Persistent and latent infections",
          "Virus-associated cellular transformation",
        ],
      },
      {
        title: "Advanced Virological Research",
        topics: [
          "Viral diagnostics and sequencing",
          "Antiviral drug development",
          "Vaccine research and development",
          "Emerging viral infections",
          "Experimental models in virology",
        ],
      },
    ],
    [
      "Flint et al. — Principles of Virology",
      "Knipe and Howley — Fields Virology",
    ]
  ),

  createCourse(
    "MIC504",
    "Advanced Environmental and Aquatic Microbiology",
    "500L–600L",
    3,
    "Examines microbial communities, environmental processes, aquatic ecosystems, pollution, biogeochemical cycles and microbial approaches to environmental protection.",
    [
      "Analyse microbial community structures in natural environments.",
      "Explain advanced microbial roles in biogeochemical cycles.",
      "Evaluate microbial responses to environmental pollution.",
      "Discuss molecular approaches to environmental microbiology.",
      "Assess microbial technologies for environmental management.",
    ],
    [
      {
        title: "Microbial Community Ecology",
        topics: [
          "Microbial diversity and community structure",
          "Microbial interactions and ecological networks",
          "Environmental metagenomics",
          "Microbial community dynamics",
          "Microbial adaptation to environmental change",
        ],
      },
      {
        title: "Aquatic and Environmental Processes",
        topics: [
          "Freshwater and marine microbiology",
          "Microbial roles in nutrient cycling",
          "Microbial biofilms in aquatic environments",
          "Water quality microbiology",
          "Microbial indicators of environmental health",
        ],
      },
      {
        title: "Environmental Applications",
        topics: [
          "Advanced bioremediation strategies",
          "Microbial degradation of pollutants",
          "Wastewater treatment microbiology",
          "Environmental monitoring technologies",
          "Climate change and microbial ecosystems",
        ],
      },
    ],
    [
      "Maier, Pepper and Gerba — Environmental Microbiology",
      "Atlas and Bartha — Microbial Ecology: Fundamentals and Applications",
    ]
  ),

  createCourse(
    "MIC505",
    "Advanced Industrial Microbiology and Biotechnology",
    "500L–600L",
    3,
    "Investigates advanced microbial production systems, bioprocess engineering, industrial biotechnology, microbial product development and commercial applications.",
    [
      "Evaluate advanced microbial production systems.",
      "Analyse industrial fermentation processes.",
      "Discuss microbial strain development and optimisation.",
      "Assess industrial biotechnology applications.",
      "Evaluate quality assurance and commercial production considerations.",
    ],
    [
      {
        title: "Advanced Bioprocess Engineering",
        topics: [
          "Bioreactor design and operation",
          "Mass and heat transfer in bioprocesses",
          "Scale-up of fermentation processes",
          "Process monitoring and control",
          "Upstream and downstream processing",
        ],
      },
      {
        title: "Microbial Product Development",
        topics: [
          "Industrial enzyme production",
          "Antibiotic and pharmaceutical production",
          "Microbial production of organic acids",
          "Recombinant product development",
          "Microbial biomass and single-cell protein",
        ],
      },
      {
        title: "Industrial Research and Applications",
        topics: [
          "Industrial strain improvement",
          "Process optimisation",
          "Industrial microbiology quality systems",
          "Biotechnology entrepreneurship",
          "Sustainable microbial manufacturing",
        ],
      },
    ],
    [
      "Stanbury, Whitaker and Hall — Principles of Fermentation Technology",
      "Glick, Pasternak and Patten — Molecular Biotechnology",
    ]
  ),

  createCourse(
    "MIC506",
    "Advanced Antimicrobial Research and Resistance",
    "500L–600L",
    3,
    "Provides advanced study of antimicrobial mechanisms, resistance evolution, drug discovery, susceptibility testing and research approaches to antimicrobial resistance.",
    [
      "Analyse molecular mechanisms of antimicrobial resistance.",
      "Evaluate advanced antimicrobial susceptibility methods.",
      "Discuss emerging antimicrobial discovery approaches.",
      "Assess the spread of resistance in microbial populations.",
      "Critically evaluate antimicrobial resistance research.",
    ],
    [
      {
        title: "Molecular Mechanisms of Resistance",
        topics: [
          "Genetic basis of antimicrobial resistance",
          "Resistance genes and mobile genetic elements",
          "Efflux systems and permeability changes",
          "Target modification and drug inactivation",
          "Evolutionary selection of resistant populations",
        ],
      },
      {
        title: "Antimicrobial Research",
        topics: [
          "Antimicrobial susceptibility testing methods",
          "Minimum inhibitory concentration analysis",
          "Biofilm-associated antimicrobial tolerance",
          "Natural products and antimicrobial discovery",
          "Novel antimicrobial development strategies",
        ],
      },
      {
        title: "Resistance Surveillance and Control",
        topics: [
          "Molecular surveillance of resistance",
          "Epidemiology of antimicrobial resistance",
          "Antimicrobial stewardship research",
          "One Health approaches to resistance",
          "Research gaps and future directions",
        ],
      },
    ],
    [
      "Walsh — Antibiotics: Actions, Origins, Resistance",
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
    ]
  ),

  // ======================================================
  // PhD — DOCTORAL MICROBIOLOGY
  // ======================================================  createCourse(
    "MIC701",
    "Advanced Research Methods in Microbiology",
    "PhD",
    4,
    "Develops advanced research competence in microbiological investigation, experimental design, research methodology, scientific analysis and independent scholarly work.",
    [
      "Develop original microbiological research questions.",
      "Design rigorous and reproducible research studies.",
      "Select appropriate experimental and analytical methods.",
      "Critically evaluate research findings.",
      "Communicate original scientific contributions.",
    ],
    [
      {
        title: "Research Design and Methodology",
        topics: [
          "Identification of research problems",
          "Development of research hypotheses",
          "Experimental and observational study designs",
          "Sampling strategies and sample size considerations",
          "Validity, reliability and reproducibility",
        ],
      },
      {
        title: "Advanced Research Techniques",
        topics: [
          "Molecular and genomic research methods",
          "Advanced microbial identification",
          "Quantitative and qualitative research approaches",
          "Laboratory method validation",
          "Research instrumentation and analytical techniques",
        ],
      },
      {
        title: "Scientific Analysis and Communication",
        topics: [
          "Statistical reasoning in microbiology",
          "Critical interpretation of experimental results",
          "Scientific writing and publication",
          "Research presentations and defence",
          "Research integrity and responsible conduct",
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
    "Advanced Microbial Genomics and Bioinformatics",
    "PhD",
    4,
    "Examines advanced genomic technologies, computational microbiology, comparative genomics, microbial evolution and the interpretation of complex biological datasets.",
    [
      "Evaluate advanced microbial sequencing technologies.",
      "Analyse microbial genomic datasets.",
      "Apply bioinformatics principles to research questions.",
      "Interpret microbial evolutionary relationships.",
      "Develop research approaches using genomic evidence.",
    ],
    [
      {
        title: "Advanced Microbial Genomics",
        topics: [
          "Whole-genome sequencing strategies",
          "Long-read and short-read sequencing",
          "Genome assembly and annotation",
          "Comparative and functional genomics",
          "Metagenomics and microbial community sequencing",
        ],
      },
      {
        title: "Computational Microbiology",
        topics: [
          "Biological sequence databases",
          "Sequence alignment and homology analysis",
          "Phylogenetic reconstruction",
          "Genomic data quality assessment",
          "Reproducible computational workflows",
        ],
      },
      {
        title: "Genomic Research Applications",
        topics: [
          "Pathogen genomics",
          "Evolutionary genomics",
          "Microbial population genomics",
          "Genomic surveillance",
          "Interpretation and communication of genomic findings",
        ],
      },
    ],
    [
      "Brown — Genomes",
      "Current peer-reviewed microbial genomics and bioinformatics literature",
    ]
  ),

  createCourse(
    "MIC703",
    "Advanced Host-Microbe Interactions",
    "PhD",
    4,
    "Investigates molecular, cellular and ecological relationships between microorganisms and their hosts, with emphasis on infection, immunity, microbial communities and disease.",
    [
      "Analyse molecular mechanisms of host-microbe interactions.",
      "Evaluate microbial strategies for host colonisation and survival.",
      "Explain immune regulation during microbial infection.",
      "Assess the role of microbiomes in host health and disease.",
      "Develop research questions in host-microbe biology.",
    ],
    [
      {
        title: "Molecular Host-Microbe Relationships",
        topics: [
          "Microbial adhesion and colonisation",
          "Host cell recognition and signalling",
          "Microbial invasion and intracellular survival",
          "Virulence regulation",
          "Host cellular responses to infection",
        ],
      },
      {
        title: "Immunity and Microbial Communities",
        topics: [
          "Innate and adaptive immune responses",
          "Microbial immune evasion",
          "Host-associated microbiomes",
          "Microbiome-host metabolic interactions",
          "Dysbiosis and disease associations",
        ],
      },
      {
        title: "Research Frontiers",
        topics: [
          "Experimental models of host-microbe interactions",
          "Single-cell and spatial approaches",
          "Microbiome research methodologies",
          "Translation of host-microbe research",
          "Critical evaluation of current literature",
        ],
      },
    ],
    [
      "Murphy and Weaver — Janeway's Immunobiology",
      "Current peer-reviewed host-microbe interaction research literature",
    ]
  ),

  createCourse(
    "MIC704",
    "Advanced Microbial Pathogenesis and Infectious Disease",
    "PhD",
    4,
    "Explores advanced mechanisms of microbial disease, pathogen evolution, host responses, disease emergence and innovative approaches to infectious disease research.",
    [
      "Critically analyse molecular mechanisms of pathogenesis.",
      "Evaluate pathogen adaptation and evolution.",
      "Investigate host responses to infectious agents.",
      "Assess emerging approaches to infectious disease research.",
      "Formulate original research questions in microbial pathogenesis.",
    ],
    [
      {
        title: "Molecular Pathogenesis",
        topics: [
          "Virulence determinants and regulatory networks",
          "Toxins and microbial effector molecules",
          "Pathogen invasion and dissemination",
          "Intracellular pathogens",
          "Biofilms and chronic infection",
        ],
      },
      {
        title: "Infection and Disease Evolution",
        topics: [
          "Pathogen population dynamics",
          "Evolution of virulence",
          "Host-pathogen co-evolution",
          "Emerging and re-emerging infections",
          "Environmental and social drivers of disease emergence",
        ],
      },
      {
        title: "Research and Translation",
        topics: [
          "Advanced infection models",
          "Pathogen surveillance and molecular epidemiology",
          "Novel diagnostic research",
          "Therapeutic research approaches",
          "Translation of laboratory findings into public health applications",
        ],
      },
    ],
    [
      "Murray, Rosenthal and Pfaller — Medical Microbiology",
      "Current peer-reviewed microbial pathogenesis research literature",
    ]
  ),

  createCourse(
    "MIC705",
    "Advanced Microbial Biotechnology and Synthetic Biology",
    "PhD",
    4,
    "Investigates advanced microbial biotechnology, synthetic biology, engineered biological systems, metabolic engineering and emerging applications of microorganisms.",
    [
      "Evaluate advanced microbial engineering approaches.",
      "Explain principles of synthetic biology.",
      "Analyse microbial metabolic engineering strategies.",
      "Assess biotechnology applications and limitations.",
      "Develop original research directions in microbial biotechnology.",
    ],
    [
      {
        title: "Synthetic Biology",
        topics: [
          "Principles and foundations of synthetic biology",
          "Genetic circuits and biological control systems",
          "Genome editing and engineering",
          "Engineered microbial chassis",
          "Biosafety and responsible innovation",
        ],
      },
      {
        title: "Metabolic and Cellular Engineering",
        topics: [
          "Metabolic pathway engineering",
          "Microbial cell factories",
          "Optimisation of biological production systems",
          "Systems biology approaches",
          "Computational design of biological systems",
        ],
      },
      {
        title: "Advanced Biotechnology Applications",
        topics: [
          "Biopharmaceutical development",
          "Environmental biotechnology",
          "Agricultural microbial biotechnology",
          "Sustainable biomanufacturing",
          "Research translation and technology development",
        ],
      },
    ],
    [
      "Glick, Pasternak and Patten — Molecular Biotechnology",
      "Current peer-reviewed synthetic biology and biotechnology research literature",
    ]
  ),

  createCourse(
    "MIC706",
    "Doctoral Seminar, Research Ethics and Scientific Publication",
    "PhD",
    4,
    "Develops doctoral-level scholarly independence through critical literature evaluation, research ethics, scientific communication, publication and defence of original research.",
    [
      "Critically synthesise advanced microbiological literature.",
      "Evaluate research ethics and responsible scientific practice.",
      "Prepare scholarly research manuscripts.",
      "Present and defend original research findings.",
      "Identify research gaps and propose future investigations.",
    ],
    [
      {
        title: "Critical Literature and Scholarly Argument",
        topics: [
          "Systematic literature searching",
          "Critical appraisal of scientific publications",
          "Evidence synthesis and research gaps",
          "Development of original scientific arguments",
          "Research proposal development",
        ],
      },
      {
        title: "Research Ethics and Integrity",
        topics: [
          "Research misconduct and plagiarism",
          "Responsible data collection and management",
          "Human and animal research ethics",
          "Biosafety and biosecurity responsibilities",
          "Authorship and publication ethics",
        ],
      },
      {
        title: "Scientific Communication and Defence",
        topics: [
          "Scientific manuscript preparation",
          "Peer review and publication processes",
          "Conference presentations and seminars",
          "Research thesis organisation",
          "Doctoral defence and scholarly debate",
        ],
      },
    ],
    [
      "Creswell and Creswell — Research Design",
      "Current peer-reviewed microbiology research literature",
    ]
  ),
];