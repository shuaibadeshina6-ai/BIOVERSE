import { COURSE_REQUIREMENTS } from "../curriculumStructure.js";

const createCourse = (code, title, academicLevel, creditUnits, description, learningOutcomes, modules, references) => ({
  id: `zoo-${code.toLowerCase().replace(/\s+/g, "-")}`,
  code,
  title,
  discipline: "Zoology",
  disciplineId: "zoology",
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

export const zoologyCourses = [
  createCourse(
    "ZOO 101",
    "Introduction to Zoology",
    "100L", 3,
    "An introduction to animal diversity, organisation, classification, evolution, behaviour, ecology and biological importance.",
    [
      "Define zoology and its major branches.",
      "Explain the characteristics of animals.",
      "Describe animal classification.",
      "Compare major animal groups.",
      "Explain animal evolution and adaptation.",
      "Discuss the importance of zoology."
    ],
    [
      { title: "Foundations of Zoology", topics: ["Definition, history and scope of zoology", "Major branches of zoology", "Relationship with other biological sciences", "Scientific methods in zoological research"] },
      { title: "Characteristics of Animals", topics: ["Eukaryotic organisation", "Multicellularity", "Heterotrophic nutrition", "Movement and sensitivity", "Growth, reproduction and development"] },
      { title: "Animal Diversity", topics: ["Kingdom Animalia", "Major animal phyla", "Vertebrates and invertebrates", "Taxonomic hierarchy", "Binomial nomenclature"] },
      { title: "Animal Organisation", topics: ["Levels of organisation", "Body symmetry", "Germ layers", "Body cavities", "Segmentation and cephalisation"] },
      { title: "Animal Evolution", topics: ["Evolutionary theory", "Natural selection", "Fossil evidence", "Common ancestry", "Animal adaptation"] },
      { title: "Animals and Environment", topics: ["Animal habitats", "Ecological niches", "Species interactions", "Animal distribution", "Biodiversity and conservation"] }
    ],
    ["Hickman et al. — Integrated Principles of Zoology", "Campbell et al. — Biology", "Brusca, Moore and Shuster — Invertebrates", "Kardong — Vertebrates"]
  ),

  createCourse(
    "ZOO 102",
    "Animal Diversity and Classification",
    "100L", 3,
    "A study of animal taxonomy, classification, biodiversity and the evolutionary relationships among major animal groups.",
    [
      "Explain principles of animal taxonomy.",
      "Apply binomial nomenclature.",
      "Identify major animal phyla.",
      "Compare vertebrate and invertebrate groups.",
      "Interpret basic phylogenetic relationships.",
      "Use basic animal identification methods."
    ],
    [
      { title: "Animal Taxonomy", topics: ["Taxonomy and systematics", "Classification and identification", "Taxonomic hierarchy", "Species concepts", "Zoological nomenclature"] },
      { title: "Evolutionary Classification", topics: ["Common ancestry", "Homologous and analogous structures", "Cladistics", "Phylogenetic trees", "Molecular classification"] },
      { title: "Lower Invertebrates", topics: ["Porifera", "Cnidaria", "Platyhelminthes", "Nematoda", "General comparative features"] },
      { title: "Higher Invertebrates", topics: ["Annelida", "Mollusca", "Arthropoda", "Echinodermata", "Other invertebrate groups"] },
      { title: "Vertebrate Diversity", topics: ["Chordata", "Fishes", "Amphibians", "Reptiles", "Birds and mammals"] },
      { title: "Identification and Biodiversity", topics: ["Dichotomous keys", "Morphological identification", "Specimen documentation", "Museum collections", "Biodiversity inventories"] }
    ],
    ["Hickman et al. — Integrated Principles of Zoology", "Brusca, Moore and Shuster — Invertebrates", "Kardong — Vertebrates", "International Code of Zoological Nomenclature"]
  ),

  createCourse(
    "ZOO 103",
    "Animal Cell Biology and Histology",
    "100L", 3,
    "An introduction to animal cell structure, organelle functions, cellular processes and the microscopic organisation of animal tissues.",
    [
      "Describe animal cell structure.",
      "Explain organelle functions.",
      "Explain cellular transport mechanisms.",
      "Describe mitosis and meiosis.",
      "Identify the four basic animal tissues.",
      "Relate tissue structure to function."
    ],
    [
      { title: "Animal Cell Organisation", topics: ["Cell theory", "Prokaryotic and eukaryotic cells", "Animal cell structure", "Cell specialisation", "Cellular organisation"] },
      { title: "Cell Organelles", topics: ["Nucleus", "Mitochondria", "Ribosomes", "Endoplasmic reticulum", "Golgi apparatus", "Lysosomes and peroxisomes", "Cytoskeleton"] },
      { title: "Cell Membranes", topics: ["Fluid mosaic model", "Membrane proteins and lipids", "Diffusion", "Osmosis", "Active transport", "Endocytosis and exocytosis"] },
      { title: "Cell Division", topics: ["Cell cycle", "Interphase", "Mitosis", "Meiosis", "Cytokinesis", "Apoptosis and differentiation"] },
      { title: "Introduction to Histology", topics: ["Scope of histology", "Tissue preparation", "Fixation and staining", "Microscopy", "Histological examination"] },
      { title: "Animal Tissues", topics: ["Epithelial tissue", "Connective tissue", "Muscular tissue", "Nervous tissue", "Tissue repair and regeneration"] }
    ],
    ["Alberts et al. — Molecular Biology of the Cell", "Mescher — Junqueira's Basic Histology", "Ross and Pawlina — Histology: A Text and Atlas", "Campbell et al. — Biology"]
  ),

  createCourse(
    "ZOO 104",
    "Principles of Animal Anatomy and Morphology",
    "100L", 3,
    "An introduction to animal body organisation, external and internal structures, anatomical terminology and adaptations.",
    [
      "Define anatomy and morphology.",
      "Use anatomical terminology.",
      "Describe animal body systems.",
      "Compare animal anatomical structures.",
      "Explain structure-function relationships.",
      "Identify basic animal adaptations."
    ],
    [
      { title: "Anatomical Foundations", topics: ["Anatomy and morphology", "External and internal structures", "Comparative anatomy", "Anatomical positions", "Directional terminology"] },
      { title: "Animal Body Plans", topics: ["Symmetry", "Segmentation", "Body cavities", "Cephalisation", "Structural organisation"] },
      { title: "External Morphology", topics: ["Body coverings", "Appendages", "Locomotory structures", "Feeding structures", "Sensory organs"] },
      { title: "Internal Anatomy", topics: ["Digestive system", "Respiratory system", "Circulatory system", "Excretory system", "Nervous and reproductive systems"] },
      { title: "Comparative Anatomy", topics: ["Invertebrate anatomy", "Vertebrate anatomy", "Skeletal systems", "Muscular systems", "Comparative organ systems"] },
      { title: "Morphological Adaptations", topics: ["Aquatic adaptations", "Terrestrial adaptations", "Flight adaptations", "Feeding specialisation", "Defence and camouflage"] }
    ],
    ["Hickman et al. — Integrated Principles of Zoology", "Kardong — Vertebrates", "Ruppert, Fox and Barnes — Invertebrate Zoology", "Campbell et al. — Biology"]
  ),

  createCourse(
    "ZOO 105",
    "Fundamentals of Animal Physiology",
    "100L", 3,
    "An introduction to animal physiological processes, including nutrition, respiration, circulation, excretion, coordination and homeostasis.",
    [
      "Define animal physiology.",
      "Explain homeostasis.",
      "Describe animal nutrition and digestion.",
      "Explain respiration and gas exchange.",
      "Describe circulation and excretion.",
      "Discuss physiological adaptation."
    ],
    [
      { title: "Physiological Foundations", topics: ["Scope of physiology", "Levels of organisation", "Structure and function", "Internal environment", "Homeostasis"] },
      { title: "Nutrition and Digestion", topics: ["Nutritional requirements", "Feeding strategies", "Mechanical digestion", "Chemical digestion", "Enzymes and absorption"] },
      { title: "Respiration", topics: ["Cellular respiration", "ATP production", "Gas exchange", "Gills and tracheae", "Lungs and respiratory adaptations"] },
      { title: "Circulation", topics: ["Open and closed circulation", "Blood components", "Heart structure", "Blood circulation", "Transport of substances"] },
      { title: "Excretion and Osmoregulation", topics: ["Metabolic wastes", "Ammonotelism", "Ureotelism", "Uricotelism", "Kidney function", "Water and ion balance"] },
      { title: "Coordination and Homeostasis", topics: ["Nervous coordination", "Hormonal regulation", "Muscle contraction", "Locomotion", "Feedback mechanisms", "Physiological adaptation"] }
    ],
    ["Hill, Wyse and Anderson — Animal Physiology", "Randall, Burggren and French — Eckert Animal Physiology", "Sherwood et al. — Animal Physiology", "Campbell et al. — Biology"]
  ),

  createCourse(
    "ZOO 106",
    "Introduction to Animal Ecology and Behaviour",
    "100L", 3,
    "An introduction to animal-environment relationships, population ecology, animal interactions, behaviour and evolutionary adaptation.",
    [
      "Define animal ecology and behaviour.",
      "Explain ecological organisation.",
      "Describe animal adaptations.",
      "Explain population dynamics.",
      "Identify major animal behaviours.",
      "Discuss behavioural evolution and conservation."
    ],
    [
      { title: "Foundations of Ecology", topics: ["Definition and scope of ecology", "Ecological organisation", "Populations and communities", "Ecosystems", "Biotic and abiotic factors"] },
      { title: "Animal Adaptations", topics: ["Structural adaptations", "Physiological adaptations", "Behavioural adaptations", "Temperature regulation", "Habitat selection"] },
      { title: "Population Ecology", topics: ["Population density", "Population distribution", "Birth and death rates", "Migration", "Population growth", "Carrying capacity"] },
      { title: "Community Ecology", topics: ["Competition", "Predation", "Parasitism", "Mutualism", "Food chains and food webs", "Energy flow"] },
      { title: "Animal Behaviour", topics: ["Innate behaviour", "Learned behaviour", "Habituation", "Communication", "Foraging", "Territoriality and social behaviour"] },
      { title: "Evolution and Conservation", topics: ["Natural selection", "Reproductive strategies", "Parental care", "Migration", "Habitat destruction", "Wildlife conservation"] }
    ],
    ["Begon, Townsend and Harper — Ecology: From Individuals to Ecosystems", "Krebs — Ecology", "Alcock — Animal Behavior: An Evolutionary Approach", "Campbell et al. — Biology"]
  ),
];
  createCourse(
    "ZOO 201",
    "Invertebrate Zoology I: Lower Invertebrates",
    "200L", 3,
    "Study of the classification, anatomy, physiology, reproduction and evolutionary relationships of major lower invertebrate groups.",
    [
      "Classify major lower invertebrate phyla.",
      "Explain their structural organisation.",
      "Compare their physiological systems.",
      "Describe their reproductive strategies.",
      "Explain their ecological and medical importance.",
      "Identify representative specimens."
    ],
    [
      { title: "Foundations of Invertebrate Zoology", topics: ["Animal evolution and diversification", "Levels of organisation", "Body symmetry", "Germ layers", "Body cavities"] },
      { title: "Porifera", topics: ["Classification", "Canal systems", "Cellular organisation", "Feeding and digestion", "Reproduction", "Ecological importance"] },
      { title: "Cnidaria", topics: ["Classification", "Polyp and medusa forms", "Cnidocytes and nematocysts", "Digestion", "Nervous organisation", "Reproduction and coral biology"] },
      { title: "Platyhelminthes", topics: ["Classification", "Free-living flatworms", "Trematodes", "Cestodes", "Parasitic adaptations", "Life cycles and diseases"] },
      { title: "Nematoda", topics: ["Classification", "Pseudocoelom", "Cuticle and moulting", "Digestive and reproductive systems", "Free-living and parasitic forms", "Economic importance"] },
      { title: "Comparative Invertebrate Biology", topics: ["Comparative anatomy", "Specimen identification", "Microscopic examination", "Evolutionary relationships", "Laboratory illustration and reporting"] }
    ],
    ["Ruppert, Fox and Barnes — Invertebrate Zoology", "Brusca, Moore and Shuster — Invertebrates", "Pechenik — Biology of the Invertebrates", "Hickman et al. — Integrated Principles of Zoology"]
  ),

  createCourse(
    "ZOO 202",
    "Invertebrate Zoology II: Higher Invertebrates",
    "200L", 3,
    "A study of annelids, molluscs, arthropods and echinoderms, focusing on their anatomy, physiology, diversity and evolutionary adaptations.",
    [
      "Classify major higher invertebrate groups.",
      "Explain their anatomical organisation.",
      "Compare their physiological systems.",
      "Describe locomotion and feeding adaptations.",
      "Explain their ecological importance.",
      "Identify representative organisms."
    ],
    [
      { title: "Annelida", topics: ["Classification", "Segmentation", "Coelomic organisation", "Circulation and excretion", "Reproduction", "Ecological importance"] },
      { title: "Mollusca", topics: ["Classification", "Mantle and shell", "Foot and visceral mass", "Radula", "Respiration and circulation", "Reproduction and development"] },
      { title: "Arthropoda", topics: ["Classification", "Exoskeleton", "Ecdysis", "Jointed appendages", "Circulation and respiration", "Reproduction"] },
      { title: "Insect Biology", topics: ["External morphology", "Mouthparts", "Wings and flight", "Metamorphosis", "Communication", "Pollination and pest management"] },
      { title: "Echinodermata", topics: ["Classification", "Water vascular system", "Tube feet", "Locomotion", "Larval development", "Regeneration"] },
      { title: "Comparative Invertebrate Zoology", topics: ["Comparative body plans", "Evolution of segmentation", "Feeding adaptations", "Respiratory adaptations", "Reproductive strategies", "Practical identification"] }
    ],
    ["Ruppert, Fox and Barnes — Invertebrate Zoology", "Brusca, Moore and Shuster — Invertebrates", "Pechenik — Biology of the Invertebrates", "Gullan and Cranston — The Insects"]
  ),

  createCourse(
    "ZOO 203",
    "Vertebrate Zoology I: Fishes and Amphibians",
    "200L", 3,
    "A comparative study of fish and amphibian diversity, classification, anatomy, physiology, reproduction and adaptation.",
    [
      "Explain early vertebrate evolution.",
      "Classify major fish and amphibian groups.",
      "Compare their anatomical systems.",
      "Explain aquatic and amphibious adaptations.",
      "Describe reproduction and development.",
      "Discuss their ecological and economic importance."
    ],
    [
      { title: "Vertebrate Evolution", topics: ["Origin of vertebrates", "Chordate characteristics", "Evolution of the cranium", "Vertebral column", "Paired appendages", "Vertebrate phylogeny"] },
      { title: "Fish Diversity", topics: ["Jawless fishes", "Cyclostomes", "Cartilaginous fishes", "Bony fishes", "Fish classification", "Evolutionary adaptations"] },
      { title: "Fish Anatomy and Physiology", topics: ["External morphology", "Skeleton and muscles", "Gills and respiration", "Heart and circulation", "Digestion and excretion", "Osmoregulation"] },
      { title: "Fish Ecology and Reproduction", topics: ["Fertilisation", "Reproductive strategies", "Larval development", "Migration", "Feeding ecology", "Fisheries conservation"] },
      { title: "Amphibian Diversity", topics: ["Evolution of tetrapods", "Amphibian classification", "Anura", "Caudata", "Gymnophiona", "Comparative morphology"] },
      { title: "Amphibian Biology", topics: ["Skin and respiration", "Circulation", "Feeding", "Metamorphosis", "Reproductive behaviour", "Amphibian conservation"] }
    ],
    ["Kardong — Vertebrates: Comparative Anatomy, Function, Evolution", "Pough et al. — Vertebrate Life", "Hickman et al. — Integrated Principles of Zoology", "Moyle and Cech — Fishes: An Introduction to Ichthyology"]
  ),

  createCourse(
    "ZOO 204",
    "Vertebrate Zoology II: Reptiles, Birds and Mammals",
    "200L", 3,
    "A comparative examination of amniote vertebrates, their evolutionary history, classification, anatomy, physiology and ecological adaptations.",
    [
      "Explain the evolution of amniotes.",
      "Classify reptiles, birds and mammals.",
      "Compare their anatomical systems.",
      "Explain their physiological adaptations.",
      "Describe reproductive strategies.",
      "Discuss their conservation."
    ],
    [
      { title: "Evolution of Amniotes", topics: ["Origin of amniotes", "Amniotic egg", "Embryonic membranes", "Evolutionary relationships", "Amniote classification"] },
      { title: "Reptilian Biology", topics: ["General characteristics", "Turtles", "Lizards and snakes", "Crocodilians", "Thermoregulation", "Reproduction"] },
      { title: "Avian Biology", topics: ["Origin of birds", "Feathers", "Skeletal adaptations", "Flight muscles", "Respiration and air sacs", "Migration and navigation"] },
      { title: "Mammalian Biology", topics: ["Mammalian characteristics", "Monotremes", "Marsupials", "Placental mammals", "Dentition", "Reproductive adaptations"] },
      { title: "Comparative Amniote Physiology", topics: ["Respiration", "Circulation", "Excretion", "Thermoregulation", "Digestion", "Sensory systems"] },
      { title: "Ecology and Conservation", topics: ["Ecological roles", "Predator-prey relationships", "Migration", "Population monitoring", "Human-wildlife conflict", "Conservation strategies"] }
    ],
    ["Kardong — Vertebrates: Comparative Anatomy, Function, Evolution", "Pough et al. — Vertebrate Life", "Gill — Ornithology", "Vaughan, Ryan and Czaplewski — Mammalogy"]
  ),

  createCourse(
    "ZOO 205",
    "Animal Anatomy, Comparative Morphology and Dissection",
    "200L", 3,
    "A theoretical and practical study of animal anatomical structures, comparative morphology, organ systems and dissection techniques.",
    [
      "Apply anatomical terminology.",
      "Identify major animal structures.",
      "Compare anatomical features across animal groups.",
      "Demonstrate safe specimen handling.",
      "Perform basic zoological dissections.",
      "Interpret structure-function relationships."
    ],
    [
      { title: "Anatomical Laboratory Methods", topics: ["Comparative anatomy", "Laboratory safety", "Dissection instruments", "Specimen preservation", "Scientific illustration"] },
      { title: "External Morphology", topics: ["Anatomical planes", "Body regions", "Symmetry", "Body coverings", "Appendages", "Locomotory structures"] },
      { title: "Skeletal and Muscular Systems", topics: ["Exoskeletons", "Endoskeletons", "Axial skeleton", "Appendicular skeleton", "Muscle organisation", "Animal movement"] },
      { title: "Internal Organ Systems", topics: ["Digestive organs", "Respiratory organs", "Heart and circulation", "Excretory organs", "Reproductive organs", "Comparative visceral anatomy"] },
      { title: "Nervous and Sensory Anatomy", topics: ["Central nervous system", "Peripheral nervous system", "Brain organisation", "Spinal cord", "Sensory organs", "Comparative neuroanatomy"] },
      { title: "Comparative Dissection", topics: ["Invertebrate dissection", "Vertebrate dissection", "Organ identification", "Comparative observations", "Anatomical diagrams", "Practical reporting"] }
    ],
    ["Kardong — Vertebrates: Comparative Anatomy, Function, Evolution", "Hickman et al. — Integrated Principles of Zoology", "Romer and Parsons — The Vertebrate Body", "Ruppert, Fox and Barnes — Invertebrate Zoology"]
  ),

  createCourse(
    "ZOO 206",
    "Animal Genetics, Evolution and Development",
    "200L", 3,
    "An integrated study of animal inheritance, genetic variation, evolutionary mechanisms and embryonic development.",
    [
      "Explain fundamental principles of inheritance.",
      "Describe chromosome and gene organisation.",
      "Solve basic Mendelian genetics problems.",
      "Explain genetic variation and evolution.",
      "Describe major stages of embryonic development.",
      "Connect developmental biology with evolution."
    ],
    [
      { title: "Foundations of Genetics", topics: ["History of genetics", "DNA and genes", "Chromosome structure", "Genotype and phenotype", "Mendelian inheritance", "Genetic crosses"] },
      { title: "Inheritance Patterns", topics: ["Dominance", "Segregation", "Independent assortment", "Incomplete dominance", "Codominance", "Sex-linked inheritance", "Linkage and recombination"] },
      { title: "Molecular Genetics", topics: ["DNA replication", "Transcription", "RNA processing", "Translation", "Gene regulation", "Mutations"] },
      { title: "Evolutionary Genetics", topics: ["Natural selection", "Genetic drift", "Gene flow", "Mutation", "Hardy-Weinberg equilibrium", "Speciation"] },
      { title: "Animal Embryology", topics: ["Gametogenesis", "Fertilisation", "Cleavage", "Blastulation", "Gastrulation", "Neurulation and organogenesis"] },
      { title: "Development and Evolution", topics: ["Cell differentiation", "Developmental gene regulation", "Evolutionary developmental biology", "Population variation", "Genetic data interpretation", "Research ethics"] }
    ],
    ["Griffiths et al. — Introduction to Genetic Analysis", "Pierce — Genetics: A Conceptual Approach", "Gilbert and Barresi — Developmental Biology", "Futuyma and Kirkpatrick — Evolution"]
  ),
  createCourse(
    "ZOO 301",
    "Invertebrate Diversity and Functional Morphology",
    "300L",
    3,
    "Advanced study of invertebrate diversity, structural adaptations, functional morphology and evolutionary relationships.",
    [
      "Analyse the major invertebrate groups and their evolutionary relationships.",
      "Explain how structural adaptations support different modes of life.",
      "Compare organ-system organisation across invertebrate phyla.",
      "Apply morphological and taxonomic methods to invertebrate identification.",
      "Evaluate the ecological and economic importance of invertebrates."
    ],
    [
      { title: "Invertebrate Evolution and Diversity", topics: ["Evolutionary origins of invertebrates", "Major invertebrate lineages", "Phylogenetic relationships", "Body-plan organisation"] },
      { title: "Functional Morphology", topics: ["Body symmetry and segmentation", "Locomotory adaptations", "Feeding structures", "Protective structures and exoskeletons"] },
      { title: "Invertebrate Organ Systems", topics: ["Digestive organisation", "Respiratory adaptations", "Circulatory systems", "Excretion and osmoregulation"] },
      { title: "Reproduction and Development", topics: ["Reproductive strategies", "Fertilisation patterns", "Larval development", "Metamorphosis"] },
      { title: "Invertebrate Identification", topics: ["Diagnostic morphological characters", "Specimen preparation", "Identification keys", "Comparative classification"] },
      { title: "Applied Invertebrate Zoology", topics: ["Pollinators and ecosystem services", "Agricultural pests", "Beneficial invertebrates", "Invertebrate conservation"] }
    ],
    ["Ruppert, Fox and Barnes — Invertebrate Zoology", "Brusca, Moore and Shuster — Invertebrates", "Pechenik — Biology of the Invertebrates"]
  ),

  createCourse(
    "ZOO 302",
    "Vertebrate Comparative Anatomy and Evolution",
    "300L",
    3,
    "Comparative examination of vertebrate structures, organ systems and evolutionary modifications across major vertebrate groups.",
    [
      "Compare anatomical structures among major vertebrate groups.",
      "Explain evolutionary modifications of vertebrate organ systems.",
      "Relate anatomical form to function and environmental adaptation.",
      "Interpret comparative anatomical evidence.",
      "Evaluate major patterns in vertebrate evolution."
    ],
    [
      { title: "Vertebrate Evolution", topics: ["Origins of vertebrates", "Jawless and jawed vertebrates", "Evolution of tetrapods", "Major evolutionary transitions"] },
      { title: "Skeletal and Muscular Systems", topics: ["Axial skeleton", "Appendicular skeleton", "Skull evolution", "Muscle organisation and locomotion"] },
      { title: "Digestive and Respiratory Anatomy", topics: ["Comparative digestive tracts", "Respiratory surfaces", "Gills and lungs", "Feeding adaptations"] },
      { title: "Circulatory and Nervous Systems", topics: ["Heart structure across vertebrates", "Circulatory patterns", "Brain organisation", "Sensory-system evolution"] },
      { title: "Urogenital Anatomy", topics: ["Kidney evolution", "Reproductive structures", "Internal fertilisation", "Reproductive adaptations"] },
      { title: "Comparative Anatomical Methods", topics: ["Dissection techniques", "Histological examination", "Anatomical terminology", "Functional and evolutionary interpretation"] }
    ],
    ["Kardong — Vertebrates: Comparative Anatomy, Function, Evolution", "Hildebrand and Goslow — Analysis of Vertebrate Structure", "Pough et al. — Vertebrate Life"]
  ),

  createCourse(
    "ZOO 303",
    "Comparative Animal Physiology",
    "300L",
    3,
    "Study of physiological mechanisms that maintain animal function and enable adaptation to diverse environmental conditions.",
    [
      "Explain the physiological mechanisms underlying animal survival.",
      "Compare physiological adaptations across animal groups.",
      "Analyse homeostatic and regulatory processes.",
      "Interpret basic physiological experimental data.",
      "Relate physiological mechanisms to environmental adaptation."
    ],
    [
      { title: "Principles of Animal Physiology", topics: ["Physiological organisation", "Homeostasis", "Feedback regulation", "Physiological adaptation"] },
      { title: "Nervous and Muscular Physiology", topics: ["Neuronal signalling", "Synaptic transmission", "Muscle contraction", "Neuromuscular coordination"] },
      { title: "Respiration and Circulation", topics: ["Gas exchange mechanisms", "Oxygen transport", "Cardiac function", "Circulatory adaptations"] },
      { title: "Digestion and Metabolism", topics: ["Digestive physiology", "Nutrient absorption", "Energy metabolism", "Metabolic regulation"] },
      { title: "Excretion and Osmoregulation", topics: ["Nitrogenous waste removal", "Osmotic balance", "Kidney function", "Water conservation"] },
      { title: "Endocrine and Environmental Physiology", topics: ["Hormonal regulation", "Thermoregulation", "Stress responses", "Physiological responses to environmental change"] }
    ],
    ["Hill, Wyse and Anderson — Animal Physiology", "Randall, Burggren and French — Eckert Animal Physiology", "Schmidt-Nielsen — Animal Physiology: Adaptation and Environment"]
  ),

  createCourse(
    "ZOO 304",
    "Animal Behaviour and Sociobiology",
    "300L",
    3,
    "Scientific investigation of animal behaviour, behavioural mechanisms, evolutionary influences and social organisation.",
    [
      "Distinguish genetic, physiological and environmental influences on behaviour.",
      "Explain major theories of behavioural evolution.",
      "Analyse communication, mating and social behaviour.",
      "Design basic observational studies of animal behaviour.",
      "Interpret behavioural data using scientific methods."
    ],
    [
      { title: "Foundations of Animal Behaviour", topics: ["Nature and scope of behavioural biology", "Proximate and ultimate explanations", "Innate and learned behaviour", "Behavioural genetics"] },
      { title: "Learning and Cognition", topics: ["Habituation and sensitisation", "Classical conditioning", "Operant learning", "Animal cognition and problem-solving"] },
      { title: "Communication and Orientation", topics: ["Visual communication", "Chemical signals", "Acoustic communication", "Navigation and orientation"] },
      { title: "Reproductive Behaviour", topics: ["Courtship and mate choice", "Sexual selection", "Parental care", "Mating systems"] },
      { title: "Social Behaviour and Sociobiology", topics: ["Group formation", "Dominance and hierarchy", "Cooperation and altruism", "Kin selection"] },
      { title: "Behavioural Research Methods", topics: ["Ethograms", "Sampling techniques", "Experimental design", "Behavioural data analysis"] }
    ],
    ["Alcock — Animal Behavior: An Evolutionary Approach", "Davies, Krebs and West — An Introduction to Behavioural Ecology", "Dugatkin — Principles of Animal Behavior"]
  ),

  createCourse(
    "ZOO 305",
    "Entomology and Arthropod Biology",
    "300L",
    3,
    "Advanced study of insects and other arthropods, including their structure, development, diversity, ecological roles and economic importance.",
    [
      "Describe the major characteristics and classification of arthropods.",
      "Explain insect anatomy, physiology and development.",
      "Identify major insect orders using diagnostic features.",
      "Evaluate the ecological and economic importance of arthropods.",
      "Explain principles of responsible pest management."
    ],
    [
      { title: "Arthropod Diversity and Classification", topics: ["Arthropod characteristics", "Major arthropod groups", "Insect orders", "Arthropod evolutionary relationships"] },
      { title: "Insect Structure and Function", topics: ["Integument and exoskeleton", "Head, thorax and abdomen", "Appendages and wings", "Sensory structures"] },
      { title: "Insect Physiology", topics: ["Digestion and nutrition", "Respiration and circulation", "Nervous and endocrine systems", "Excretion and water balance"] },
      { title: "Growth and Reproduction", topics: ["Insect reproductive systems", "Egg development", "Complete and incomplete metamorphosis", "Hormonal control of moulting"] },
      { title: "Arthropod Ecology", topics: ["Pollination and decomposition", "Predation and parasitism", "Insect-plant interactions", "Population dynamics"] },
      { title: "Applied Entomology", topics: ["Agricultural and stored-product pests", "Disease-vector arthropods", "Biological control", "Integrated pest management"] }
    ],
    ["Gullan and Cranston — The Insects: An Outline of Entomology", "Chapman — The Insects: Structure and Function", "Triplehorn and Johnson — Borror and DeLong's Introduction to the Study of Insects"]
  ),

  createCourse(
    "ZOO 306",
    "Animal Ecology and Conservation Biology",
    "300L",
    3,
    "Quantitative and applied study of animal populations, communities, ecosystems, biodiversity and conservation strategies.",
    [
      "Analyse animal population structure and dynamics.",
      "Explain interactions within ecological communities.",
      "Apply ecological sampling and monitoring techniques.",
      "Evaluate threats to animal biodiversity.",
      "Assess evidence-based approaches to wildlife conservation."
    ],
    [
      { title: "Population Ecology", topics: ["Population structure and distribution", "Population growth models", "Density-dependent regulation", "Survivorship and life tables"] },
      { title: "Community Ecology", topics: ["Competition and coexistence", "Predator-prey interactions", "Mutualism and parasitism", "Community structure and succession"] },
      { title: "Animal Adaptation and Ecosystems", topics: ["Habitat selection", "Ecological niches", "Trophic relationships", "Energy flow and food webs"] },
      { title: "Ecological Field Methods", topics: ["Transect and quadrat methods", "Capture-mark-recapture", "Camera trapping", "Biodiversity indices and data analysis"] },
      { title: "Conservation Biology", topics: ["Biodiversity assessment", "Habitat fragmentation", "Threatened species", "Protected areas and wildlife management"] },
      { title: "Human Impacts and Conservation Practice", topics: ["Climate change and wildlife", "Pollution and habitat degradation", "Human-wildlife conflict", "Conservation planning and policy"] }
    ],
    ["Krebs — Ecology: The Experimental Analysis of Distribution and Abundance", "Begon, Townsend and Harper — Ecology: From Individuals to Ecosystems", "Primack — Essentials of Conservation Biology"]
  ),
  createCourse(
    "ZOO 401",
    "Advanced Vertebrate Zoology",
    "400L",
    3,
    "Advanced examination of vertebrate diversity, evolutionary adaptations, systematics and specialised biological systems.",
    [
      "Analyse evolutionary relationships among vertebrate groups.",
      "Evaluate specialised structural and physiological adaptations.",
      "Interpret vertebrate phylogenetic evidence.",
      "Apply advanced vertebrate identification methods.",
      "Assess current challenges in vertebrate conservation."
    ],
    [
      { title: "Advanced Vertebrate Systematics", topics: ["Modern vertebrate classification", "Phylogenetic reconstruction", "Molecular systematics", "Evolutionary relationships"] },
      { title: "Fishes and Aquatic Vertebrates", topics: ["Fish diversity", "Locomotion and buoyancy", "Osmoregulation", "Aquatic adaptations"] },
      { title: "Amphibians and Reptiles", topics: ["Tetrapod adaptations", "Reproductive strategies", "Thermoregulation", "Evolutionary transitions"] },
      { title: "Bird Biology", topics: ["Flight adaptations", "Migration", "Avian reproduction", "Feeding specialisation"] },
      { title: "Mammalian Biology", topics: ["Mammalian evolutionary radiation", "Reproductive diversity", "Endothermy", "Specialised organ systems"] },
      { title: "Vertebrate Conservation", topics: ["Population assessment", "Threatened vertebrates", "Wildlife monitoring", "Conservation planning"] }
    ],
    ["Pough et al. — Vertebrate Life", "Kardong — Vertebrates: Comparative Anatomy, Function, Evolution", "Hickman et al. — Integrated Principles of Zoology"]
  ),

  createCourse(
    "ZOO 402",
    "Advanced Animal Endocrinology and Reproductive Biology",
    "400L",
    3,
    "Advanced study of hormonal regulation, reproductive mechanisms, gametogenesis, development and reproductive strategies in animals.",
    [
      "Explain endocrine regulation in different animal groups.",
      "Analyse hormonal control of reproduction.",
      "Compare reproductive strategies across animals.",
      "Interpret reproductive physiology experiments.",
      "Evaluate reproductive technologies and ethical issues."
    ],
    [
      { title: "Endocrine Organisation", topics: ["Endocrine glands", "Hormone classification", "Receptors and signalling", "Feedback regulation"] },
      { title: "Neuroendocrine Regulation", topics: ["Hypothalamic control", "Pituitary hormones", "Neurohormones", "Stress regulation"] },
      { title: "Gametogenesis and Fertilisation", topics: ["Spermatogenesis", "Oogenesis", "Gamete maturation", "Fertilisation mechanisms"] },
      { title: "Reproductive Cycles", topics: ["Oestrous and menstrual cycles", "Seasonal reproduction", "Hormonal control", "Pregnancy and gestation"] },
      { title: "Development and Parental Investment", topics: ["Embryonic development", "Placental adaptations", "Parental care", "Reproductive strategies"] },
      { title: "Applied Reproductive Biology", topics: ["Artificial insemination", "Embryo transfer", "Assisted reproduction", "Reproductive ethics"] }
    ],
    ["Norris and Carr — Vertebrate Endocrinology", "Randall, Burggren and French — Eckert Animal Physiology", "Gilbert and Barresi — Developmental Biology"]
  ),

  createCourse(
    "ZOO 403",
    "Wildlife Management and Conservation",
    "400L",
    3,
    "Scientific principles and practical methods for managing wildlife populations, protected habitats and biodiversity.",
    [
      "Evaluate wildlife population management strategies.",
      "Analyse habitat requirements and carrying capacity.",
      "Apply wildlife survey and monitoring techniques.",
      "Assess conservation policies and protected-area management.",
      "Develop evidence-based wildlife management plans."
    ],
    [
      { title: "Wildlife Management Principles", topics: ["Wildlife management objectives", "Population regulation", "Carrying capacity", "Management strategies"] },
      { title: "Habitat Assessment", topics: ["Habitat suitability", "Habitat mapping", "Landscape connectivity", "Habitat restoration"] },
      { title: "Wildlife Survey Techniques", topics: ["Direct and indirect surveys", "Camera trapping", "Telemetry", "Population estimation"] },
      { title: "Protected Areas", topics: ["National parks", "Wildlife reserves", "Community conservation", "Protected-area effectiveness"] },
      { title: "Human-Wildlife Interactions", topics: ["Human-wildlife conflict", "Wildlife trade", "Community participation", "Conflict mitigation"] },
      { title: "Conservation Planning", topics: ["Threat assessment", "Species recovery plans", "Conservation monitoring", "Management evaluation"] }
    ],
    ["Sinclair, Fryxell and Caughley — Wildlife Ecology, Conservation, and Management", "Groom, Meffe and Carroll — Principles of Conservation Biology", "Primack — Essentials of Conservation Biology"]
  ),

  createCourse(
    "ZOO 404",
    "Advanced Entomology and Insect Ecology",
    "400L",
    3,
    "Advanced examination of insect physiology, ecological interactions, population processes, diversity and applied entomological research.",
    [
      "Analyse advanced insect physiological mechanisms.",
      "Evaluate insect population and community dynamics.",
      "Explain insect adaptations to environmental stress.",
      "Apply insect identification and sampling techniques.",
      "Assess sustainable insect management approaches."
    ],
    [
      { title: "Advanced Insect Physiology", topics: ["Neuroendocrine regulation", "Insect immunity", "Sensory physiology", "Metabolic adaptations"] },
      { title: "Insect Development", topics: ["Developmental hormones", "Moulting regulation", "Metamorphosis", "Developmental plasticity"] },
      { title: "Insect Population Ecology", topics: ["Population growth", "Density dependence", "Dispersal", "Population fluctuations"] },
      { title: "Insect Behaviour and Communication", topics: ["Pheromones", "Social organisation", "Foraging behaviour", "Reproductive behaviour"] },
      { title: "Applied Insect Science", topics: ["Medical entomology", "Agricultural entomology", "Stored-product insects", "Insect biodiversity"] },
      { title: "Insect Research Methods", topics: ["Field collection", "Laboratory rearing", "Identification and preservation", "Experimental data analysis"] }
    ],
    ["Chapman — The Insects: Structure and Function", "Gullan and Cranston — The Insects: An Outline of Entomology", "Resh and Cardé — Encyclopedia of Insects"]
  ),

  createCourse(
    "ZOO 405",
    "Advanced Animal Behaviour and Evolutionary Ecology",
    "400L",
    3,
    "Advanced analysis of behavioural evolution, ecological strategies, communication, social systems and evolutionary fitness.",
    [
      "Evaluate evolutionary explanations of animal behaviour.",
      "Analyse behavioural strategies using ecological models.",
      "Explain sexual selection and reproductive competition.",
      "Interpret behavioural experiments and datasets.",
      "Assess the influence of environmental change on behaviour."
    ],
    [
      { title: "Evolutionary Behavioural Theory", topics: ["Natural selection and behaviour", "Inclusive fitness", "Evolutionarily stable strategies", "Optimality models"] },
      { title: "Foraging and Resource Use", topics: ["Optimal foraging theory", "Predator avoidance", "Territoriality", "Resource competition"] },
      { title: "Sexual Selection", topics: ["Mate choice", "Sexual conflict", "Sperm competition", "Mating-system evolution"] },
      { title: "Advanced Social Behaviour", topics: ["Kin selection", "Cooperation", "Altruism", "Social hierarchies"] },
      { title: "Behavioural Ecology", topics: ["Migration", "Parental investment", "Habitat selection", "Behavioural plasticity"] },
      { title: "Research in Behavioural Biology", topics: ["Hypothesis development", "Experimental observation", "Statistical analysis", "Interpretation of behavioural evidence"] }
    ],
    ["Davies, Krebs and West — An Introduction to Behavioural Ecology", "Alcock — Animal Behavior: An Evolutionary Approach", "Krebs and Davies — Behavioural Ecology: An Evolutionary Approach"]
  ),

  createCourse(
    "ZOO 406",
    "Parasitology and Host-Parasite Biology",
    "400L",
    3,
    "Advanced study of animal parasites, host-parasite relationships, life cycles, pathogenesis, transmission and ecological significance.",
    [
      "Classify major groups of animal parasites.",
      "Explain parasite life cycles and transmission.",
      "Analyse host immune responses and parasite adaptations.",
      "Evaluate parasite effects on animal populations.",
      "Apply laboratory and field methods in parasitological research."
    ],
    [
      { title: "Parasite Diversity", topics: ["Protozoan parasites", "Helminths", "Arthropod parasites", "Parasite classification"] },
      { title: "Parasite Structure and Life Cycles", topics: ["Morphological adaptations", "Intermediate and definitive hosts", "Developmental stages", "Transmission routes"] },
      { title: "Host-Parasite Interactions", topics: ["Host recognition", "Immune evasion", "Pathogenesis", "Host resistance"] },
      { title: "Parasite Ecology", topics: ["Parasite population dynamics", "Environmental transmission", "Zoonotic parasites", "Wildlife parasitology"] },
      { title: "Diagnosis and Control", topics: ["Microscopic diagnosis", "Molecular identification", "Parasite surveillance", "Prevention and control"] },
      { title: "Parasitological Research", topics: ["Specimen collection", "Laboratory procedures", "Epidemiological investigation", "Research ethics"] }
    ],
    ["Roberts and Janovy — Foundations of Parasitology", "Bowman — Georgis' Parasitology for Veterinarians", "Cox — Modern Parasitology"]
  ),
  createCourse(
    "ZOO 501",
    "Advanced Research Methods in Zoology",
    "500L-600L",
    3,
    "Advanced research design, scientific methods, quantitative analysis and critical evaluation of zoological research.",
    [
      "Develop rigorous zoological research questions.",
      "Design appropriate experimental and observational studies.",
      "Apply advanced statistical methods to biological data.",
      "Critically evaluate scientific publications.",
      "Prepare defensible scientific research proposals."
    ],
    [
      { title: "Research Philosophy and Design", topics: ["Scientific reasoning", "Research paradigms", "Hypothesis formulation", "Experimental design"] },
      { title: "Sampling and Field Methods", topics: ["Sampling frameworks", "Random and stratified sampling", "Field survey design", "Sampling bias"] },
      { title: "Quantitative Zoology", topics: ["Descriptive statistics", "Inferential statistics", "Regression and correlation", "Multivariate analysis"] },
      { title: "Scientific Literature", topics: ["Literature searching", "Critical appraisal", "Evidence synthesis", "Research gaps"] },
      { title: "Research Ethics", topics: ["Animal welfare", "Research permissions", "Data integrity", "Responsible research"] },
      { title: "Scientific Communication", topics: ["Proposal writing", "Scientific manuscripts", "Research presentations", "Peer review"] }
    ],
    ["Quinn and Keough — Experimental Design and Data Analysis for Biologists", "Zar — Biostatistical Analysis", "Sokal and Rohlf — Biometry"]
  ),

  createCourse(
    "ZOO 502",
    "Molecular Zoology and Evolutionary Genetics",
    "500L-600L",
    3,
    "Advanced investigation of molecular mechanisms, genetic variation, molecular evolution and genomic approaches to animal biology.",
    [
      "Explain molecular mechanisms of animal genetic variation.",
      "Analyse molecular evidence of evolutionary relationships.",
      "Evaluate population genetic patterns.",
      "Interpret molecular and genomic datasets.",
      "Assess applications of molecular zoology."
    ],
    [
      { title: "Molecular Foundations", topics: ["Genome organisation", "Gene expression", "Molecular regulation", "Genetic variation"] },
      { title: "Population Genetics", topics: ["Allele frequencies", "Hardy-Weinberg equilibrium", "Genetic drift", "Gene flow and selection"] },
      { title: "Molecular Evolution", topics: ["Molecular clocks", "Sequence divergence", "Molecular phylogenetics", "Evolutionary models"] },
      { title: "Genomic Methods", topics: ["DNA sequencing", "Genotyping", "Comparative genomics", "Genomic data interpretation"] },
      { title: "Conservation Genetics", topics: ["Genetic diversity", "Inbreeding", "Population structure", "Genetic management"] },
      { title: "Applications and Research", topics: ["DNA barcoding", "Species identification", "Molecular ecology", "Research limitations"] }
    ],
    ["Hartl and Clark — Principles of Population Genetics", "Freeland — Molecular Ecology", "Graur and Li — Fundamentals of Molecular Evolution"]
  ),

  createCourse(
    "ZOO 503",
    "Advanced Wildlife Ecology and Population Modelling",
    "500L-600L",
    3,
    "Advanced quantitative investigation of wildlife populations, ecological processes, population models and conservation decision-making.",
    [
      "Construct and interpret wildlife population models.",
      "Evaluate demographic and ecological datasets.",
      "Analyse species distribution and habitat suitability.",
      "Assess population viability and extinction risks.",
      "Develop evidence-based conservation recommendations."
    ],
    [
      { title: "Wildlife Demography", topics: ["Age structure", "Survivorship", "Fecundity", "Population growth rates"] },
      { title: "Population Modelling", topics: ["Exponential models", "Logistic growth", "Matrix population models", "Density dependence"] },
      { title: "Spatial Ecology", topics: ["Species distribution models", "Landscape connectivity", "Habitat fragmentation", "Movement ecology"] },
      { title: "Population Viability", topics: ["Extinction probability", "Environmental stochasticity", "Genetic risks", "Sensitivity analysis"] },
      { title: "Conservation Decision Science", topics: ["Conservation prioritisation", "Risk assessment", "Management scenarios", "Adaptive management"] },
      { title: "Advanced Ecological Analysis", topics: ["Ecological datasets", "Model selection", "Uncertainty estimation", "Scientific interpretation"] }
    ],
    ["Morris and Doak — Quantitative Conservation Biology", "Gotelli — A Primer of Ecology", "Sinclair, Fryxell and Caughley — Wildlife Ecology, Conservation, and Management"]
  ),

  createCourse(
    "ZOO 504",
    "Advanced Animal Physiology and Environmental Adaptation",
    "500L-600L",
    3,
    "Research-level examination of physiological mechanisms, environmental stress responses and adaptive strategies in animals.",
    [
      "Evaluate advanced physiological regulatory mechanisms.",
      "Compare animal adaptations to extreme environments.",
      "Analyse physiological responses to environmental stress.",
      "Interpret experimental physiological data.",
      "Develop research questions in comparative physiology."
    ],
    [
      { title: "Advanced Cellular Physiology", topics: ["Membrane transport", "Cell signalling", "Ion regulation", "Cellular stress responses"] },
      { title: "Neurophysiological Regulation", topics: ["Neural integration", "Synaptic plasticity", "Sensory processing", "Neuroendocrine control"] },
      { title: "Environmental Adaptations", topics: ["Thermal physiology", "Osmotic adaptation", "Hypoxia tolerance", "Extreme-environment survival"] },
      { title: "Metabolic Physiology", topics: ["Energy expenditure", "Metabolic scaling", "Aerobic and anaerobic metabolism", "Metabolic flexibility"] },
      { title: "Stress and Physiological Resilience", topics: ["Stress hormones", "Oxidative stress", "Immune responses", "Acclimation and adaptation"] },
      { title: "Physiological Research", topics: ["Experimental measurement", "Physiological biomarkers", "Data interpretation", "Research ethics"] }
    ],
    ["Schmidt-Nielsen — Animal Physiology: Adaptation and Environment", "Hill, Wyse and Anderson — Animal Physiology", "Randall, Burggren and French — Eckert Animal Physiology"]
  ),

  createCourse(
    "ZOO 505",
    "Advanced Entomology and Integrated Pest Management",
    "500L-600L",
    3,
    "Research-level study of insect ecology, pest population dynamics, biological control and sustainable integrated pest management.",
    [
      "Analyse complex insect population dynamics.",
      "Evaluate biological and ecological pest-control strategies.",
      "Assess pesticide resistance and management.",
      "Design integrated pest management programmes.",
      "Critically evaluate current entomological research."
    ],
    [
      { title: "Advanced Insect Ecology", topics: ["Insect population regulation", "Community interactions", "Insect biodiversity", "Climate-related distribution changes"] },
      { title: "Pest Population Dynamics", topics: ["Economic injury levels", "Population monitoring", "Forecasting models", "Pest outbreak analysis"] },
      { title: "Biological Control", topics: ["Predators and parasitoids", "Microbial control agents", "Classical biological control", "Ecological risks"] },
      { title: "Chemical Control and Resistance", topics: ["Insecticide modes of action", "Resistance mechanisms", "Resistance monitoring", "Responsible pesticide use"] },
      { title: "Integrated Pest Management", topics: ["Cultural control", "Mechanical control", "Biological control", "Integrated management planning"] },
      { title: "Research and Applications", topics: ["Field trials", "Pest surveillance", "Impact assessment", "Scientific reporting"] }
    ],
    ["Dent — Insect Pest Management", "Pedigo and Rice — Entomology and Pest Management", "Gullan and Cranston — The Insects: An Outline of Entomology"]
  ),

  createCourse(
    "ZOO 506",
    "Advanced Animal Behaviour, Welfare and Conservation",
    "500L-600L",
    3,
    "Advanced study of behavioural ecology, animal welfare science, behavioural assessment and conservation applications.",
    [
      "Evaluate advanced theories of animal behaviour.",
      "Apply scientific frameworks to animal welfare assessment.",
      "Analyse behavioural responses to environmental disturbance.",
      "Design ethical behavioural research.",
      "Develop behaviour-informed conservation strategies."
    ],
    [
      { title: "Advanced Behavioural Theory", topics: ["Behavioural evolution", "Game theory", "Cognitive ecology", "Behavioural plasticity"] },
      { title: "Animal Welfare Science", topics: ["Welfare concepts", "Behavioural indicators", "Stress and suffering", "Welfare assessment frameworks"] },
      { title: "Captive and Managed Animals", topics: ["Environmental enrichment", "Captive behaviour", "Rehabilitation", "Behavioural management"] },
      { title: "Behaviour and Conservation", topics: ["Human disturbance", "Habitat modification", "Migration disruption", "Behavioural conservation"] },
      { title: "Behavioural Research Design", topics: ["Observational research", "Experimental design", "Behavioural statistics", "Ethical considerations"] },
      { title: "Applied Behavioural Science", topics: ["Wildlife management", "Animal welfare policy", "Conservation interventions", "Evidence-based evaluation"] }
    ],
    ["Broom and Fraser — Domestic Animal Behaviour and Welfare", "Dawkins — Through Our Eyes Only?", "Alcock — Animal Behavior: An Evolutionary Approach"]
  ),
  createCourse(
    "ZOO 601",
    "Advanced Theoretical and Experimental Zoology",
    "PHD",
    3,
    "Doctoral-level investigation of theoretical foundations, experimental approaches and emerging research directions in zoological science.",
    [
      "Critically evaluate advanced theories in zoology.",
      "Develop original and testable research hypotheses.",
      "Design rigorous experiments for complex biological questions.",
      "Evaluate reproducibility and limitations in zoological research.",
      "Defend scientific arguments using current literature."
    ],
    [
      { title: "Advanced Zoological Theory", topics: ["Contemporary theories in animal biology", "Evolutionary explanations", "Integrative biological models", "Emerging research questions"] },
      { title: "Experimental Research Design", topics: ["Complex experimental designs", "Controls and replication", "Bias and confounding variables", "Reproducibility"] },
      { title: "Advanced Scientific Analysis", topics: ["Model-based inference", "Multivariate approaches", "Uncertainty and estimation", "Interpretation of complex datasets"] },
      { title: "Critical Literature Analysis", topics: ["Systematic literature evaluation", "Contradictory evidence", "Research limitations", "Identification of knowledge gaps"] },
      { title: "Research Ethics and Integrity", topics: ["Animal research ethics", "Data management", "Scientific misconduct", "Responsible publication"] },
      { title: "Original Research Development", topics: ["Research proposal development", "Novel hypothesis formation", "Research feasibility", "Scholarly defence"] }
    ],
    ["Quinn and Keough — Experimental Design and Data Analysis for Biologists", "Sokal and Rohlf — Biometry", "Krebs — Ecological Methodology"]
  ),

  createCourse(
    "ZOO 602",
    "Molecular Evolution, Phylogenomics and Animal Systematics",
    "PHD",
    3,
    "Doctoral investigation of molecular evolution, genome-scale phylogenetics, species relationships and modern approaches to animal systematics.",
    [
      "Evaluate advanced models of molecular evolution.",
      "Interpret phylogenomic evidence and evolutionary relationships.",
      "Critically assess species delimitation methods.",
      "Develop research questions using molecular systematics.",
      "Defend evolutionary conclusions using multiple evidence sources."
    ],
    [
      { title: "Advanced Molecular Evolution", topics: ["Substitution models", "Selection and molecular adaptation", "Molecular divergence", "Genome evolution"] },
      { title: "Phylogenomics", topics: ["Genome-scale datasets", "Orthology and paralogy", "Gene-tree and species-tree conflicts", "Phylogenomic inference"] },
      { title: "Animal Systematics", topics: ["Modern classification", "Integrative taxonomy", "Species delimitation", "Taxonomic uncertainty"] },
      { title: "Evolutionary Genomics", topics: ["Comparative genomics", "Genome rearrangements", "Adaptive evolution", "Molecular signatures of selection"] },
      { title: "Critical Research Evaluation", topics: ["Phylogenetic model assumptions", "Data quality", "Methodological limitations", "Conflicting evolutionary evidence"] },
      { title: "Doctoral Research Development", topics: ["Original research questions", "Phylogenomic project design", "Research ethics", "Scientific publication"] }
    ],
    ["Graur and Li — Fundamentals of Molecular Evolution", "Felsenstein — Inferring Phylogenies", "Freeland — Molecular Ecology"]
  ),

  createCourse(
    "ZOO 603",
    "Population Genomics and Conservation Genetics",
    "PHD",
    3,
    "Doctoral-level study of genomic diversity, population structure, evolutionary processes and genome-informed conservation.",
    [
      "Analyse population genomic variation.",
      "Evaluate genomic approaches to conservation.",
      "Interpret complex population structure datasets.",
      "Assess genetic risks in threatened animal populations.",
      "Develop original genomic conservation research."
    ],
    [
      { title: "Population Genomic Foundations", topics: ["Genome-wide variation", "Population structure", "Genetic diversity", "Demographic history"] },
      { title: "Evolutionary Processes", topics: ["Natural selection", "Genetic drift", "Migration and gene flow", "Local adaptation"] },
      { title: "Genomic Research Methods", topics: ["High-throughput sequencing", "SNP analysis", "Genomic pipelines", "Data quality control"] },
      { title: "Conservation Applications", topics: ["Genetic rescue", "Inbreeding depression", "Effective population size", "Conservation units"] },
      { title: "Advanced Data Interpretation", topics: ["Population clustering", "Demographic inference", "Genotype-environment association", "Uncertainty assessment"] },
      { title: "Original Research", topics: ["Research hypothesis development", "Conservation genomics design", "Research ethics", "Publication and defence"] }
    ],
    ["Allendorf, Luikart and Aitken — Conservation and the Genetics of Populations", "Freeland — Molecular Ecology", "Hartl and Clark — Principles of Population Genetics"]
  ),
  createCourse(
    "ZOO 604",
    "Frontiers in Animal Physiology and Integrative Biology",
    "PHD",
    3,
    "Doctoral research into advanced physiological mechanisms, organismal integration and emerging discoveries in animal biology.",
    [
      "Critically evaluate contemporary theories in animal physiology.",
      "Integrate cellular, organ-system and organismal mechanisms.",
      "Interpret advanced physiological research findings.",
      "Design original experimental investigations.",
      "Defend mechanistic explanations using scientific evidence."
    ],
    [
      { title: "Integrative Physiological Systems", topics: ["Organ-system coordination", "Physiological networks", "Homeostatic integration", "Systems-level regulation"] },
      { title: "Cellular and Molecular Physiology", topics: ["Molecular signalling", "Membrane transport regulation", "Cellular adaptation", "Physiological gene regulation"] },
      { title: "Environmental and Evolutionary Physiology", topics: ["Extreme environmental adaptation", "Physiological trade-offs", "Acclimation and evolutionary adaptation", "Climate-related physiological stress"] },
      { title: "Advanced Experimental Techniques", topics: ["Physiological monitoring", "Molecular measurements", "Imaging approaches", "Experimental validation"] },
      { title: "Critical Research Analysis", topics: ["Mechanistic evidence", "Experimental limitations", "Reproducibility", "Competing physiological models"] },
      { title: "Doctoral Research Development", topics: ["Original research design", "Hypothesis testing", "Research ethics", "Scientific defence"] }
    ],
    ["Hill, Wyse and Anderson — Animal Physiology", "Randall, Burggren and French — Eckert Animal Physiology", "Schmidt-Nielsen — Animal Physiology: Adaptation and Environment"]
  ),

  createCourse(
    "ZOO 605",
    "Advanced Wildlife Conservation Science and Policy",
    "PHD",
    3,
    "Doctoral investigation of wildlife conservation theory, biodiversity governance, conservation policy and evidence-based management.",
    [
      "Critically evaluate contemporary conservation frameworks.",
      "Analyse complex wildlife conservation challenges.",
      "Assess the effectiveness of conservation interventions.",
      "Integrate ecological evidence into policy recommendations.",
      "Develop original conservation research proposals."
    ],
    [
      { title: "Advanced Conservation Theory", topics: ["Conservation prioritisation", "Extinction risk", "Landscape-scale conservation", "Biodiversity resilience"] },
      { title: "Wildlife Population Management", topics: ["Population viability", "Reintroduction science", "Translocation assessment", "Adaptive management"] },
      { title: "Conservation Governance", topics: ["National conservation policy", "International biodiversity agreements", "Protected-area governance", "Institutional frameworks"] },
      { title: "Human Dimensions of Conservation", topics: ["Community-based conservation", "Environmental justice", "Traditional ecological knowledge", "Human-wildlife conflict"] },
      { title: "Conservation Evaluation", topics: ["Impact assessment", "Monitoring frameworks", "Conservation effectiveness", "Policy evaluation"] },
      { title: "Doctoral Research and Policy", topics: ["Original conservation research", "Policy-oriented research design", "Scientific communication", "Research ethics"] }
    ],
    ["Groom, Meffe and Carroll — Principles of Conservation Biology", "Primack — Essentials of Conservation Biology", "Sinclair, Fryxell and Caughley — Wildlife Ecology, Conservation, and Management"]
  ),

  createCourse(
    "ZOO 606",
    "Emerging Frontiers in Zoological Research",
    "PHD",
    3,
    "A research-intensive course examining emerging technologies, interdisciplinary approaches and unresolved questions in modern zoological science.",
    [
      "Evaluate emerging directions in zoological research.",
      "Integrate molecular, ecological and computational approaches.",
      "Critically analyse frontier scientific literature.",
      "Identify unresolved problems suitable for original investigation.",
      "Develop and defend an independent doctoral research framework."
    ],
    [
      { title: "Emerging Zoological Technologies", topics: ["Environmental DNA", "Advanced imaging", "Remote wildlife monitoring", "High-throughput biological analysis"] },
      { title: "Computational Zoology", topics: ["Biological modelling", "Ecological informatics", "Machine learning applications", "Large-scale biological datasets"] },
      { title: "Global Change and Animal Biology", topics: ["Climate-driven range shifts", "Emerging wildlife diseases", "Habitat transformation", "Biodiversity responses"] },
      { title: "Interdisciplinary Research", topics: ["Molecular ecology", "Conservation genomics", "One Health connections", "Integrative biological systems"] },
      { title: "Frontier Literature and Scientific Debate", topics: ["Emerging research discoveries", "Competing scientific explanations", "Evidence evaluation", "Research uncertainty"] },
      { title: "Independent Doctoral Project", topics: ["Original research proposal", "Research design and methodology", "Scientific argumentation", "Thesis preparation and defence"] }
    ],
    ["Freeland — Molecular Ecology", "Krebs — Ecology: The Experimental Analysis of Distribution and Abundance", "Felsenstein — Inferring Phylogenies"]
  ),
];

export default zoologyCourses;
