// ============================================
// BIOVERSE SAMPLE IDENTIFICATION CENTRE
// MULTIDISCIPLINARY REFERENCE CATALOGUE
// PART 1 OF 2
// ============================================

export const SAMPLE_SPECIMENS = [

  // ==========================================
  // BIOCHEMISTRY
  // ==========================================

  {
    id: "biochem-glucose",
    disciplineId: "biochemistry",
    name: "Glucose",
    category: "Carbohydrates",
    specimenType: "Biochemical compound",
    description: "A monosaccharide used as a major cellular energy source.",
    identifyingFeatures: ["Reducing sugar", "C6H12O6", "Enzymatic reaction profile"],
    methods: ["biochemical", "computational"],
    evidenceRequired: ["test-result", "measurement"],
    limitation: "Non-specific reducing sugar tests cannot uniquely identify glucose.",
  },
  {
    id: "biochem-fructose",
    disciplineId: "biochemistry",
    name: "Fructose",
    category: "Carbohydrates",
    specimenType: "Biochemical compound",
    description: "A naturally occurring ketohexose sugar.",
    identifyingFeatures: ["Ketohexose", "C6H12O6", "Characteristic chromatographic behaviour"],
    methods: ["biochemical", "computational"],
    evidenceRequired: ["test-result", "measurement"],
    limitation: "Confirmatory analytical methods may be required.",
  },
  {
    id: "biochem-starch",
    disciplineId: "biochemistry",
    name: "Starch",
    category: "Carbohydrates",
    specimenType: "Polysaccharide",
    description: "A glucose storage polysaccharide in plants.",
    identifyingFeatures: ["Amylose", "Amylopectin", "Blue-black iodine reaction"],
    methods: ["biochemical"],
    evidenceRequired: ["test-result", "observation"],
    limitation: "Iodine colour reaction is presumptive, not definitive.",
  },
  {
    id: "biochem-albumin",
    disciplineId: "biochemistry",
    name: "Albumin",
    category: "Proteins",
    specimenType: "Protein",
    description: "A major globular protein found in blood plasma.",
    identifyingFeatures: ["Protein structure", "Biuret reaction", "Electrophoretic behaviour"],
    methods: ["biochemical", "computational"],
    evidenceRequired: ["test-result", "measurement"],
    limitation: "General protein tests cannot uniquely identify albumin.",
  },
  {
    id: "biochem-catalase",
    disciplineId: "biochemistry",
    name: "Catalase",
    category: "Enzymes",
    specimenType: "Enzyme",
    description: "An enzyme that catalyses the breakdown of hydrogen peroxide.",
    identifyingFeatures: ["Hydrogen peroxide decomposition", "Oxygen release", "Enzyme activity profile"],
    methods: ["biochemical"],
    evidenceRequired: ["test-result", "measurement"],
    limitation: "Activity alone does not establish enzyme identity.",
  },
  {
    id: "biochem-lipid",
    disciplineId: "biochemistry",
    name: "Lipids",
    category: "Lipids",
    specimenType: "Biochemical sample",
    description: "A diverse group of hydrophobic or amphipathic biological molecules.",
    identifyingFeatures: ["Solubility behaviour", "Fatty acid composition", "Lipid profile"],
    methods: ["biochemical", "computational"],
    evidenceRequired: ["test-result", "measurement"],
    limitation: "Different lipid classes require specific analytical methods.",
  },

  // ==========================================
  // MICROBIOLOGY
  // ==========================================

  {
    id: "micro-ecoli",
    disciplineId: "microbiology",
    name: "Escherichia coli",
    category: "Bacteria",
    specimenType: "Bacterium",
    description: "A Gram-negative rod-shaped bacterium commonly associated with intestinal environments.",
    identifyingFeatures: ["Rod-shaped cells", "Gram-negative", "Facultative anaerobe"],
    methods: ["microscopy", "morphological", "biochemical", "molecular"],
    evidenceRequired: ["image", "observation", "test-result"],
    limitation: "Morphology and Gram staining cannot independently confirm species.",
  },
  {
    id: "micro-staphylococcus-aureus",
    disciplineId: "microbiology",
    name: "Staphylococcus aureus",
    category: "Bacteria",
    specimenType: "Bacterium",
    description: "A Gram-positive coccus commonly arranged in clusters.",
    identifyingFeatures: ["Gram-positive cocci", "Cluster arrangement", "Catalase positive", "Coagulase positive"],
    methods: ["microscopy", "biochemical", "molecular"],
    evidenceRequired: ["image", "test-result"],
    limitation: "Presumptive test combinations require confirmatory identification.",
  },
  {
    id: "micro-bacillus-subtilis",
    disciplineId: "microbiology",
    name: "Bacillus subtilis",
    category: "Bacteria",
    specimenType: "Bacterium",
    description: "A Gram-positive, endospore-forming rod-shaped bacterium.",
    identifyingFeatures: ["Rod-shaped cells", "Endospore formation", "Gram-positive reaction"],
    methods: ["microscopy", "morphological", "biochemical", "molecular"],
    evidenceRequired: ["image", "observation", "test-result"],
    limitation: "Other Bacillus species share many characteristics.",
  },
  {
    id: "micro-pseudomonas-aeruginosa",
    disciplineId: "microbiology",
    name: "Pseudomonas aeruginosa",
    category: "Bacteria",
    specimenType: "Bacterium",
    description: "A Gram-negative bacterium known for metabolic versatility.",
    identifyingFeatures: ["Gram-negative rods", "Oxidase positive", "Characteristic pigments in some strains"],
    methods: ["microscopy", "biochemical", "molecular"],
    evidenceRequired: ["image", "test-result"],
    limitation: "Pigment production and biochemical traits can vary.",
  },
  {
    id: "micro-saccharomyces",
    disciplineId: "microbiology",
    name: "Saccharomyces cerevisiae",
    category: "Fungi",
    specimenType: "Yeast",
    description: "A unicellular fungus used in fermentation and biological research.",
    identifyingFeatures: ["Oval cells", "Budding", "Eukaryotic organisation"],
    methods: ["microscopy", "morphological", "molecular"],
    evidenceRequired: ["image", "observation"],
    limitation: "Species confirmation may require molecular or physiological tests.",
  },
  {
    id: "micro-rhizopus",
    disciplineId: "microbiology",
    name: "Rhizopus",
    category: "Fungi",
    specimenType: "Mould",
    description: "A filamentous fungus commonly studied in introductory mycology.",
    identifyingFeatures: ["Broad hyphae", "Sporangia", "Sporangiophores", "Rhizoids"],
    methods: ["microscopy", "morphological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Species-level identification requires additional characteristics.",
  },
  {
    id: "micro-amoeba",
    disciplineId: "microbiology",
    name: "Amoeba proteus",
    category: "Protozoa",
    specimenType: "Protozoan",
    description: "A unicellular eukaryote that moves using pseudopodia.",
    identifyingFeatures: ["Pseudopodia", "Changing shape", "Nucleus", "Cytoplasmic streaming"],
    methods: ["microscopy", "morphological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Other amoeboid organisms may appear similar.",
  },
  {
    id: "micro-paramecium",
    disciplineId: "microbiology",
    name: "Paramecium",
    category: "Protozoa",
    specimenType: "Protozoan",
    description: "A ciliated unicellular eukaryotic organism.",
    identifyingFeatures: ["Cilia", "Slipper-shaped outline", "Oral groove", "Contractile vacuoles"],
    methods: ["microscopy", "morphological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Species identification requires more detailed examination.",
  },

  // ==========================================
  // BOTANY
  // ==========================================

  {
    id: "botany-hibiscus",
    disciplineId: "botany",
    name: "Hibiscus rosa-sinensis",
    category: "Flowering plants",
    specimenType: "Angiosperm",
    description: "A flowering plant with prominent flowers and a distinctive staminal column.",
    identifyingFeatures: ["Five petals", "Staminal column", "Prominent stigma", "Simple leaves"],
    methods: ["visual", "morphological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Flower colour alone is insufficient for species identification.",
  },
  {
    id: "botany-mangifera",
    disciplineId: "botany",
    name: "Mangifera indica",
    category: "Flowering plants",
    specimenType: "Angiosperm tree",
    description: "The mango tree, a tropical fruit-bearing plant.",
    identifyingFeatures: ["Simple alternate leaves", "Panicles of flowers", "Fleshy drupe"],
    methods: ["visual", "morphological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Leaf-only identification may be uncertain.",
  },
  {
    id: "botany-allium",
    disciplineId: "botany",
    name: "Allium cepa",
    category: "Plant tissues",
    specimenType: "Plant epidermis",
    description: "Onion epidermis is widely used for observing plant cell structure.",
    identifyingFeatures: ["Rectangular cells", "Cell walls", "Large vacuoles", "Nuclei after staining"],
    methods: ["microscopy", "histological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Individual cell appearance cannot uniquely identify an unknown plant.",
  },
  {
    id: "botany-spirogyra",
    disciplineId: "botany",
    name: "Spirogyra",
    category: "Algae",
    specimenType: "Filamentous green alga",
    description: "A freshwater green alga with characteristic spiral chloroplasts.",
    identifyingFeatures: ["Filamentous structure", "Spiral chloroplasts", "Cross walls"],
    methods: ["microscopy", "morphological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Species-level identification may require reproductive features.",
  },
  {
    id: "botany-fern",
    disciplineId: "botany",
    name: "Fern",
    category: "Pteridophytes",
    specimenType: "Vascular plant",
    description: "A seedless vascular plant that reproduces using spores.",
    identifyingFeatures: ["Fronds", "Sori", "Fiddleheads in many species", "Vascular tissue"],
    methods: ["visual", "morphological", "histological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Fern identification to species requires detailed morphology.",
  },
  {
    id: "botany-maize",
    disciplineId: "botany",
    name: "Zea mays",
    category: "Monocotyledons",
    specimenType: "Flowering plant",
    description: "Maize is a grass crop with characteristic monocot features.",
    identifyingFeatures: ["Parallel leaf venation", "Fibrous roots", "Male and female inflorescences"],
    methods: ["visual", "morphological", "histological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Cultivar identification requires more detailed evidence.",
  },

  // ==========================================
  // ZOOLOGY
  // ==========================================

  {
    id: "zoology-grasshopper",
    disciplineId: "zoology",
    name: "Grasshopper",
    category: "Insects",
    specimenType: "Arthropod",
    description: "An insect with enlarged hind legs adapted for jumping.",
    identifyingFeatures: ["Three pairs of legs", "Head, thorax and abdomen", "Enlarged hind legs", "Antennae"],
    methods: ["visual", "morphological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Species identification may require wing and genital morphology.",
  },
  {
    id: "zoology-butterfly",
    disciplineId: "zoology",
    name: "Butterfly",
    category: "Insects",
    specimenType: "Arthropod",
    description: "A lepidopteran insect with scaled wings.",
    identifyingFeatures: ["Two pairs of wings", "Scaled wing surfaces", "Clubbed antennae in many species"],
    methods: ["visual", "morphological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Wing patterns can vary within species.",
  },
  {
    id: "zoology-tilapia",
    disciplineId: "zoology",
    name: "Oreochromis niloticus",
    category: "Fish",
    specimenType: "Vertebrate",
    description: "The Nile tilapia, a freshwater fish.",
    identifyingFeatures: ["Operculum", "Dorsal fin", "Lateral line", "Scales"],
    methods: ["visual", "morphological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Related tilapia species can share external characteristics.",
  },
  {
    id: "zoology-earthworm",
    disciplineId: "zoology",
    name: "Earthworm",
    category: "Annelids",
    specimenType: "Segmented worm",
    description: "A segmented annelid that contributes to soil processes.",
    identifyingFeatures: ["Metameric segmentation", "Clitellum in mature individuals", "Setae"],
    methods: ["visual", "morphological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Species identification requires detailed anatomical features.",
  },
  {
    id: "zoology-snail",
    disciplineId: "zoology",
    name: "Land snail",
    category: "Molluscs",
    specimenType: "Gastropod",
    description: "A terrestrial mollusc with a muscular foot and usually a coiled shell.",
    identifyingFeatures: ["Shell", "Muscular foot", "Tentacles", "Radula"],
    methods: ["visual", "morphological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Shell features alone may not resolve species identity.",
  },
  {
    id: "zoology-frog",
    disciplineId: "zoology",
    name: "Frog",
    category: "Amphibians",
    specimenType: "Vertebrate",
    description: "An amphibian adapted to aquatic and terrestrial environments.",
    identifyingFeatures: ["Moist skin", "Hind limbs adapted for jumping", "External tympanum in many species"],
    methods: ["visual", "morphological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Species identification requires regional and anatomical context.",
  },
  // ==========================================
  // ANATOMY
  // ==========================================

  {
    id: "anatomy-femur",
    disciplineId: "anatomy",
    name: "Femur",
    category: "Bones",
    specimenType: "Long bone",
    description: "The thigh bone and longest bone in the human skeleton.",
    identifyingFeatures: ["Head", "Neck", "Greater trochanter", "Lesser trochanter", "Condyles"],
    methods: ["visual", "morphological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Comparative anatomy may be needed to establish species origin.",
  },
  {
    id: "anatomy-heart",
    disciplineId: "anatomy",
    name: "Human heart",
    category: "Organs",
    specimenType: "Organ",
    description: "A muscular organ responsible for pumping blood.",
    identifyingFeatures: ["Four chambers", "Atria", "Ventricles", "Valves", "Major vessels"],
    methods: ["visual", "morphological", "histological"],
    evidenceRequired: ["image", "observation"],
    limitation: "External appearance does not establish organ function or health.",
  },
  {
    id: "anatomy-kidney",
    disciplineId: "anatomy",
    name: "Human kidney",
    category: "Organs",
    specimenType: "Organ",
    description: "An organ involved in blood filtration and regulation of fluid balance.",
    identifyingFeatures: ["Renal cortex", "Renal medulla", "Renal pelvis", "Hilum"],
    methods: ["visual", "morphological", "histological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Internal structures require appropriate sectioning or imaging.",
  },

  // ==========================================
  // PHYSIOLOGY
  // ==========================================

  {
    id: "physiology-ecg",
    disciplineId: "physiology",
    name: "Electrocardiogram",
    category: "Cardiovascular measurements",
    specimenType: "Physiological recording",
    description: "A recording of the electrical activity of the heart.",
    identifyingFeatures: ["P wave", "QRS complex", "T wave", "Intervals"],
    methods: ["computational"],
    evidenceRequired: ["dataset", "measurement"],
    limitation: "Interpretation requires qualified review and clinical context.",
  },
  {
    id: "physiology-spirometry",
    disciplineId: "physiology",
    name: "Spirometry recording",
    category: "Respiratory measurements",
    specimenType: "Physiological dataset",
    description: "A measurement of respiratory airflow and lung volumes.",
    identifyingFeatures: ["FVC", "FEV1", "FEV1/FVC ratio", "Flow-volume curve"],
    methods: ["computational"],
    evidenceRequired: ["dataset", "measurement"],
    limitation: "Interpretation depends on reference values and test quality.",
  },

  // ==========================================
  // GENETICS
  // ==========================================

  {
    id: "genetics-karyotype",
    disciplineId: "genetics",
    name: "Human karyotype",
    category: "Chromosomes",
    specimenType: "Chromosomal arrangement",
    description: "An organised display of chromosomes arranged into homologous pairs.",
    identifyingFeatures: ["Chromosome number", "Relative size", "Centromere position", "Banding patterns"],
    methods: ["visual", "computational"],
    evidenceRequired: ["image", "dataset"],
    limitation: "Conventional karyotyping cannot detect every genetic alteration.",
  },
  {
    id: "genetics-pedigree",
    disciplineId: "genetics",
    name: "Human pedigree",
    category: "Inheritance patterns",
    specimenType: "Genetic family record",
    description: "A diagram used to investigate inheritance across generations.",
    identifyingFeatures: ["Generation labels", "Individual symbols", "Trait distribution", "Family relationships"],
    methods: ["computational"],
    evidenceRequired: ["dataset", "observation"],
    limitation: "Pedigrees suggest inheritance patterns but do not prove molecular causes.",
  },

  // ==========================================
  // MOLECULAR BIOLOGY
  // ==========================================

  {
    id: "molecular-dna",
    disciplineId: "molecular-biology",
    name: "DNA",
    category: "Nucleic acids",
    specimenType: "Nucleic acid",
    description: "A molecule that stores hereditary information.",
    identifyingFeatures: ["Deoxyribose", "Adenine", "Thymine", "Guanine", "Cytosine"],
    methods: ["molecular", "computational"],
    evidenceRequired: ["sequence", "test-result"],
    limitation: "Sequence interpretation requires appropriate reference comparison.",
  },
  {
    id: "molecular-rna",
    disciplineId: "molecular-biology",
    name: "RNA",
    category: "Nucleic acids",
    specimenType: "Nucleic acid",
    description: "A nucleic acid involved in gene expression and other cellular processes.",
    identifyingFeatures: ["Ribose", "Uracil", "Adenine", "Guanine", "Cytosine"],
    methods: ["molecular", "computational"],
    evidenceRequired: ["sequence", "test-result"],
    limitation: "RNA identification requires appropriate molecular analysis.",
  },

  // ==========================================
  // CELL BIOLOGY
  // ==========================================

  {
    id: "cell-plant",
    disciplineId: "cell-biology",
    name: "Plant cell",
    category: "Cell types",
    specimenType: "Eukaryotic cell",
    description: "A eukaryotic cell with structures associated with plant organisation.",
    identifyingFeatures: ["Cell wall", "Plasma membrane", "Nucleus", "Large vacuole"],
    methods: ["microscopy", "histological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Not all plant cells contain chloroplasts.",
  },
  {
    id: "cell-animal",
    disciplineId: "cell-biology",
    name: "Animal cell",
    category: "Cell types",
    specimenType: "Eukaryotic cell",
    description: "A eukaryotic cell with a plasma membrane and membrane-bound organelles.",
    identifyingFeatures: ["Plasma membrane", "Nucleus", "Cytoplasm", "Mitochondria"],
    methods: ["microscopy", "histological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Cell morphology differs considerably between cell types.",
  },

  // ==========================================
  // IMMUNOLOGY
  // ==========================================

  {
    id: "immunology-igg",
    disciplineId: "immunology",
    name: "Immunoglobulin G",
    category: "Antibodies",
    specimenType: "Immunoglobulin",
    description: "A major antibody class involved in adaptive immune responses.",
    identifyingFeatures: ["Heavy chains", "Light chains", "Antigen-binding regions", "Fc region"],
    methods: ["immunological", "molecular"],
    evidenceRequired: ["test-result", "measurement"],
    limitation: "Antibody concentration alone cannot establish a specific infection.",
  },
  {
    id: "immunology-lymphocyte",
    disciplineId: "immunology",
    name: "Lymphocyte",
    category: "Immune cells",
    specimenType: "White blood cell",
    description: "An immune cell involved in adaptive or innate immune functions.",
    identifyingFeatures: ["Large nucleus in many lymphocytes", "Cytoplasm", "Cell surface markers"],
    methods: ["microscopy", "immunological"],
    evidenceRequired: ["image", "test-result"],
    limitation: "Subtypes may require immunophenotyping.",
  },

  // ==========================================
  // PARASITOLOGY
  // ==========================================

  {
    id: "parasite-ascaris",
    disciplineId: "parasitology",
    name: "Ascaris lumbricoides",
    category: "Nematodes",
    specimenType: "Helminth",
    description: "A parasitic roundworm that inhabits the human intestine.",
    identifyingFeatures: ["Cylindrical body", "Tapered ends", "Sexual dimorphism", "Characteristic eggs"],
    methods: ["microscopy", "morphological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Egg identification requires careful morphological examination.",
  },
  {
    id: "parasite-plasmodium",
    disciplineId: "parasitology",
    name: "Plasmodium species",
    category: "Protozoan parasites",
    specimenType: "Protozoan parasite",
    description: "A genus of parasites responsible for malaria.",
    identifyingFeatures: ["Ring forms", "Trophozoites", "Schizonts", "Gametocytes"],
    methods: ["microscopy", "molecular"],
    evidenceRequired: ["image", "test-result"],
    limitation: "Species differentiation requires trained interpretation and confirmatory methods.",
  },
  {
    id: "parasite-tapeworm",
    disciplineId: "parasitology",
    name: "Taenia species",
    category: "Cestodes",
    specimenType: "Tapeworm",
    description: "A genus of parasitic flatworms.",
    identifyingFeatures: ["Scolex", "Proglottids", "Segmented strobila", "Egg morphology"],
    methods: ["microscopy", "morphological", "molecular"],
    evidenceRequired: ["image", "observation"],
    limitation: "Eggs of some Taenia species cannot be distinguished by routine morphology alone.",
  },

  // ==========================================
  // BIOTECHNOLOGY
  // ==========================================

  {
    id: "biotech-tissue-culture",
    disciplineId: "biotechnology",
    name: "Plant tissue culture",
    category: "Tissue cultures",
    specimenType: "Cultured plant material",
    description: "Plant cells, tissues or organs maintained under controlled culture conditions.",
    identifyingFeatures: ["Callus", "Shoot development", "Root development", "Organogenesis"],
    methods: ["visual", "morphological"],
    evidenceRequired: ["image", "observation"],
    limitation: "Visible growth cannot establish genetic stability.",
  },
  {
    id: "biotech-fermentation",
    disciplineId: "biotechnology",
    name: "Fermentation sample",
    category: "Bioprocess samples",
    specimenType: "Bioprocess material",
    description: "A sample obtained during or after microbial fermentation.",
    identifyingFeatures: ["Metabolite profile", "Biomass", "Product concentration", "Process measurements"],
    methods: ["biochemical", "computational"],
    evidenceRequired: ["test-result", "measurement"],
    limitation: "Analytical confirmation is required to identify specific products.",
  },

  // ==========================================
  // BIOINFORMATICS
  // ==========================================

  {
    id: "bioinformatics-dna",
    disciplineId: "bioinformatics",
    name: "DNA sequence dataset",
    category: "Sequence data",
    specimenType: "Biological dataset",
    description: "A nucleotide sequence dataset used for biological comparison and annotation.",
    identifyingFeatures: ["Adenine", "Thymine", "Guanine", "Cytosine", "Sequence length"],
    methods: ["computational", "molecular"],
    evidenceRequired: ["sequence", "dataset"],
    limitation: "Similarity must be interpreted using appropriate reference databases.",
  },
  {
    id: "bioinformatics-protein",
    disciplineId: "bioinformatics",
    name: "Protein sequence dataset",
    category: "Protein data",
    specimenType: "Biological dataset",
    description: "An amino acid sequence used to investigate protein identity and function.",
    identifyingFeatures: ["Amino acid sequence", "Conserved regions", "Motifs", "Predicted domains"],
    methods: ["computational"],
    evidenceRequired: ["sequence", "dataset"],
    limitation: "Predicted function requires biological validation.",
  },
];

// ============================================
// CATALOGUE SEARCH AND FILTER FUNCTIONS
// ============================================

export function getAllSampleSpecimens() {
  return SAMPLE_SPECIMENS;
}

export function getSampleSpecimenById(id) {
  return SAMPLE_SPECIMENS.find((item) => item.id === id) || null;
}

export function getSpecimensByDiscipline(disciplineId) {
  return SAMPLE_SPECIMENS.filter(
    (item) => item.disciplineId === disciplineId
  );
}

export function getSpecimensByCategory(category) {
  return SAMPLE_SPECIMENS.filter(
    (item) => item.category.toLowerCase() === String(category).toLowerCase()
  );
}

export function getSpecimensByMethod(method) {
  return SAMPLE_SPECIMENS.filter(
    (item) => item.methods.includes(method)
  );
}

export function searchSampleSpecimens(query = "") {
  const term = String(query).trim().toLowerCase();

  if (!term) return SAMPLE_SPECIMENS;

  return SAMPLE_SPECIMENS.filter((item) => {
    const searchable = [
      item.name,
      item.category,
      item.specimenType,
      item.description,
      item.disciplineId,
      ...item.identifyingFeatures,
      ...item.methods,
    ].join(" ").toLowerCase();

    return searchable.includes(term);
  });
}

export function getSpecimenCatalogueStats() {
  const disciplines = [
    ...new Set(SAMPLE_SPECIMENS.map((item) => item.disciplineId)),
  ];

  return {
    totalSpecimens: SAMPLE_SPECIMENS.length,
    disciplinesRepresented: disciplines.length,
    specimensPerDiscipline: Object.fromEntries(
      disciplines.map((disciplineId) => [
        disciplineId,
        SAMPLE_SPECIMENS.filter(
          (item) => item.disciplineId === disciplineId
        ).length,
      ])
    ),
  };
}

export default SAMPLE_SPECIMENS;