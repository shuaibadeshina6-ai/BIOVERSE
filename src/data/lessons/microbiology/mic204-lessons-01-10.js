import createLesson from "../../lessonStructure.js";

// MIC204 — Microbial Genetics
// Ten curriculum-aligned, prewritten lessons for the BIOVERSE Learning Centre.
export const mic204Lessons01to10 = [
  createLesson({
    id: "mic204-01",
    courseCode: "MIC204",
    courseTitle: "Microbial Genetics",
    discipline: "Microbiology",
    title: "DNA as Genetic Material",
    academicLevel: "200L",
    duration: "60 minutes",
    learningObjectives: [
      "Explain dna as genetic material and its significance in microbial genetics.",
      "Identify the major molecules, enzymes or regulatory components involved.",
      "Describe the molecular mechanism in the correct sequence.",
      "Interpret relevant genetic information, molecular relationships or experimental evidence.",
      "Relate the topic to microbial variation, biotechnology or antimicrobial resistance."
    ],
    keyConcepts: ["Genome organisation","Nucleotide sequence","Gene expression","Molecular mechanism","Genetic stability","Microbial variation"],
    detailedExplanation: "DNA is the hereditary molecule in almost all cellular organisms. Its nucleotide sequence stores information that can be copied and expressed. Evidence that DNA carries hereditary information came from transformation studies, bacteriophage experiments and the identification of DNA as the active transforming principle. In bacteria, DNA is commonly the principal chromosome; plasmids and mobile genetic elements may carry additional genes. Some viruses use RNA rather than DNA as their genetic material, so the statement that all biological heredity is DNA-based is too broad. Genetic mechanisms must be interpreted in the context of the organism, genome and cellular state. Although many principles are shared, bacteria differ in chromosome structure, gene regulation, replication proteins and mobile genetic elements. Distinguish a general principle from a model-organism example, and avoid assuming that every genetic event has an observable phenotypic effect.",
    scientificMechanisms: [
      "In a bacterial cell, DNA replication copies the genome before division. Gene expression uses transcription to produce RNA and translation to produce proteins. Heritable changes in sequence can arise through mutation, while recombination and horizontal gene transfer introduce new combinations of genetic information. The phenotype produced by a gene depends on regulation, cellular context and environment, not sequence alone.",
      "Genetic information is maintained and used through coordinated processes of DNA replication, repair, recombination, transcription and translation. These processes interact: errors or regulatory changes in one stage can influence downstream RNA, protein and phenotype.",
      "Experimental analysis commonly combines sequence information with functional evidence, such as expression measurements, mutant phenotypes, complementation or biochemical assays. Correlation alone does not establish that a particular sequence change causes a phenotype."
    ],
    equationsAndFormulas: [
      { name: "Molecular relationship", expression: "A DNA nucleotide contains deoxyribose, phosphate and one nitrogenous base: adenine (A), thymine (T), guanine (G) or cytosine (C). In double-stranded DNA, A pairs with T and G pairs with C.", meaning: "Use the relationship as a guide to the molecular principle. Define the terms and identify any assumptions or organism-specific exceptions." },
      { name: "Complementary DNA base pairing", expression: "A pairs with T; G pairs with C", meaning: "In RNA, uracil (U) replaces thymine (T), so A pairs with U in standard RNA-DNA or RNA-RNA pairing contexts." }
    ],
    scientificExamples: [
      "The Hershey–Chase bacteriophage experiment used radioactive labels to show that DNA, rather than most phage protein, entered bacterial cells and directed production of progeny phage.",
      "Comparative sequence analysis can identify conserved genes, distinguish strains and generate hypotheses about evolutionary relationships; functional experiments are needed to test many such hypotheses."
    ],
    realWorldApplications: [
      "DNA-based detection, genome sequencing, strain typing, recombinant DNA technology and molecular epidemiology all depend on understanding DNA as an information-bearing molecule.",
      "Molecular investigations should include appropriate controls, contamination prevention, validated primers or probes, reproducible methods and cautious interpretation of sequence or expression data."
    ],
    diagramsAndIllustrations: [
      { type: "flowchart", title: "DNA as Genetic Material — molecular sequence", steps: ["Identify the genetic template or signal","Recruit the relevant proteins or molecular machinery","Carry out the molecular event","Process, proofread or regulate the product","Determine the effect on gene expression or genome stability","Evaluate biological and experimental significance"] },
      { type: "comparison", title: "DNA as Genetic Material — evidence framework", items: [{ label: "Molecular evidence", description: "Sequence, structure or biochemical interaction." }, { label: "Cellular evidence", description: "Effect on replication, expression, survival or phenotype." }, { label: "Controls", description: "Reference strains, negative controls and appropriate replicates." }, { label: "Interpretation", description: "Separate direct evidence from inference and acknowledge limitations." }] }
    ],
    commonMisconceptions: [
      "Every mutation is harmful; effects can be deleterious, neutral or beneficial depending on context.",
      "A gene sequence alone determines phenotype; regulation, genetic background and environment also influence phenotype.",
      "Horizontal gene transfer and mutation are the same process; mutation changes sequence within a lineage, whereas horizontal transfer moves genetic material between organisms or lineages."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define dna as genetic material and state its central role in microbial genetics.", answer: "DNA is the hereditary molecule in almost all cellular organisms. Its nucleotide sequence stores information that can be copied and expressed. Evidence that DNA carries hereditary information came from transformation studies, bacteriophage experiments and the identification of DNA as the active transforming principle. In bacteria, DNA is commonly the principal chromosome; plasmids and mobile genetic elements may carry" },
      { type: "mechanism", question: "Describe the key molecular events in their correct order.", answer: "In a bacterial cell, DNA replication copies the genome before division. Gene expression uses transcription to produce RNA and translation to produce proteins. Heritable changes in sequence can arise through mutation, while recombination and horizontal gene transfer introduce new combinations of genetic information. The phenotype produced by a gene depends on regulation, cellular context and environment, not sequence alone." },
      { type: "interpretation", question: "Explain the molecular relationship or principle presented in this lesson.", answer: "A DNA nucleotide contains deoxyribose, phosphate and one nitrogenous base: adenine (A), thymine (T), guanine (G) or cytosine (C). In double-stranded DNA, A pairs with T and G pairs with C. The relationship should be interpreted using its defined terms and the biological context described in the lesson." },
      { type: "application", question: "Give one microbial example and explain its practical or research significance.", answer: "The Hershey–Chase bacteriophage experiment used radioactive labels to show that DNA, rather than most phage protein, entered bacterial cells and directed production of progeny phage. DNA-based detection, genome sequencing, strain typing, recombinant DNA technology and molecular epidemiology all depend on understanding DNA as an information-bearing molecule." }
    ],
    lessonSummary: "DNA as Genetic Material is a fundamental topic in microbial genetics because it explains how genetic information is stored, copied, expressed, regulated or altered. A complete understanding connects molecular mechanisms to cellular outcomes, considers organism-specific variation and uses controlled experimental evidence to support conclusions.",
    references: ["Snyder & Champness, Molecular Genetics of Bacteria, 4th ed.","Madigan et al., Brock Biology of Microorganisms, 16th ed.","Watson et al., Molecular Biology of the Gene, 7th ed."]
  }),
  createLesson({
    id: "mic204-02",
    courseCode: "MIC204",
    courseTitle: "Microbial Genetics",
    discipline: "Microbiology",
    title: "DNA Structure and Organisation",
    academicLevel: "200L",
    duration: "60 minutes",
    learningObjectives: [
      "Explain dna structure and organisation and its significance in microbial genetics.",
      "Identify the major molecules, enzymes or regulatory components involved.",
      "Describe the molecular mechanism in the correct sequence.",
      "Interpret relevant genetic information, molecular relationships or experimental evidence.",
      "Relate the topic to microbial variation, biotechnology or antimicrobial resistance."
    ],
    keyConcepts: ["Genome organisation","Nucleotide sequence","Gene expression","Molecular mechanism","Genetic stability","Microbial variation"],
    detailedExplanation: "DNA is a polymer of deoxyribonucleotides joined by 3′–5′ phosphodiester bonds. Two strands usually form an antiparallel double helix: one runs 5′ to 3′ and the complementary strand runs 3′ to 5′. Complementary base pairing and base stacking stabilise the helix. Bacterial chromosomes are commonly circular, although linear bacterial chromosomes also occur. The chromosome is compacted into a nucleoid by supercoiling and DNA-associated proteins; many bacteria also contain plasmids. Genetic mechanisms must be interpreted in the context of the organism, genome and cellular state. Although many principles are shared, bacteria differ in chromosome structure, gene regulation, replication proteins and mobile genetic elements. Distinguish a general principle from a model-organism example, and avoid assuming that every genetic event has an observable phenotypic effect.",
    scientificMechanisms: [
      "DNA gyrase and other topoisomerases regulate DNA topology. Nucleoid-associated proteins bend, bridge or wrap DNA, contributing to chromosome organisation. Plasmids replicate independently of the chromosome and may encode traits such as antimicrobial resistance, virulence factors or specialised metabolic pathways. Copy number and host range vary among plasmids.",
      "Genetic information is maintained and used through coordinated processes of DNA replication, repair, recombination, transcription and translation. These processes interact: errors or regulatory changes in one stage can influence downstream RNA, protein and phenotype.",
      "Experimental analysis commonly combines sequence information with functional evidence, such as expression measurements, mutant phenotypes, complementation or biochemical assays. Correlation alone does not establish that a particular sequence change causes a phenotype."
    ],
    equationsAndFormulas: [
      { name: "Molecular relationship", expression: "Chargaff's rules for typical double-stranded DNA: %A ≈ %T and %G ≈ %C. The GC fraction is (G + C)/(A + T + G + C) × 100%.", meaning: "Use the relationship as a guide to the molecular principle. Define the terms and identify any assumptions or organism-specific exceptions." },
      { name: "Complementary DNA base pairing", expression: "A pairs with T; G pairs with C", meaning: "In RNA, uracil (U) replaces thymine (T), so A pairs with U in standard RNA-DNA or RNA-RNA pairing contexts." }
    ],
    scientificExamples: [
      "Escherichia coli has a circular chromosome organised within a nucleoid and may harbour plasmids. Some bacteria, including Borrelia species, have linear DNA replicons.",
      "Comparative sequence analysis can identify conserved genes, distinguish strains and generate hypotheses about evolutionary relationships; functional experiments are needed to test many such hypotheses."
    ],
    realWorldApplications: [
      "Genome organisation is central to gene mapping, plasmid cloning, sequencing, comparative genomics and understanding how DNA replication and transcription are coordinated.",
      "Molecular investigations should include appropriate controls, contamination prevention, validated primers or probes, reproducible methods and cautious interpretation of sequence or expression data."
    ],
    diagramsAndIllustrations: [
      { type: "flowchart", title: "DNA Structure and Organisation — molecular sequence", steps: ["Identify the genetic template or signal","Recruit the relevant proteins or molecular machinery","Carry out the molecular event","Process, proofread or regulate the product","Determine the effect on gene expression or genome stability","Evaluate biological and experimental significance"] },
      { type: "comparison", title: "DNA Structure and Organisation — evidence framework", items: [{ label: "Molecular evidence", description: "Sequence, structure or biochemical interaction." }, { label: "Cellular evidence", description: "Effect on replication, expression, survival or phenotype." }, { label: "Controls", description: "Reference strains, negative controls and appropriate replicates." }, { label: "Interpretation", description: "Separate direct evidence from inference and acknowledge limitations." }] }
    ],
    commonMisconceptions: [
      "Every mutation is harmful; effects can be deleterious, neutral or beneficial depending on context.",
      "A gene sequence alone determines phenotype; regulation, genetic background and environment also influence phenotype.",
      "Horizontal gene transfer and mutation are the same process; mutation changes sequence within a lineage, whereas horizontal transfer moves genetic material between organisms or lineages."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define dna structure and organisation and state its central role in microbial genetics.", answer: "DNA is a polymer of deoxyribonucleotides joined by 3′–5′ phosphodiester bonds. Two strands usually form an antiparallel double helix: one runs 5′ to 3′ and the complementary strand runs 3′ to 5′. Complementary base pairing and base stacking stabilise the helix. Bacterial chromosomes are commonly circular, although linear bacterial chromosomes also occur. The chromosome is compacted into a nucleoid by supercoiling and" },
      { type: "mechanism", question: "Describe the key molecular events in their correct order.", answer: "DNA gyrase and other topoisomerases regulate DNA topology. Nucleoid-associated proteins bend, bridge or wrap DNA, contributing to chromosome organisation. Plasmids replicate independently of the chromosome and may encode traits such as antimicrobial resistance, virulence factors or specialised metabolic pathways. Copy number and host range vary among plasmids." },
      { type: "interpretation", question: "Explain the molecular relationship or principle presented in this lesson.", answer: "Chargaff's rules for typical double-stranded DNA: %A ≈ %T and %G ≈ %C. The GC fraction is (G + C)/(A + T + G + C) × 100%. The relationship should be interpreted using its defined terms and the biological context described in the lesson." },
      { type: "application", question: "Give one microbial example and explain its practical or research significance.", answer: "Escherichia coli has a circular chromosome organised within a nucleoid and may harbour plasmids. Some bacteria, including Borrelia species, have linear DNA replicons. Genome organisation is central to gene mapping, plasmid cloning, sequencing, comparative genomics and understanding how DNA replication and transcription are coordinated." }
    ],
    lessonSummary: "DNA Structure and Organisation is a fundamental topic in microbial genetics because it explains how genetic information is stored, copied, expressed, regulated or altered. A complete understanding connects molecular mechanisms to cellular outcomes, considers organism-specific variation and uses controlled experimental evidence to support conclusions.",
    references: ["Snyder & Champness, Molecular Genetics of Bacteria, 4th ed.","Madigan et al., Brock Biology of Microorganisms, 16th ed.","Watson et al., Molecular Biology of the Gene, 7th ed."]
  }),
  createLesson({
    id: "mic204-03",
    courseCode: "MIC204",
    courseTitle: "Microbial Genetics",
    discipline: "Microbiology",
    title: "RNA Structure and Functions",
    academicLevel: "200L",
    duration: "60 minutes",
    learningObjectives: [
      "Explain rna structure and functions and its significance in microbial genetics.",
      "Identify the major molecules, enzymes or regulatory components involved.",
      "Describe the molecular mechanism in the correct sequence.",
      "Interpret relevant genetic information, molecular relationships or experimental evidence.",
      "Relate the topic to microbial variation, biotechnology or antimicrobial resistance."
    ],
    keyConcepts: ["Genome organisation","Nucleotide sequence","Gene expression","Molecular mechanism","Genetic stability","Microbial variation"],
    detailedExplanation: "RNA is a nucleic acid generally composed of ribonucleotides containing ribose, phosphate and the bases adenine, uracil, guanine and cytosine. RNA is often single-stranded but folds into secondary and tertiary structures through intramolecular base pairing. Messenger RNA (mRNA) carries coding information, transfer RNA (tRNA) delivers amino acids to ribosomes, and ribosomal RNA (rRNA) forms structural and catalytic parts of ribosomes. Small regulatory RNAs and other RNA classes influence gene expression. Genetic mechanisms must be interpreted in the context of the organism, genome and cellular state. Although many principles are shared, bacteria differ in chromosome structure, gene regulation, replication proteins and mobile genetic elements. Distinguish a general principle from a model-organism example, and avoid assuming that every genetic event has an observable phenotypic effect.",
    scientificMechanisms: [
      "RNA polymerase synthesises RNA using a DNA template. In bacteria, transcription and translation can occur in the same cellular compartment and may be coupled. tRNA molecules are charged with specific amino acids by aminoacyl-tRNA synthetases. Ribosomal RNA helps position substrates and catalyse peptide-bond formation. Regulatory RNAs can alter translation, mRNA stability or transcription termination.",
      "Genetic information is maintained and used through coordinated processes of DNA replication, repair, recombination, transcription and translation. These processes interact: errors or regulatory changes in one stage can influence downstream RNA, protein and phenotype.",
      "Experimental analysis commonly combines sequence information with functional evidence, such as expression measurements, mutant phenotypes, complementation or biochemical assays. Correlation alone does not establish that a particular sequence change causes a phenotype."
    ],
    equationsAndFormulas: [
      { name: "Molecular relationship", expression: "RNA contains uracil in place of thymine. A codon is a three-nucleotide sequence in mRNA; an anticodon in tRNA pairs with a codon during translation.", meaning: "Use the relationship as a guide to the molecular principle. Define the terms and identify any assumptions or organism-specific exceptions." },
      { name: "Complementary DNA base pairing", expression: "A pairs with T; G pairs with C", meaning: "In RNA, uracil (U) replaces thymine (T), so A pairs with U in standard RNA-DNA or RNA-RNA pairing contexts." }
    ],
    scientificExamples: [
      "Bacterial mRNA may encode several proteins in a single polycistronic transcript, particularly in operons. Ribosomal RNA is used in microbial phylogeny because conserved regions allow comparisons across taxa.",
      "Comparative sequence analysis can identify conserved genes, distinguish strains and generate hypotheses about evolutionary relationships; functional experiments are needed to test many such hypotheses."
    ],
    realWorldApplications: [
      "RNA biology supports gene-expression analysis, transcriptomics, molecular diagnostics, vaccine design and understanding of antibiotic targets.",
      "Molecular investigations should include appropriate controls, contamination prevention, validated primers or probes, reproducible methods and cautious interpretation of sequence or expression data."
    ],
    diagramsAndIllustrations: [
      { type: "flowchart", title: "RNA Structure and Functions — molecular sequence", steps: ["Identify the genetic template or signal","Recruit the relevant proteins or molecular machinery","Carry out the molecular event","Process, proofread or regulate the product","Determine the effect on gene expression or genome stability","Evaluate biological and experimental significance"] },
      { type: "comparison", title: "RNA Structure and Functions — evidence framework", items: [{ label: "Molecular evidence", description: "Sequence, structure or biochemical interaction." }, { label: "Cellular evidence", description: "Effect on replication, expression, survival or phenotype." }, { label: "Controls", description: "Reference strains, negative controls and appropriate replicates." }, { label: "Interpretation", description: "Separate direct evidence from inference and acknowledge limitations." }] }
    ],
    commonMisconceptions: [
      "Every mutation is harmful; effects can be deleterious, neutral or beneficial depending on context.",
      "A gene sequence alone determines phenotype; regulation, genetic background and environment also influence phenotype.",
      "Horizontal gene transfer and mutation are the same process; mutation changes sequence within a lineage, whereas horizontal transfer moves genetic material between organisms or lineages."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define rna structure and functions and state its central role in microbial genetics.", answer: "RNA is a nucleic acid generally composed of ribonucleotides containing ribose, phosphate and the bases adenine, uracil, guanine and cytosine. RNA is often single-stranded but folds into secondary and tertiary structures through intramolecular base pairing. Messenger RNA (mRNA) carries coding information, transfer RNA (tRNA) delivers amino acids to ribosomes, and ribosomal RNA (rRNA) forms structural and catalytic par" },
      { type: "mechanism", question: "Describe the key molecular events in their correct order.", answer: "RNA polymerase synthesises RNA using a DNA template. In bacteria, transcription and translation can occur in the same cellular compartment and may be coupled. tRNA molecules are charged with specific amino acids by aminoacyl-tRNA synthetases. Ribosomal RNA helps position substrates and catalyse peptide-bond formation. Regulatory RNAs can alter translation, mRNA stability or transcription termination." },
      { type: "interpretation", question: "Explain the molecular relationship or principle presented in this lesson.", answer: "RNA contains uracil in place of thymine. A codon is a three-nucleotide sequence in mRNA; an anticodon in tRNA pairs with a codon during translation. The relationship should be interpreted using its defined terms and the biological context described in the lesson." },
      { type: "application", question: "Give one microbial example and explain its practical or research significance.", answer: "Bacterial mRNA may encode several proteins in a single polycistronic transcript, particularly in operons. Ribosomal RNA is used in microbial phylogeny because conserved regions allow comparisons across taxa. RNA biology supports gene-expression analysis, transcriptomics, molecular diagnostics, vaccine design and understanding of antibiotic targets." }
    ],
    lessonSummary: "RNA Structure and Functions is a fundamental topic in microbial genetics because it explains how genetic information is stored, copied, expressed, regulated or altered. A complete understanding connects molecular mechanisms to cellular outcomes, considers organism-specific variation and uses controlled experimental evidence to support conclusions.",
    references: ["Snyder & Champness, Molecular Genetics of Bacteria, 4th ed.","Madigan et al., Brock Biology of Microorganisms, 16th ed.","Watson et al., Molecular Biology of the Gene, 7th ed."]
  }),
  createLesson({
    id: "mic204-04",
    courseCode: "MIC204",
    courseTitle: "Microbial Genetics",
    discipline: "Microbiology",
    title: "Principles of DNA Replication",
    academicLevel: "200L",
    duration: "60 minutes",
    learningObjectives: [
      "Explain principles of dna replication and its significance in microbial genetics.",
      "Identify the major molecules, enzymes or regulatory components involved.",
      "Describe the molecular mechanism in the correct sequence.",
      "Interpret relevant genetic information, molecular relationships or experimental evidence.",
      "Relate the topic to microbial variation, biotechnology or antimicrobial resistance."
    ],
    keyConcepts: ["Genome organisation","Nucleotide sequence","Gene expression","Molecular mechanism","Genetic stability","Microbial variation"],
    detailedExplanation: "DNA replication is the process by which a cell copies its genome before division. Replication is semiconservative: each daughter double helix contains one parental strand and one newly synthesised strand. DNA polymerases extend a primer by adding nucleotides to the 3′ end, so new DNA is synthesised in the 5′ to 3′ direction. Replication is usually bidirectional from an origin in bacterial chromosomes, although the details differ among organisms. Genetic mechanisms must be interpreted in the context of the organism, genome and cellular state. Although many principles are shared, bacteria differ in chromosome structure, gene regulation, replication proteins and mobile genetic elements. Distinguish a general principle from a model-organism example, and avoid assuming that every genetic event has an observable phenotypic effect.",
    scientificMechanisms: [
      "Initiator proteins recognise replication origins and help assemble the replisome. Helicase separates the strands; single-strand binding proteins stabilise exposed templates; primase makes RNA primers; DNA polymerase extends DNA; primer removal and replacement fill gaps; ligase seals remaining nicks. The leading strand is synthesised continuously toward the fork, while the lagging strand is made discontinuously as Okazaki fragments.",
      "Genetic information is maintained and used through coordinated processes of DNA replication, repair, recombination, transcription and translation. These processes interact: errors or regulatory changes in one stage can influence downstream RNA, protein and phenotype.",
      "Experimental analysis commonly combines sequence information with functional evidence, such as expression measurements, mutant phenotypes, complementation or biochemical assays. Correlation alone does not establish that a particular sequence change causes a phenotype."
    ],
    equationsAndFormulas: [
      { name: "Molecular relationship", expression: "DNA synthesis proceeds 5′ → 3′. A typical bacterial replication fork therefore produces a continuous leading strand and discontinuous lagging-strand fragments.", meaning: "Use the relationship as a guide to the molecular principle. Define the terms and identify any assumptions or organism-specific exceptions." },
      { name: "Complementary DNA base pairing", expression: "A pairs with T; G pairs with C", meaning: "In RNA, uracil (U) replaces thymine (T), so A pairs with U in standard RNA-DNA or RNA-RNA pairing contexts." }
    ],
    scientificExamples: [
      "The E. coli chromosome commonly initiates replication at oriC, producing two replication forks that proceed in opposite directions around the chromosome.",
      "Comparative sequence analysis can identify conserved genes, distinguish strains and generate hypotheses about evolutionary relationships; functional experiments are needed to test many such hypotheses."
    ],
    realWorldApplications: [
      "Replication principles are essential to understanding bacterial growth, mutation, genome stability, PCR, sequencing and the action of several antimicrobial agents.",
      "Molecular investigations should include appropriate controls, contamination prevention, validated primers or probes, reproducible methods and cautious interpretation of sequence or expression data."
    ],
    diagramsAndIllustrations: [
      { type: "flowchart", title: "Principles of DNA Replication — molecular sequence", steps: ["Identify the genetic template or signal","Recruit the relevant proteins or molecular machinery","Carry out the molecular event","Process, proofread or regulate the product","Determine the effect on gene expression or genome stability","Evaluate biological and experimental significance"] },
      { type: "comparison", title: "Principles of DNA Replication — evidence framework", items: [{ label: "Molecular evidence", description: "Sequence, structure or biochemical interaction." }, { label: "Cellular evidence", description: "Effect on replication, expression, survival or phenotype." }, { label: "Controls", description: "Reference strains, negative controls and appropriate replicates." }, { label: "Interpretation", description: "Separate direct evidence from inference and acknowledge limitations." }] }
    ],
    commonMisconceptions: [
      "Every mutation is harmful; effects can be deleterious, neutral or beneficial depending on context.",
      "A gene sequence alone determines phenotype; regulation, genetic background and environment also influence phenotype.",
      "Horizontal gene transfer and mutation are the same process; mutation changes sequence within a lineage, whereas horizontal transfer moves genetic material between organisms or lineages."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define principles of dna replication and state its central role in microbial genetics.", answer: "DNA replication is the process by which a cell copies its genome before division. Replication is semiconservative: each daughter double helix contains one parental strand and one newly synthesised strand. DNA polymerases extend a primer by adding nucleotides to the 3′ end, so new DNA is synthesised in the 5′ to 3′ direction. Replication is usually bidirectional from an origin in bacterial chromosomes, although the de" },
      { type: "mechanism", question: "Describe the key molecular events in their correct order.", answer: "Initiator proteins recognise replication origins and help assemble the replisome. Helicase separates the strands; single-strand binding proteins stabilise exposed templates; primase makes RNA primers; DNA polymerase extends DNA; primer removal and replacement fill gaps; ligase seals remaining nicks. The leading strand is synthesised continuously toward the fork, while the lagging strand is made discontinuously as Okazaki fragments." },
      { type: "interpretation", question: "Explain the molecular relationship or principle presented in this lesson.", answer: "DNA synthesis proceeds 5′ → 3′. A typical bacterial replication fork therefore produces a continuous leading strand and discontinuous lagging-strand fragments. The relationship should be interpreted using its defined terms and the biological context described in the lesson." },
      { type: "application", question: "Give one microbial example and explain its practical or research significance.", answer: "The E. coli chromosome commonly initiates replication at oriC, producing two replication forks that proceed in opposite directions around the chromosome. Replication principles are essential to understanding bacterial growth, mutation, genome stability, PCR, sequencing and the action of several antimicrobial agents." }
    ],
    lessonSummary: "Principles of DNA Replication is a fundamental topic in microbial genetics because it explains how genetic information is stored, copied, expressed, regulated or altered. A complete understanding connects molecular mechanisms to cellular outcomes, considers organism-specific variation and uses controlled experimental evidence to support conclusions.",
    references: ["Snyder & Champness, Molecular Genetics of Bacteria, 4th ed.","Madigan et al., Brock Biology of Microorganisms, 16th ed.","Watson et al., Molecular Biology of the Gene, 7th ed."]
  }),
  createLesson({
    id: "mic204-05",
    courseCode: "MIC204",
    courseTitle: "Microbial Genetics",
    discipline: "Microbiology",
    title: "Enzymes Involved in DNA Replication",
    academicLevel: "200L",
    duration: "60 minutes",
    learningObjectives: [
      "Explain enzymes involved in dna replication and its significance in microbial genetics.",
      "Identify the major molecules, enzymes or regulatory components involved.",
      "Describe the molecular mechanism in the correct sequence.",
      "Interpret relevant genetic information, molecular relationships or experimental evidence.",
      "Relate the topic to microbial variation, biotechnology or antimicrobial resistance."
    ],
    keyConcepts: ["Genome organisation","Nucleotide sequence","Gene expression","Molecular mechanism","Genetic stability","Microbial variation"],
    detailedExplanation: "DNA replication depends on a coordinated group of enzymes and DNA-binding proteins. Helicase unwinds the parental duplex; topoisomerases relieve torsional stress; primase synthesises short RNA primers; DNA polymerases extend primers; nucleases and specialised polymerase activities remove primers; ligase seals phosphodiester backbone breaks. Sliding clamps and clamp loaders increase polymerase processivity and coordinate synthesis at the replication fork. Genetic mechanisms must be interpreted in the context of the organism, genome and cellular state. Although many principles are shared, bacteria differ in chromosome structure, gene regulation, replication proteins and mobile genetic elements. Distinguish a general principle from a model-organism example, and avoid assuming that every genetic event has an observable phenotypic effect.",
    scientificMechanisms: [
      "Helicase uses energy to separate strands. Single-strand binding proteins prevent reannealing. DNA polymerase selects complementary deoxyribonucleotides and catalyses phosphodiester-bond formation, while proofreading exonuclease activity improves fidelity in many polymerases. Topoisomerases transiently break and reseal DNA to manage supercoiling. The replisome coordinates leading- and lagging-strand synthesis.",
      "Genetic information is maintained and used through coordinated processes of DNA replication, repair, recombination, transcription and translation. These processes interact: errors or regulatory changes in one stage can influence downstream RNA, protein and phenotype.",
      "Experimental analysis commonly combines sequence information with functional evidence, such as expression measurements, mutant phenotypes, complementation or biochemical assays. Correlation alone does not establish that a particular sequence change causes a phenotype."
    ],
    equationsAndFormulas: [
      { name: "Molecular relationship", expression: "The net polymerisation reaction releases pyrophosphate (PPi) when a deoxynucleoside triphosphate is incorporated into DNA. Hydrolysis of PPi helps drive the reaction forward.", meaning: "Use the relationship as a guide to the molecular principle. Define the terms and identify any assumptions or organism-specific exceptions." },
      { name: "Complementary DNA base pairing", expression: "A pairs with T; G pairs with C", meaning: "In RNA, uracil (U) replaces thymine (T), so A pairs with U in standard RNA-DNA or RNA-RNA pairing contexts." }
    ],
    scientificExamples: [
      "In E. coli, DNA polymerase III is the major replicative polymerase, DNA polymerase I participates in primer removal and gap filling, and DNA ligase seals nicks.",
      "Comparative sequence analysis can identify conserved genes, distinguish strains and generate hypotheses about evolutionary relationships; functional experiments are needed to test many such hypotheses."
    ],
    realWorldApplications: [
      "Replication enzymes are important drug targets and laboratory tools. Quinolones target bacterial DNA gyrase/topoisomerase IV, while DNA polymerases are central to PCR and sequencing technologies.",
      "Molecular investigations should include appropriate controls, contamination prevention, validated primers or probes, reproducible methods and cautious interpretation of sequence or expression data."
    ],
    diagramsAndIllustrations: [
      { type: "flowchart", title: "Enzymes Involved in DNA Replication — molecular sequence", steps: ["Identify the genetic template or signal","Recruit the relevant proteins or molecular machinery","Carry out the molecular event","Process, proofread or regulate the product","Determine the effect on gene expression or genome stability","Evaluate biological and experimental significance"] },
      { type: "comparison", title: "Enzymes Involved in DNA Replication — evidence framework", items: [{ label: "Molecular evidence", description: "Sequence, structure or biochemical interaction." }, { label: "Cellular evidence", description: "Effect on replication, expression, survival or phenotype." }, { label: "Controls", description: "Reference strains, negative controls and appropriate replicates." }, { label: "Interpretation", description: "Separate direct evidence from inference and acknowledge limitations." }] }
    ],
    commonMisconceptions: [
      "Every mutation is harmful; effects can be deleterious, neutral or beneficial depending on context.",
      "A gene sequence alone determines phenotype; regulation, genetic background and environment also influence phenotype.",
      "Horizontal gene transfer and mutation are the same process; mutation changes sequence within a lineage, whereas horizontal transfer moves genetic material between organisms or lineages."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define enzymes involved in dna replication and state its central role in microbial genetics.", answer: "DNA replication depends on a coordinated group of enzymes and DNA-binding proteins. Helicase unwinds the parental duplex; topoisomerases relieve torsional stress; primase synthesises short RNA primers; DNA polymerases extend primers; nucleases and specialised polymerase activities remove primers; ligase seals phosphodiester backbone breaks. Sliding clamps and clamp loaders increase polymerase processivity and coordin" },
      { type: "mechanism", question: "Describe the key molecular events in their correct order.", answer: "Helicase uses energy to separate strands. Single-strand binding proteins prevent reannealing. DNA polymerase selects complementary deoxyribonucleotides and catalyses phosphodiester-bond formation, while proofreading exonuclease activity improves fidelity in many polymerases. Topoisomerases transiently break and reseal DNA to manage supercoiling. The replisome coordinates leading- and lagging-strand synthesis." },
      { type: "interpretation", question: "Explain the molecular relationship or principle presented in this lesson.", answer: "The net polymerisation reaction releases pyrophosphate (PPi) when a deoxynucleoside triphosphate is incorporated into DNA. Hydrolysis of PPi helps drive the reaction forward. The relationship should be interpreted using its defined terms and the biological context described in the lesson." },
      { type: "application", question: "Give one microbial example and explain its practical or research significance.", answer: "In E. coli, DNA polymerase III is the major replicative polymerase, DNA polymerase I participates in primer removal and gap filling, and DNA ligase seals nicks. Replication enzymes are important drug targets and laboratory tools. Quinolones target bacterial DNA gyrase/topoisomerase IV, while DNA polymerases are central to PCR and sequencing technologies." }
    ],
    lessonSummary: "Enzymes Involved in DNA Replication is a fundamental topic in microbial genetics because it explains how genetic information is stored, copied, expressed, regulated or altered. A complete understanding connects molecular mechanisms to cellular outcomes, considers organism-specific variation and uses controlled experimental evidence to support conclusions.",
    references: ["Snyder & Champness, Molecular Genetics of Bacteria, 4th ed.","Madigan et al., Brock Biology of Microorganisms, 16th ed.","Watson et al., Molecular Biology of the Gene, 7th ed."]
  }),
  createLesson({
    id: "mic204-06",
    courseCode: "MIC204",
    courseTitle: "Microbial Genetics",
    discipline: "Microbiology",
    title: "DNA Damage and Repair",
    academicLevel: "200L",
    duration: "60 minutes",
    learningObjectives: [
      "Explain dna damage and repair and its significance in microbial genetics.",
      "Identify the major molecules, enzymes or regulatory components involved.",
      "Describe the molecular mechanism in the correct sequence.",
      "Interpret relevant genetic information, molecular relationships or experimental evidence.",
      "Relate the topic to microbial variation, biotechnology or antimicrobial resistance."
    ],
    keyConcepts: ["Genome organisation","Nucleotide sequence","Gene expression","Molecular mechanism","Genetic stability","Microbial variation"],
    detailedExplanation: "DNA is continually exposed to damage from endogenous processes and environmental agents. Damage includes oxidised bases, alkylated bases, deamination, mismatches, abasic sites, single- and double-strand breaks, and bulky lesions caused by ultraviolet radiation or chemicals. If damage is not repaired before replication, it may cause mutation, replication arrest or cell death. DNA repair pathways preserve genome integrity but are not error-free in every circumstance. Genetic mechanisms must be interpreted in the context of the organism, genome and cellular state. Although many principles are shared, bacteria differ in chromosome structure, gene regulation, replication proteins and mobile genetic elements. Distinguish a general principle from a model-organism example, and avoid assuming that every genetic event has an observable phenotypic effect.",
    scientificMechanisms: [
      "Mismatch repair corrects some replication errors that escape proofreading. Base-excision repair removes damaged bases and replaces the affected nucleotide. Nucleotide-excision repair removes short oligonucleotides containing bulky lesions. Direct reversal repairs selected chemical modifications. Recombination-based pathways help recover broken or stalled replication forks. The SOS response in some bacteria induces a broad DNA-damage response and can increase error-prone repair activity.",
      "Genetic information is maintained and used through coordinated processes of DNA replication, repair, recombination, transcription and translation. These processes interact: errors or regulatory changes in one stage can influence downstream RNA, protein and phenotype.",
      "Experimental analysis commonly combines sequence information with functional evidence, such as expression measurements, mutant phenotypes, complementation or biochemical assays. Correlation alone does not establish that a particular sequence change causes a phenotype."
    ],
    equationsAndFormulas: [
      { name: "Molecular relationship", expression: "Mutation frequency is distinct from mutation rate: frequency is the proportion of mutants observed in a population, whereas rate estimates the probability of mutation per cell division or genome replication event.", meaning: "Use the relationship as a guide to the molecular principle. Define the terms and identify any assumptions or organism-specific exceptions." },
      { name: "Complementary DNA base pairing", expression: "A pairs with T; G pairs with C", meaning: "In RNA, uracil (U) replaces thymine (T), so A pairs with U in standard RNA-DNA or RNA-RNA pairing contexts." }
    ],
    scientificExamples: [
      "UV radiation can create pyrimidine dimers. In E. coli, nucleotide-excision repair proteins recognise and remove many bulky UV-induced lesions.",
      "Comparative sequence analysis can identify conserved genes, distinguish strains and generate hypotheses about evolutionary relationships; functional experiments are needed to test many such hypotheses."
    ],
    realWorldApplications: [
      "DNA repair is relevant to mutagenesis, antimicrobial action, bacterial evolution, cancer biology, radiation biology and safe laboratory handling of mutagenic agents.",
      "Molecular investigations should include appropriate controls, contamination prevention, validated primers or probes, reproducible methods and cautious interpretation of sequence or expression data."
    ],
    diagramsAndIllustrations: [
      { type: "flowchart", title: "DNA Damage and Repair — molecular sequence", steps: ["Identify the genetic template or signal","Recruit the relevant proteins or molecular machinery","Carry out the molecular event","Process, proofread or regulate the product","Determine the effect on gene expression or genome stability","Evaluate biological and experimental significance"] },
      { type: "comparison", title: "DNA Damage and Repair — evidence framework", items: [{ label: "Molecular evidence", description: "Sequence, structure or biochemical interaction." }, { label: "Cellular evidence", description: "Effect on replication, expression, survival or phenotype." }, { label: "Controls", description: "Reference strains, negative controls and appropriate replicates." }, { label: "Interpretation", description: "Separate direct evidence from inference and acknowledge limitations." }] }
    ],
    commonMisconceptions: [
      "Every mutation is harmful; effects can be deleterious, neutral or beneficial depending on context.",
      "A gene sequence alone determines phenotype; regulation, genetic background and environment also influence phenotype.",
      "Horizontal gene transfer and mutation are the same process; mutation changes sequence within a lineage, whereas horizontal transfer moves genetic material between organisms or lineages."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define dna damage and repair and state its central role in microbial genetics.", answer: "DNA is continually exposed to damage from endogenous processes and environmental agents. Damage includes oxidised bases, alkylated bases, deamination, mismatches, abasic sites, single- and double-strand breaks, and bulky lesions caused by ultraviolet radiation or chemicals. If damage is not repaired before replication, it may cause mutation, replication arrest or cell death. DNA repair pathways preserve genome integr" },
      { type: "mechanism", question: "Describe the key molecular events in their correct order.", answer: "Mismatch repair corrects some replication errors that escape proofreading. Base-excision repair removes damaged bases and replaces the affected nucleotide. Nucleotide-excision repair removes short oligonucleotides containing bulky lesions. Direct reversal repairs selected chemical modifications. Recombination-based pathways help recover broken or stalled replication forks. The SOS response in some bacteria induces a broad DNA-damage response and can increase error-prone repair activity." },
      { type: "interpretation", question: "Explain the molecular relationship or principle presented in this lesson.", answer: "Mutation frequency is distinct from mutation rate: frequency is the proportion of mutants observed in a population, whereas rate estimates the probability of mutation per cell division or genome replication event. The relationship should be interpreted using its defined terms and the biological context described in the lesson." },
      { type: "application", question: "Give one microbial example and explain its practical or research significance.", answer: "UV radiation can create pyrimidine dimers. In E. coli, nucleotide-excision repair proteins recognise and remove many bulky UV-induced lesions. DNA repair is relevant to mutagenesis, antimicrobial action, bacterial evolution, cancer biology, radiation biology and safe laboratory handling of mutagenic agents." }
    ],
    lessonSummary: "DNA Damage and Repair is a fundamental topic in microbial genetics because it explains how genetic information is stored, copied, expressed, regulated or altered. A complete understanding connects molecular mechanisms to cellular outcomes, considers organism-specific variation and uses controlled experimental evidence to support conclusions.",
    references: ["Snyder & Champness, Molecular Genetics of Bacteria, 4th ed.","Madigan et al., Brock Biology of Microorganisms, 16th ed.","Watson et al., Molecular Biology of the Gene, 7th ed."]
  }),
  createLesson({
    id: "mic204-07",
    courseCode: "MIC204",
    courseTitle: "Microbial Genetics",
    discipline: "Microbiology",
    title: "Transcription",
    academicLevel: "200L",
    duration: "60 minutes",
    learningObjectives: [
      "Explain transcription and its significance in microbial genetics.",
      "Identify the major molecules, enzymes or regulatory components involved.",
      "Describe the molecular mechanism in the correct sequence.",
      "Interpret relevant genetic information, molecular relationships or experimental evidence.",
      "Relate the topic to microbial variation, biotechnology or antimicrobial resistance."
    ],
    keyConcepts: ["Genome organisation","Nucleotide sequence","Gene expression","Molecular mechanism","Genetic stability","Microbial variation"],
    detailedExplanation: "Transcription is the synthesis of RNA from a DNA template. In bacteria, RNA polymerase binds promoter DNA with the help of a sigma factor, locally opens the DNA duplex and begins RNA synthesis. The RNA chain grows 5′ to 3′ while the polymerase reads the template strand 3′ to 5′. Transcription proceeds through initiation, elongation and termination. The RNA sequence is complementary to the template strand and resembles the coding strand except that uracil replaces thymine. Genetic mechanisms must be interpreted in the context of the organism, genome and cellular state. Although many principles are shared, bacteria differ in chromosome structure, gene regulation, replication proteins and mobile genetic elements. Distinguish a general principle from a model-organism example, and avoid assuming that every genetic event has an observable phenotypic effect.",
    scientificMechanisms: [
      "Sigma factors help direct bacterial RNA polymerase to promoter sequences. After promoter escape, the core enzyme elongates the transcript. Termination may be intrinsic, involving RNA structures and sequence signals, or factor-dependent, such as Rho-mediated termination. Because bacteria lack a nuclear envelope, ribosomes can begin translating some mRNAs before transcription is complete.",
      "Genetic information is maintained and used through coordinated processes of DNA replication, repair, recombination, transcription and translation. These processes interact: errors or regulatory changes in one stage can influence downstream RNA, protein and phenotype.",
      "Experimental analysis commonly combines sequence information with functional evidence, such as expression measurements, mutant phenotypes, complementation or biochemical assays. Correlation alone does not establish that a particular sequence change causes a phenotype."
    ],
    equationsAndFormulas: [
      { name: "Molecular relationship", expression: "RNA polymerase adds ribonucleoside triphosphates to the 3′ end of the growing RNA: ATP, GTP, CTP and UTP supply both nucleotide units and reaction energy.", meaning: "Use the relationship as a guide to the molecular principle. Define the terms and identify any assumptions or organism-specific exceptions." },
      { name: "Complementary DNA base pairing", expression: "A pairs with T; G pairs with C", meaning: "In RNA, uracil (U) replaces thymine (T), so A pairs with U in standard RNA-DNA or RNA-RNA pairing contexts." }
    ],
    scientificExamples: [
      "The E. coli lac operon is transcribed as a polycistronic mRNA when regulatory conditions favour expression of lactose-utilisation genes.",
      "Comparative sequence analysis can identify conserved genes, distinguish strains and generate hypotheses about evolutionary relationships; functional experiments are needed to test many such hypotheses."
    ],
    realWorldApplications: [
      "Transcription is a major control point in gene expression and is targeted by selected antibiotics and used in transcriptomic and molecular biology methods.",
      "Molecular investigations should include appropriate controls, contamination prevention, validated primers or probes, reproducible methods and cautious interpretation of sequence or expression data."
    ],
    diagramsAndIllustrations: [
      { type: "flowchart", title: "Transcription — molecular sequence", steps: ["Identify the genetic template or signal","Recruit the relevant proteins or molecular machinery","Carry out the molecular event","Process, proofread or regulate the product","Determine the effect on gene expression or genome stability","Evaluate biological and experimental significance"] },
      { type: "comparison", title: "Transcription — evidence framework", items: [{ label: "Molecular evidence", description: "Sequence, structure or biochemical interaction." }, { label: "Cellular evidence", description: "Effect on replication, expression, survival or phenotype." }, { label: "Controls", description: "Reference strains, negative controls and appropriate replicates." }, { label: "Interpretation", description: "Separate direct evidence from inference and acknowledge limitations." }] }
    ],
    commonMisconceptions: [
      "Every mutation is harmful; effects can be deleterious, neutral or beneficial depending on context.",
      "A gene sequence alone determines phenotype; regulation, genetic background and environment also influence phenotype.",
      "Horizontal gene transfer and mutation are the same process; mutation changes sequence within a lineage, whereas horizontal transfer moves genetic material between organisms or lineages."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define transcription and state its central role in microbial genetics.", answer: "Transcription is the synthesis of RNA from a DNA template. In bacteria, RNA polymerase binds promoter DNA with the help of a sigma factor, locally opens the DNA duplex and begins RNA synthesis. The RNA chain grows 5′ to 3′ while the polymerase reads the template strand 3′ to 5′. Transcription proceeds through initiation, elongation and termination. The RNA sequence is complementary to the template strand and resemble" },
      { type: "mechanism", question: "Describe the key molecular events in their correct order.", answer: "Sigma factors help direct bacterial RNA polymerase to promoter sequences. After promoter escape, the core enzyme elongates the transcript. Termination may be intrinsic, involving RNA structures and sequence signals, or factor-dependent, such as Rho-mediated termination. Because bacteria lack a nuclear envelope, ribosomes can begin translating some mRNAs before transcription is complete." },
      { type: "interpretation", question: "Explain the molecular relationship or principle presented in this lesson.", answer: "RNA polymerase adds ribonucleoside triphosphates to the 3′ end of the growing RNA: ATP, GTP, CTP and UTP supply both nucleotide units and reaction energy. The relationship should be interpreted using its defined terms and the biological context described in the lesson." },
      { type: "application", question: "Give one microbial example and explain its practical or research significance.", answer: "The E. coli lac operon is transcribed as a polycistronic mRNA when regulatory conditions favour expression of lactose-utilisation genes. Transcription is a major control point in gene expression and is targeted by selected antibiotics and used in transcriptomic and molecular biology methods." }
    ],
    lessonSummary: "Transcription is a fundamental topic in microbial genetics because it explains how genetic information is stored, copied, expressed, regulated or altered. A complete understanding connects molecular mechanisms to cellular outcomes, considers organism-specific variation and uses controlled experimental evidence to support conclusions.",
    references: ["Snyder & Champness, Molecular Genetics of Bacteria, 4th ed.","Madigan et al., Brock Biology of Microorganisms, 16th ed.","Watson et al., Molecular Biology of the Gene, 7th ed."]
  }),
  createLesson({
    id: "mic204-08",
    courseCode: "MIC204",
    courseTitle: "Microbial Genetics",
    discipline: "Microbiology",
    title: "The Genetic Code and Translation",
    academicLevel: "200L",
    duration: "60 minutes",
    learningObjectives: [
      "Explain the genetic code and translation and its significance in microbial genetics.",
      "Identify the major molecules, enzymes or regulatory components involved.",
      "Describe the molecular mechanism in the correct sequence.",
      "Interpret relevant genetic information, molecular relationships or experimental evidence.",
      "Relate the topic to microbial variation, biotechnology or antimicrobial resistance."
    ],
    keyConcepts: ["Genome organisation","Nucleotide sequence","Gene expression","Molecular mechanism","Genetic stability","Microbial variation"],
    detailedExplanation: "The genetic code specifies how mRNA nucleotide triplets (codons) correspond to amino acids or translation termination signals. Translation occurs on ribosomes. Initiation establishes the reading frame; elongation adds amino acids according to codon recognition by charged tRNAs; termination occurs when a stop codon is recognised by release factors. The code is degenerate because several codons can specify the same amino acid, but each codon has a defined meaning in a given genetic code. Genetic mechanisms must be interpreted in the context of the organism, genome and cellular state. Although many principles are shared, bacteria differ in chromosome structure, gene regulation, replication proteins and mobile genetic elements. Distinguish a general principle from a model-organism example, and avoid assuming that every genetic event has an observable phenotypic effect.",
    scientificMechanisms: [
      "Aminoacyl-tRNA synthetases attach the correct amino acids to their corresponding tRNAs. The ribosome positions mRNA and tRNAs in its A, P and E sites. Peptide-bond formation is catalysed by the ribosomal peptidyl-transferase centre, which is largely rRNA. GTP hydrolysis supports delivery and translocation. Bacterial translation commonly begins with formylmethionine, although exceptions exist.",
      "Genetic information is maintained and used through coordinated processes of DNA replication, repair, recombination, transcription and translation. These processes interact: errors or regulatory changes in one stage can influence downstream RNA, protein and phenotype.",
      "Experimental analysis commonly combines sequence information with functional evidence, such as expression measurements, mutant phenotypes, complementation or biochemical assays. Correlation alone does not establish that a particular sequence change causes a phenotype."
    ],
    equationsAndFormulas: [
      { name: "Molecular relationship", expression: "The standard genetic code has 64 codons: 61 encode amino acids and 3 are stop codons (UAA, UAG and UGA). AUG commonly serves as an initiation codon and encodes methionine in the standard code.", meaning: "Use the relationship as a guide to the molecular principle. Define the terms and identify any assumptions or organism-specific exceptions." },
      { name: "Complementary DNA base pairing", expression: "A pairs with T; G pairs with C", meaning: "In RNA, uracil (U) replaces thymine (T), so A pairs with U in standard RNA-DNA or RNA-RNA pairing contexts." }
    ],
    scientificExamples: [
      "In bacteria, ribosomes can translate a nascent mRNA while RNA polymerase is still transcribing it. Differences between bacterial and eukaryotic ribosomes contribute to selective antibiotic action.",
      "Comparative sequence analysis can identify conserved genes, distinguish strains and generate hypotheses about evolutionary relationships; functional experiments are needed to test many such hypotheses."
    ],
    realWorldApplications: [
      "Translation knowledge underpins recombinant protein production, antibiotic pharmacology, genetic-code interpretation and the analysis of mutations that alter protein sequence.",
      "Molecular investigations should include appropriate controls, contamination prevention, validated primers or probes, reproducible methods and cautious interpretation of sequence or expression data."
    ],
    diagramsAndIllustrations: [
      { type: "flowchart", title: "The Genetic Code and Translation — molecular sequence", steps: ["Identify the genetic template or signal","Recruit the relevant proteins or molecular machinery","Carry out the molecular event","Process, proofread or regulate the product","Determine the effect on gene expression or genome stability","Evaluate biological and experimental significance"] },
      { type: "comparison", title: "The Genetic Code and Translation — evidence framework", items: [{ label: "Molecular evidence", description: "Sequence, structure or biochemical interaction." }, { label: "Cellular evidence", description: "Effect on replication, expression, survival or phenotype." }, { label: "Controls", description: "Reference strains, negative controls and appropriate replicates." }, { label: "Interpretation", description: "Separate direct evidence from inference and acknowledge limitations." }] }
    ],
    commonMisconceptions: [
      "Every mutation is harmful; effects can be deleterious, neutral or beneficial depending on context.",
      "A gene sequence alone determines phenotype; regulation, genetic background and environment also influence phenotype.",
      "Horizontal gene transfer and mutation are the same process; mutation changes sequence within a lineage, whereas horizontal transfer moves genetic material between organisms or lineages."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define the genetic code and translation and state its central role in microbial genetics.", answer: "The genetic code specifies how mRNA nucleotide triplets (codons) correspond to amino acids or translation termination signals. Translation occurs on ribosomes. Initiation establishes the reading frame; elongation adds amino acids according to codon recognition by charged tRNAs; termination occurs when a stop codon is recognised by release factors. The code is degenerate because several codons can specify the same ami" },
      { type: "mechanism", question: "Describe the key molecular events in their correct order.", answer: "Aminoacyl-tRNA synthetases attach the correct amino acids to their corresponding tRNAs. The ribosome positions mRNA and tRNAs in its A, P and E sites. Peptide-bond formation is catalysed by the ribosomal peptidyl-transferase centre, which is largely rRNA. GTP hydrolysis supports delivery and translocation. Bacterial translation commonly begins with formylmethionine, although exceptions exist." },
      { type: "interpretation", question: "Explain the molecular relationship or principle presented in this lesson.", answer: "The standard genetic code has 64 codons: 61 encode amino acids and 3 are stop codons (UAA, UAG and UGA). AUG commonly serves as an initiation codon and encodes methionine in the standard code. The relationship should be interpreted using its defined terms and the biological context described in the lesson." },
      { type: "application", question: "Give one microbial example and explain its practical or research significance.", answer: "In bacteria, ribosomes can translate a nascent mRNA while RNA polymerase is still transcribing it. Differences between bacterial and eukaryotic ribosomes contribute to selective antibiotic action. Translation knowledge underpins recombinant protein production, antibiotic pharmacology, genetic-code interpretation and the analysis of mutations that alter protein sequence." }
    ],
    lessonSummary: "The Genetic Code and Translation is a fundamental topic in microbial genetics because it explains how genetic information is stored, copied, expressed, regulated or altered. A complete understanding connects molecular mechanisms to cellular outcomes, considers organism-specific variation and uses controlled experimental evidence to support conclusions.",
    references: ["Snyder & Champness, Molecular Genetics of Bacteria, 4th ed.","Madigan et al., Brock Biology of Microorganisms, 16th ed.","Watson et al., Molecular Biology of the Gene, 7th ed."]
  }),
  createLesson({
    id: "mic204-09",
    courseCode: "MIC204",
    courseTitle: "Microbial Genetics",
    discipline: "Microbiology",
    title: "Regulation of Gene Expression",
    academicLevel: "200L",
    duration: "60 minutes",
    learningObjectives: [
      "Explain regulation of gene expression and its significance in microbial genetics.",
      "Identify the major molecules, enzymes or regulatory components involved.",
      "Describe the molecular mechanism in the correct sequence.",
      "Interpret relevant genetic information, molecular relationships or experimental evidence.",
      "Relate the topic to microbial variation, biotechnology or antimicrobial resistance."
    ],
    keyConcepts: ["Genome organisation","Nucleotide sequence","Gene expression","Molecular mechanism","Genetic stability","Microbial variation"],
    detailedExplanation: "Gene expression regulation controls when, where and how much RNA or protein a cell produces. Bacteria respond rapidly to environmental changes by regulating transcription initiation, mRNA stability, translation and protein activity. Regulatory proteins may act as repressors or activators; small molecules can serve as effectors that change regulator activity. Operons allow coordinated expression of genes involved in a shared function. Genetic mechanisms must be interpreted in the context of the organism, genome and cellular state. Although many principles are shared, bacteria differ in chromosome structure, gene regulation, replication proteins and mobile genetic elements. Distinguish a general principle from a model-organism example, and avoid assuming that every genetic event has an observable phenotypic effect.",
    scientificMechanisms: [
      "In a repressible system, a corepressor can activate a repressor and reduce transcription; in an inducible system, an inducer can reduce repressor binding or activate transcription. Alternative sigma factors redirect RNA polymerase to different promoter sets. Attenuation, riboswitches, small RNAs and feedback regulation provide additional control. Regulation conserves resources and coordinates stress responses and metabolism.",
      "Genetic information is maintained and used through coordinated processes of DNA replication, repair, recombination, transcription and translation. These processes interact: errors or regulatory changes in one stage can influence downstream RNA, protein and phenotype.",
      "Experimental analysis commonly combines sequence information with functional evidence, such as expression measurements, mutant phenotypes, complementation or biochemical assays. Correlation alone does not establish that a particular sequence change causes a phenotype."
    ],
    equationsAndFormulas: [
      { name: "Molecular relationship", expression: "Gene expression can be measured at different levels: mRNA abundance, protein abundance or functional activity. These measurements are related but are not interchangeable because translation and protein turnover also affect final protein levels.", meaning: "Use the relationship as a guide to the molecular principle. Define the terms and identify any assumptions or organism-specific exceptions." },
      { name: "Complementary DNA base pairing", expression: "A pairs with T; G pairs with C", meaning: "In RNA, uracil (U) replaces thymine (T), so A pairs with U in standard RNA-DNA or RNA-RNA pairing contexts." }
    ],
    scientificExamples: [
      "The lac operon is induced by lactose-derived allolactose and is subject to catabolite repression; the trp operon is a classic repressible biosynthetic operon.",
      "Comparative sequence analysis can identify conserved genes, distinguish strains and generate hypotheses about evolutionary relationships; functional experiments are needed to test many such hypotheses."
    ],
    realWorldApplications: [
      "Gene regulation is important in microbial adaptation, pathogenesis, biotechnology, synthetic biology and understanding how environmental signals alter phenotype.",
      "Molecular investigations should include appropriate controls, contamination prevention, validated primers or probes, reproducible methods and cautious interpretation of sequence or expression data."
    ],
    diagramsAndIllustrations: [
      { type: "flowchart", title: "Regulation of Gene Expression — molecular sequence", steps: ["Identify the genetic template or signal","Recruit the relevant proteins or molecular machinery","Carry out the molecular event","Process, proofread or regulate the product","Determine the effect on gene expression or genome stability","Evaluate biological and experimental significance"] },
      { type: "comparison", title: "Regulation of Gene Expression — evidence framework", items: [{ label: "Molecular evidence", description: "Sequence, structure or biochemical interaction." }, { label: "Cellular evidence", description: "Effect on replication, expression, survival or phenotype." }, { label: "Controls", description: "Reference strains, negative controls and appropriate replicates." }, { label: "Interpretation", description: "Separate direct evidence from inference and acknowledge limitations." }] }
    ],
    commonMisconceptions: [
      "Every mutation is harmful; effects can be deleterious, neutral or beneficial depending on context.",
      "A gene sequence alone determines phenotype; regulation, genetic background and environment also influence phenotype.",
      "Horizontal gene transfer and mutation are the same process; mutation changes sequence within a lineage, whereas horizontal transfer moves genetic material between organisms or lineages."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define regulation of gene expression and state its central role in microbial genetics.", answer: "Gene expression regulation controls when, where and how much RNA or protein a cell produces. Bacteria respond rapidly to environmental changes by regulating transcription initiation, mRNA stability, translation and protein activity. Regulatory proteins may act as repressors or activators; small molecules can serve as effectors that change regulator activity. Operons allow coordinated expression of genes involved in a" },
      { type: "mechanism", question: "Describe the key molecular events in their correct order.", answer: "In a repressible system, a corepressor can activate a repressor and reduce transcription; in an inducible system, an inducer can reduce repressor binding or activate transcription. Alternative sigma factors redirect RNA polymerase to different promoter sets. Attenuation, riboswitches, small RNAs and feedback regulation provide additional control. Regulation conserves resources and coordinates stress responses and metabolism." },
      { type: "interpretation", question: "Explain the molecular relationship or principle presented in this lesson.", answer: "Gene expression can be measured at different levels: mRNA abundance, protein abundance or functional activity. These measurements are related but are not interchangeable because translation and protein turnover also affect final protein levels. The relationship should be interpreted using its defined terms and the biological context described in the lesson." },
      { type: "application", question: "Give one microbial example and explain its practical or research significance.", answer: "The lac operon is induced by lactose-derived allolactose and is subject to catabolite repression; the trp operon is a classic repressible biosynthetic operon. Gene regulation is important in microbial adaptation, pathogenesis, biotechnology, synthetic biology and understanding how environmental signals alter phenotype." }
    ],
    lessonSummary: "Regulation of Gene Expression is a fundamental topic in microbial genetics because it explains how genetic information is stored, copied, expressed, regulated or altered. A complete understanding connects molecular mechanisms to cellular outcomes, considers organism-specific variation and uses controlled experimental evidence to support conclusions.",
    references: ["Snyder & Champness, Molecular Genetics of Bacteria, 4th ed.","Madigan et al., Brock Biology of Microorganisms, 16th ed.","Watson et al., Molecular Biology of the Gene, 7th ed."]
  }),
  createLesson({
    id: "mic204-10",
    courseCode: "MIC204",
    courseTitle: "Microbial Genetics",
    discipline: "Microbiology",
    title: "Types and Causes of Mutation",
    academicLevel: "200L",
    duration: "60 minutes",
    learningObjectives: [
      "Explain types and causes of mutation and its significance in microbial genetics.",
      "Identify the major molecules, enzymes or regulatory components involved.",
      "Describe the molecular mechanism in the correct sequence.",
      "Interpret relevant genetic information, molecular relationships or experimental evidence.",
      "Relate the topic to microbial variation, biotechnology or antimicrobial resistance."
    ],
    keyConcepts: ["Genome organisation","Nucleotide sequence","Gene expression","Molecular mechanism","Genetic stability","Microbial variation"],
    detailedExplanation: "A mutation is a heritable change in genetic material. Small-scale mutations include base substitutions, insertions and deletions; larger changes include duplications, inversions, translocations and genome rearrangements. Substitutions may be silent, missense or nonsense depending on their effect on a coding sequence. Insertions or deletions not in multiples of three can cause frameshifts in protein-coding regions. Mutations may arise spontaneously through replication errors or chemical instability, or be induced by physical and chemical mutagens. Genetic mechanisms must be interpreted in the context of the organism, genome and cellular state. Although many principles are shared, bacteria differ in chromosome structure, gene regulation, replication proteins and mobile genetic elements. Distinguish a general principle from a model-organism example, and avoid assuming that every genetic event has an observable phenotypic effect.",
    scientificMechanisms: [
      "DNA polymerase errors, spontaneous base changes and oxidative damage can generate mutations. Mutagens may modify bases, intercalate between base pairs or damage DNA directly. Repair systems reduce the probability that damage becomes a permanent mutation. The phenotypic effect depends on the location of the change, gene function, genetic background and environment; many mutations are neutral under a particular condition.",
      "Genetic information is maintained and used through coordinated processes of DNA replication, repair, recombination, transcription and translation. These processes interact: errors or regulatory changes in one stage can influence downstream RNA, protein and phenotype.",
      "Experimental analysis commonly combines sequence information with functional evidence, such as expression measurements, mutant phenotypes, complementation or biochemical assays. Correlation alone does not establish that a particular sequence change causes a phenotype."
    ],
    equationsAndFormulas: [
      { name: "Molecular relationship", expression: "A frameshift occurs when an insertion or deletion changes the reading frame; an indel of three nucleotides may add or remove an amino acid without shifting downstream codons.", meaning: "Use the relationship as a guide to the molecular principle. Define the terms and identify any assumptions or organism-specific exceptions." },
      { name: "Complementary DNA base pairing", expression: "A pairs with T; G pairs with C", meaning: "In RNA, uracil (U) replaces thymine (T), so A pairs with U in standard RNA-DNA or RNA-RNA pairing contexts." }
    ],
    scientificExamples: [
      "A point mutation in a bacterial target gene can alter an antibiotic-binding site, while a promoter mutation can change the expression level of a resistance determinant.",
      "Comparative sequence analysis can identify conserved genes, distinguish strains and generate hypotheses about evolutionary relationships; functional experiments are needed to test many such hypotheses."
    ],
    realWorldApplications: [
      "Mutation is a source of genetic variation and a driver of microbial evolution. Understanding mutagens and mutation assays is important in research safety and antimicrobial-resistance studies.",
      "Molecular investigations should include appropriate controls, contamination prevention, validated primers or probes, reproducible methods and cautious interpretation of sequence or expression data."
    ],
    diagramsAndIllustrations: [
      { type: "flowchart", title: "Types and Causes of Mutation — molecular sequence", steps: ["Identify the genetic template or signal","Recruit the relevant proteins or molecular machinery","Carry out the molecular event","Process, proofread or regulate the product","Determine the effect on gene expression or genome stability","Evaluate biological and experimental significance"] },
      { type: "comparison", title: "Types and Causes of Mutation — evidence framework", items: [{ label: "Molecular evidence", description: "Sequence, structure or biochemical interaction." }, { label: "Cellular evidence", description: "Effect on replication, expression, survival or phenotype." }, { label: "Controls", description: "Reference strains, negative controls and appropriate replicates." }, { label: "Interpretation", description: "Separate direct evidence from inference and acknowledge limitations." }] }
    ],
    commonMisconceptions: [
      "Every mutation is harmful; effects can be deleterious, neutral or beneficial depending on context.",
      "A gene sequence alone determines phenotype; regulation, genetic background and environment also influence phenotype.",
      "Horizontal gene transfer and mutation are the same process; mutation changes sequence within a lineage, whereas horizontal transfer moves genetic material between organisms or lineages."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define types and causes of mutation and state its central role in microbial genetics.", answer: "A mutation is a heritable change in genetic material. Small-scale mutations include base substitutions, insertions and deletions; larger changes include duplications, inversions, translocations and genome rearrangements. Substitutions may be silent, missense or nonsense depending on their effect on a coding sequence. Insertions or deletions not in multiples of three can cause frameshifts in protein-coding regions. Mu" },
      { type: "mechanism", question: "Describe the key molecular events in their correct order.", answer: "DNA polymerase errors, spontaneous base changes and oxidative damage can generate mutations. Mutagens may modify bases, intercalate between base pairs or damage DNA directly. Repair systems reduce the probability that damage becomes a permanent mutation. The phenotypic effect depends on the location of the change, gene function, genetic background and environment; many mutations are neutral under a particular condition." },
      { type: "interpretation", question: "Explain the molecular relationship or principle presented in this lesson.", answer: "A frameshift occurs when an insertion or deletion changes the reading frame; an indel of three nucleotides may add or remove an amino acid without shifting downstream codons. The relationship should be interpreted using its defined terms and the biological context described in the lesson." },
      { type: "application", question: "Give one microbial example and explain its practical or research significance.", answer: "A point mutation in a bacterial target gene can alter an antibiotic-binding site, while a promoter mutation can change the expression level of a resistance determinant. Mutation is a source of genetic variation and a driver of microbial evolution. Understanding mutagens and mutation assays is important in research safety and antimicrobial-resistance studies." }
    ],
    lessonSummary: "Types and Causes of Mutation is a fundamental topic in microbial genetics because it explains how genetic information is stored, copied, expressed, regulated or altered. A complete understanding connects molecular mechanisms to cellular outcomes, considers organism-specific variation and uses controlled experimental evidence to support conclusions.",
    references: ["Snyder & Champness, Molecular Genetics of Bacteria, 4th ed.","Madigan et al., Brock Biology of Microorganisms, 16th ed.","Watson et al., Molecular Biology of the Gene, 7th ed."]
  })
];

export default mic204Lessons01to10;
