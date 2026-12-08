import { COURSE_REQUIREMENTS } from "../curriculumStructure.js";

const createCourse = (code, title, academicLevel, creditUnits, description, learningOutcomes, modules, references) => ({
  id: `biotechnology-${code.toLowerCase().replace(/\s+/g, "-")}`,
  code,
  title,
  discipline: "Biotechnology",
  disciplineId: "biotechnology",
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

export const biotechnologyCourses = [
  createCourse(
    "BIT 101",
    "Introduction to Biotechnology",
    "100L",
    3,
    "Introduction to biotechnology, its historical development, scientific foundations, applications and importance in modern society.",
    [
      "Define biotechnology and explain its scope.",
      "Describe major historical developments in biotechnology.",
      "Identify major branches of biotechnology.",
      "Explain applications of biotechnology in society."
    ],
    [
      {
        title: "Foundations of Biotechnology",
        topics: [
          "Definition and scope of biotechnology",
          "Historical development of biotechnology",
          "Traditional and modern biotechnology",
          "Relationship between biology and technology"
        ]
      },
      {
        title: "Branches of Biotechnology",
        topics: [
          "Medical biotechnology",
          "Agricultural biotechnology",
          "Industrial biotechnology",
          "Environmental biotechnology"
        ]
      },
      {
        title: "Basic Biological Foundations",
        topics: [
          "Cell structure and function",
          "DNA, RNA and proteins",
          "Microorganisms in biotechnology",
          "Enzymes and biological catalysts"
        ]
      },
      {
        title: "Biotechnology in Society",
        topics: [
          "Biotechnology and healthcare",
          "Food production and processing",
          "Environmental protection",
          "Ethical and social considerations"
        ]
      }
    ],
    [
      "Biotechnology: Applying the Genetic Revolution — David P. Clark",
      "Introduction to Biotechnology — William J. Thieman and Michael A. Palladino",
      "Molecular Biotechnology — Glick, Pasternak and Patten"
    ]
  ),

  createCourse(
    "BIT 102",
    "Cell Biology and Molecular Foundations of Biotechnology",
    "100L",
    3,
    "Study of cellular structures, biological molecules, genetic material and cellular processes that form the foundation of biotechnology.",
    [
      "Describe the organisation of prokaryotic and eukaryotic cells.",
      "Explain the structures and functions of biological molecules.",
      "Describe DNA replication, transcription and translation.",
      "Relate cellular processes to biotechnological applications."
    ],
    [
      {
        title: "Cell Organisation",
        topics: [
          "Prokaryotic and eukaryotic cells",
          "Cell membranes and transport",
          "Cell organelles and their functions",
          "Cell division and cellular reproduction"
        ]
      },
      {
        title: "Biological Macromolecules",
        topics: [
          "Carbohydrates and lipids",
          "Proteins and amino acids",
          "Nucleic acids",
          "Enzyme structure and function"
        ]
      },
      {
        title: "Molecular Genetics",
        topics: [
          "DNA structure and organisation",
          "DNA replication",
          "Transcription and RNA processing",
          "Translation and protein synthesis"
        ]
      },
      {
        title: "Cellular Applications",
        topics: [
          "Cell culture principles",
          "Cellular metabolism",
          "Cell signalling",
          "Introduction to cellular biotechnology"
        ]
      }
    ],
    [
      "Molecular Biology of the Cell — Alberts et al.",
      "Essential Cell Biology — Alberts et al.",
      "Molecular Biology of the Gene — Watson et al."
    ]
  ),

  createCourse(
    "BIT 103",
    "General Microbiology for Biotechnology",
    "100L",
    3,
    "Introduction to microorganisms, their biological characteristics, growth, metabolism and importance in biotechnological processes.",
    [
      "Classify major groups of microorganisms.",
      "Describe microbial structures and functions.",
      "Explain microbial growth and reproduction.",
      "Identify industrial and environmental uses of microorganisms."
    ],
    [
      {
        title: "Introduction to Microorganisms",
        topics: [
          "Bacteria and archaea",
          "Fungi and yeasts",
          "Viruses and bacteriophages",
          "Microbial classification"
        ]
      },
      {
        title: "Microbial Structure and Physiology",
        topics: [
          "Microbial cell organisation",
          "Cell walls and membranes",
          "Microbial nutrition",
          "Microbial metabolism"
        ]
      },
      {
        title: "Microbial Growth",
        topics: [
          "Microbial reproduction",
          "Growth curves",
          "Environmental factors affecting growth",
          "Principles of microbial cultivation"
        ]
      },
      {
        title: "Microorganisms in Biotechnology",
        topics: [
          "Microbes in food production",
          "Industrial fermentation",
          "Microbial enzyme production",
          "Microorganisms in environmental treatment"
        ]
      }
    ],
    [
      "Brock Biology of Microorganisms — Madigan et al.",
      "Microbiology — Prescott et al.",
      "Microbiology: An Introduction — Tortora, Funke and Case"
    ]
  ),

  createCourse(
    "BIT 104",
    "Biochemistry and Enzymology for Biotechnology",
    "100L",
    3,
    "Introduction to biochemical reactions, metabolic pathways, enzyme functions and their applications in biological and industrial systems.",
    [
      "Explain the chemical foundations of living systems.",
      "Describe major metabolic pathways.",
      "Explain enzyme activity and regulation.",
      "Identify applications of enzymes in biotechnology."
    ],
    [
      {
        title: "Biochemical Foundations",
        topics: [
          "Water and biological systems",
          "pH, buffers and biological equilibria",
          "Carbohydrate chemistry",
          "Protein and lipid chemistry"
        ]
      },
      {
        title: "Introduction to Metabolism",
        topics: [
          "Anabolism and catabolism",
          "Glycolysis",
          "Citric acid cycle",
          "Oxidative phosphorylation"
        ]
      },
      {
        title: "Enzyme Science",
        topics: [
          "Enzyme classification and structure",
          "Mechanisms of enzyme catalysis",
          "Factors affecting enzyme activity",
          "Introduction to enzyme kinetics"
        ]
      },
      {
        title: "Biotechnological Applications",
        topics: [
          "Industrial enzymes",
          "Enzyme applications in food processing",
          "Enzymes in medical diagnostics",
          "Introduction to enzyme immobilisation"
        ]
      }
    ],
    [
      "Lehninger Principles of Biochemistry — Nelson and Cox",
      "Biochemistry — Berg, Tymoczko, Gatto and Stryer",
      "Fundamentals of Enzymology — Price and Stevens"
    ]
  ),

  createCourse(
    "BIT 105",
    "Fundamentals of Genetics and Molecular Biology",
    "100L",
    3,
    "Foundational study of heredity, genetic variation, gene expression and molecular processes relevant to modern biotechnology.",
    [
      "Explain basic principles of inheritance.",
      "Describe gene structure and function.",
      "Explain mechanisms of genetic variation.",
      "Identify molecular biology techniques used in biotechnology."
    ],
    [
      {
        title: "Principles of Genetics",
        topics: [
          "Mendelian inheritance",
          "Genes, alleles and chromosomes",
          "Genotype and phenotype",
          "Patterns of inheritance"
        ]
      },
      {
        title: "Molecular Genetics",
        topics: [
          "Gene organisation",
          "DNA replication and repair",
          "Gene expression",
          "Regulation of gene activity"
        ]
      },
      {
        title: "Genetic Variation",
        topics: [
          "Mutation and mutagenesis",
          "Recombination",
          "Chromosomal variation",
          "Genetic diversity"
        ]
      },
      {
        title: "Introduction to Molecular Techniques",
        topics: [
          "DNA and RNA extraction",
          "Gel electrophoresis",
          "Polymerase chain reaction principles",
          "Introduction to DNA sequencing"
        ]
      }
    ],
    [
      "Genetics: A Conceptual Approach — Benjamin A. Pierce",
      "Molecular Biology of the Gene — Watson et al.",
      "Introduction to Genetic Analysis — Griffiths et al."
    ]
  ),

  createCourse(
    "BIT 106",
    "Biotechnology Laboratory Principles and Scientific Safety",
    "100L",
    2,
    "Introduction to laboratory organisation, scientific measurement, basic biotechnology equipment, safe laboratory practices and scientific documentation.",
    [
      "Identify common biotechnology laboratory equipment.",
      "Apply basic laboratory safety procedures.",
      "Explain principles of measurement and experimental accuracy.",
      "Prepare basic scientific laboratory reports."
    ],
    [
      {
        title: "Biotechnology Laboratory Organisation",
        topics: [
          "Laboratory layout and organisation",
          "Common laboratory equipment",
          "Glassware and measuring instruments",
          "Equipment handling and maintenance"
        ]
      },
      {
        title: "Laboratory Safety",
        topics: [
          "Personal protective equipment",
          "Biological and chemical hazards",
          "Waste segregation and disposal",
          "Emergency procedures and biosafety"
        ]
      },
      {
        title: "Scientific Measurement",
        topics: [
          "SI units and laboratory measurements",
          "Accuracy and precision",
          "Preparation of solutions",
          "Concentration and dilution calculations"
        ]
      },
      {
        title: "Scientific Documentation",
        topics: [
          "Laboratory notebooks",
          "Recording experimental observations",
          "Tables, graphs and scientific figures",
          "Preparation of practical reports"
        ]
      }
    ],
    [
      "Basic Laboratory Methods for Biotechnology",
      "Laboratory Biosafety Manual — World Health Organization",
      "Principles and Practice of Analytical Chemistry"
    ]
  ),
  createCourse(
    "BIT 201",
    "Genetic Engineering and Recombinant DNA Technology",
    "200L",
    4,
    "Study of genetic manipulation, recombinant DNA construction, molecular cloning and the principles underlying engineered biological systems.",
    [
      "Explain the principles of genetic engineering.",
      "Describe restriction enzymes and DNA ligases.",
      "Explain recombinant DNA construction and cloning.",
      "Evaluate applications of genetic engineering."
    ],
    [
      {
        title: "Foundations of Genetic Engineering",
        topics: [
          "History and development of genetic engineering",
          "Restriction endonucleases",
          "DNA ligases and modifying enzymes",
          "Molecular tools for genetic manipulation"
        ]
      },
      {
        title: "Recombinant DNA Construction",
        topics: [
          "DNA isolation and purification",
          "DNA fragmentation and ligation",
          "Plasmid and viral vectors",
          "Construction of recombinant molecules"
        ]
      },
      {
        title: "Molecular Cloning",
        topics: [
          "Host cells and cloning systems",
          "Transformation and selection",
          "Screening of recombinant clones",
          "Verification of recombinant DNA"
        ]
      },
      {
        title: "Applications of Genetic Engineering",
        topics: [
          "Production of recombinant proteins",
          "Genetically modified organisms",
          "Gene function studies",
          "Ethical and biosafety considerations"
        ]
      }
    ],
    [
      "Molecular Biotechnology — Glick, Pasternak and Patten",
      "Gene Cloning and DNA Analysis — Brown",
      "Principles of Gene Manipulation and Genomics — Primrose and Twyman"
    ]
  ),

  createCourse(
    "BIT 202",
    "Microbial Biotechnology and Industrial Fermentation",
    "200L",
    4,
    "Examination of microorganisms as biological production systems and the principles of fermentation, industrial cultivation and microbial product development.",
    [
      "Explain microbial roles in industrial biotechnology.",
      "Describe fermentation processes and operating conditions.",
      "Evaluate microbial production systems.",
      "Explain industrial recovery and purification of microbial products."
    ],
    [
      {
        title: "Microorganisms in Industrial Biotechnology",
        topics: [
          "Industrially important microorganisms",
          "Microbial strain selection",
          "Strain improvement",
          "Culture preservation"
        ]
      },
      {
        title: "Fermentation Principles",
        topics: [
          "Batch fermentation",
          "Fed-batch fermentation",
          "Continuous fermentation",
          "Fermentation kinetics"
        ]
      },
      {
        title: "Bioreactor Fundamentals",
        topics: [
          "Bioreactor types and components",
          "Aeration and agitation",
          "Temperature and pH control",
          "Mass transfer and oxygen availability"
        ]
      },
      {
        title: "Industrial Product Recovery",
        topics: [
          "Harvesting microbial biomass",
          "Cell disruption",
          "Product extraction and purification",
          "Quality control of fermentation products"
        ]
      }
    ],
    [
      "Principles of Fermentation Technology — Stanbury, Whitaker and Hall",
      "Biochemical Engineering Fundamentals — Bailey and Ollis",
      "Brock Biology of Microorganisms — Madigan et al."
    ]
  ),

  createCourse(
    "BIT 203",
    "Plant Biotechnology and Tissue Culture",
    "200L",
    4,
    "Study of plant cell and tissue culture, plant regeneration, micropropagation and genetic improvement of economically important plants.",
    [
      "Explain principles of plant tissue culture.",
      "Describe plant regeneration and micropropagation.",
      "Evaluate plant genetic transformation approaches.",
      "Identify agricultural applications of plant biotechnology."
    ],
    [
      {
        title: "Foundations of Plant Tissue Culture",
        topics: [
          "Plant cell totipotency",
          "Aseptic culture principles",
          "Culture media and plant growth regulators",
          "Explant selection and preparation"
        ]
      },
      {
        title: "Plant Regeneration Techniques",
        topics: [
          "Callus culture",
          "Organogenesis",
          "Somatic embryogenesis",
          "Micropropagation and acclimatisation"
        ]
      },
      {
        title: "Plant Genetic Transformation",
        topics: [
          "Agrobacterium-mediated transformation",
          "Direct gene transfer approaches",
          "Transgenic plant selection",
          "Molecular confirmation of transformation"
        ]
      },
      {
        title: "Agricultural Applications",
        topics: [
          "Disease-resistant crop development",
          "Drought and stress tolerance",
          "Crop improvement and biofortification",
          "Plant biotechnology biosafety"
        ]
      }
    ],
    [
      "Plant Biotechnology: The Genetic Manipulation of Plants — Slater, Scott and Fowler",
      "Plant Cell and Tissue Culture — Bhojwani and Dantu",
      "Plant Biotechnology and Genetics — Stewart"
    ]
  ),

  createCourse(
    "BIT 204",
    "Animal Cell Biotechnology and Mammalian Cell Culture",
    "200L",
    4,
    "Introduction to animal cell culture, mammalian cell systems, cellular engineering and their applications in medicine and biopharmaceutical production.",
    [
      "Explain principles of animal cell culture.",
      "Describe mammalian cell growth and maintenance.",
      "Evaluate applications of animal cell biotechnology.",
      "Explain contamination control and quality assurance."
    ],
    [
      {
        title: "Animal Cell Biology",
        topics: [
          "Animal cell structure and function",
          "Primary cells and established cell lines",
          "Stem cells and differentiated cells",
          "Cell growth and viability"
        ]
      },
      {
        title: "Mammalian Cell Culture",
        topics: [
          "Culture media and supplements",
          "Aseptic cell culture principles",
          "Cell passaging and preservation",
          "Monitoring cell growth"
        ]
      },
      {
        title: "Cellular Engineering",
        topics: [
          "Cell transfection principles",
          "Gene expression in mammalian cells",
          "Cell line development",
          "Introduction to stem cell technology"
        ]
      },
      {
        title: "Applications and Quality Control",
        topics: [
          "Production of therapeutic proteins",
          "Vaccine production",
          "Cell-based research models",
          "Mycoplasma and microbial contamination control"
        ]
      }
    ],
    [
      "Culture of Animal Cells — R. Ian Freshney",
      "Animal Cell Culture: A Practical Approach",
      "Principles of Tissue Engineering — Lanza et al."
    ]
  ),

  createCourse(
    "BIT 205",
    "Bioinformatics and Biological Data Analysis",
    "200L",
    3,
    "Introduction to computational methods for storing, retrieving, analysing and interpreting biological data, including DNA, RNA and protein sequences.",
    [
      "Explain the role of bioinformatics in biotechnology.",
      "Identify major biological databases.",
      "Describe sequence alignment principles.",
      "Interpret basic genomic and protein data."
    ],
    [
      {
        title: "Introduction to Bioinformatics",
        topics: [
          "Scope and importance of bioinformatics",
          "Biological data types",
          "Computational biology foundations",
          "Biological data storage and management"
        ]
      },
      {
        title: "Biological Databases",
        topics: [
          "NCBI databases",
          "GenBank and nucleotide records",
          "UniProt and protein databases",
          "Ensembl and genome resources"
        ]
      },
      {
        title: "Sequence Analysis",
        topics: [
          "DNA and protein sequence representation",
          "Pairwise sequence alignment",
          "Multiple sequence alignment",
          "BLAST and sequence similarity searching"
        ]
      },
      {
        title: "Biological Data Interpretation",
        topics: [
          "Basic phylogenetic analysis",
          "Protein structure databases",
          "Functional annotation",
          "Applications of bioinformatics in biotechnology"
        ]
      }
    ],
    [
      "Bioinformatics and Functional Genomics — Jonathan Pevsner",
      "Introduction to Bioinformatics — Arthur M. Lesk",
      "Bioinformatics: Sequence and Genome Analysis — David W. Mount"
    ]
  ),

  createCourse(
    "BIT 206",
    "Analytical and Molecular Biotechnology Laboratory",
    "200L",
    3,
    "Practical foundations of molecular analysis, analytical measurement and laboratory techniques used in biotechnology research and production.",
    [
      "Explain principles of common molecular laboratory techniques.",
      "Interpret basic analytical laboratory results.",
      "Apply quality control principles.",
      "Prepare accurate biotechnology laboratory reports."
    ],
    [
      {
        title: "Molecular Laboratory Techniques",
        topics: [
          "DNA and RNA extraction principles",
          "Polymerase chain reaction",
          "Agarose gel electrophoresis",
          "Nucleic acid quantification"
        ]
      },
      {
        title: "Analytical Techniques",
        topics: [
          "Spectrophotometry",
          "Chromatography principles",
          "Electrophoretic separation",
          "Protein concentration determination"
        ]
      },
      {
        title: "Biochemical and Microbial Analysis",
        topics: [
          "Enzyme activity assays",
          "Microbial growth measurement",
          "Protein analysis",
          "Basic biochemical characterisation"
        ]
      },
      {
        title: "Quality Assurance and Data Analysis",
        topics: [
          "Laboratory quality control",
          "Calibration and validation",
          "Experimental error and uncertainty",
          "Scientific interpretation and reporting"
        ]
      }
    ],
    [
      "Molecular Cloning: A Laboratory Manual — Green and Sambrook",
      "Principles of Instrumental Analysis — Skoog et al.",
      "Biochemical Methods — Sadasivam and Manickam"
    ]
  ),
  createCourse(
    "BIT 301",
    "Advanced Genetic Engineering and Genome Editing",
    "300L",
    3,
    "Advanced study of genetic manipulation, genome editing systems and their applications in modern biotechnology.",
    [
      "Explain advanced genetic engineering principles.",
      "Compare major genome editing technologies.",
      "Evaluate gene delivery and transformation methods.",
      "Discuss ethical and biosafety implications of genome editing."
    ],
    [
      {
        title: "Advanced Recombinant DNA Technology",
        topics: ["Gene cloning strategies", "Expression vectors", "Promoter engineering", "Gene libraries", "Advanced DNA assembly"]
      },
      {
        title: "Genome Editing Technologies",
        topics: ["CRISPR-Cas systems", "TALENs", "Zinc-finger nucleases", "Base editing", "Prime editing"]
      },
      {
        title: "Gene Delivery and Transformation",
        topics: ["Viral vectors", "Non-viral delivery", "Electroporation", "Microinjection", "Agrobacterium-mediated transformation"]
      },
      {
        title: "Applications and Limitations",
        topics: ["Functional genomics", "Therapeutic gene editing", "Agricultural improvement", "Off-target effects", "Ethical considerations"]
      }
    ],
    ["Brown, T. A. Gene Cloning and DNA Analysis", "Primrose and Twyman. Principles of Gene Manipulation and Genomics", "Selected current genome-editing reviews"]
  ),

  createCourse(
    "BIT 302",
    "Bioprocess Engineering and Bioreactor Technology",
    "300L",
    3,
    "Principles of engineering biological production systems, bioreactor operation and process optimisation.",
    [
      "Describe major bioreactor designs and their functions.",
      "Explain mass and heat transfer in biological systems.",
      "Analyse microbial growth and product formation.",
      "Evaluate bioprocess operating conditions."
    ],
    [
      {
        title: "Fundamentals of Bioprocess Engineering",
        topics: ["Bioprocess principles", "Material balances", "Energy balances", "Process variables", "Biological production systems"]
      },
      {
        title: "Bioreactor Design",
        topics: ["Stirred-tank reactors", "Airlift reactors", "Packed-bed reactors", "Fluidised-bed reactors", "Photobioreactors"]
      },
      {
        title: "Transport Phenomena",
        topics: ["Oxygen transfer", "Mass transfer coefficients", "Heat transfer", "Mixing and agitation", "Shear effects"]
      },
      {
        title: "Process Monitoring and Control",
        topics: ["pH and temperature control", "Dissolved oxygen monitoring", "Sensors and probes", "Sterilisation systems", "Process optimisation"]
      }
    ],
    ["Shuler and Kargi. Bioprocess Engineering: Basic Concepts", "Doran. Bioprocess Engineering Principles", "Stanbury, Whitaker and Hall. Principles of Fermentation Technology"]
  ),

  createCourse(
    "BIT 303",
    "Pharmaceutical and Medical Biotechnology",
    "300L",
    3,
    "Application of biological systems and molecular technologies in pharmaceutical production, diagnostics and medical treatment.",
    [
      "Explain the production of major biopharmaceutical products.",
      "Describe molecular approaches to disease diagnosis.",
      "Evaluate biological drug delivery systems.",
      "Discuss safety and regulation of medical biotechnology."
    ],
    [
      {
        title: "Biopharmaceutical Products",
        topics: ["Recombinant insulin", "Monoclonal antibodies", "Recombinant vaccines", "Therapeutic proteins", "Biological drug development"]
      },
      {
        title: "Molecular Diagnostics",
        topics: ["PCR-based diagnosis", "DNA probes", "Immunodiagnostics", "Molecular biomarkers", "Point-of-care testing"]
      },
      {
        title: "Medical Biotechnology Applications",
        topics: ["Gene therapy", "Cell-based therapies", "Drug discovery", "Personalised medicine", "Regenerative medicine"]
      },
      {
        title: "Safety and Regulation",
        topics: ["Biopharmaceutical quality", "Clinical trial principles", "Drug safety", "Pharmacovigilance", "Regulatory frameworks"]
      }
    ],
    ["Walsh. Biopharmaceuticals: Biochemistry and Biotechnology", "Kayser and Müller. Pharmaceutical Biotechnology", "Relevant WHO biotechnology and biological product guidelines"]
  ),

  createCourse(
    "BIT 304",
    "Environmental and Industrial Biotechnology",
    "300L",
    3,
    "Use of microorganisms, enzymes and biological processes in industrial production, environmental management and pollution control.",
    [
      "Explain major environmental biotechnology processes.",
      "Evaluate biological methods of pollution treatment.",
      "Describe industrial enzyme production and applications.",
      "Assess the sustainability of biological production systems."
    ],
    [
      {
        title: "Environmental Biotechnology Foundations",
        topics: ["Microbial ecology", "Biodegradation", "Biotransformation", "Environmental monitoring", "Biological resource recovery"]
      },
      {
        title: "Waste Treatment Technologies",
        topics: ["Wastewater treatment", "Activated sludge", "Anaerobic digestion", "Composting", "Biological nutrient removal"]
      },
      {
        title: "Industrial Biotechnology",
        topics: ["Industrial enzymes", "Organic acid production", "Biofuels", "Biopolymers", "Microbial metabolites"]
      },
      {
        title: "Bioremediation and Sustainability",
        topics: ["Oil-spill biodegradation", "Phytoremediation", "Heavy-metal remediation", "Biosorption", "Circular bioeconomy"]
      }
    ],
    ["Scragg. Environmental Biotechnology", "Madigan et al. Brock Biology of Microorganisms", "Glazer and Nikaido. Microbial Biotechnology"]
  ),

  createCourse(
    "BIT 305",
    "Genomics, Proteomics and Molecular Diagnostics",
    "300L",
    3,
    "Study of genome-scale and protein-level technologies used to investigate biological systems and develop diagnostic tools.",
    [
      "Explain the principles of genomics and proteomics.",
      "Describe major sequencing and protein-analysis technologies.",
      "Interpret basic molecular diagnostic data.",
      "Discuss applications of omics in biotechnology."
    ],
    [
      {
        title: "Genomics",
        topics: ["Genome organisation", "Next-generation sequencing", "Whole-genome sequencing", "Genome annotation", "Comparative genomics"]
      },
      {
        title: "Transcriptomics and Proteomics",
        topics: ["RNA sequencing", "Gene expression analysis", "Protein separation", "Mass spectrometry", "Protein identification"]
      },
      {
        title: "Molecular Diagnostic Technologies",
        topics: ["PCR and qPCR", "Digital PCR", "DNA microarrays", "Molecular biomarkers", "Diagnostic assay validation"]
      },
      {
        title: "Omics Data Interpretation",
        topics: ["Biological databases", "Differential expression", "Pathway analysis", "Data quality", "Clinical and industrial applications"]
      }
    ],
    ["Brown. Genomes", "Primrose and Twyman. Principles of Gene Manipulation and Genomics", "Selected current genomics and proteomics research papers"]
  ),

  createCourse(
    "BIT 306",
    "Biotechnology Quality Assurance and Regulatory Biosafety",
    "300L",
    3,
    "Quality systems, regulatory principles, risk assessment and biosafety practices in biotechnology laboratories and industries.",
    [
      "Explain quality assurance and quality control principles.",
      "Apply basic risk assessment to biotechnology activities.",
      "Describe biosafety and biosecurity frameworks.",
      "Discuss regulatory requirements for biotechnology products."
    ],
    [
      {
        title: "Quality Management Systems",
        topics: ["Quality assurance", "Quality control", "Good laboratory practice", "Good manufacturing practice", "Documentation and traceability"]
      },
      {
        title: "Biological Risk Assessment",
        topics: ["Hazard identification", "Exposure assessment", "Risk characterisation", "Containment principles", "Incident management"]
      },
      {
        title: "Biosafety and Biosecurity",
        topics: ["Laboratory biosafety levels", "Biological containment", "Safe handling of genetically modified organisms", "Waste management", "Biosecurity principles"]
      },
      {
        title: "Regulation and Compliance",
        topics: ["Biotechnology regulation", "Product approval", "Environmental release assessment", "Intellectual property", "International biosafety frameworks"]
      }
    ],
    ["WHO. Laboratory Biosafety Manual", "ISO 9001 Quality Management Systems", "Cartagena Protocol on Biosafety", "Relevant national biotechnology regulations"]
  ),
  createCourse(
    "BIT 401",
    "Advanced Recombinant Protein and Biopharmaceutical Production",
    "400L",
    3,
    "Advanced study of recombinant protein expression, optimisation, purification and development of biopharmaceutical products.",
    [
      "Compare recombinant protein expression systems.",
      "Design strategies for improving protein production.",
      "Explain advanced protein purification methods.",
      "Evaluate quality attributes of biopharmaceutical products."
    ],
    [
      {
        title: "Expression Systems",
        topics: ["Bacterial expression systems", "Yeast expression systems", "Insect cell systems", "Mammalian cell systems", "Transgenic expression platforms"]
      },
      {
        title: "Protein Production Optimisation",
        topics: ["Codon optimisation", "Promoter selection", "Expression vectors", "Culture optimisation", "Protein folding and solubility"]
      },
      {
        title: "Downstream Protein Processing",
        topics: ["Cell disruption", "Chromatography", "Membrane filtration", "Protein concentration", "Purification validation"]
      },
      {
        title: "Biopharmaceutical Quality",
        topics: ["Protein characterisation", "Glycosylation", "Potency testing", "Product stability", "Contamination control"]
      }
    ],
    ["Walsh. Biopharmaceuticals: Biochemistry and Biotechnology", "Shuler and Kargi. Bioprocess Engineering", "Relevant current biopharmaceutical production literature"]
  ),

  createCourse(
    "BIT 402",
    "Advanced Plant and Agricultural Biotechnology",
    "400L",
    3,
    "Advanced molecular and cellular approaches for crop improvement, agricultural productivity and sustainable plant production.",
    [
      "Evaluate advanced plant transformation techniques.",
      "Explain molecular approaches to crop improvement.",
      "Assess applications of marker-assisted selection.",
      "Discuss environmental and ethical issues in agricultural biotechnology."
    ],
    [
      {
        title: "Advanced Plant Transformation",
        topics: ["Agrobacterium transformation", "Particle bombardment", "Protoplast transformation", "Chloroplast transformation", "Transformation efficiency"]
      },
      {
        title: "Molecular Crop Improvement",
        topics: ["Marker-assisted selection", "Genomic selection", "Genome editing", "Trait stacking", "Molecular breeding"]
      },
      {
        title: "Plant Stress Biotechnology",
        topics: ["Drought tolerance", "Salinity tolerance", "Disease resistance", "Insect resistance", "Climate-resilient crops"]
      },
      {
        title: "Agricultural Applications and Regulation",
        topics: ["Biofortification", "Improved crop quality", "Seed biotechnology", "Biosafety assessment", "Socioeconomic and ethical considerations"]
      }
    ],
    ["Slater, Scott and Fowler. Plant Biotechnology", "Chawla. Introduction to Plant Biotechnology", "Relevant current plant biotechnology research papers"]
  ),

  createCourse(
    "BIT 403",
    "Stem Cell, Tissue Engineering and Regenerative Biotechnology",
    "400L",
    3,
    "Biological principles and technological approaches used to develop cells, tissues and regenerative therapies.",
    [
      "Explain stem cell properties and classification.",
      "Describe principles of tissue engineering.",
      "Evaluate biomaterials used in regenerative medicine.",
      "Discuss ethical and safety considerations in cell-based therapies."
    ],
    [
      {
        title: "Stem Cell Biology",
        topics: ["Embryonic stem cells", "Adult stem cells", "Induced pluripotent stem cells", "Stem cell differentiation", "Stem cell niches"]
      },
      {
        title: "Tissue Engineering Principles",
        topics: ["Cell sources", "Scaffold design", "Biomaterials", "Tissue development", "Bioreactor-supported tissue culture"]
      },
      {
        title: "Regenerative Technologies",
        topics: ["Organoids", "Cell-based therapies", "Tissue repair", "3D bioprinting", "Regenerative medicine applications"]
      },
      {
        title: "Clinical Translation and Ethics",
        topics: ["Preclinical evaluation", "Cell therapy safety", "Tumourigenicity", "Clinical translation", "Ethical and regulatory frameworks"]
      }
    ],
    ["Lanza et al. Principles of Tissue Engineering", "Freshney. Culture of Animal Cells", "Relevant current stem cell and regenerative medicine literature"]
  ),

  createCourse(
    "BIT 404",
    "Synthetic Biology and Systems Biotechnology",
    "400L",
    3,
    "Engineering biological systems through the design, modelling and construction of genetic circuits and synthetic biological components.",
    [
      "Explain the foundations of synthetic biology.",
      "Analyse genetic circuits and biological networks.",
      "Describe systems-level approaches to biological engineering.",
      "Evaluate applications and risks of synthetic biological systems."
    ],
    [
      {
        title: "Foundations of Synthetic Biology",
        topics: ["Biological design principles", "Standard biological parts", "Genetic circuit architecture", "Modular biological systems", "Design-build-test-learn cycle"]
      },
      {
        title: "Genetic Circuit Engineering",
        topics: ["Promoters and regulatory elements", "Logic gates", "Gene switches", "Feedback systems", "Synthetic gene networks"]
      },
      {
        title: "Systems Biotechnology",
        topics: ["Systems biology", "Metabolic network analysis", "Computational modelling", "Flux balance analysis", "Multi-omics integration"]
      },
      {
        title: "Applications and Responsible Innovation",
        topics: ["Engineered microorganisms", "Synthetic metabolic pathways", "Biosensors", "Biological production platforms", "Biosafety and governance"]
      }
    ],
    ["Endy. Foundations for Engineering Biology", "Cameron, Bashor and Collins. A Brief History of Synthetic Biology", "Selected current synthetic biology research papers"]
  ),

  createCourse(
    "BIT 405",
    "Advanced Bioprocess Scale-Up and Downstream Processing",
    "400L",
    3,
    "Engineering principles for transferring biological production processes from laboratory scale to industrial manufacturing.",
    [
      "Explain principles governing bioprocess scale-up.",
      "Analyse mixing and oxygen transfer limitations.",
      "Evaluate downstream separation and purification processes.",
      "Develop strategies for bioprocess optimisation."
    ],
    [
      {
        title: "Scale-Up Principles",
        topics: ["Laboratory-to-pilot scale", "Pilot-to-industrial scale", "Geometric similarity", "Scale-up criteria", "Process validation"]
      },
      {
        title: "Advanced Bioreactor Engineering",
        topics: ["Hydrodynamics", "Power input", "Oxygen transfer", "Mixing time", "Shear-sensitive cultures"]
      },
      {
        title: "Downstream Processing",
        topics: ["Harvesting and clarification", "Centrifugation", "Filtration", "Chromatographic separation", "Product formulation"]
      },
      {
        title: "Process Economics and Optimisation",
        topics: ["Process yield", "Productivity calculations", "Mass balance", "Cost analysis", "Process analytical technology"]
      }
    ],
    ["Doran. Bioprocess Engineering Principles", "Shuler and Kargi. Bioprocess Engineering: Basic Concepts", "Stanbury, Whitaker and Hall. Principles of Fermentation Technology"]
  ),

  createCourse(
    "BIT 406",
    "Biotechnology Research Project and Advanced Laboratory Methods",
    "400L",
    6,
    "Independent research training integrating experimental design, advanced laboratory techniques, scientific communication and biotechnology project development.",
    [
      "Formulate a testable biotechnology research question.",
      "Design experiments using appropriate scientific methods.",
      "Analyse and interpret experimental data.",
      "Prepare a scientifically structured research report.",
      "Demonstrate responsible research and laboratory practice."
    ],
    [
      {
        title: "Research Design and Proposal Development",
        topics: ["Research problem identification", "Literature review", "Hypothesis development", "Experimental design", "Research proposal writing"]
      },
      {
        title: "Advanced Laboratory Methods",
        topics: ["Molecular biology techniques", "Cell culture methods", "Protein analysis", "Analytical instrumentation", "Laboratory troubleshooting"]
      },
      {
        title: "Data Analysis and Interpretation",
        topics: ["Statistical analysis", "Experimental controls", "Data visualisation", "Reproducibility", "Interpretation of findings"]
      },
      {
        title: "Scientific Communication and Research Ethics",
        topics: ["Scientific report writing", "Research presentations", "Referencing and citation", "Research integrity", "Laboratory safety and ethics"]
      }
    ],
    ["Creswell and Creswell. Research Design", "Day and Gastel. How to Write and Publish a Scientific Paper", "Relevant primary research articles and laboratory protocols"]
  ),
  createCourse(
    "BIT 501",
    "Advanced Molecular Biotechnology and Genome Engineering",
    "500L-600L",
    3,
    "Advanced molecular biotechnology covering genome engineering, functional genomics, gene regulation and emerging molecular technologies.",
    [
      "Critically evaluate advanced genome engineering technologies.",
      "Design molecular strategies for manipulating biological systems.",
      "Analyse gene regulation and functional genomics data.",
      "Evaluate emerging molecular biotechnology applications."
    ],
    [
      {
        title: "Advanced Genome Engineering",
        topics: ["CRISPR-Cas variants", "Base and prime editing", "Epigenome editing", "Multiplex genome engineering", "Genome engineering validation"]
      },
      {
        title: "Functional Genomics",
        topics: ["Genome-wide screening", "Gene knockout libraries", "RNA interference", "Single-cell genomics", "Functional gene annotation"]
      },
      {
        title: "Advanced Molecular Regulation",
        topics: ["Epigenetic regulation", "Non-coding RNA", "Chromatin organisation", "Transcriptional networks", "Post-transcriptional regulation"]
      },
      {
        title: "Research Applications",
        topics: ["Disease modelling", "Therapeutic target discovery", "Engineered cell systems", "Molecular diagnostics", "Critical evaluation of current literature"]
      }
    ],
    ["Brown. Genomes", "Primrose and Twyman. Principles of Gene Manipulation and Genomics", "Recent peer-reviewed genome engineering literature"]
  ),

  createCourse(
    "BIT 502",
    "Advanced Industrial Biotechnology and Biomanufacturing",
    "500L-600L",
    3,
    "Advanced biological manufacturing systems, industrial biocatalysis, metabolic engineering and sustainable production technologies.",
    [
      "Evaluate advanced industrial biomanufacturing platforms.",
      "Design strategies for improving microbial production.",
      "Analyse industrial biocatalytic processes.",
      "Assess economic and environmental performance of biomanufacturing."
    ],
    [
      {
        title: "Advanced Industrial Biocatalysis",
        topics: ["Enzyme engineering", "Immobilised enzymes", "Whole-cell biocatalysis", "Enzyme kinetics", "Biocatalyst stability"]
      },
      {
        title: "Metabolic Engineering",
        topics: ["Metabolic pathway redesign", "Flux analysis", "Pathway balancing", "Metabolic bottlenecks", "Strain improvement"]
      },
      {
        title: "Industrial Biomanufacturing",
        topics: ["Bio-based chemicals", "Biopharmaceutical manufacturing", "Industrial fermentation", "Continuous bioprocessing", "Manufacturing optimisation"]
      },
      {
        title: "Sustainable Biomanufacturing",
        topics: ["Renewable feedstocks", "Waste valorisation", "Life-cycle assessment", "Process economics", "Circular bioeconomy"]
      }
    ],
    ["Lee. Microbial Biotechnology: Principles and Applications", "Doran. Bioprocess Engineering Principles", "Recent industrial biotechnology research literature"]
  ),

  createCourse(
    "BIT 503",
    "Advanced Medical Biotechnology and Translational Research",
    "500L-600L",
    3,
    "Advanced development and translation of biological technologies into medical diagnostics, therapeutics and clinical applications.",
    [
      "Critically evaluate emerging medical biotechnology platforms.",
      "Explain translational pathways for biological therapies.",
      "Assess clinical evidence for biotechnology products.",
      "Evaluate ethical and regulatory challenges in medical innovation."
    ],
    [
      {
        title: "Advanced Therapeutic Biotechnology",
        topics: ["Cell and gene therapies", "RNA therapeutics", "Monoclonal antibody engineering", "Advanced vaccine platforms", "Targeted biological therapies"]
      },
      {
        title: "Translational Medicine",
        topics: ["Preclinical development", "Biomarker validation", "Clinical trial design", "Clinical endpoints", "Therapeutic evaluation"]
      },
      {
        title: "Advanced Diagnostic Platforms",
        topics: ["Next-generation sequencing diagnostics", "Liquid biopsy", "Molecular imaging", "Companion diagnostics", "Point-of-care innovation"]
      },
      {
        title: "Regulation and Clinical Translation",
        topics: ["Product development pathways", "Good clinical practice", "Regulatory submissions", "Pharmacovigilance", "Health technology assessment"]
      }
    ],
    ["Kayser and Müller. Pharmaceutical Biotechnology", "Walsh. Biopharmaceuticals: Biochemistry and Biotechnology", "WHO guidance on biological products and clinical research"]
  ),

  createCourse(
    "BIT 504",
    "Advanced Plant, Agricultural and Environmental Biotechnology",
    "500L-600L",
    3,
    "Advanced research and innovation in plant molecular engineering, agricultural biotechnology, environmental remediation and biological sustainability.",
    [
      "Evaluate advanced plant genome engineering strategies.",
      "Analyse biotechnology approaches to agricultural challenges.",
      "Design biological approaches to environmental remediation.",
      "Critically assess ecological and regulatory implications."
    ],
    [
      {
        title: "Advanced Plant Molecular Engineering",
        topics: ["Plant genome editing", "Synthetic plant biology", "Advanced transformation", "Plant molecular phenotyping", "Trait engineering"]
      },
      {
        title: "Agricultural Innovation",
        topics: ["Climate-resilient crops", "Molecular breeding", "Biofortification", "Plant-microbe engineering", "Agricultural biosensors"]
      },
      {
        title: "Environmental Biotechnology Research",
        topics: ["Advanced bioremediation", "Microbial resource recovery", "Waste valorisation", "Environmental biosensors", "Biological carbon management"]
      },
      {
        title: "Impact and Governance",
        topics: ["Environmental risk assessment", "Biodiversity considerations", "Agricultural biotechnology policy", "Socioeconomic impact", "Responsible innovation"]
      }
    ],
    ["Slater, Scott and Fowler. Plant Biotechnology", "Scragg. Environmental Biotechnology", "Recent plant and environmental biotechnology research papers"]
  ),

  createCourse(
    "BIT 505",
    "Advanced Bioinformatics, Systems Biology and Computational Biotechnology",
    "500L-600L",
    3,
    "Computational and systems-level approaches for analysing biological data, modelling cellular systems and designing biotechnology applications.",
    [
      "Evaluate advanced computational methods for biological research.",
      "Analyse multi-omics datasets.",
      "Develop and interpret biological system models.",
      "Integrate computational findings with experimental evidence."
    ],
    [
      {
        title: "Advanced Biological Data Analysis",
        topics: ["High-throughput sequencing analysis", "Multi-omics integration", "Statistical genomics", "Machine learning applications", "Reproducible computational workflows"]
      },
      {
        title: "Systems Biology",
        topics: ["Network biology", "Gene regulatory networks", "Metabolic modelling", "Dynamic biological systems", "Systems-level interpretation"]
      },
      {
        title: "Computational Biotechnology",
        topics: ["Protein structure prediction", "Molecular docking principles", "Biological sequence analysis", "Synthetic pathway design", "Computational strain engineering"]
      },
      {
        title: "Research Applications",
        topics: ["Predictive biotechnology", "Precision medicine", "Drug target discovery", "Data integration", "Computational model validation"]
      }
    ],
    ["Pevsner. Bioinformatics and Functional Genomics", "Alon. An Introduction to Systems Biology", "Recent computational biology research literature"]
  ),

  createCourse(
    "BIT 506",
    "Master's Research Project and Advanced Biotechnology Research Methods",
    "500L-600L",
    6,
    "Independent postgraduate research involving advanced experimental design, critical literature analysis, scientific investigation and original biotechnology research.",
    [
      "Develop an original and scientifically significant research proposal.",
      "Critically synthesise relevant scientific literature.",
      "Apply advanced experimental and analytical methods.",
      "Interpret research findings and defend scientific conclusions.",
      "Demonstrate research integrity and responsible innovation."
    ],
    [
      {
        title: "Advanced Research Design",
        topics: ["Research gap identification", "Theoretical frameworks", "Advanced experimental design", "Sample size and statistical power", "Methodological justification"]
      },
      {
        title: "Critical Literature Analysis",
        topics: ["Systematic literature searching", "Evidence synthesis", "Critical appraisal", "Research controversies", "Identification of knowledge gaps"]
      },
      {
        title: "Advanced Research Execution",
        topics: ["Experimental optimisation", "Analytical validation", "Data management", "Statistical modelling", "Research reproducibility"]
      },
      {
        title: "Thesis and Scientific Defence",
        topics: ["Dissertation development", "Scientific argumentation", "Research presentation", "Oral defence", "Publication preparation"]
      }
    ],
    ["Creswell and Creswell. Research Design", "Day and Gastel. How to Write and Publish a Scientific Paper", "Relevant primary research literature and institutional research guidelines"]
  ),
  createCourse(
    "BIT 601",
    "Advanced Research Frontiers in Molecular and Synthetic Biotechnology",
    "PHD",
    4,
    "Doctoral-level critical investigation of emerging molecular engineering technologies, synthetic biological systems and original biotechnology research opportunities.",
    [
      "Critically assess frontier developments in molecular biotechnology.",
      "Formulate original research questions in genome and biological system engineering.",
      "Design rigorous approaches for testing novel molecular technologies.",
      "Defend original scientific arguments using current evidence."
    ],
    [
      {
        title: "Frontiers in Molecular Engineering",
        topics: ["Next-generation genome editing", "Programmable biological systems", "Advanced gene regulation", "Synthetic chromosomes", "Emerging molecular platforms"]
      },
      {
        title: "Advanced Synthetic Biology",
        topics: ["Engineered genetic networks", "Cell-free synthetic systems", "Synthetic microbial communities", "Biological circuit design", "Programmable cellular behaviour"]
      },
      {
        title: "Doctoral Research Development",
        topics: ["Original research hypotheses", "Novelty assessment", "Research feasibility", "Methodological innovation", "Scientific argumentation"]
      },
      {
        title: "Critical Research Evaluation",
        topics: ["Frontier literature analysis", "Reproducibility challenges", "Conflicting evidence", "Research limitations", "Future research directions"]
      }
    ],
    ["Recent high-impact molecular biotechnology and synthetic biology research papers", "Endy. Foundations for Engineering Biology", "Relevant advanced research monographs"]
  ),

  createCourse(
    "BIT 602",
    "Doctoral Bioprocess Systems and Advanced Biomanufacturing Research",
    "PHD",
    4,
    "Doctoral investigation of advanced bioprocess systems, industrial biological production, process intensification and innovative biomanufacturing strategies.",
    [
      "Develop original approaches to bioprocess optimisation.",
      "Critically analyse complex biomanufacturing systems.",
      "Design advanced experimental and computational process models.",
      "Evaluate industrial translation of novel biological processes."
    ],
    [
      {
        title: "Advanced Bioprocess Systems",
        topics: ["Integrated bioprocess design", "Continuous manufacturing", "Intensified bioprocesses", "Advanced reactor configurations", "Process analytical technology"]
      },
      {
        title: "Advanced Modelling and Optimisation",
        topics: ["Mechanistic modelling", "Computational fluid dynamics applications", "Process control algorithms", "Uncertainty analysis", "Digital bioprocess modelling"]
      },
      {
        title: "Industrial Translation",
        topics: ["Manufacturing scale-up", "Process validation", "Technology transfer", "Economic feasibility", "Industrial reproducibility"]
      },
      {
        title: "Original Research",
        topics: ["Research gap identification", "Novel process development", "Experimental validation", "Critical interpretation", "Research dissemination"]
      }
    ],
    ["Doran. Bioprocess Engineering Principles", "Shuler and Kargi. Bioprocess Engineering", "Recent advanced biomanufacturing research papers"]
  ),

  createCourse(
    "BIT 603",
    "Doctoral Medical Biotechnology and Advanced Therapeutic Innovation",
    "PHD",
    4,
    "Original doctoral research in emerging medical biotechnology, advanced therapeutic platforms, translational science and clinical innovation.",
    [
      "Critically evaluate emerging therapeutic technologies.",
      "Design original research addressing medical biotechnology challenges.",
      "Analyse translational and clinical evidence.",
      "Assess ethical, regulatory and societal implications of therapeutic innovation."
    ],
    [
      {
        title: "Frontiers in Therapeutic Biotechnology",
        topics: ["Advanced gene therapies", "Engineered immune cells", "RNA-based therapeutics", "Next-generation biologics", "Personalised biological medicine"]
      },
      {
        title: "Translational Research",
        topics: ["Disease model development", "Preclinical evidence", "Clinical translation", "Biomarker discovery", "Therapeutic validation"]
      },
      {
        title: "Advanced Research Methods",
        topics: ["Translational study design", "Advanced molecular evaluation", "Clinical data interpretation", "Research reproducibility", "Evidence integration"]
      },
      {
        title: "Ethics and Innovation",
        topics: ["Human research ethics", "Advanced therapy regulation", "Access and equity", "Long-term safety", "Responsible clinical innovation"]
      }
    ],
    ["Walsh. Biopharmaceuticals: Biochemistry and Biotechnology", "WHO guidance on advanced biological products", "Recent clinical and translational biotechnology research"]
  ),

  createCourse(
    "BIT 604",
    "Doctoral Agricultural, Environmental and Ecological Biotechnology",
    "PHD",
    4,
    "Doctoral research into advanced biological technologies for agricultural transformation, environmental restoration and sustainable ecosystem management.",
    [
      "Develop original biotechnology solutions to agricultural and environmental challenges.",
      "Critically evaluate ecosystem-level effects of biological interventions.",
      "Design advanced environmental and agricultural biotechnology research.",
      "Assess long-term sustainability and policy implications."
    ],
    [
      {
        title: "Frontiers in Agricultural Biotechnology",
        topics: ["Advanced crop genome engineering", "Climate adaptation technologies", "Plant synthetic biology", "Microbiome engineering", "Precision agriculture"]
      },
      {
        title: "Advanced Environmental Biotechnology",
        topics: ["Engineered bioremediation", "Environmental synthetic biology", "Microbial ecosystem engineering", "Biological carbon management", "Environmental monitoring networks"]
      },
      {
        title: "Ecological Risk and Sustainability",
        topics: ["Ecosystem-level risk assessment", "Gene flow and ecological interactions", "Long-term environmental monitoring", "Biodiversity protection", "Sustainability evaluation"]
      },
      {
        title: "Doctoral Research and Policy",
        topics: ["Original research development", "Environmental evidence synthesis", "Policy evaluation", "Stakeholder engagement", "Responsible innovation"]
      }
    ],
    ["Scragg. Environmental Biotechnology", "Slater, Scott and Fowler. Plant Biotechnology", "Recent ecological and environmental biotechnology research"]
  ),

  createCourse(
    "BIT 605",
    "Doctoral Computational Biotechnology and Integrative Systems Research",
    "PHD",
    4,
    "Advanced doctoral investigation integrating computational modelling, multi-omics, artificial intelligence and experimental biological systems.",
    [
      "Develop original computational approaches to biotechnology research.",
      "Integrate complex biological datasets and experimental findings.",
      "Critically evaluate predictive biological models.",
      "Establish reproducible and scientifically defensible computational workflows."
    ],
    [
      {
        title: "Advanced Computational Biology",
        topics: ["Large-scale biological data integration", "Advanced sequence analysis", "Structural bioinformatics", "Computational genomics", "Biological knowledge representation"]
      },
      {
        title: "AI and Predictive Biotechnology",
        topics: ["Machine learning for biological systems", "Deep learning applications", "Predictive protein analysis", "Biological image analysis", "Model interpretability"]
      },
      {
        title: "Integrative Systems Research",
        topics: ["Multi-omics systems modelling", "Network inference", "Metabolic systems engineering", "Digital twins of biological systems", "Model-experiment integration"]
      },
      {
        title: "Computational Research Integrity",
        topics: ["Reproducible workflows", "Data provenance", "Model validation", "Computational uncertainty", "Responsible AI in biological research"]
      }
    ],
    ["Pevsner. Bioinformatics and Functional Genomics", "Alon. An Introduction to Systems Biology", "Recent computational biotechnology and AI-biology research"]
  ),

  createCourse(
    "BIT 606",
    "PhD Dissertation, Original Research and Biotechnology Innovation",
    "PHD",
    12,
    "Independent doctoral research producing an original contribution to biotechnology knowledge through rigorous investigation, critical scholarship and scientific dissemination.",
    [
      "Identify a significant unresolved problem in biotechnology.",
      "Develop and defend an original research contribution.",
      "Demonstrate mastery of advanced research methods.",
      "Produce a rigorous doctoral dissertation.",
      "Communicate findings through scholarly publication and oral defence."
    ],
    [
      {
        title: "Original Research Development",
        topics: ["Research originality", "Knowledge gap identification", "Research question development", "Theoretical contribution", "Research programme planning"]
      },
      {
        title: "Advanced Research Methodology",
        topics: ["Research design justification", "Experimental innovation", "Advanced analytical methods", "Statistical and computational approaches", "Research validation"]
      },
      {
        title: "Critical Scholarship",
        topics: ["Advanced literature synthesis", "Scientific controversy analysis", "Critical evidence evaluation", "Research limitations", "Original scientific argumentation"]
      },
      {
        title: "Dissertation and Defence",
        topics: ["Doctoral thesis structure", "Research chapter development", "Scholarly publication", "Research presentation", "Viva voce examination"]
      },
      {
        title: "Research Ethics and Innovation",
        topics: ["Research integrity", "Data transparency", "Intellectual property", "Biosafety and biosecurity", "Responsible biotechnology innovation"]
      }
    ],
    ["Creswell and Creswell. Research Design", "Day and Gastel. How to Write and Publish a Scientific Paper", "Relevant doctoral research literature and institutional thesis regulations"]
  ),
];

export default biotechnologyCourses;