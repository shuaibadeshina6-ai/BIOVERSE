import { COURSE_REQUIREMENTS } from "../curriculumStructure.js";

const createCourse = (code, title, academicLevel, creditUnits, description, learningOutcomes, modules, references) => ({
  id: `bioinformatics-${code.toLowerCase().replace(/\s+/g, "-")}`,
  code,
  title,
  discipline: "Bioinformatics and Computational Biology",
  disciplineId: "bioinformatics-computational-biology",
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

export const bioinformaticsCourses = [
  createCourse(
    "BIC 101",
    "Introduction to Bioinformatics and Computational Biology",
    "100L",
    2,
    "Introduction to the use of computational methods, databases and information technology to understand biological systems.",
    [
      "Define bioinformatics and computational biology.",
      "Explain the relationship between biology and computer science.",
      "Identify major biological data resources.",
      "Describe basic applications of computational biology."
    ],
    [
      {
        title: "Foundations of Bioinformatics",
        topics: ["Definition and scope", "History of bioinformatics", "Biological data types", "Computational biology", "Interdisciplinary foundations"]
      },
      {
        title: "Biological Information",
        topics: ["DNA sequence information", "RNA sequence information", "Protein sequences", "Biological structures", "Biological annotations"]
      },
      {
        title: "Computers in Biological Research",
        topics: ["Computer hardware and software", "Operating systems", "Data representation", "File formats", "Digital research environments"]
      },
      {
        title: "Applications of Bioinformatics",
        topics: ["Disease research", "Genomics", "Drug discovery", "Evolutionary studies", "Agricultural biotechnology"]
      }
    ],
    ["Pevsner. Bioinformatics and Functional Genomics", "Mount. Bioinformatics: Sequence and Genome Analysis", "Lesk. Introduction to Bioinformatics"]
  ),

  createCourse(
    "BIC 102",
    "Foundations of Computer Science and Digital Literacy",
    "100L",
    2,
    "Fundamental computer concepts, digital tools, information management and computational thinking for biological sciences.",
    [
      "Explain fundamental computer science concepts.",
      "Use digital tools for scientific information management.",
      "Describe algorithms and basic computational logic.",
      "Apply digital literacy to biological research tasks."
    ],
    [
      {
        title: "Computer Fundamentals",
        topics: ["Computer architecture", "Hardware and software", "Operating systems", "Memory and storage", "Computer networks"]
      },
      {
        title: "Digital Information Management",
        topics: ["Scientific file management", "Data formats", "Cloud storage principles", "Information retrieval", "Digital security"]
      },
      {
        title: "Computational Thinking",
        topics: ["Problem decomposition", "Algorithms", "Flowcharts", "Pseudocode", "Logical reasoning"]
      },
      {
        title: "Scientific Digital Tools",
        topics: ["Word processing", "Spreadsheets", "Presentation tools", "Reference management", "Online scientific resources"]
      }
    ],
    ["Brookshear and Brylow. Computer Science: An Overview", "Norton. Introduction to Computers", "Official documentation for scientific digital tools"]
  ),

  createCourse(
    "BIC 103",
    "Mathematics and Statistics for Biological Data",
    "100L",
    3,
    "Mathematical and statistical foundations required for analysing biological measurements, interpreting experiments and understanding computational models.",
    [
      "Apply basic mathematical operations to biological problems.",
      "Explain descriptive statistics and probability.",
      "Interpret biological measurements and datasets.",
      "Perform basic statistical calculations."
    ],
    [
      {
        title: "Mathematical Foundations",
        topics: ["Algebra", "Functions and graphs", "Logarithms and exponents", "Ratios and proportions", "Scientific notation"]
      },
      {
        title: "Descriptive Statistics",
        topics: ["Data types", "Mean and median", "Mode", "Variance and standard deviation", "Data visualisation"]
      },
      {
        title: "Probability Foundations",
        topics: ["Probability principles", "Random variables", "Probability distributions", "Sampling", "Basic probability calculations"]
      },
      {
        title: "Biological Data Applications",
        topics: ["Growth measurements", "Population data", "Experimental observations", "Biological variation", "Introduction to statistical interpretation"]
      }
    ],
    ["Daniel and Cross. Biostatistics: A Foundation for Analysis in the Health Sciences", "Zar. Biostatistical Analysis", "Pagano and Gauvreau. Principles of Biostatistics"]
  ),

  createCourse(
    "BIC 104",
    "Cell Biology, Genetics and Molecular Foundations",
    "100L",
    3,
    "Biological foundations underlying computational analysis of cells, genes, genomes and molecular processes.",
    [
      "Describe cellular organisation and function.",
      "Explain DNA, RNA and protein relationships.",
      "Describe fundamental inheritance mechanisms.",
      "Relate molecular biology to computational biological research."
    ],
    [
      {
        title: "Cellular Organisation",
        topics: ["Cell theory", "Prokaryotic and eukaryotic cells", "Cell organelles", "Membrane structure", "Cellular processes"]
      },
      {
        title: "Molecular Biology",
        topics: ["DNA structure", "RNA structure", "DNA replication", "Transcription", "Translation"]
      },
      {
        title: "Genetics",
        topics: ["Genes and alleles", "Chromosomes", "Mendelian inheritance", "Mutations", "Genetic variation"]
      },
      {
        title: "Molecular Data Foundations",
        topics: ["Genetic information", "Nucleotide sequences", "Protein sequences", "Gene expression", "Molecular databases"]
      }
    ],
    ["Alberts et al. Molecular Biology of the Cell", "Watson et al. Molecular Biology of the Gene", "Pierce. Genetics: A Conceptual Approach"]
  ),

  createCourse(
    "BIC 105",
    "Introduction to Programming and Scientific Problem Solving",
    "100L",
    3,
    "Introduction to programming logic, basic coding concepts and computational problem-solving in biological sciences.",
    [
      "Explain basic programming concepts.",
      "Construct simple algorithms for scientific problems.",
      "Use variables, operators and control structures.",
      "Develop simple programs for biological calculations."
    ],
    [
      {
        title: "Programming Fundamentals",
        topics: ["Programming languages", "Source code", "Variables and data types", "Operators", "Input and output"]
      },
      {
        title: "Programming Logic",
        topics: ["Algorithms", "Flowcharts", "Conditional statements", "Loops", "Problem-solving strategies"]
      },
      {
        title: "Introduction to Python",
        topics: ["Python environment", "Basic syntax", "Numbers and strings", "Lists and dictionaries", "Functions"]
      },
      {
        title: "Scientific Programming Applications",
        topics: ["Unit conversion", "Biological calculations", "Sequence representation", "Simple data processing", "Program testing and debugging"]
      }
    ],
    ["Downey. Think Python", "Guttag. Introduction to Computation and Programming Using Python", "Official Python documentation"]
  ),

  createCourse(
    "BIC 106",
    "Scientific Research Methods and Biological Information Literacy",
    "100L",
    2,
    "Introduction to scientific investigation, literature searching, research communication and responsible handling of biological information.",
    [
      "Explain the scientific research process.",
      "Locate relevant biological research literature.",
      "Distinguish reliable scientific evidence from unsupported claims.",
      "Demonstrate responsible information handling and citation."
    ],
    [
      {
        title: "Foundations of Scientific Research",
        topics: ["Scientific method", "Research questions", "Hypotheses", "Variables", "Experimental observations"]
      },
      {
        title: "Scientific Literature Searching",
        topics: ["Academic databases", "Search strategies", "Keywords and Boolean operators", "Research articles", "Literature organisation"]
      },
      {
        title: "Scientific Communication",
        topics: ["Scientific writing", "Research summaries", "Tables and figures", "Citation methods", "Reference management"]
      },
      {
        title: "Research Ethics and Information Integrity",
        topics: ["Plagiarism", "Data integrity", "Responsible data use", "Research reproducibility", "Ethical use of digital resources"]
      }
    ],
    ["Day and Gastel. How to Write and Publish a Scientific Paper", "Creswell and Creswell. Research Design", "Relevant scientific publishing and research ethics guidelines"]
  ),
  createCourse(
    "BIC 201",
    "Biological Databases and Information Retrieval",
    "200L",
    3,
    "Study of biological databases, data organisation, scientific repositories and retrieval methods used in computational biology.",
    [
      "Classify major biological databases.",
      "Retrieve biological information from scientific repositories.",
      "Interpret database records and annotations.",
      "Evaluate database quality and limitations."
    ],
    [
      {
        title: "Biological Database Foundations",
        topics: ["Database concepts", "Primary databases", "Secondary databases", "Specialised databases", "Database organisation"]
      },
      {
        title: "Nucleotide and Protein Databases",
        topics: ["GenBank", "ENA", "DDBJ", "UniProt", "Protein sequence repositories"]
      },
      {
        title: "Structure and Functional Databases",
        topics: ["Protein Data Bank", "Pfam", "InterPro", "Gene Ontology", "Pathway databases"]
      },
      {
        title: "Information Retrieval and Evaluation",
        topics: ["Database searching", "Accession numbers", "Sequence annotations", "Data formats", "Data quality and reliability"]
      }
    ],
    ["Pevsner. Bioinformatics and Functional Genomics", "Baxevanis and Ouellette. Bioinformatics: A Practical Guide to the Analysis of Genes and Proteins", "NCBI and EMBL-EBI database documentation"]
  ),

  createCourse(
    "BIC 202",
    "Programming with Python for Biological Sciences",
    "200L",
    3,
    "Development of programming skills for biological data processing, sequence analysis and scientific automation using Python.",
    [
      "Write Python programs for biological data analysis.",
      "Manipulate biological sequences and datasets.",
      "Use functions and programming libraries.",
      "Develop basic automated scientific workflows."
    ],
    [
      {
        title: "Intermediate Python Programming",
        topics: ["Functions and modules", "Data structures", "File handling", "Exception handling", "Object-oriented programming foundations"]
      },
      {
        title: "Scientific Python Libraries",
        topics: ["NumPy", "Pandas", "Matplotlib", "Data manipulation", "Scientific calculations"]
      },
      {
        title: "Biological Sequence Programming",
        topics: ["DNA sequence representation", "RNA sequence processing", "Complementary sequences", "Translation", "Sequence statistics"]
      },
      {
        title: "Automation and Practical Projects",
        topics: ["Reading FASTA files", "Sequence counting", "GC content calculations", "Batch data processing", "Debugging and testing"]
      }
    ],
    ["Downey. Think Python", "VanderPlas. Python Data Science Handbook", "Official Python, NumPy and Biopython documentation"]
  ),

  createCourse(
    "BIC 203",
    "Biostatistics and Probability for Computational Biology",
    "200L",
    3,
    "Statistical methods for biological experiments, population studies, genetic datasets and scientific inference.",
    [
      "Apply probability distributions to biological datasets.",
      "Perform basic statistical hypothesis testing.",
      "Interpret correlation and regression analyses.",
      "Select appropriate statistical methods for biological questions."
    ],
    [
      {
        title: "Probability Distributions",
        topics: ["Binomial distribution", "Normal distribution", "Poisson distribution", "Sampling distributions", "Central limit theorem"]
      },
      {
        title: "Statistical Inference",
        topics: ["Hypothesis formulation", "Null and alternative hypotheses", "P-values", "Confidence intervals", "Type I and Type II errors"]
      },
      {
        title: "Comparative Statistical Methods",
        topics: ["t-tests", "Chi-square tests", "Analysis of variance", "Non-parametric methods", "Multiple comparisons"]
      },
      {
        title: "Regression and Biological Applications",
        topics: ["Correlation", "Linear regression", "Model interpretation", "Biological experimental datasets", "Statistical reporting"]
      }
    ],
    ["Zar. Biostatistical Analysis", "Pagano and Gauvreau. Principles of Biostatistics", "Motulsky. Intuitive Biostatistics"]
  ),

  createCourse(
    "BIC 204",
    "Molecular Genetics and Genomic Data Foundations",
    "200L",
    3,
    "Study of genome organisation, genetic variation, gene expression and the molecular principles behind genomic data analysis.",
    [
      "Explain genome structure and organisation.",
      "Describe genetic variation and mutation mechanisms.",
      "Interpret basic gene expression concepts.",
      "Explain the generation of genomic data."
    ],
    [
      {
        title: "Genome Organisation",
        topics: ["Genome structure", "Chromosomal organisation", "Coding and non-coding regions", "Repetitive DNA", "Genome size and complexity"]
      },
      {
        title: "Genetic Variation",
        topics: ["Single nucleotide variants", "Insertions and deletions", "Copy number variations", "Structural variants", "Mutation mechanisms"]
      },
      {
        title: "Gene Expression and Regulation",
        topics: ["Transcriptional regulation", "RNA processing", "Gene expression measurement", "Regulatory sequences", "Epigenetic mechanisms"]
      },
      {
        title: "Introduction to Genomic Data",
        topics: ["Genome sequencing concepts", "Sequence reads", "Reference genomes", "Genomic annotations", "Basic variant interpretation"]
      }
    ],
    ["Brown. Genomes", "Watson et al. Molecular Biology of the Gene", "Pierce. Genetics: A Conceptual Approach"]
  ),

  createCourse(
    "BIC 205",
    "Algorithms and Data Structures for Biological Computing",
    "200L",
    3,
    "Introduction to computational algorithms and data structures used to solve biological information-processing problems.",
    [
      "Explain fundamental algorithm design principles.",
      "Implement basic data structures in programming.",
      "Analyse algorithm efficiency.",
      "Apply computational algorithms to biological problems."
    ],
    [
      {
        title: "Algorithmic Foundations",
        topics: ["Algorithm design", "Pseudocode", "Correctness", "Time complexity", "Space complexity"]
      },
      {
        title: "Fundamental Data Structures",
        topics: ["Arrays and lists", "Stacks and queues", "Linked lists", "Trees", "Hash tables"]
      },
      {
        title: "Searching and Sorting",
        topics: ["Linear search", "Binary search", "Sorting algorithms", "Algorithm comparison", "Computational efficiency"]
      },
      {
        title: "Biological Computing Applications",
        topics: ["Sequence searching", "Pattern matching", "Biological data organisation", "Large dataset processing", "Algorithm selection"]
      }
    ],
    ["Cormen et al. Introduction to Algorithms", "Downey. Think Python", "Jones and Pevzner. An Introduction to Bioinformatics Algorithms"]
  ),

  createCourse(
    "BIC 206",
    "Sequence Analysis and Introduction to Biological Data Mining",
    "200L",
    3,
    "Introduction to computational analysis of DNA, RNA and protein sequences, including biological pattern discovery and data mining.",
    [
      "Explain the principles of biological sequence analysis.",
      "Perform basic nucleotide and protein sequence comparisons.",
      "Describe sequence alignment methods.",
      "Interpret simple biological data mining results."
    ],
    [
      {
        title: "Biological Sequence Representation",
        topics: ["Nucleotide sequences", "Protein sequences", "FASTA format", "Sequence quality", "Sequence composition"]
      },
      {
        title: "Sequence Alignment Foundations",
        topics: ["Pairwise alignment", "Global alignment", "Local alignment", "Scoring matrices", "Alignment gaps"]
      },
      {
        title: "Sequence Similarity Searching",
        topics: ["Sequence similarity", "BLAST principles", "Database searching", "E-values", "Biological interpretation"]
      },
      {
        title: "Introduction to Biological Data Mining",
        topics: ["Data mining concepts", "Pattern discovery", "Sequence motifs", "Data classification", "Biological interpretation of results"]
      }
    ],
    ["Mount. Bioinformatics: Sequence and Genome Analysis", "Jones and Pevzner. An Introduction to Bioinformatics Algorithms", "NCBI BLAST documentation"]
  ),
  createCourse(
    "BIC 301",
    "Advanced Biological Sequence Analysis",
    "300L",
    3,
    "Advanced computational methods for analysing DNA, RNA and protein sequences, identifying biological patterns and interpreting sequence relationships.",
    [
      "Apply advanced pairwise and multiple sequence alignment methods.",
      "Interpret sequence similarity and evolutionary relationships.",
      "Analyse conserved biological motifs and domains.",
      "Evaluate sequence analysis algorithms."
    ],
    [
      {
        title: "Advanced Sequence Alignment",
        topics: ["Needleman-Wunsch algorithm", "Smith-Waterman algorithm", "Affine gap penalties", "Substitution matrices", "Alignment optimisation"]
      },
      {
        title: "Multiple Sequence Alignment",
        topics: ["Progressive alignment", "Iterative alignment", "Clustal Omega", "MAFFT", "Alignment quality assessment"]
      },
      {
        title: "Sequence Motifs and Domains",
        topics: ["Conserved motifs", "Protein domains", "Profile hidden Markov models", "PROSITE", "Pfam analysis"]
      },
      {
        title: "Sequence Analysis Applications",
        topics: ["BLAST interpretation", "Orthologue identification", "Sequence annotation", "Functional prediction", "Comparative sequence analysis"]
      }
    ],
    ["Mount. Bioinformatics: Sequence and Genome Analysis", "Jones and Pevzner. An Introduction to Bioinformatics Algorithms", "NCBI and EMBL-EBI sequence analysis documentation"]
  ),

  createCourse(
    "BIC 302",
    "Database Management and SQL for Biological Data",
    "300L",
    3,
    "Database design, querying and management techniques for organising biological information and supporting computational research.",
    [
      "Explain relational database principles.",
      "Design basic databases for biological information.",
      "Write SQL queries to retrieve and analyse data.",
      "Evaluate database integrity and security."
    ],
    [
      {
        title: "Database Architecture",
        topics: ["Database management systems", "Relational databases", "Tables and relationships", "Primary and foreign keys", "Database normalisation"]
      },
      {
        title: "SQL Programming",
        topics: ["SELECT statements", "Filtering and sorting", "JOIN operations", "Aggregation functions", "Subqueries"]
      },
      {
        title: "Biological Database Design",
        topics: ["Gene records", "Protein records", "Sample metadata", "Experimental datasets", "Database schema development"]
      },
      {
        title: "Data Integrity and Management",
        topics: ["Constraints", "Transactions", "Indexing", "Data validation", "Database security and backup"]
      }
    ],
    ["Elmasri and Navathe. Fundamentals of Database Systems", "Silberschatz, Korth and Sudarshan. Database System Concepts", "Official PostgreSQL documentation"]
  ),

  createCourse(
    "BIC 303",
    "Genomics and Genome Sequencing Technologies",
    "300L",
    3,
    "Computational foundations of genome sequencing, assembly, annotation and comparative genomic analysis.",
    [
      "Compare major DNA sequencing technologies.",
      "Explain genome assembly strategies.",
      "Interpret genome annotation results.",
      "Evaluate genomic data quality."
    ],
    [
      {
        title: "Genome Sequencing Technologies",
        topics: ["Sanger sequencing", "Illumina sequencing", "Ion Torrent sequencing", "Long-read sequencing", "Oxford Nanopore and PacBio technologies"]
      },
      {
        title: "Sequence Data Processing",
        topics: ["FASTQ format", "Read quality assessment", "Quality trimming", "Adapter removal", "Contamination screening"]
      },
      {
        title: "Genome Assembly",
        topics: ["Reference-guided assembly", "De novo assembly", "Overlap-layout-consensus", "De Bruijn graphs", "Assembly quality assessment"]
      },
      {
        title: "Genome Annotation",
        topics: ["Gene prediction", "Functional annotation", "Genome browsers", "Reference genome comparison", "Genome annotation databases"]
      }
    ],
    ["Brown. Genomes", "Pevsner. Bioinformatics and Functional Genomics", "NCBI Genome and European Nucleotide Archive documentation"]
  ),

  createCourse(
    "BIC 304",
    "Protein Bioinformatics and Structural Biology",
    "300L",
    3,
    "Computational investigation of protein sequences, structures, folding, interactions and functional properties.",
    [
      "Explain relationships between protein sequence and structure.",
      "Analyse protein structural databases.",
      "Describe protein structure prediction approaches.",
      "Interpret protein interactions and functional predictions."
    ],
    [
      {
        title: "Protein Structure Foundations",
        topics: ["Amino acid properties", "Primary structure", "Secondary structure", "Tertiary structure", "Quaternary structure"]
      },
      {
        title: "Protein Structural Databases",
        topics: ["Protein Data Bank", "Structural file formats", "Protein visualisation", "Structural classification", "Structure quality assessment"]
      },
      {
        title: "Protein Structure Prediction",
        topics: ["Homology modelling", "Threading", "Ab initio prediction", "Deep-learning approaches", "Structure validation"]
      },
      {
        title: "Protein Function and Interactions",
        topics: ["Protein domains", "Active sites", "Protein-protein interactions", "Molecular docking principles", "Functional annotation"]
      }
    ],
    ["Branden and Tooze. Introduction to Protein Structure", "Lesk. Introduction to Protein Science", "Pevsner. Bioinformatics and Functional Genomics"]
  ),

  createCourse(
    "BIC 305",
    "R Programming and Statistical Computing for Life Sciences",
    "300L",
    3,
    "Application of R programming, statistical computing and visualisation techniques to biological and biomedical datasets.",
    [
      "Develop R scripts for biological data analysis.",
      "Apply statistical methods using computational tools.",
      "Visualise and interpret biological datasets.",
      "Produce reproducible statistical analyses."
    ],
    [
      {
        title: "R Programming Foundations",
        topics: ["R environment", "Vectors and matrices", "Lists and data frames", "Functions", "Packages and libraries"]
      },
      {
        title: "Biological Data Management",
        topics: ["Importing datasets", "Data cleaning", "Missing values", "Data transformation", "Tidy data principles"]
      },
      {
        title: "Statistical Computing",
        topics: ["Hypothesis testing", "Regression analysis", "Analysis of variance", "Statistical distributions", "Multiple testing"]
      },
      {
        title: "Data Visualisation and Reproducibility",
        topics: ["Graphical exploration", "ggplot2", "Scientific plotting", "R Markdown", "Reproducible research workflows"]
      }
    ],
    ["Wickham and Grolemund. R for Data Science", "Dalgaard. Introductory Statistics with R", "Official R and Bioconductor documentation"]
  ),

  createCourse(
    "BIC 306",
    "Phylogenetics, Evolutionary Bioinformatics and Population Genetics",
    "300L",
    3,
    "Computational methods for reconstructing evolutionary relationships, analysing genetic diversity and investigating population-level variation.",
    [
      "Explain molecular evolutionary principles.",
      "Construct and interpret phylogenetic trees.",
      "Analyse genetic diversity and population structure.",
      "Evaluate evolutionary models and their limitations."
    ],
    [
      {
        title: "Molecular Evolution",
        topics: ["Molecular clocks", "Mutation and substitution", "Evolutionary rates", "Genetic drift", "Natural selection"]
      },
      {
        title: "Phylogenetic Reconstruction",
        topics: ["Distance-based methods", "Maximum parsimony", "Maximum likelihood", "Bayesian phylogenetics", "Tree interpretation"]
      },
      {
        title: "Population Genetics",
        topics: ["Allele frequencies", "Hardy-Weinberg equilibrium", "Genetic diversity", "Population differentiation", "Gene flow"]
      },
      {
        title: "Evolutionary Data Analysis",
        topics: ["Molecular phylogenetics software", "Sequence evolution models", "Phylogenetic uncertainty", "Population structure analysis", "Evolutionary interpretation"]
      }
    ],
    ["Felsenstein. Inferring Phylogenies", "Hartl and Clark. Principles of Population Genetics", "Nei and Kumar. Molecular Evolution and Phylogenetics"]
  ),
  createCourse(
    "BIC 401",
    "Transcriptomics, Proteomics and Metabolomics",
    "400L",
    3,
    "Computational analysis of gene expression, protein abundance and metabolic profiles using high-throughput biological technologies.",
    [
      "Explain major omics technologies and their data structures.",
      "Analyse transcriptomic and proteomic datasets.",
      "Interpret metabolomic profiles.",
      "Integrate multi-omics evidence to investigate biological systems."
    ],
    [
      {
        title: "Transcriptomics",
        topics: ["RNA sequencing workflows", "Read mapping", "Gene expression quantification", "Differential expression", "Functional enrichment"]
      },
      {
        title: "Proteomics",
        topics: ["Mass spectrometry principles", "Protein identification", "Quantitative proteomics", "Post-translational modifications", "Protein abundance analysis"]
      },
      {
        title: "Metabolomics",
        topics: ["Metabolic profiling", "Nuclear magnetic resonance", "Mass spectrometry", "Metabolite identification", "Metabolic pathway analysis"]
      },
      {
        title: "Multi-Omics Integration",
        topics: ["Data normalisation", "Data integration", "Pathway enrichment", "Biological network interpretation", "Multi-omics visualisation"]
      }
    ],
    ["Pevsner. Bioinformatics and Functional Genomics", "Lodish et al. Molecular Cell Biology", "Current Bioconductor and omics analysis documentation"]
  ),

  createCourse(
    "BIC 402",
    "Advanced Computational Genomics and Variant Analysis",
    "400L",
    3,
    "Advanced computational approaches for genome-wide analysis, variant detection, annotation and interpretation of genetic variation.",
    [
      "Design genomic data analysis workflows.",
      "Explain variant calling and filtering methods.",
      "Interpret the biological significance of genetic variants.",
      "Evaluate computational approaches to genome-wide studies."
    ],
    [
      {
        title: "Advanced Genomic Data Processing",
        topics: ["Sequence alignment workflows", "Reference genome selection", "SAM and BAM formats", "Read mapping quality", "Genomic data management"]
      },
      {
        title: "Variant Detection",
        topics: ["SNP calling", "Indel detection", "Structural variant detection", "Variant filtering", "Variant quality assessment"]
      },
      {
        title: "Variant Annotation and Interpretation",
        topics: ["Functional annotation", "Variant effect prediction", "Population frequency databases", "Clinical variant interpretation", "Uncertainty in variant classification"]
      },
      {
        title: "Genome-Wide Association Studies",
        topics: ["GWAS principles", "Linkage disequilibrium", "Population stratification", "Association testing", "Genotype-phenotype relationships"]
      }
    ],
    ["Pevsner. Bioinformatics and Functional Genomics", "Strachan and Read. Human Molecular Genetics", "GATK and Ensembl Variant Effect Predictor documentation"]
  ),

  createCourse(
    "BIC 403",
    "Systems Biology and Biological Network Analysis",
    "400L",
    3,
    "Computational investigation of biological systems through network modelling, pathway analysis and integration of molecular interactions.",
    [
      "Explain systems biology concepts and applications.",
      "Construct and analyse biological networks.",
      "Interpret molecular pathways and regulatory systems.",
      "Evaluate mathematical models of biological processes."
    ],
    [
      {
        title: "Systems Biology Foundations",
        topics: ["Systems-level thinking", "Biological complexity", "Network organisation", "Emergent properties", "Systems biology workflows"]
      },
      {
        title: "Biological Network Analysis",
        topics: ["Protein interaction networks", "Gene regulatory networks", "Metabolic networks", "Network centrality", "Community detection"]
      },
      {
        title: "Pathway and Interaction Analysis",
        topics: ["Signal transduction pathways", "Metabolic pathway reconstruction", "Pathway enrichment", "Molecular interaction databases", "Network visualisation"]
      },
      {
        title: "Mathematical Modelling",
        topics: ["Ordinary differential equations", "Steady-state analysis", "Dynamic systems", "Parameter estimation", "Model validation"]
      }
    ],
    ["Alon. An Introduction to Systems Biology", "Klipp et al. Systems Biology: A Textbook", "Barabási. Network Science"]
  ),

  createCourse(
    "BIC 404",
    "Machine Learning and Artificial Intelligence in Biology",
    "400L",
    3,
    "Application of machine learning and artificial intelligence methods to biological prediction, classification, pattern recognition and biomedical research.",
    [
      "Explain fundamental machine learning concepts.",
      "Develop basic predictive models using biological datasets.",
      "Evaluate model performance and generalisation.",
      "Discuss ethical and scientific limitations of AI in biology."
    ],
    [
      {
        title: "Machine Learning Foundations",
        topics: ["Supervised learning", "Unsupervised learning", "Training and test datasets", "Feature engineering", "Model evaluation"]
      },
      {
        title: "Machine Learning Algorithms",
        topics: ["Linear regression", "Decision trees", "Random forests", "Support vector machines", "Clustering algorithms"]
      },
      {
        title: "Deep Learning and Biological Applications",
        topics: ["Neural networks", "Convolutional neural networks", "Sequence models", "Protein prediction", "Biological image analysis"]
      },
      {
        title: "Responsible AI in Biological Research",
        topics: ["Overfitting", "Data leakage", "Model interpretability", "Bias in biological datasets", "Reproducibility and ethical AI"]
      }
    ],
    ["Bishop. Pattern Recognition and Machine Learning", "Goodfellow, Bengio and Courville. Deep Learning", "Hastie, Tibshirani and Friedman. The Elements of Statistical Learning"]
  ),

  createCourse(
    "BIC 405",
    "High-Performance Computing and Biological Data Science",
    "400L",
    3,
    "Computational infrastructure and scalable analytical approaches for processing large biological datasets and complex scientific problems.",
    [
      "Explain high-performance computing architecture.",
      "Develop computational workflows for biological datasets.",
      "Apply parallel and distributed computing concepts.",
      "Evaluate computational efficiency and reproducibility."
    ],
    [
      {
        title: "High-Performance Computing Foundations",
        topics: ["Computer clusters", "Multicore processors", "GPU computing", "Cloud computing", "Computational resource management"]
      },
      {
        title: "Linux and Scientific Computing",
        topics: ["Linux command line", "Shell scripting", "File permissions", "Process management", "Scientific software environments"]
      },
      {
        title: "Scalable Biological Workflows",
        topics: ["Workflow automation", "Parallel processing", "Distributed analysis", "Containers", "Workflow management systems"]
      },
      {
        title: "Computational Reproducibility",
        topics: ["Version control", "Computational documentation", "Resource monitoring", "Workflow validation", "Data security and backup"]
      }
    ],
    ["Grama, Gupta, Karypis and Kumar. Introduction to Parallel Computing", "VanderPlas. Python Data Science Handbook", "Official Linux, Docker and Nextflow documentation"]
  ),

  createCourse(
    "BIC 406",
    "Computational Biology Research Project and Advanced Bioinformatics Practicals",
    "400L",
    6,
    "Independent computational research integrating biological databases, programming, statistical analysis and scientific interpretation.",
    [
      "Formulate a computational biology research question.",
      "Develop a reproducible bioinformatics workflow.",
      "Analyse biological datasets using appropriate computational methods.",
      "Interpret and communicate research findings.",
      "Demonstrate responsible data management and research integrity."
    ],
    [
      {
        title: "Research Design",
        topics: ["Research problem identification", "Literature review", "Research hypotheses", "Computational study design", "Method selection"]
      },
      {
        title: "Bioinformatics Practical Investigation",
        topics: ["Database retrieval", "Sequence analysis", "Genomic data processing", "Statistical analysis", "Computational modelling"]
      },
      {
        title: "Data Analysis and Validation",
        topics: ["Data cleaning", "Quality control", "Statistical interpretation", "Workflow validation", "Reproducibility"]
      },
      {
        title: "Scientific Reporting",
        topics: ["Research report writing", "Visualisation of findings", "Scientific referencing", "Research presentation", "Project defence"]
      }
    ],
    ["Pevsner. Bioinformatics and Functional Genomics", "Day and Gastel. How to Write and Publish a Scientific Paper", "Relevant primary computational biology research articles"]
  ),
  createCourse(
    "BIC 501",
    "Advanced Genomics and Functional Genome Analysis",
    "500L-600L",
    3,
    "Advanced computational investigation of genome architecture, functional elements, genetic variation and genome-wide biological processes.",
    [
      "Design advanced genome analysis workflows.",
      "Evaluate genome annotation and functional prediction methods.",
      "Interpret complex genomic variation.",
      "Integrate genomic evidence with biological knowledge."
    ],
    [
      {
        title: "Advanced Genome Analysis",
        topics: ["Comparative genomics", "Genome evolution", "Pangenome analysis", "Genome annotation pipelines", "Reference genome limitations"]
      },
      {
        title: "Functional Genome Analysis",
        topics: ["Regulatory genomics", "Chromatin accessibility", "Epigenomics", "Non-coding RNA analysis", "Functional element prediction"]
      },
      {
        title: "Advanced Variant Interpretation",
        topics: ["Rare variant analysis", "Structural variation", "Variant prioritisation", "Population databases", "Genotype-phenotype association"]
      },
      {
        title: "Integrative Genomics",
        topics: ["Genome-wide evidence integration", "Functional enrichment", "Comparative functional analysis", "Genomic data visualisation", "Critical interpretation of genomic findings"]
      }
    ],
    ["Pevsner. Bioinformatics and Functional Genomics", "Brown. Genomes", "Recent advanced genomics research literature"]
  ),

  createCourse(
    "BIC 502",
    "Advanced Transcriptomics, Proteomics and Multi-Omics Integration",
    "500L-600L",
    3,
    "Advanced statistical and computational methods for integrating large-scale molecular datasets to investigate biological systems.",
    [
      "Develop advanced omics analysis strategies.",
      "Evaluate statistical approaches to multi-omics integration.",
      "Interpret complex molecular interaction patterns.",
      "Critically assess biological conclusions from integrated datasets."
    ],
    [
      {
        title: "Advanced Transcriptomic Analysis",
        topics: ["Single-cell RNA sequencing", "Spatial transcriptomics", "Differential expression models", "Transcript isoform analysis", "Cell-type identification"]
      },
      {
        title: "Advanced Proteomic and Metabolomic Analysis",
        topics: ["Quantitative proteomics", "Phosphoproteomics", "Metabolite identification", "Mass spectrometry data processing", "Molecular feature annotation"]
      },
      {
        title: "Multi-Omics Integration",
        topics: ["Data harmonisation", "Joint dimensionality reduction", "Cross-omics correlation", "Latent variable models", "Integrated pathway analysis"]
      },
      {
        title: "Biological Interpretation",
        topics: ["Molecular signatures", "Biomarker discovery", "Network integration", "Biological validation", "Limitations of multi-omics inference"]
      }
    ],
    ["Pevsner. Bioinformatics and Functional Genomics", "Selected current single-cell and multi-omics research literature", "Official Bioconductor documentation"]
  ),

  createCourse(
    "BIC 503",
    "Advanced Structural Bioinformatics and Computational Drug Discovery",
    "500L-600L",
    3,
    "Advanced computational investigation of biological macromolecular structures, molecular interactions and computer-assisted drug discovery.",
    [
      "Evaluate advanced protein structure prediction methods.",
      "Analyse molecular interactions computationally.",
      "Explain molecular docking and virtual screening.",
      "Critically assess computational drug discovery evidence."
    ],
    [
      {
        title: "Advanced Structural Bioinformatics",
        topics: ["Protein structure prediction", "Structure refinement", "Protein conformational dynamics", "Structural comparison", "Structure validation"]
      },
      {
        title: "Molecular Interaction Analysis",
        topics: ["Protein-ligand interactions", "Protein-protein interactions", "Binding sites", "Molecular recognition", "Interaction energy concepts"]
      },
      {
        title: "Computational Drug Discovery",
        topics: ["Molecular docking", "Virtual screening", "Pharmacophore modelling", "Molecular dynamics", "Structure-based drug design"]
      },
      {
        title: "Drug Discovery Evaluation",
        topics: ["Binding affinity estimation", "ADMET prediction", "Model validation", "Experimental confirmation", "Limitations of computational predictions"]
      }
    ],
    ["Leach. Molecular Modelling: Principles and Applications", "Jensen. Introduction to Computational Chemistry", "Relevant structural bioinformatics and computational drug discovery research"]
  ),

  createCourse(
    "BIC 504",
    "Advanced Systems Biology and Computational Modelling",
    "500L-600L",
    3,
    "Advanced mathematical, computational and network-based approaches for modelling biological processes and predicting system behaviour.",
    [
      "Construct mathematical models of biological systems.",
      "Evaluate advanced biological network analysis methods.",
      "Apply computational approaches to dynamic biological processes.",
      "Critically interpret model predictions and uncertainty."
    ],
    [
      {
        title: "Advanced Biological Modelling",
        topics: ["Nonlinear dynamic systems", "Differential equation models", "Stochastic modelling", "Parameter estimation", "Model identifiability"]
      },
      {
        title: "Network Systems Biology",
        topics: ["Complex biological networks", "Network reconstruction", "Causal network inference", "Network robustness", "Network perturbation analysis"]
      },
      {
        title: "Metabolic and Regulatory Modelling",
        topics: ["Constraint-based modelling", "Flux balance analysis", "Gene regulatory models", "Metabolic control analysis", "Pathway optimisation"]
      },
      {
        title: "Predictive Systems Biology",
        topics: ["Model simulation", "Sensitivity analysis", "Uncertainty quantification", "Experimental model validation", "Systems-level prediction"]
      }
    ],
    ["Alon. An Introduction to Systems Biology", "Klipp et al. Systems Biology: A Textbook", "Recent systems biology and computational modelling research"]
  ),

  createCourse(
    "BIC 505",
    "Advanced Artificial Intelligence and Machine Learning for Biological Discovery",
    "500L-600L",
    3,
    "Advanced machine learning, deep learning and artificial intelligence approaches for biological discovery, predictive modelling and scientific interpretation.",
    [
      "Develop advanced machine learning strategies for biological datasets.",
      "Evaluate deep learning models for biological prediction.",
      "Integrate heterogeneous biological information.",
      "Assess interpretability, bias and reliability of AI models."
    ],
    [
      {
        title: "Advanced Machine Learning",
        topics: ["Ensemble learning", "Kernel methods", "Bayesian learning", "Representation learning", "Model optimisation"]
      },
      {
        title: "Deep Learning for Biology",
        topics: ["Convolutional neural networks", "Recurrent neural networks", "Transformers", "Graph neural networks", "Biological sequence modelling"]
      },
      {
        title: "AI Applications in Biological Research",
        topics: ["Protein structure and function prediction", "Genomic classification", "Medical image analysis", "Drug response prediction", "Biological knowledge discovery"]
      },
      {
        title: "Reliable and Responsible AI",
        topics: ["Explainable AI", "Model uncertainty", "Dataset bias", "External validation", "Reproducible AI research"]
      }
    ],
    ["Goodfellow, Bengio and Courville. Deep Learning", "Bishop. Pattern Recognition and Machine Learning", "Recent AI and computational biology research literature"]
  ),

  createCourse(
    "BIC 506",
    "Master's Research Project in Bioinformatics and Computational Biology",
    "500L-600L",
    6,
    "Independent postgraduate research involving original computational investigation, advanced data analysis and critical evaluation of biological evidence.",
    [
      "Develop an original computational biology research proposal.",
      "Critically analyse relevant scientific literature.",
      "Design and implement reproducible computational workflows.",
      "Interpret complex biological datasets.",
      "Defend research conclusions using appropriate scientific evidence."
    ],
    [
      {
        title: "Advanced Research Design",
        topics: ["Research gap identification", "Research questions", "Hypothesis development", "Computational study design", "Methodological justification"]
      },
      {
        title: "Critical Literature and Data Evaluation",
        topics: ["Systematic literature searching", "Critical appraisal", "Dataset selection", "Data provenance", "Evidence synthesis"]
      },
      {
        title: "Computational Research Execution",
        topics: ["Workflow development", "Advanced programming", "Statistical analysis", "Computational validation", "Reproducibility"]
      },
      {
        title: "Dissertation and Research Defence",
        topics: ["Scientific writing", "Data visualisation", "Research interpretation", "Scholarly publication", "Oral defence"]
      }
    ],
    ["Creswell and Creswell. Research Design", "Day and Gastel. How to Write and Publish a Scientific Paper", "Relevant advanced bioinformatics research literature"]
  ),
  createCourse(
    "BIC 601",
    "Frontiers in Computational Genomics and Genome Science",
    "PHD",
    4,
    "Doctoral-level investigation of emerging computational genome science, advanced genomic technologies and original methods for understanding genome function and evolution.",
    [
      "Critically evaluate frontier developments in computational genomics.",
      "Develop original approaches to complex genomic problems.",
      "Integrate diverse genomic evidence.",
      "Defend novel scientific interpretations using rigorous computational evidence."
    ],
    [
      {
        title: "Frontiers in Genome Science",
        topics: ["Pangenomics", "Single-cell genomics", "Spatial genomics", "Long-read genome analysis", "Advanced genome architecture"]
      },
      {
        title: "Advanced Functional Genomics",
        topics: ["Regulatory genome reconstruction", "Chromatin interaction analysis", "Epigenomic integration", "Functional variant interpretation", "Genome-wide perturbation studies"]
      },
      {
        title: "Novel Computational Methods",
        topics: ["New genomic algorithms", "Advanced statistical genomics", "Scalable genome analysis", "Uncertainty modelling", "Method benchmarking"]
      },
      {
        title: "Original Doctoral Research",
        topics: ["Research novelty", "Critical literature synthesis", "Method development", "Independent validation", "Scientific argumentation"]
      }
    ],
    ["Recent high-impact genomics and computational biology research papers", "Pevsner. Bioinformatics and Functional Genomics", "Relevant advanced genome science monographs"]
  ),

  createCourse(
    "BIC 602",
    "Doctoral Multi-Omics, Single-Cell and Spatial Computational Biology",
    "PHD",
    4,
    "Doctoral research into advanced molecular data integration, cellular heterogeneity, spatial biological organisation and computational interpretation of complex biological systems.",
    [
      "Develop original approaches to multi-omics integration.",
      "Analyse single-cell and spatial biological datasets.",
      "Critically evaluate advanced statistical and computational methods.",
      "Connect computational discoveries with experimental evidence."
    ],
    [
      {
        title: "Advanced Single-Cell Analysis",
        topics: ["Single-cell transcriptomics", "Cell trajectory inference", "Cell-state transitions", "Cell-cell communication", "Single-cell multi-omics"]
      },
      {
        title: "Spatial Computational Biology",
        topics: ["Spatial transcriptomics", "Tissue architecture analysis", "Spatial cell interactions", "Spatial molecular mapping", "Spatial data integration"]
      },
      {
        title: "Advanced Multi-Omics Modelling",
        topics: ["Cross-platform integration", "Latent factor models", "Multi-omics networks", "Causal inference", "Data uncertainty"]
      },
      {
        title: "Doctoral Research Development",
        topics: ["Original analytical methods", "Research validation", "Critical interpretation", "Reproducible pipelines", "Scientific dissemination"]
      }
    ],
    ["Recent single-cell and spatial omics research literature", "Selected advanced computational biology monographs", "Official Bioconductor and relevant omics software documentation"]
  ),

  createCourse(
    "BIC 603",
    "Doctoral Structural Bioinformatics and Molecular Simulation",
    "PHD",
    4,
    "Advanced doctoral investigation of biomolecular structure, molecular dynamics, computational interaction analysis and original structural bioinformatics methods.",
    [
      "Develop advanced structural computational research strategies.",
      "Evaluate molecular simulation methodologies.",
      "Interpret complex biomolecular interactions.",
      "Establish original computational approaches to structural biology questions."
    ],
    [
      {
        title: "Advanced Structural Biology",
        topics: ["Protein conformational landscapes", "Macromolecular complexes", "Structural ensembles", "Cryo-electron microscopy data analysis", "Structural uncertainty"]
      },
      {
        title: "Molecular Simulation",
        topics: ["Molecular dynamics theory", "Force fields", "Sampling methods", "Free-energy calculations", "Simulation validation"]
      },
      {
        title: "Advanced Interaction Modelling",
        topics: ["Protein-protein docking", "Protein-ligand modelling", "Molecular recognition", "Allosteric interactions", "Binding energy analysis"]
      },
      {
        title: "Original Structural Research",
        topics: ["Novel computational methods", "Model benchmarking", "Experimental comparison", "Reproducibility", "Scientific interpretation"]
      }
    ],
    ["Leach. Molecular Modelling: Principles and Applications", "Relevant molecular simulation and structural biology research literature", "Selected advanced computational chemistry references"]
  ),

  createCourse(
    "BIC 604",
    "Doctoral Systems Biology, Network Science and Predictive Modelling",
    "PHD",
    4,
    "Original doctoral research into complex biological systems, network organisation, causal relationships and predictive mathematical models.",
    [
      "Develop original mathematical and computational models.",
      "Infer and analyse complex biological networks.",
      "Evaluate causal and predictive modelling strategies.",
      "Critically establish the biological significance of model predictions."
    ],
    [
      {
        title: "Frontiers in Systems Biology",
        topics: ["Multiscale biological modelling", "Cellular systems dynamics", "Stochastic biological networks", "Multicellular systems", "Emergent biological behaviour"]
      },
      {
        title: "Advanced Network Science",
        topics: ["Causal network inference", "Dynamic networks", "Network controllability", "Network resilience", "Multilayer biological networks"]
      },
      {
        title: "Predictive Biological Modelling",
        topics: ["Mechanistic models", "Data-driven models", "Hybrid modelling", "Parameter uncertainty", "Predictive validation"]
      },
      {
        title: "Doctoral Research and Innovation",
        topics: ["Novel model development", "Research originality", "Experimental collaboration", "Critical model evaluation", "Scientific publication"]
      }
    ],
    ["Alon. An Introduction to Systems Biology", "Barabási. Network Science", "Recent systems biology and mathematical modelling research"]
  ),

  createCourse(
    "BIC 605",
    "Doctoral Artificial Intelligence and Emerging Computational Biology",
    "PHD",
    4,
    "Doctoral investigation of advanced artificial intelligence, foundation models, scientific machine learning and emerging computational approaches to biological discovery.",
    [
      "Critically evaluate frontier AI methods for biological research.",
      "Develop original computational learning approaches.",
      "Investigate reliability and interpretability of biological AI systems.",
      "Establish reproducible and scientifically defensible AI research."
    ],
    [
      {
        title: "Frontier AI for Biology",
        topics: ["Biological foundation models", "Protein language models", "Genomic foundation models", "Multimodal biological AI", "Scientific AI agents"]
      },
      {
        title: "Advanced Learning Architectures",
        topics: ["Graph neural networks", "Transformer architectures", "Self-supervised learning", "Generative modelling", "Scientific representation learning"]
      },
      {
        title: "Emerging Research Applications",
        topics: ["AI-assisted biological discovery", "Protein engineering", "Drug discovery modelling", "Predictive disease biology", "Automated scientific workflows"]
      },
      {
        title: "AI Research Integrity",
        topics: ["Model hallucination and error", "Data leakage", "Interpretability", "Algorithmic bias", "Independent validation and reproducibility"]
      }
    ],
    ["Goodfellow, Bengio and Courville. Deep Learning", "Recent foundation model and AI-biology research literature", "Selected advanced machine learning references"]
  ),

  createCourse(
    "BIC 606",
    "PhD Dissertation, Original Computational Research and Scientific Innovation",
    "PHD",
    12,
    "Independent doctoral research producing an original contribution to computational biology through advanced algorithms, rigorous analysis, scientific argumentation and scholarly dissemination.",
    [
      "Identify a significant unresolved problem in computational biology.",
      "Develop an original computational or analytical contribution.",
      "Demonstrate mastery of advanced research methodology.",
      "Produce a rigorous doctoral dissertation.",
      "Defend research findings through scholarly publication and oral examination."
    ],
    [
      {
        title: "Original Research Development",
        topics: ["Research originality", "Knowledge gap identification", "Novel research questions", "Research hypotheses", "Independent research planning"]
      },
      {
        title: "Advanced Computational Methodology",
        topics: ["Algorithm development", "Advanced statistical methods", "Computational modelling", "Experimental and computational integration", "Method validation"]
      },
      {
        title: "Critical Scientific Scholarship",
        topics: ["Advanced literature synthesis", "Critical evidence evaluation", "Scientific controversy", "Research limitations", "Original scientific argumentation"]
      },
      {
        title: "Dissertation and Scholarly Defence",
        topics: ["Doctoral thesis development", "Research chapter preparation", "Scientific publication", "Conference presentation", "Viva voce examination"]
      },
      {
        title: "Research Ethics and Reproducibility",
        topics: ["Research integrity", "Data stewardship", "Open science", "Computational reproducibility", "Responsible AI and biological data use"]
      }
    ],
    ["Creswell and Creswell. Research Design", "Day and Gastel. How to Write and Publish a Scientific Paper", "Relevant doctoral research literature and institutional thesis regulations"]
  ),
];

export default bioinformaticsCourses;