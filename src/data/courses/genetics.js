import { COURSE_REQUIREMENTS } from "../curriculumStructure.js";

const createCourse = (code, title, academicLevel, creditUnits, description, learningOutcomes, modules, references) => ({
  id: `gen-${code.toLowerCase().replace(/\s+/g, "-")}`,
  code,
  title,
  discipline: "Genetics and Genomics",
  disciplineId: "genetics-genomics",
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

export const geneticsCourses = [
  createCourse(
    "GEN 101",
    "Introduction to Genetics",
    "100L", 3,
    "An introduction to heredity, variation, genes, chromosomes and the fundamental principles governing the transmission of biological characteristics across generations.",
    [
      "Define genetics and explain its major branches.",
      "Describe the relationship between genes, chromosomes and inheritance.",
      "Explain basic patterns of inheritance.",
      "Differentiate genotype and phenotype.",
      "Describe sources of genetic variation.",
      "Explain the importance of genetics in biological sciences."
    ],
    [
      { title: "Foundations of Genetics", topics: ["Definition and scope of genetics", "Historical development of genetics", "Branches of genetics", "Importance of heredity", "Genetics and other biological sciences", "Applications of genetic knowledge"] },
      { title: "Basic Genetic Organisation", topics: ["DNA as hereditary material", "Genes and alleles", "Chromosomes", "Genomes", "Locus and gene position", "Relationship between genotype and phenotype"] },
      { title: "Principles of Inheritance", topics: ["Mendelian inheritance", "Dominant and recessive alleles", "Segregation principle", "Independent assortment", "Monohybrid crosses", "Dihybrid crosses"] },
      { title: "Patterns of Genetic Inheritance", topics: ["Complete dominance", "Incomplete dominance", "Codominance", "Multiple alleles", "Sex-linked inheritance", "Pedigree introduction"] },
      { title: "Genetic Variation", topics: ["Mutation", "Recombination", "Independent assortment", "Gene flow", "Environmental influences", "Genetic diversity"] },
      { title: "Introduction to Genetic Investigation", topics: ["Basic genetic crosses", "Punnett squares", "Pedigree interpretation", "Probability in inheritance", "Simple genetic data analysis", "Ethical considerations"] }
    ],
    ["Griffiths et al. — An Introduction to Genetic Analysis", "Pierce — Genetics: A Conceptual Approach", "Snustad and Simmons — Principles of Genetics"]
  ),

  createCourse(
    "GEN 102",
    "Cellular and Molecular Foundations of Heredity",
    "100L", 3,
    "An introduction to the cellular and molecular structures responsible for genetic inheritance, including DNA, RNA, chromosomes, cell division and the molecular basis of heredity.",
    [
      "Describe the molecular structure of DNA and RNA.",
      "Explain chromosome organisation.",
      "Differentiate mitosis and meiosis.",
      "Explain DNA replication at an introductory level.",
      "Describe how genetic material is transmitted during cell division.",
      "Relate cellular organisation to inheritance."
    ],
    [
      { title: "Molecular Basis of Heredity", topics: ["Nucleic acids", "Nucleotide structure", "DNA double helix", "RNA structure", "Base pairing", "DNA stability"] },
      { title: "Chromosome Organisation", topics: ["Chromosome structure", "Chromatin", "Histones", "Euchromatin and heterochromatin", "Centromeres and telomeres", "Chromosome number and morphology"] },
      { title: "Cell Cycle and Genetic Continuity", topics: ["Cell cycle phases", "Interphase", "Cell cycle checkpoints", "Mitosis", "Cytokinesis", "Genetic continuity"] },
      { title: "Meiosis and Inheritance", topics: ["Meiotic divisions", "Homologous chromosome pairing", "Crossing over", "Independent chromosome assortment", "Gamete formation", "Genetic consequences of meiosis"] },
      { title: "Introduction to DNA Replication", topics: ["Semiconservative replication", "Replication origins", "DNA polymerases", "Leading and lagging strands", "Replication accuracy", "Introduction to DNA repair"] },
      { title: "Practical Cellular Genetics", topics: ["Microscopic chromosome observation", "Mitosis identification", "Meiosis identification", "Basic chromosome preparation", "Cell division experiments", "Laboratory safety"] }
    ],
    ["Alberts et al. — Molecular Biology of the Cell", "Watson et al. — Molecular Biology of the Gene", "Pierce — Genetics: A Conceptual Approach"]
  ),

  createCourse(
    "GEN 103",
    "Mendelian Genetics and Principles of Inheritance",
    "100L", 3,
    "A foundational study of Mendelian inheritance, genetic crosses, segregation, independent assortment, probability and the interpretation of inherited characteristics in organisms.",
    [
      "Explain Mendel's experiments and conclusions.",
      "Apply the laws of segregation and independent assortment.",
      "Construct and interpret genetic crosses.",
      "Calculate expected genotypic and phenotypic ratios.",
      "Interpret simple pedigrees.",
      "Explain deviations from simple Mendelian inheritance."
    ],
    [
      { title: "Historical Foundations of Mendelian Genetics", topics: ["Gregor Mendel's experiments", "Experimental organisms", "Pure-breeding lines", "Monohybrid crosses", "Dominance relationships", "Mendelian conclusions"] },
      { title: "Law of Segregation", topics: ["Allele separation", "Gamete formation", "Fertilisation and genotype", "Homozygosity", "Heterozygosity", "Monohybrid inheritance ratios"] },
      { title: "Law of Independent Assortment", topics: ["Dihybrid crosses", "Independent chromosome behaviour", "Gamete combinations", "Phenotypic ratios", "Genotypic ratios", "Limitations of independent assortment"] },
      { title: "Genetic Probability", topics: ["Probability principles", "Product rule", "Sum rule", "Branching diagrams", "Binomial applications", "Expected and observed ratios"] },
      { title: "Pedigree Analysis", topics: ["Pedigree symbols", "Autosomal dominant inheritance", "Autosomal recessive inheritance", "Sex-linked inheritance", "Carrier identification", "Pedigree interpretation"] },
      { title: "Genetic Crosses and Practical Applications", topics: ["Punnett square construction", "Test crosses", "Backcrosses", "Chi-square introduction", "Genetic data interpretation", "Inheritance problem solving"] }
    ],
    ["Griffiths et al. — An Introduction to Genetic Analysis", "Pierce — Genetics: A Conceptual Approach", "Klug et al. — Concepts of Genetics"]
  ),

  createCourse(
    "GEN 104",
    "Introduction to Chromosomes and Cytogenetics",
    "100L", 3,
    "An introduction to chromosome structure, number, behaviour and variation, including the cytological basis of inheritance and the relationship between chromosome abnormalities and biological characteristics.",
    [
      "Describe chromosome structure and organisation.",
      "Differentiate major chromosome types.",
      "Explain chromosome behaviour during cell division.",
      "Identify numerical and structural chromosome abnormalities.",
      "Explain the relationship between chromosomes and inheritance.",
      "Describe basic cytogenetic investigation methods."
    ],
    [
      { title: "Chromosome Structure and Classification", topics: ["Chromosome morphology", "Metacentric chromosomes", "Submetacentric chromosomes", "Acrocentric chromosomes", "Chromosome arms", "Karyotype organisation"] },
      { title: "Chromosome Behaviour", topics: ["Chromosome replication", "Chromosome condensation", "Homologous pairing", "Chromosome segregation", "Crossing over", "Chromosome transmission"] },
      { title: "Chromosomal Variation", topics: ["Chromosome number variation", "Polyploidy", "Aneuploidy", "Structural rearrangements", "Deletions and duplications", "Inversions and translocations"] },
      { title: "Cytogenetics and Inheritance", topics: ["Cytological basis of inheritance", "Sex chromosomes", "Sex determination", "Linkage to chromosomes", "Chromosomal inheritance patterns", "Chromosome-associated traits"] },
      { title: "Human Chromosome Abnormalities", topics: ["Numerical chromosome abnormalities", "Structural chromosome abnormalities", "Common chromosomal syndromes", "Mosaicism", "Nondisjunction", "Genetic counselling introduction"] },
      { title: "Introduction to Cytogenetic Techniques", topics: ["Chromosome preparation", "Karyotyping", "Chromosome staining", "Banding techniques", "Microscopic analysis", "Laboratory safety and ethics"] }
    ],
    ["Gardner and Sutherland — Chromosome Abnormalities and Genetic Counseling", "Pierce — Genetics: A Conceptual Approach", "Strachan and Read — Human Molecular Genetics"]
  ),

  createCourse(
    "GEN 105",
    "Introduction to Population Genetics and Evolution",
    "100L", 3,
    "An introduction to genetic variation within populations, allele frequencies, evolutionary forces and the relationship between heredity, natural selection and biological evolution.",
    [
      "Define population genetics.",
      "Explain allele and genotype frequencies.",
      "Describe the Hardy-Weinberg principle.",
      "Identify major evolutionary forces.",
      "Explain how genetic variation influences evolution.",
      "Interpret simple population genetic examples."
    ],
    [
      { title: "Foundations of Population Genetics", topics: ["Definition of a population", "Gene pools", "Allele frequencies", "Genotype frequencies", "Genetic variation", "Population genetic organisation"] },
      { title: "Hardy-Weinberg Principle", topics: ["Hardy-Weinberg equilibrium", "Assumptions of equilibrium", "Allele frequency calculations", "Genotype frequency calculations", "Expected population proportions", "Applications and limitations"] },
      { title: "Forces of Evolutionary Change", topics: ["Natural selection", "Mutation", "Genetic drift", "Gene flow", "Non-random mating", "Population subdivision"] },
      { title: "Genetic Variation and Adaptation", topics: ["Sources of genetic diversity", "Inherited variation", "Adaptation", "Fitness", "Selection pressure", "Evolutionary change"] },
      { title: "Population Structure", topics: ["Population size", "Effective population size introduction", "Migration", "Founder effect", "Population bottlenecks", "Genetic isolation"] },
      { title: "Basic Population Genetic Analysis", topics: ["Allele frequency estimation", "Genotype frequency estimation", "Hardy-Weinberg calculations", "Simple selection examples", "Population comparison", "Interpretation of genetic data"] }
    ],
    ["Hartl and Clark — Principles of Population Genetics", "Futuyma and Kirkpatrick — Evolution", "Pierce — Genetics: A Conceptual Approach"]
  ),

  createCourse(
    "GEN 106",
    "Introduction to Genetic Variation, Mutation and DNA Technology",
    "100L", 3,
    "An introduction to genetic mutations, molecular variation, DNA analysis and foundational biotechnology techniques used to investigate hereditary material.",
    [
      "Define mutation and genetic polymorphism.",
      "Differentiate major categories of mutations.",
      "Explain the effects of mutations on biological function.",
      "Describe basic DNA extraction and analysis principles.",
      "Explain the fundamentals of polymerase chain reaction.",
      "Identify applications and ethical concerns of DNA technology."
    ],
    [
      { title: "Genetic Variation and Polymorphism", topics: ["Genetic variation", "Single nucleotide variation", "Insertion and deletion variants", "Microsatellites", "Genetic markers", "Sources of molecular diversity"] },
      { title: "Mutation and Its Classification", topics: ["Gene mutations", "Point mutations", "Silent mutations", "Missense mutations", "Nonsense mutations", "Frameshift mutations"] },
      { title: "Causes and Consequences of Mutation", topics: ["Spontaneous mutations", "Chemical mutagens", "Radiation-induced mutations", "DNA replication errors", "Effects on proteins", "Mutation and disease"] },
      { title: "Introduction to DNA Technology", topics: ["DNA extraction principles", "DNA purification", "Restriction enzymes", "DNA fragments", "Gel electrophoresis", "DNA visualisation"] },
      { title: "Introduction to Molecular Analysis", topics: ["Polymerase chain reaction", "PCR components", "DNA amplification", "DNA sequencing concepts", "Molecular identification", "Basic genetic data interpretation"] },
      { title: "Genetic Technology and Society", topics: ["Medical applications", "Agricultural applications", "Forensic applications", "Genetic privacy", "Genetic modification debates", "Biosafety and research ethics"] }
    ],
    ["Watson et al. — Molecular Biology of the Gene", "Brown — Gene Cloning and DNA Analysis", "Pierce — Genetics: A Conceptual Approach"]
  ),
  createCourse(
    "GEN 201",
    "Molecular Genetics and Gene Expression",
    "200L", 3,
    "An in-depth study of the molecular organisation and expression of genetic information, including transcription, RNA processing, translation and mechanisms regulating gene activity.",
    [
      "Explain molecular organisation of genes.",
      "Describe transcription in prokaryotes and eukaryotes.",
      "Explain RNA processing and maturation.",
      "Analyse translation and protein synthesis.",
      "Evaluate mechanisms controlling gene expression.",
      "Interpret basic molecular genetics experiments."
    ],
    [
      { title: "Gene Organisation and Structure", topics: ["Gene architecture", "Promoters and regulatory regions", "Coding and non-coding sequences", "Introns and exons", "Operons", "Eukaryotic gene organisation"] },
      { title: "Transcription Mechanisms", topics: ["RNA polymerase", "Transcription initiation", "Promoter recognition", "Elongation", "Termination", "Differences between prokaryotic and eukaryotic transcription"] },
      { title: "RNA Processing and Regulation", topics: ["RNA capping", "Polyadenylation", "RNA splicing", "Alternative splicing", "RNA stability", "Non-coding RNA"] },
      { title: "Translation and Protein Synthesis", topics: ["Genetic code", "Ribosome structure", "tRNA function", "Translation initiation", "Elongation and termination", "Post-translational modification"] },
      { title: "Regulation of Gene Expression", topics: ["Transcriptional regulation", "Transcription factors", "Enhancers and silencers", "Chromatin regulation", "RNA-mediated regulation", "Environmental regulation of gene expression"] },
      { title: "Molecular Genetics Practical Methods", topics: ["RNA extraction principles", "Reverse transcription", "Gene expression analysis", "Reporter gene systems", "Basic molecular data analysis", "Experimental controls"] }
    ],
    ["Watson et al. — Molecular Biology of the Gene", "Lodish et al. — Molecular Cell Biology", "Alberts et al. — Molecular Biology of the Cell"]
  ),

  createCourse(
    "GEN 202",
    "Classical Genetics, Linkage and Genetic Mapping",
    "200L", 3,
    "An advanced study of chromosome-based inheritance, gene linkage, recombination, genetic mapping, sex determination and the analysis of complex inheritance patterns.",
    [
      "Explain linkage and recombination.",
      "Differentiate linked and independently assorting genes.",
      "Calculate recombination frequencies.",
      "Construct basic genetic linkage maps.",
      "Analyse sex-linked and sex-limited inheritance.",
      "Interpret classical genetic mapping experiments."
    ],
    [
      { title: "Chromosomal Basis of Inheritance", topics: ["Chromosome theory of inheritance", "Gene location on chromosomes", "Homologous chromosomes", "Chromosome segregation", "Meiotic inheritance", "Experimental evidence for chromosome inheritance"] },
      { title: "Gene Linkage", topics: ["Linked genes", "Linkage groups", "Complete linkage", "Incomplete linkage", "Coupling and repulsion", "Linkage interpretation"] },
      { title: "Recombination and Crossing Over", topics: ["Crossing-over mechanisms", "Recombination frequency", "Genetic distance", "Double crossovers", "Interference", "Coefficient of coincidence"] },
      { title: "Genetic Mapping", topics: ["Two-point mapping", "Three-point test crosses", "Gene order determination", "Map distance calculation", "Linkage map construction", "Limitations of genetic maps"] },
      { title: "Sex Determination and Inheritance", topics: ["Chromosomal sex determination", "Sex-linked inheritance", "Sex-limited traits", "Sex-influenced traits", "Dosage compensation introduction", "Inheritance in model organisms"] },
      { title: "Classical Genetic Experiments", topics: ["Test cross analysis", "Pedigree analysis", "Linkage data interpretation", "Recombination calculations", "Genetic mapping problems", "Experimental evidence evaluation"] }
    ],
    ["Griffiths et al. — An Introduction to Genetic Analysis", "Klug et al. — Concepts of Genetics", "Pierce — Genetics: A Conceptual Approach"]
  ),

  createCourse(
    "GEN 203",
    "Human Genetics and Medical Inheritance",
    "200L", 3,
    "A study of human genetic variation, inheritance patterns, hereditary disorders, genetic risk and the application of genetic principles to health and disease.",
    [
      "Explain major patterns of human inheritance.",
      "Analyse human pedigrees.",
      "Differentiate monogenic and multifactorial disorders.",
      "Explain the genetic basis of selected inherited diseases.",
      "Interpret basic genetic risk information.",
      "Discuss ethical principles in human genetic investigation."
    ],
    [
      { title: "Foundations of Human Genetics", topics: ["Human genome organisation", "Human chromosomes", "Genetic variation", "Human inheritance", "Family history analysis", "Genetic terminology"] },
      { title: "Human Inheritance Patterns", topics: ["Autosomal dominant inheritance", "Autosomal recessive inheritance", "X-linked inheritance", "Y-linked inheritance", "Mitochondrial inheritance", "Complex inheritance"] },
      { title: "Monogenic Disorders", topics: ["Haemoglobin disorders", "Cystic fibrosis", "Phenylketonuria", "Duchenne muscular dystrophy", "Huntington disease", "Molecular basis of single-gene disorders"] },
      { title: "Chromosomal and Multifactorial Disorders", topics: ["Numerical chromosome disorders", "Structural chromosome disorders", "Multifactorial inheritance", "Polygenic traits", "Gene-environment interactions", "Susceptibility and risk"] },
      { title: "Human Genetic Risk Assessment", topics: ["Pedigree construction", "Carrier probability", "Inheritance risk calculation", "Genetic screening principles", "Prenatal genetic testing concepts", "Interpretation of genetic reports"] },
      { title: "Ethical and Social Issues in Human Genetics", topics: ["Genetic privacy", "Informed consent", "Genetic discrimination", "Family communication", "Genetic counselling principles", "Responsible use of genetic information"] }
    ],
    ["Strachan and Read — Human Molecular Genetics", "Jorde, Carey and Bamshad — Medical Genetics", "Nussbaum, McInnes and Willard — Thompson & Thompson Genetics and Genomics"]
  ),

  createCourse(
    "GEN 204",
    "Biochemical Genetics and Metabolic Inheritance",
    "200L", 3,
    "An examination of the relationship between genes, enzymes, metabolic pathways and inherited biochemical conditions, focusing on how genetic variation influences cellular metabolism and biological function.",
    [
      "Explain the relationship between genes and enzyme function.",
      "Analyse inherited changes in metabolic pathways.",
      "Describe biochemical mechanisms of selected genetic disorders.",
      "Explain the role of mutations in metabolic dysfunction.",
      "Interpret basic biochemical genetic findings.",
      "Relate biochemical genetics to medical and biological applications."
    ],
    [
      { title: "Molecular Foundations of Biochemical Genetics", topics: ["Genes and protein products", "Enzyme structure and function", "Gene-enzyme relationships", "Protein folding", "Genetic control of metabolism", "Biochemical phenotypes"] },
      { title: "Genetic Regulation of Metabolic Pathways", topics: ["Metabolic enzyme regulation", "Gene expression and metabolism", "Metabolic pathway control", "Feedback inhibition", "Metabolic adaptation", "Genetic influences on metabolic efficiency"] },
      { title: "Inherited Metabolic Disorders", topics: ["Amino acid metabolism disorders", "Carbohydrate metabolism disorders", "Lipid metabolism disorders", "Purine and pyrimidine disorders", "Mitochondrial metabolic disorders", "Mechanisms of metabolic accumulation"] },
      { title: "Molecular Basis of Biochemical Disease", topics: ["Enzyme deficiencies", "Defective transport proteins", "Protein misfolding", "Metabolic pathway disruption", "Genotype-phenotype relationships", "Biochemical consequences of mutations"] },
      { title: "Biochemical Genetic Investigation", topics: ["Enzyme activity assays", "Metabolite measurement", "Molecular testing principles", "Newborn screening concepts", "Biochemical data interpretation", "Diagnostic limitations"] },
      { title: "Applications and Research", topics: ["Metabolic disease investigation", "Genetic screening applications", "Therapeutic enzyme concepts", "Nutritional-genetic interactions", "Research ethics", "Case-based biochemical analysis"] }
    ],
    ["Scriver et al. — The Metabolic and Molecular Bases of Inherited Disease", "Nelson and Cox — Lehninger Principles of Biochemistry", "Strachan and Read — Human Molecular Genetics"]
  ),

  createCourse(
    "GEN 205",
    "Evolutionary Genetics and Molecular Diversity",
    "200L", 3,
    "An advanced introduction to the genetic mechanisms of evolution, molecular variation, natural selection, genetic drift, population structure and the molecular evidence used to reconstruct evolutionary relationships.",
    [
      "Explain molecular sources of evolutionary variation.",
      "Analyse the effects of natural selection and genetic drift.",
      "Apply population genetic principles.",
      "Explain molecular approaches to evolutionary investigation.",
      "Interpret basic genetic diversity data.",
      "Evaluate the relationship between genetic variation and adaptation."
    ],
    [
      { title: "Molecular Basis of Evolutionary Variation", topics: ["DNA sequence variation", "Mutation and substitution", "Recombination", "Genetic polymorphism", "Molecular markers", "Molecular diversity"] },
      { title: "Population Genetic Processes", topics: ["Allele frequency change", "Natural selection", "Genetic drift", "Gene flow", "Mutation-selection balance", "Non-random mating"] },
      { title: "Evolutionary Models and Equilibrium", topics: ["Hardy-Weinberg equilibrium", "Selection models", "Neutral evolution", "Effective population size", "Population subdivision", "Evolutionary equilibrium"] },
      { title: "Molecular Evolution", topics: ["Molecular clocks", "DNA sequence evolution", "Protein evolution", "Synonymous and nonsynonymous substitutions", "Evolutionary conservation", "Molecular adaptation"] },
      { title: "Genetic Diversity and Population Structure", topics: ["Haplotype diversity", "Nucleotide diversity", "Population differentiation", "Genetic bottlenecks", "Founder effects", "Genetic isolation"] },
      { title: "Evolutionary Genetic Investigation", topics: ["Molecular marker analysis", "Sequence comparison", "Basic phylogenetic interpretation", "Genetic diversity calculations", "Population data analysis", "Scientific interpretation"] }
    ],
    ["Hartl and Clark — Principles of Population Genetics", "Futuyma and Kirkpatrick — Evolution", "Graur and Li — Fundamentals of Molecular Evolution"]
  ),

  createCourse(
    "GEN 206",
    "Introduction to Genomics and Bioinformatics",
    "200L", 3,
    "An introduction to genome organisation, large-scale genetic analysis, biological sequence databases, sequence comparison and computational approaches used in modern genetics and genomics.",
    [
      "Define genomics and differentiate it from classical genetics.",
      "Describe genome organisation and variation.",
      "Identify major biological sequence databases.",
      "Explain principles of DNA and protein sequence alignment.",
      "Describe major genomic technologies.",
      "Interpret introductory bioinformatics results."
    ],
    [
      { title: "Foundations of Genomics", topics: ["Definition and scope of genomics", "Structural genomics", "Functional genomics", "Comparative genomics", "Human genome organisation", "Genome size and complexity"] },
      { title: "Genome Structure and Variation", topics: ["Coding sequences", "Non-coding DNA", "Regulatory sequences", "Repetitive DNA", "Copy number variation", "Structural genome variation"] },
      { title: "Genomic Technologies", topics: ["DNA sequencing principles", "Sanger sequencing", "Next-generation sequencing introduction", "Whole-genome sequencing", "Whole-exome sequencing", "Genotyping technologies"] },
      { title: "Biological Databases", topics: ["NCBI resources", "GenBank", "Ensembl", "UniProt", "Genome browsers", "Database search principles"] },
      { title: "Introduction to Sequence Analysis", topics: ["DNA sequence formats", "Protein sequence formats", "Sequence similarity", "Pairwise alignment", "BLAST principles", "Sequence annotation"] },
      { title: "Basic Bioinformatics Practice", topics: ["Sequence retrieval", "Database navigation", "Sequence comparison", "Basic genome browsing", "Interpretation of alignment results", "Responsible biological data use"] }
    ],
    ["Brown — Genomes", "Mount — Bioinformatics: Sequence and Genome Analysis", "Baxevanis and Ouellette — Bioinformatics: A Practical Guide to the Analysis of Genes and Proteins"]
  ),
  createCourse(
    "GEN 301",
    "Advanced Molecular Genetics and Genome Regulation",
    "300L", 3,
    "An advanced study of molecular mechanisms controlling genome organisation, gene expression, epigenetic regulation, RNA processing and the coordination of genetic activity in living organisms.",
    [
      "Analyse advanced mechanisms of gene regulation.",
      "Explain epigenetic control of genome activity.",
      "Evaluate transcriptional and post-transcriptional regulation.",
      "Explain chromatin remodelling.",
      "Analyse molecular mechanisms of gene silencing.",
      "Interpret advanced molecular genetics experiments."
    ],
    [
      { title: "Advanced Genome Organisation", topics: ["Genome architecture", "Chromatin organisation", "Nucleosome positioning", "Chromosome territories", "Higher-order chromatin structures", "Genome stability"] },
      { title: "Transcriptional Regulation", topics: ["Transcription factor networks", "Promoter architecture", "Enhancers and silencers", "Mediator complexes", "RNA polymerase regulation", "Transcriptional feedback"] },
      { title: "Epigenetic Regulation", topics: ["DNA methylation", "Histone modifications", "Chromatin remodelling complexes", "Genomic imprinting", "Epigenetic inheritance", "Environmental epigenetics"] },
      { title: "Post-transcriptional Regulation", topics: ["Alternative RNA splicing", "RNA editing", "RNA stability", "MicroRNA regulation", "Long non-coding RNAs", "RNA surveillance"] },
      { title: "Gene Silencing and Genome Control", topics: ["RNA interference", "Small interfering RNA", "MicroRNA-mediated silencing", "Transcriptional gene silencing", "Transposable element regulation", "Genome defence mechanisms"] },
      { title: "Advanced Molecular Investigation", topics: ["Chromatin immunoprecipitation principles", "Reporter gene assays", "Gene expression profiling", "Epigenetic analysis", "Molecular control experiments", "Data interpretation"] }
    ],
    ["Watson et al. — Molecular Biology of the Gene", "Alberts et al. — Molecular Biology of the Cell", "Allis et al. — Epigenetics"]
  ),

  createCourse(
    "GEN 302",
    "Advanced Human and Medical Genetics",
    "300L", 3,
    "An advanced examination of human genetic variation, inherited diseases, complex traits, genetic susceptibility, molecular diagnosis and the application of genetics in healthcare.",
    [
      "Analyse complex human inheritance patterns.",
      "Explain molecular mechanisms of inherited disorders.",
      "Evaluate genetic and environmental contributions to disease.",
      "Interpret human genetic testing results.",
      "Explain principles of molecular diagnosis.",
      "Assess ethical challenges in medical genetics."
    ],
    [
      { title: "Advanced Human Inheritance", topics: ["Complex inheritance", "Polygenic traits", "Genetic penetrance", "Variable expressivity", "Pleiotropy", "Genotype-phenotype relationships"] },
      { title: "Molecular Pathogenesis of Genetic Disorders", topics: ["Haemoglobinopathies", "Inherited metabolic disorders", "Connective tissue disorders", "Neuromuscular genetic disorders", "Cancer predisposition syndromes", "Molecular disease mechanisms"] },
      { title: "Complex Disease Genetics", topics: ["Genetic susceptibility", "Gene-environment interactions", "Polygenic risk", "Multifactorial inheritance", "Disease-associated variants", "Population differences in genetic risk"] },
      { title: "Molecular Diagnosis", topics: ["Targeted genetic testing", "DNA sequencing applications", "Variant detection", "Variant classification principles", "Diagnostic sensitivity and specificity", "Interpretation of genetic reports"] },
      { title: "Genetic Screening and Counselling", topics: ["Carrier screening", "Newborn screening", "Prenatal screening principles", "Predictive testing", "Genetic counselling approaches", "Family risk communication"] },
      { title: "Clinical Genetics Research", topics: ["Clinical case interpretation", "Human genetic databases", "Molecular diagnostic investigation", "Research ethics", "Genetic privacy", "Critical evaluation of clinical evidence"] }
    ],
    ["Nussbaum, McInnes and Willard — Thompson & Thompson Genetics and Genomics", "Strachan and Read — Human Molecular Genetics", "Jorde, Carey and Bamshad — Medical Genetics"]
  ),

  createCourse(
    "GEN 303",
    "Cytogenetics and Chromosome Biology",
    "300L", 3,
    "An advanced study of chromosome structure, organisation, behaviour, abnormalities and experimental investigation, including molecular cytogenetics and the relationship between chromosome changes and biological function.",
    [
      "Explain advanced chromosome organisation.",
      "Analyse chromosome segregation and recombination.",
      "Evaluate structural and numerical chromosome abnormalities.",
      "Explain molecular cytogenetic techniques.",
      "Interpret karyotypes and chromosome analysis results.",
      "Relate chromosome changes to genetic disease and evolution."
    ],
    [
      { title: "Advanced Chromosome Structure", topics: ["Chromosome architecture", "Centromere organisation", "Telomere biology", "Chromosome cohesion", "Chromosome condensation", "Three-dimensional genome organisation"] },
      { title: "Chromosome Dynamics", topics: ["Chromosome replication", "Mitotic segregation", "Meiotic chromosome behaviour", "Homologous recombination", "Crossover regulation", "Chromosome movement"] },
      { title: "Chromosome Abnormalities", topics: ["Aneuploidy", "Polyploidy", "Chromosomal deletions", "Duplications", "Inversions", "Translocations"] },
      { title: "Molecular Cytogenetics", topics: ["Fluorescence in situ hybridisation", "Comparative genomic hybridisation", "Spectral karyotyping", "Chromosome painting", "Molecular karyotyping", "Cytogenetic resolution"] },
      { title: "Chromosome Instability and Disease", topics: ["Chromosome breakage", "DNA repair defects", "Genomic instability", "Cancer-associated rearrangements", "Mosaicism", "Chromosome-related developmental disorders"] },
      { title: "Cytogenetic Laboratory Investigation", topics: ["Metaphase chromosome preparation", "Karyotype interpretation", "FISH analysis principles", "Chromosome imaging", "Laboratory quality assurance", "Scientific reporting"] }
    ],
    ["Gardner and Sutherland — Chromosome Abnormalities and Genetic Counseling", "McGowan-Jordan, Hastings and Moore — ISCN: An International System for Human Cytogenomic Nomenclature", "Strachan and Read — Human Molecular Genetics"]
  ),

  createCourse(
    "GEN 304",
    "Population Genetics and Quantitative Genetics",
    "300L", 3,
    "An advanced study of genetic variation within populations, allele frequency dynamics, quantitative inheritance, heritability, selection and statistical methods used to investigate complex biological traits.",
    [
      "Apply mathematical principles of population genetics.",
      "Analyse genetic variation and population structure.",
      "Explain quantitative inheritance.",
      "Calculate and interpret heritability estimates.",
      "Evaluate evolutionary forces affecting populations.",
      "Interpret population and quantitative genetic datasets."
    ],
    [
      { title: "Advanced Population Genetic Theory", topics: ["Hardy-Weinberg equilibrium", "Allele frequency dynamics", "Effective population size", "Population subdivision", "Genetic differentiation", "Inbreeding coefficients"] },
      { title: "Evolutionary Population Processes", topics: ["Natural selection models", "Genetic drift", "Mutation-selection balance", "Migration and gene flow", "Balancing selection", "Molecular neutrality"] },
      { title: "Quantitative Genetics", topics: ["Quantitative traits", "Polygenic inheritance", "Additive genetic effects", "Dominance variance", "Epistatic variance", "Environmental variance"] },
      { title: "Heritability and Genetic Architecture", topics: ["Broad-sense heritability", "Narrow-sense heritability", "Genetic correlations", "Phenotypic variance", "Genetic architecture", "Limitations of heritability estimates"] },
      { title: "Selection and Genetic Improvement", topics: ["Selection differential", "Selection response", "Breeder's equation", "Artificial selection", "Genetic gain", "Genotype-environment interaction"] },
      { title: "Population and Quantitative Data Analysis", topics: ["Allele frequency estimation", "Population differentiation statistics", "Variance components", "Regression analysis", "Statistical modelling", "Interpretation of genetic datasets"] }
    ],
    ["Falconer and Mackay — Introduction to Quantitative Genetics", "Hartl and Clark — Principles of Population Genetics", "Lynch and Walsh — Genetics and Analysis of Quantitative Traits"]
  ),

  createCourse(
    "GEN 305",
    "Genetic Engineering and Genome Editing",
    "300L", 3,
    "An advanced introduction to genetic engineering, recombinant DNA technology, genome editing systems, genetic modification and their applications in medicine, agriculture and biological research.",
    [
      "Explain principles of recombinant DNA technology.",
      "Describe major genome editing systems.",
      "Evaluate methods of genetic modification.",
      "Explain applications of engineered genetic systems.",
      "Assess limitations and risks of genome editing.",
      "Discuss biosafety and ethical considerations."
    ],
    [
      { title: "Foundations of Genetic Engineering", topics: ["Recombinant DNA technology", "Restriction endonucleases", "DNA ligases", "Cloning vectors", "Selectable markers", "Recombinant construct design"] },
      { title: "Gene Transfer Technologies", topics: ["Transformation", "Transfection", "Electroporation", "Viral vector principles", "Microinjection", "Plant genetic transformation"] },
      { title: "Genome Editing Systems", topics: ["CRISPR-Cas systems", "Guide RNA principles", "Zinc finger nucleases", "TALEN technology", "Genome editing specificity", "DNA repair outcomes"] },
      { title: "Applications of Genetic Engineering", topics: ["Recombinant protein production", "Genetically modified crops", "Experimental disease models", "Gene therapy concepts", "Industrial biotechnology", "Functional gene investigation"] },
      { title: "Genome Editing Evaluation", topics: ["Off-target effects", "Mosaicism", "Editing efficiency", "Genetic stability", "Delivery limitations", "Validation of edited organisms"] },
      { title: "Biosafety and Ethical Governance", topics: ["Genetically modified organism regulation", "Environmental biosafety", "Human genome editing ethics", "Research oversight", "Risk assessment", "Responsible innovation"] }
    ],
    ["Brown — Gene Cloning and DNA Analysis", "Green and Sambrook — Molecular Cloning: A Laboratory Manual", "Alberts et al. — Molecular Biology of the Cell"]
  ),

  createCourse(
    "GEN 306",
    "Molecular Evolution and Phylogenomics",
    "300L", 3,
    "An advanced study of molecular evolutionary processes, comparative sequence analysis, phylogenetic reconstruction, genome evolution and the use of molecular evidence to investigate evolutionary relationships.",
    [
      "Explain mechanisms of molecular evolution.",
      "Analyse DNA and protein sequence variation.",
      "Differentiate major phylogenetic approaches.",
      "Interpret evolutionary trees.",
      "Evaluate genomic evidence for evolutionary relationships.",
      "Apply molecular evolutionary reasoning to biological problems."
    ],
    [
      { title: "Molecular Evolutionary Mechanisms", topics: ["Mutation and substitution", "Molecular selection", "Genetic drift", "Neutral theory", "Molecular adaptation", "Evolutionary constraint"] },
      { title: "Comparative Sequence Evolution", topics: ["DNA sequence comparison", "Protein sequence evolution", "Synonymous substitutions", "Nonsynonymous substitutions", "Sequence conservation", "Molecular divergence"] },
      { title: "Phylogenetic Principles", topics: ["Phylogenetic terminology", "Homology and analogy", "Cladistics", "Character selection", "Tree topology", "Phylogenetic interpretation"] },
      { title: "Phylogenetic Reconstruction", topics: ["Distance-based methods", "Maximum parsimony", "Maximum likelihood", "Bayesian phylogenetics", "Tree support and bootstrapping", "Phylogenetic uncertainty"] },
      { title: "Genome Evolution", topics: ["Gene duplication", "Genome rearrangement", "Horizontal gene transfer", "Gene family evolution", "Genome reduction", "Comparative genomics"] },
      { title: "Phylogenomic Investigation", topics: ["Sequence dataset preparation", "Multiple sequence alignment", "Orthology and paralogy", "Phylogenomic inference", "Tree interpretation", "Evolutionary research reporting"] }
    ],
    ["Graur and Li — Fundamentals of Molecular Evolution", "Felsenstein — Inferring Phylogenies", "Hall — Phylogenetic Trees Made Easy", "Futuyma and Kirkpatrick — Evolution"]
  ),
  createCourse(
    "GEN 401",
    "Advanced Genomics and Genome Architecture",
    "400L", 3,
    "An advanced examination of genome structure, organisation, variation, regulation and evolution, including large-scale genome analysis and the functional interpretation of genomic elements.",
    [
      "Analyse complex genome architecture.",
      "Explain structural and functional genomic variation.",
      "Evaluate genome sequencing and assembly approaches.",
      "Interpret comparative genomic datasets.",
      "Assess genome annotation methods.",
      "Evaluate current challenges in genomic research."
    ],
    [
      { title: "Genome Architecture", topics: ["Genome organisation", "Chromosome territories", "Three-dimensional genome structure", "Chromatin compartments", "Topologically associating domains", "Genome nuclear organisation"] },
      { title: "Structural Genomic Variation", topics: ["Copy number variation", "Structural rearrangements", "Mobile genetic elements", "Segmental duplications", "Repeat expansion", "Genome instability"] },
      { title: "Genome Sequencing and Assembly", topics: ["Short-read sequencing", "Long-read sequencing", "Genome coverage", "Sequence assembly", "Assembly quality assessment", "Reference genome construction"] },
      { title: "Genome Annotation", topics: ["Gene prediction", "Functional annotation", "Regulatory element identification", "Non-coding RNA annotation", "Repeat annotation", "Genome annotation quality"] },
      { title: "Comparative Genomics", topics: ["Genome alignment", "Synteny", "Conserved genomic regions", "Gene family comparison", "Genome evolution", "Comparative genome interpretation"] },
      { title: "Advanced Genomic Investigation", topics: ["Genome browser analysis", "Variant interpretation", "Genomic data quality control", "Annotation pipelines", "Data reproducibility", "Scientific reporting"] }
    ],
    ["Brown — Genomes", "Strachan and Read — Human Molecular Genetics", "Mount — Bioinformatics: Sequence and Genome Analysis"]
  ),

  createCourse(
    "GEN 402",
    "Advanced Functional Genomics and Transcriptomics",
    "400L", 3,
    "An advanced study of genome function and gene activity through transcriptome profiling, regulatory genomics, functional screens and molecular approaches for investigating gene networks.",
    [
      "Explain functional genomics approaches.",
      "Analyse transcriptomic datasets.",
      "Evaluate gene expression profiling technologies.",
      "Interpret gene regulatory networks.",
      "Assess functional genetic screening methods.",
      "Develop experimental strategies for gene function investigation."
    ],
    [
      { title: "Functional Genomics Foundations", topics: ["Genome function", "Gene function annotation", "Functional genomic strategies", "Gene perturbation", "Genetic interaction", "Functional validation"] },
      { title: "Transcriptomics", topics: ["RNA sequencing principles", "Transcriptome profiling", "Differential gene expression", "Alternative splicing analysis", "Transcript isoforms", "Transcriptomic quality control"] },
      { title: "Regulatory Genomics", topics: ["Cis-regulatory elements", "Transcription factor binding", "Enhancer activity", "Chromatin accessibility", "Epigenomic profiling", "Gene regulatory networks"] },
      { title: "Functional Screening Technologies", topics: ["CRISPR screening principles", "RNA interference screens", "Reporter assays", "Insertional mutagenesis", "Loss-of-function studies", "Gain-of-function studies"] },
      { title: "Gene Network Analysis", topics: ["Co-expression networks", "Regulatory network reconstruction", "Pathway enrichment", "Network topology", "Gene interaction analysis", "Biological interpretation"] },
      { title: "Functional Genomics Research", topics: ["Experimental design", "Sample preparation principles", "Bioinformatics workflows", "Statistical analysis", "Functional validation", "Research reproducibility"] }
    ],
    ["Lodish et al. — Molecular Cell Biology", "Alberts et al. — Molecular Biology of the Cell", "Relevant peer-reviewed functional genomics and transcriptomics literature"]
  ),

  createCourse(
    "GEN 403",
    "Advanced Human Genomics and Precision Medicine",
    "400L", 3,
    "An advanced examination of human genome variation, disease-associated variants, genomic medicine, pharmacogenomics, precision healthcare and the interpretation of large-scale human genetic data.",
    [
      "Analyse genetic variation in human populations.",
      "Explain genomic contributions to complex disease.",
      "Evaluate principles of precision medicine.",
      "Interpret genomic variant classifications.",
      "Explain pharmacogenomic applications.",
      "Assess ethical and clinical challenges in genomic medicine."
    ],
    [
      { title: "Human Genome Variation", topics: ["Single nucleotide variants", "Insertions and deletions", "Structural variants", "Copy number variation", "Haplotype analysis", "Human population diversity"] },
      { title: "Genomics of Human Disease", topics: ["Monogenic disease genomics", "Complex disease genetics", "Cancer genomics", "Rare disease investigation", "Polygenic risk", "Gene-environment interactions"] },
      { title: "Precision Medicine", topics: ["Individualised disease risk", "Genomic diagnosis", "Molecularly guided treatment", "Precision oncology", "Clinical genomic workflows", "Clinical utility and limitations"] },
      { title: "Pharmacogenomics", topics: ["Genetic variation in drug metabolism", "Drug transporter genes", "Pharmacodynamic variation", "Drug response prediction", "Adverse drug reactions", "Clinical pharmacogenomic applications"] },
      { title: "Genomic Variant Interpretation", topics: ["Variant classification principles", "Population frequency evidence", "Functional evidence", "Segregation evidence", "Clinical interpretation", "Uncertain significance"] },
      { title: "Genomic Medicine Ethics and Research", topics: ["Genetic privacy", "Informed consent", "Incidental findings", "Equity in genomic medicine", "Clinical research ethics", "Genomic data governance"] }
    ],
    ["Strachan and Read — Human Molecular Genetics", "Nussbaum, McInnes and Willard — Thompson & Thompson Genetics and Genomics", "Richards et al. — ACMG/AMP sequence variant interpretation guidelines"]
  ),

  createCourse(
    "GEN 404",
    "Advanced Population Genomics and Evolutionary Analysis",
    "400L", 3,
    "An advanced examination of genome-wide variation, population structure, demographic history, natural selection and evolutionary inference using modern population genomic methods.",
    [
      "Analyse genome-wide genetic variation.",
      "Evaluate population structure and demographic history.",
      "Explain genomic signatures of natural selection.",
      "Interpret population differentiation statistics.",
      "Assess genomic evidence of adaptation.",
      "Design population genomic investigations."
    ],
    [
      { title: "Population Genomic Foundations", topics: ["Genome-wide variation", "Single nucleotide polymorphisms", "Haplotype structure", "Linkage disequilibrium", "Population sampling", "Genomic diversity measures"] },
      { title: "Population Structure and Demography", topics: ["Population stratification", "Admixture analysis", "Effective population size", "Demographic bottlenecks", "Migration history", "Coalescent theory introduction"] },
      { title: "Genomic Signatures of Selection", topics: ["Selective sweeps", "Balancing selection", "Background selection", "Linkage-based selection statistics", "Selection scans", "Interpretation of selection signals"] },
      { title: "Evolutionary Demographic Inference", topics: ["Population history reconstruction", "Coalescent models", "Demographic inference", "Introgression", "Gene flow", "Ancestral population relationships"] },
      { title: "Adaptation and Environmental Genomics", topics: ["Local adaptation", "Genotype-environment association", "Climate adaptation", "Adaptive variation", "Polygenic adaptation", "Limits of adaptive inference"] },
      { title: "Population Genomic Data Analysis", topics: ["Variant quality control", "Population genomic software principles", "Principal component analysis", "Population differentiation statistics", "Reproducible analysis", "Scientific interpretation"] }
    ],
    ["Hohenlohe and Rajora — Population Genomics: Wildlife", "Hartl and Clark — Principles of Population Genetics", "Relevant peer-reviewed population genomics literature"]
  ),

  createCourse(
    "GEN 405",
    "Advanced Epigenetics and Developmental Genetics",
    "400L", 3,
    "An advanced study of epigenetic inheritance, chromatin regulation, developmental gene networks, cellular differentiation and the molecular mechanisms governing developmental processes.",
    [
      "Explain advanced epigenetic mechanisms.",
      "Analyse gene regulation during development.",
      "Evaluate genomic imprinting and epigenetic inheritance.",
      "Explain developmental gene regulatory networks.",
      "Assess interactions between environmental factors and epigenetic states.",
      "Interpret developmental and epigenomic research."
    ],
    [
      { title: "Advanced Epigenetic Mechanisms", topics: ["DNA methylation dynamics", "Histone modification networks", "Chromatin remodelling", "Histone variants", "Non-coding RNA regulation", "Epigenetic memory"] },
      { title: "Epigenetic Inheritance", topics: ["Genomic imprinting", "Parent-of-origin effects", "X-chromosome inactivation", "Epigenetic inheritance across cell divisions", "Transgenerational epigenetic research", "Limitations of inheritance claims"] },
      { title: "Developmental Gene Regulation", topics: ["Developmental gene networks", "Morphogen signalling", "Transcriptional control", "Cell fate specification", "Developmental patterning", "Gene regulatory cascades"] },
      { title: "Cellular Differentiation", topics: ["Stem cell regulation", "Cell lineage commitment", "Pluripotency", "Differentiation-associated gene expression", "Cellular reprogramming", "Epigenetic control of cell identity"] },
      { title: "Environment and Epigenome", topics: ["Nutritional epigenetics", "Environmental exposures", "Developmental programming", "Stress-associated epigenetic changes", "Epigenetic disease mechanisms", "Causal interpretation"] },
      { title: "Advanced Epigenomic Investigation", topics: ["DNA methylation profiling", "Chromatin accessibility assays", "Histone modification analysis", "Single-cell epigenomics", "Epigenomic data interpretation", "Research ethics and reproducibility"] }
    ],
    ["Allis et al. — Epigenetics", "Gilbert and Barresi — Developmental Biology", "Alberts et al. — Molecular Biology of the Cell"]
  ),

  createCourse(
    "GEN 406",
    "Advanced Genetic Research Methods and Molecular Diagnostics",
    "400L", 3,
    "An advanced practical and theoretical course in genetic research methodology, molecular diagnostics, sequencing technologies, variant detection, experimental quality assurance and scientific interpretation.",
    [
      "Select appropriate molecular genetic research methods.",
      "Evaluate DNA and RNA analysis technologies.",
      "Interpret molecular diagnostic results.",
      "Assess sequencing and genotyping data quality.",
      "Apply statistical principles to genetic research.",
      "Design ethical and reproducible genetic investigations."
    ],
    [
      { title: "Advanced Genetic Laboratory Methods", topics: ["DNA and RNA extraction", "Nucleic acid quantification", "PCR optimisation principles", "Quantitative PCR", "Molecular contamination control", "Laboratory quality assurance"] },
      { title: "Sequencing and Genotyping", topics: ["Sanger sequencing", "Next-generation sequencing", "Long-read sequencing", "Targeted sequencing", "Genotyping arrays", "Sequencing quality metrics"] },
      { title: "Molecular Diagnostics", topics: ["Variant detection", "Molecular disease diagnosis", "Copy number analysis", "Molecular screening", "Diagnostic assay validation", "Clinical result interpretation"] },
      { title: "Genetic Data Analysis", topics: ["Sequence alignment", "Variant calling principles", "Variant annotation", "Genotype quality control", "Statistical genetic analysis", "Data visualisation"] },
      { title: "Research Design and Validation", topics: ["Research hypothesis development", "Control selection", "Method validation", "Sensitivity and specificity", "Reproducibility", "Statistical power"] },
      { title: "Research Ethics and Scientific Reporting", topics: ["Human genetic research ethics", "Informed consent", "Genomic data protection", "Laboratory biosafety", "Scientific writing", "Research communication"] }
    ],
    ["Brown — Gene Cloning and DNA Analysis", "Green and Sambrook — Molecular Cloning: A Laboratory Manual", "Strachan and Read — Human Molecular Genetics"]
  ),
  createCourse(
    "GEN 501",
    "Advanced Genomics and Genome Analysis",
    "500L-600L", 3,
    "Advanced theoretical and computational study of genome sequencing, assembly, annotation, comparative genomics and large-scale genomic data interpretation.",
    [
      "Evaluate advanced genome sequencing technologies.",
      "Analyse genome assembly and annotation workflows.",
      "Interpret complex genomic variation.",
      "Evaluate comparative genomic evidence.",
      "Assess limitations of genomic datasets.",
      "Develop advanced genome analysis strategies."
    ],
    [
      { title: "Advanced Genome Sequencing", topics: ["Next-generation sequencing", "Long-read sequencing", "Single-molecule sequencing", "Single-cell sequencing", "Metagenomic sequencing", "Sequencing technology evaluation"] },
      { title: "Genome Assembly and Annotation", topics: ["De novo assembly", "Reference-guided assembly", "Assembly optimisation", "Structural annotation", "Functional annotation", "Genome completeness assessment"] },
      { title: "Advanced Comparative Genomics", topics: ["Whole-genome alignment", "Synteny analysis", "Gene family evolution", "Genome rearrangements", "Comparative genome architecture", "Evolutionary conservation"] },
      { title: "Genomic Variation Analysis", topics: ["Structural variants", "Copy number variation", "Haplotype reconstruction", "Variant prioritisation", "Population-specific variation", "Functional variant interpretation"] },
      { title: "Advanced Genomic Data Management", topics: ["Genomic databases", "Metadata standards", "Data quality control", "Reproducible pipelines", "High-performance computing concepts", "Research data governance"] },
      { title: "Advanced Genomics Research", topics: ["Research question development", "Genome analysis project design", "Critical literature evaluation", "Method selection", "Results interpretation", "Scientific publication"] }
    ],
    ["Brown — Genomes", "Mount — Bioinformatics: Sequence and Genome Analysis", "Relevant peer-reviewed genomics research"]
  ),

  createCourse(
    "GEN 502",
    "Systems Genetics and Integrative Biology",
    "500L-600L", 3,
    "An advanced interdisciplinary study of genetic variation, molecular networks, cellular systems and complex biological phenotypes using integrative computational and experimental approaches.",
    [
      "Explain principles of systems genetics.",
      "Analyse interactions among genes and biological networks.",
      "Integrate genomic and molecular datasets.",
      "Evaluate genotype-phenotype relationships.",
      "Interpret systems-level biological models.",
      "Design integrative genetics investigations."
    ],
    [
      { title: "Foundations of Systems Genetics", topics: ["Systems biology principles", "Genetic network architecture", "Multilevel biological organisation", "Genotype-phenotype mapping", "Complex biological traits", "Systems-level reasoning"] },
      { title: "Gene and Protein Networks", topics: ["Gene regulatory networks", "Protein interaction networks", "Metabolic networks", "Network topology", "Network perturbation", "Molecular interaction analysis"] },
      { title: "Integrative Omics", topics: ["Genomics and transcriptomics", "Proteomics integration", "Metabolomics integration", "Epigenomics integration", "Multi-omics data fusion", "Cross-platform data harmonisation"] },
      { title: "Complex Trait Systems", topics: ["Quantitative trait loci", "Expression quantitative trait loci", "Gene-environment interactions", "Polygenic architecture", "Genetic correlations", "Molecular trait associations"] },
      { title: "Computational Systems Analysis", topics: ["Network inference", "Statistical modelling", "Pathway analysis", "Systems simulation", "Model validation", "Uncertainty assessment"] },
      { title: "Systems Genetics Research", topics: ["Integrative research design", "Dataset selection", "Computational reproducibility", "Biological interpretation", "Critical literature synthesis", "Research communication"] }
    ],
    ["Kitano — Systems Biology: A Brief Overview", "Alberts et al. — Molecular Biology of the Cell", "Relevant peer-reviewed systems genetics literature"]
  ),

  createCourse(
    "GEN 503",
    "Advanced Statistical and Quantitative Genomics",
    "500L-600L", 3,
    "Advanced mathematical, statistical and computational approaches for analysing genome-wide variation, complex traits, genetic association and population-level genomic data.",
    [
      "Apply advanced statistical genetics methods.",
      "Evaluate genome-wide association studies.",
      "Analyse quantitative genomic traits.",
      "Interpret genetic prediction models.",
      "Assess statistical bias and uncertainty.",
      "Develop reproducible quantitative genomics workflows."
    ],
    [
      { title: "Advanced Statistical Genetics", topics: ["Probability models", "Likelihood-based inference", "Bayesian statistical genetics", "Multiple testing correction", "Statistical power", "Model selection"] },
      { title: "Genome-Wide Association Studies", topics: ["GWAS design", "Association testing", "Population stratification", "Linkage disequilibrium", "Fine mapping", "Replication and validation"] },
      { title: "Quantitative Genomics", topics: ["Genomic prediction", "Genetic variance components", "Mixed linear models", "Heritability estimation", "Polygenic scores", "Genotype-environment interaction"] },
      { title: "Population Genomic Statistics", topics: ["Population differentiation", "Coalescent-based statistics", "Demographic inference", "Selection statistics", "Haplotype-based analysis", "Population structure correction"] },
      { title: "Computational Genetic Modelling", topics: ["Statistical programming principles", "Simulation studies", "Model diagnostics", "Machine learning applications", "Cross-validation", "Prediction performance evaluation"] },
      { title: "Advanced Data Interpretation", topics: ["Reproducible statistical analysis", "Data visualisation", "Uncertainty reporting", "Independent validation", "Critical evaluation of statistical evidence", "Research reporting"] }
    ],
    ["Lynch and Walsh — Genetics and Analysis of Quantitative Traits", "Balding, Bishop and Cannings — Handbook of Statistical Genetics", "Relevant peer-reviewed statistical genetics literature"]
  ),

  createCourse(
    "GEN 504",
    "Advanced Molecular Pathogenesis and Clinical Genomics",
    "500L-600L", 3,
    "An advanced examination of molecular genetic mechanisms of disease, clinical genome interpretation, inherited disorders, somatic mutations and the application of genomic technologies in diagnosis and treatment research.",
    [
      "Analyse molecular mechanisms of genetic disease.",
      "Evaluate genomic evidence in clinical investigations.",
      "Interpret inherited and somatic genetic variation.",
      "Assess clinical genomic diagnostic strategies.",
      "Explain molecular approaches to disease management.",
      "Evaluate ethical issues in clinical genomics."
    ],
    [
      { title: "Molecular Pathogenesis", topics: ["Pathogenic genetic variants", "Molecular disease mechanisms", "Gene dosage effects", "Protein dysfunction", "Disrupted signalling pathways", "Genotype-phenotype correlations"] },
      { title: "Clinical Genomic Investigation", topics: ["Clinical exome sequencing", "Whole-genome sequencing", "Rare disease analysis", "Family-based genomic analysis", "Variant prioritisation", "Diagnostic yield"] },
      { title: "Cancer and Somatic Genomics", topics: ["Somatic mutations", "Tumour genome evolution", "Oncogenic drivers", "Tumour suppressor genes", "Tumour heterogeneity", "Molecular cancer classification"] },
      { title: "Clinical Variant Interpretation", topics: ["Variant classification frameworks", "Population frequency evidence", "Computational predictions", "Functional evidence", "Segregation analysis", "Clinical reporting"] },
      { title: "Genomic Medicine Applications", topics: ["Precision oncology", "Pharmacogenomics", "Gene therapy research", "Molecularly guided treatment", "Genomic screening", "Clinical implementation challenges"] },
      { title: "Clinical Research and Governance", topics: ["Clinical genomic study design", "Patient consent", "Genetic counselling collaboration", "Privacy and confidentiality", "Clinical research regulation", "Evidence-based interpretation"] }
    ],
    ["Strachan and Read — Human Molecular Genetics", "Nussbaum, McInnes and Willard — Thompson & Thompson Genetics and Genomics", "Relevant peer-reviewed clinical genomics literature"]
  ),

  createCourse(
    "GEN 505",
    "Advanced Epigenomics and Regulatory Genomics",
    "500L-600L", 3,
    "Specialised study of epigenomic architecture, gene regulatory systems, chromatin dynamics and computational and experimental approaches for investigating genome regulation.",
    [
      "Evaluate advanced epigenomic mechanisms.",
      "Analyse genome-wide regulatory landscapes.",
      "Interpret chromatin and gene expression datasets.",
      "Assess epigenetic contributions to disease.",
      "Evaluate experimental approaches to regulatory genomics.",
      "Design advanced epigenomic research."
    ],
    [
      { title: "Advanced Epigenomic Architecture", topics: ["Chromatin states", "Histone modification combinations", "DNA methylation landscapes", "Chromatin accessibility", "Three-dimensional genome organisation", "Epigenomic cell identity"] },
      { title: "Regulatory Genome Systems", topics: ["Enhancer-promoter interactions", "Transcription factor networks", "Regulatory element mapping", "Non-coding regulatory RNAs", "Gene regulatory circuits", "Regulatory genome evolution"] },
      { title: "Epigenomic Technologies", topics: ["ChIP-sequencing principles", "ATAC-sequencing principles", "DNA methylation sequencing", "Chromatin conformation assays", "Single-cell epigenomics", "Assay limitations"] },
      { title: "Epigenetics and Disease", topics: ["Cancer epigenetics", "Developmental disorders", "Imprinting disorders", "Metabolic disease associations", "Epigenetic biomarkers", "Therapeutic research"] },
      { title: "Computational Epigenomics", topics: ["Epigenomic data processing", "Peak identification", "Chromatin state modelling", "Regulatory element annotation", "Multi-omics integration", "Epigenomic visualisation"] },
      { title: "Advanced Epigenetic Research", topics: ["Experimental design", "Causal inference", "Research reproducibility", "Critical literature analysis", "Ethical considerations", "Scientific publication"] }
    ],
    ["Allis et al. — Epigenetics", "Alberts et al. — Molecular Biology of the Cell", "Relevant peer-reviewed epigenomics literature"]
  ),

  createCourse(
    "GEN 506",
    "Genetics Research Design, Scientific Writing and Bioethics",
    "500L-600L", 3,
    "A research-focused course integrating advanced genetic investigation, experimental design, scientific communication, critical literature appraisal, research integrity and ethical governance of genetic technologies.",
    [
      "Develop rigorous genetic research proposals.",
      "Critically evaluate scientific literature.",
      "Select appropriate experimental and analytical methods.",
      "Apply ethical principles to genetic research.",
      "Communicate complex genetic findings scientifically.",
      "Prepare a defensible postgraduate research project."
    ],
    [
      { title: "Advanced Research Design", topics: ["Research problem identification", "Hypothesis formulation", "Research objectives", "Experimental variables", "Sampling strategies", "Research feasibility"] },
      { title: "Genetic Experimental Methodology", topics: ["Experimental controls", "Biological and technical replicates", "Molecular method selection", "Sample size principles", "Statistical planning", "Method validation"] },
      { title: "Critical Literature Analysis", topics: ["Systematic literature searching", "Evidence evaluation", "Critical appraisal", "Research gap identification", "Scientific argumentation", "Literature synthesis"] },
      { title: "Genetic Research Ethics", topics: ["Human genetic research ethics", "Animal research governance", "Informed consent", "Genomic privacy", "Biological sample ownership", "Responsible genetic technology"] },
      { title: "Scientific Writing and Communication", topics: ["Research proposal writing", "Scientific manuscript structure", "Data presentation", "Citation and referencing", "Peer review", "Research presentations"] },
      { title: "Postgraduate Research Project", topics: ["Proposal development", "Methodological justification", "Preliminary data analysis", "Research risk assessment", "Project documentation", "Research defence preparation"] }
    ],
    ["Day and Gastel — How to Write and Publish a Scientific Paper", "Creswell and Creswell — Research Design", "Relevant institutional research ethics and biosafety guidelines"]
  ),
  createCourse(
    "GEN 601",
    "Advanced Theoretical Foundations and Frontiers in Genetics",
    "PHD", 4,
    "Doctoral-level critical examination of contemporary genetic theory, emerging discoveries, unresolved questions and conceptual advances across molecular, population, evolutionary and genomic genetics.",
    [
      "Critically evaluate foundational and emerging genetic theories.",
      "Integrate evidence across specialised areas of genetics.",
      "Identify unresolved questions in contemporary genetics.",
      "Develop independent scientific arguments.",
      "Evaluate competing explanations of genetic phenomena.",
      "Formulate original research directions."
    ],
    [
      { title: "Advanced Genetic Theory", topics: ["Modern synthesis and contemporary evolutionary theory", "Molecular genetics frameworks", "Quantitative genetic theory", "Population genomic theory", "Systems genetics", "Emerging theoretical models"] },
      { title: "Frontiers in Genome Science", topics: ["Pangenomics", "Single-cell genomics", "Spatial genomics", "Long-read genome analysis", "Functional genome mapping", "Emerging genome technologies"] },
      { title: "Contemporary Genetic Questions", topics: ["Missing heritability", "Complex trait architecture", "Genotype-environment complexity", "Genome regulation", "Evolutionary constraints", "Unresolved mechanisms"] },
      { title: "Critical Scientific Debate", topics: ["Competing hypotheses", "Evidence hierarchy", "Scientific uncertainty", "Reproducibility debates", "Model limitations", "Independent argumentation"] },
      { title: "Interdisciplinary Genetic Science", topics: ["Genetics and developmental biology", "Genetics and medicine", "Genetics and evolution", "Genetics and computation", "Genetics and biotechnology", "Cross-disciplinary research integration"] },
      { title: "Doctoral Research Direction", topics: ["Research frontier identification", "Original question development", "Research significance", "Conceptual framework development", "Feasibility evaluation", "Scholarly defence"] }
    ],
    ["Hartl and Clark — Principles of Population Genetics", "Strachan and Read — Human Molecular Genetics", "Current peer-reviewed genetics and genomics literature"]
  ),

  createCourse(
    "GEN 602",
    "Doctoral Research Methods in Genetics and Genomics",
    "PHD", 4,
    "Advanced doctoral training in experimental, computational, statistical and translational research methods for independent investigation of complex genetic and genomic questions.",
    [
      "Design advanced genetic research methodologies.",
      "Justify complex experimental and computational approaches.",
      "Evaluate emerging genetic technologies.",
      "Integrate laboratory and computational evidence.",
      "Assess methodological uncertainty and limitations.",
      "Develop reproducible doctoral research workflows."
    ],
    [
      { title: "Advanced Experimental Design", topics: ["Multifactorial experimental design", "Randomisation and blinding", "Longitudinal genetic studies", "Family-based study designs", "Population sampling frameworks", "Methodological robustness"] },
      { title: "Advanced Molecular Investigation", topics: ["Genome editing research design", "Single-cell experimental methods", "Long-read sequencing applications", "Functional genomics experiments", "Molecular validation strategies", "Technical limitations"] },
      { title: "Advanced Computational Methods", topics: ["Large-scale genomic pipelines", "High-performance computing", "Statistical genetics workflows", "Machine learning methodology", "Multi-omics integration", "Computational reproducibility"] },
      { title: "Advanced Statistical Reasoning", topics: ["Bayesian inference", "Causal inference", "Mixed-effects modelling", "High-dimensional statistics", "Multiple hypothesis testing", "Uncertainty quantification"] },
      { title: "Method Validation and Quality", topics: ["Analytical validation", "Independent replication", "Quality control frameworks", "Bias detection", "Sensitivity analysis", "Data integrity"] },
      { title: "Doctoral Methodology Development", topics: ["Methodological justification", "Research protocol development", "Pilot study evaluation", "Risk management", "Open science practices", "Research documentation"] }
    ],
    ["Balding, Bishop and Cannings — Handbook of Statistical Genetics", "Green and Sambrook — Molecular Cloning: A Laboratory Manual", "Current specialist methodological literature"]
  ),

  createCourse(
    "GEN 603",
    "Critical Literature Analysis and Scientific Argumentation in Genetics",
    "PHD", 4,
    "Doctoral seminar focused on advanced literature synthesis, critical assessment of genetic evidence, evaluation of conflicting scientific findings and development of defensible original scientific arguments.",
    [
      "Critically analyse advanced genetics literature.",
      "Evaluate methodological strengths and weaknesses in published research.",
      "Synthesize conflicting findings.",
      "Identify knowledge gaps and conceptual limitations.",
      "Construct evidence-based scientific arguments.",
      "Defend original interpretations before academic audiences."
    ],
    [
      { title: "Advanced Literature Investigation", topics: ["Specialist database searching", "Systematic evidence identification", "Research trend mapping", "Citation analysis", "Evidence synthesis", "Literature management"] },
      { title: "Critical Evaluation of Genetic Research", topics: ["Experimental validity", "Statistical validity", "Methodological bias", "Sample representativeness", "Reproducibility assessment", "Confounding factors"] },
      { title: "Scientific Controversies", topics: ["Competing genetic models", "Conflicting genomic findings", "Interpretation of association studies", "Causal versus correlational evidence", "Scientific uncertainty", "Resolution of disagreement"] },
      { title: "Advanced Scientific Argumentation", topics: ["Logical scientific reasoning", "Evidence-based claims", "Alternative explanations", "Scientific rebuttal", "Limitations and counterarguments", "Defensible conclusions"] },
      { title: "Research Synthesis", topics: ["Narrative synthesis", "Systematic review principles", "Meta-analysis concepts", "Integrative interpretation", "Knowledge gap identification", "Research agenda development"] },
      { title: "Doctoral Scholarly Communication", topics: ["Advanced seminar presentations", "Peer review responses", "Research debate", "Manuscript critique", "Oral defence", "Scholarly publication"] }
    ],
    ["Day and Gastel — How to Write and Publish a Scientific Paper", "Relevant systematic review and meta-analysis methodology literature", "Current high-impact genetics and genomics publications"]
  ),

  createCourse(
    "GEN 604",
    "Advanced Research Design and Original Genetic Discovery",
    "PHD", 4,
    "A doctoral research development course focused on identifying significant genetic questions, designing original investigations, establishing conceptual frameworks and developing research capable of generating new scientific knowledge.",
    [
      "Identify significant unanswered questions in genetics.",
      "Develop original and testable research hypotheses.",
      "Design rigorous independent research programmes.",
      "Justify innovative methodologies.",
      "Evaluate research feasibility and scientific significance.",
      "Defend the originality and contribution of proposed research."
    ],
    [
      { title: "Discovery of Research Opportunities", topics: ["Frontier literature analysis", "Knowledge gap identification", "Unresolved genetic mechanisms", "Emerging research technologies", "Scientific significance", "Originality assessment"] },
      { title: "Conceptual Research Development", topics: ["Conceptual framework construction", "Research question refinement", "Hypothesis development", "Theoretical justification", "Research objectives", "Expected contributions"] },
      { title: "Advanced Research Strategy", topics: ["Experimental research architecture", "Computational research design", "Integrated research approaches", "Longitudinal investigation", "Validation strategy", "Alternative research pathways"] },
      { title: "Research Feasibility and Risk", topics: ["Resource assessment", "Technical feasibility", "Research timelines", "Methodological risk", "Contingency planning", "Research management"] },
      { title: "Originality and Scientific Contribution", topics: ["Novel genetic findings", "Conceptual advances", "Methodological innovation", "Translational significance", "Scientific impact", "Limitations of proposed contributions"] },
      { title: "Doctoral Proposal Defence", topics: ["Proposal preparation", "Scientific justification", "Methodological defence", "Critical questioning", "Research presentation", "Revision and refinement"] }
    ],
    ["Creswell and Creswell — Research Design", "Day and Gastel — How to Write and Publish a Scientific Paper", "Current specialist genetics research literature"]
  ),

  createCourse(
    "GEN 605",
    "Research Ethics, Genomic Governance and Responsible Innovation",
    "PHD", 4,
    "Advanced examination of ethical, legal, social and governance challenges associated with genetic research, genomic technologies, human genetic information and emerging applications of genome science.",
    [
      "Evaluate advanced ethical challenges in genetic research.",
      "Apply principles of responsible genomic research.",
      "Assess legal and governance frameworks.",
      "Analyse genomic privacy and data protection challenges.",
      "Evaluate risks of emerging genetic technologies.",
      "Develop ethically defensible research policies and practices."
    ],
    [
      { title: "Advanced Research Ethics", topics: ["Research integrity", "Ethical theory and scientific practice", "Scientific misconduct", "Responsible authorship", "Conflict of interest", "Research accountability"] },
      { title: "Human Genomics and Society", topics: ["Informed consent", "Genomic privacy", "Genetic discrimination", "Incidental findings", "Family implications of genetic results", "Community engagement"] },
      { title: "Genomic Governance", topics: ["Biological sample governance", "Genomic data sharing", "International research collaboration", "Data sovereignty", "Regulatory frameworks", "Institutional oversight"] },
      { title: "Emerging Technology Ethics", topics: ["Human genome editing", "Germline editing debates", "Gene drives", "Synthetic biology", "Genetic enhancement debates", "Environmental implications"] },
      { title: "Equity and Global Genetics", topics: ["Underrepresentation in genomic databases", "Global research inequalities", "Genetic research in African populations", "Benefit sharing", "Community research priorities", "Equitable scientific innovation"] },
      { title: "Ethical Research Governance", topics: ["Ethics committee processes", "Risk-benefit assessment", "Responsible data management", "Biosafety governance", "Research monitoring", "Ethical policy development"] }
    ],
    ["National Academies — Human Genome Editing: Science, Ethics, and Governance", "UNESCO — Universal Declaration on the Human Genome and Human Rights", "Current institutional and international research ethics guidelines"]
  ),

  createCourse(
    "GEN 606",
    "Doctoral Dissertation Research and Original Contribution to Genetics",
    "PHD", 6,
    "A supervised doctoral research course requiring independent investigation of a significant genetics or genomics problem, critical evaluation of evidence, original scientific contribution and successful defence of a doctoral dissertation.",
    [
      "Conduct independent original genetic research.",
      "Demonstrate mastery of specialised genetics knowledge.",
      "Generate and critically evaluate original research evidence.",
      "Interpret complex experimental or computational findings.",
      "Communicate original scientific contributions.",
      "Defend a doctoral dissertation before qualified examiners."
    ],
    [
      { title: "Dissertation Development", topics: ["Specialised research topic selection", "Research proposal refinement", "Research objectives", "Conceptual framework", "Literature foundation", "Research supervision and milestones"] },
      { title: "Independent Research Execution", topics: ["Experimental investigation", "Computational investigation", "Data acquisition", "Research documentation", "Methodological troubleshooting", "Research progress evaluation"] },
      { title: "Advanced Evidence Analysis", topics: ["Statistical interpretation", "Computational analysis", "Data validation", "Alternative explanations", "Uncertainty assessment", "Critical interpretation"] },
      { title: "Original Scientific Contribution", topics: ["Novel findings", "Scientific significance", "Comparison with existing evidence", "Theoretical implications", "Methodological contributions", "Future research directions"] },
      { title: "Dissertation Writing and Publication", topics: ["Dissertation structure", "Results presentation", "Discussion development", "Scientific referencing", "Manuscript preparation", "Research dissemination"] },
      { title: "Doctoral Examination and Defence", topics: ["Dissertation submission", "External examination", "Oral defence preparation", "Scientific argumentation", "Response to examiner questions", "Final dissertation revision"] }
    ],
    ["University-approved doctoral research and dissertation guidelines", "Day and Gastel — How to Write and Publish a Scientific Paper", "Relevant primary research publications in the candidate's specialised genetics field"]
  ),
];

export default geneticsCourses;