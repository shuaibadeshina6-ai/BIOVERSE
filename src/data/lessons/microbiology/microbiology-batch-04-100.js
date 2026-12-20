import createLesson from "../../lessonStructure.js";

// BIOVERSE — Batch 04: 100 research-intensive Microbiology lessons.
// The 96 doctoral lessons follow the official MIC701–MIC706 course outlines.
// Four remaining official postgraduate topics complete the 100-lesson batch.

const topics = [
  {
    "courseCode": "MIC701",
    "courseTitle": "Advanced Research Methods in Microbiology",
    "academicLevel": "PHD",
    "title": "Research Philosophy and Scientific Inquiry",
    "focus": "Research Philosophy and Scientific Inquiry in the context of advanced research methods in microbiology: Research philosophy, epistemology, original questions, evidence synthesis, experimental design, reproducibility, advanced statistics and doctoral defence.",
    "serial": 1,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC701",
    "courseTitle": "Advanced Research Methods in Microbiology",
    "academicLevel": "PHD",
    "title": "Nature and Philosophy of Scientific Research",
    "focus": "Nature and Philosophy of Scientific Research in the context of advanced research methods in microbiology: Research philosophy, epistemology, original questions, evidence synthesis, experimental design, reproducibility, advanced statistics and doctoral defence.",
    "serial": 2,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC701",
    "courseTitle": "Advanced Research Methods in Microbiology",
    "academicLevel": "PHD",
    "title": "Quantitative, Qualitative and Mixed Methods",
    "focus": "Quantitative, Qualitative and Mixed Methods in the context of advanced research methods in microbiology: Research philosophy, epistemology, original questions, evidence synthesis, experimental design, reproducibility, advanced statistics and doctoral defence.",
    "serial": 3,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC701",
    "courseTitle": "Advanced Research Methods in Microbiology",
    "academicLevel": "PHD",
    "title": "Developing Original Research Questions",
    "focus": "Developing Original Research Questions in the context of advanced research methods in microbiology: Research philosophy, epistemology, original questions, evidence synthesis, experimental design, reproducibility, advanced statistics and doctoral defence.",
    "serial": 4,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC701",
    "courseTitle": "Advanced Research Methods in Microbiology",
    "academicLevel": "PHD",
    "title": "Literature Review and Research Development",
    "focus": "Literature Review and Research Development in the context of advanced research methods in microbiology: Research philosophy, epistemology, original questions, evidence synthesis, experimental design, reproducibility, advanced statistics and doctoral defence.",
    "serial": 5,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC701",
    "courseTitle": "Advanced Research Methods in Microbiology",
    "academicLevel": "PHD",
    "title": "Critical Evaluation of Scientific Literature",
    "focus": "Critical Evaluation of Scientific Literature in the context of advanced research methods in microbiology: Research philosophy, epistemology, original questions, evidence synthesis, experimental design, reproducibility, advanced statistics and doctoral defence.",
    "serial": 6,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC701",
    "courseTitle": "Advanced Research Methods in Microbiology",
    "academicLevel": "PHD",
    "title": "Systematic and Scoping Reviews",
    "focus": "Systematic and Scoping Reviews in the context of advanced research methods in microbiology: Research philosophy, epistemology, original questions, evidence synthesis, experimental design, reproducibility, advanced statistics and doctoral defence.",
    "serial": 7,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC701",
    "courseTitle": "Advanced Research Methods in Microbiology",
    "academicLevel": "PHD",
    "title": "Identifying Knowledge Gaps and Research Novelty",
    "focus": "Identifying Knowledge Gaps and Research Novelty in the context of advanced research methods in microbiology: Research philosophy, epistemology, original questions, evidence synthesis, experimental design, reproducibility, advanced statistics and doctoral defence.",
    "serial": 8,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC701",
    "courseTitle": "Advanced Research Methods in Microbiology",
    "academicLevel": "PHD",
    "title": "Advanced Experimental Design",
    "focus": "Advanced Experimental Design in the context of advanced research methods in microbiology: Research philosophy, epistemology, original questions, evidence synthesis, experimental design, reproducibility, advanced statistics and doctoral defence.",
    "serial": 9,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC701",
    "courseTitle": "Advanced Research Methods in Microbiology",
    "academicLevel": "PHD",
    "title": "Hypothesis Development and Variable Identification",
    "focus": "Hypothesis Development and Variable Identification in the context of advanced research methods in microbiology: Research philosophy, epistemology, original questions, evidence synthesis, experimental design, reproducibility, advanced statistics and doctoral defence.",
    "serial": 10,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC701",
    "courseTitle": "Advanced Research Methods in Microbiology",
    "academicLevel": "PHD",
    "title": "Sampling, Replication and Experimental Controls",
    "focus": "Sampling, Replication and Experimental Controls in the context of advanced research methods in microbiology: Research philosophy, epistemology, original questions, evidence synthesis, experimental design, reproducibility, advanced statistics and doctoral defence.",
    "serial": 11,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC701",
    "courseTitle": "Advanced Research Methods in Microbiology",
    "academicLevel": "PHD",
    "title": "Reproducibility and Research Validation",
    "focus": "Reproducibility and Research Validation in the context of advanced research methods in microbiology: Research philosophy, epistemology, original questions, evidence synthesis, experimental design, reproducibility, advanced statistics and doctoral defence.",
    "serial": 12,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC701",
    "courseTitle": "Advanced Research Methods in Microbiology",
    "academicLevel": "PHD",
    "title": "Advanced Data Analysis and Research Communication",
    "focus": "Advanced Data Analysis and Research Communication in the context of advanced research methods in microbiology: Research philosophy, epistemology, original questions, evidence synthesis, experimental design, reproducibility, advanced statistics and doctoral defence.",
    "serial": 13,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC701",
    "courseTitle": "Advanced Research Methods in Microbiology",
    "academicLevel": "PHD",
    "title": "Statistical Reasoning and Model Selection",
    "focus": "Statistical Reasoning and Model Selection in the context of advanced research methods in microbiology: Research philosophy, epistemology, original questions, evidence synthesis, experimental design, reproducibility, advanced statistics and doctoral defence.",
    "serial": 14,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC701",
    "courseTitle": "Advanced Research Methods in Microbiology",
    "academicLevel": "PHD",
    "title": "Interpretation of Complex Research Findings",
    "focus": "Interpretation of Complex Research Findings in the context of advanced research methods in microbiology: Research philosophy, epistemology, original questions, evidence synthesis, experimental design, reproducibility, advanced statistics and doctoral defence.",
    "serial": 15,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC701",
    "courseTitle": "Advanced Research Methods in Microbiology",
    "academicLevel": "PHD",
    "title": "Doctoral Proposal and Research Defence",
    "focus": "Doctoral Proposal and Research Defence in the context of advanced research methods in microbiology: Research philosophy, epistemology, original questions, evidence synthesis, experimental design, reproducibility, advanced statistics and doctoral defence.",
    "serial": 16,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC702",
    "courseTitle": "Advanced Microbial Genomics and Bioinformatics",
    "academicLevel": "PHD",
    "title": "Advanced Genomic Technologies",
    "focus": "Advanced Genomic Technologies in the context of advanced microbial genomics and bioinformatics: Advanced sequencing, genome assembly, comparative and functional genomics, metagenomics, transcriptomics, reproducible computation and genomic epidemiology.",
    "serial": 1,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC702",
    "courseTitle": "Advanced Microbial Genomics and Bioinformatics",
    "academicLevel": "PHD",
    "title": "Next-Generation and Long-Read Sequencing",
    "focus": "Next-Generation and Long-Read Sequencing in the context of advanced microbial genomics and bioinformatics: Advanced sequencing, genome assembly, comparative and functional genomics, metagenomics, transcriptomics, reproducible computation and genomic epidemiology.",
    "serial": 2,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC702",
    "courseTitle": "Advanced Microbial Genomics and Bioinformatics",
    "academicLevel": "PHD",
    "title": "Sequencing Quality and Experimental Design",
    "focus": "Sequencing Quality and Experimental Design in the context of advanced microbial genomics and bioinformatics: Advanced sequencing, genome assembly, comparative and functional genomics, metagenomics, transcriptomics, reproducible computation and genomic epidemiology.",
    "serial": 3,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC702",
    "courseTitle": "Advanced Microbial Genomics and Bioinformatics",
    "academicLevel": "PHD",
    "title": "Genome Assembly and Quality Assessment",
    "focus": "Genome Assembly and Quality Assessment in the context of advanced microbial genomics and bioinformatics: Advanced sequencing, genome assembly, comparative and functional genomics, metagenomics, transcriptomics, reproducible computation and genomic epidemiology.",
    "serial": 4,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC702",
    "courseTitle": "Advanced Microbial Genomics and Bioinformatics",
    "academicLevel": "PHD",
    "title": "Comparative and Functional Genomics",
    "focus": "Comparative and Functional Genomics in the context of advanced microbial genomics and bioinformatics: Advanced sequencing, genome assembly, comparative and functional genomics, metagenomics, transcriptomics, reproducible computation and genomic epidemiology.",
    "serial": 5,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC702",
    "courseTitle": "Advanced Microbial Genomics and Bioinformatics",
    "academicLevel": "PHD",
    "title": "Comparative Genome Analysis",
    "focus": "Comparative Genome Analysis in the context of advanced microbial genomics and bioinformatics: Advanced sequencing, genome assembly, comparative and functional genomics, metagenomics, transcriptomics, reproducible computation and genomic epidemiology.",
    "serial": 6,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC702",
    "courseTitle": "Advanced Microbial Genomics and Bioinformatics",
    "academicLevel": "PHD",
    "title": "Genome Annotation and Functional Prediction",
    "focus": "Genome Annotation and Functional Prediction in the context of advanced microbial genomics and bioinformatics: Advanced sequencing, genome assembly, comparative and functional genomics, metagenomics, transcriptomics, reproducible computation and genomic epidemiology.",
    "serial": 7,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC702",
    "courseTitle": "Advanced Microbial Genomics and Bioinformatics",
    "academicLevel": "PHD",
    "title": "Phylogenomics and Evolutionary Inference",
    "focus": "Phylogenomics and Evolutionary Inference in the context of advanced microbial genomics and bioinformatics: Advanced sequencing, genome assembly, comparative and functional genomics, metagenomics, transcriptomics, reproducible computation and genomic epidemiology.",
    "serial": 8,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC702",
    "courseTitle": "Advanced Microbial Genomics and Bioinformatics",
    "academicLevel": "PHD",
    "title": "Metagenomics and Transcriptomics",
    "focus": "Metagenomics and Transcriptomics in the context of advanced microbial genomics and bioinformatics: Advanced sequencing, genome assembly, comparative and functional genomics, metagenomics, transcriptomics, reproducible computation and genomic epidemiology.",
    "serial": 9,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC702",
    "courseTitle": "Advanced Microbial Genomics and Bioinformatics",
    "academicLevel": "PHD",
    "title": "Shotgun Metagenomic Analysis",
    "focus": "Shotgun Metagenomic Analysis in the context of advanced microbial genomics and bioinformatics: Advanced sequencing, genome assembly, comparative and functional genomics, metagenomics, transcriptomics, reproducible computation and genomic epidemiology.",
    "serial": 10,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC702",
    "courseTitle": "Advanced Microbial Genomics and Bioinformatics",
    "academicLevel": "PHD",
    "title": "16S rRNA and Marker-Gene Approaches",
    "focus": "16S rRNA and Marker-Gene Approaches in the context of advanced microbial genomics and bioinformatics: Advanced sequencing, genome assembly, comparative and functional genomics, metagenomics, transcriptomics, reproducible computation and genomic epidemiology.",
    "serial": 11,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC702",
    "courseTitle": "Advanced Microbial Genomics and Bioinformatics",
    "academicLevel": "PHD",
    "title": "Microbial Transcriptomics",
    "focus": "Microbial Transcriptomics in the context of advanced microbial genomics and bioinformatics: Advanced sequencing, genome assembly, comparative and functional genomics, metagenomics, transcriptomics, reproducible computation and genomic epidemiology.",
    "serial": 12,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC702",
    "courseTitle": "Advanced Microbial Genomics and Bioinformatics",
    "academicLevel": "PHD",
    "title": "Computational Microbiology and Research Applications",
    "focus": "Computational Microbiology and Research Applications in the context of advanced microbial genomics and bioinformatics: Advanced sequencing, genome assembly, comparative and functional genomics, metagenomics, transcriptomics, reproducible computation and genomic epidemiology.",
    "serial": 13,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC702",
    "courseTitle": "Advanced Microbial Genomics and Bioinformatics",
    "academicLevel": "PHD",
    "title": "Bioinformatics Workflows and Reproducibility",
    "focus": "Bioinformatics Workflows and Reproducibility in the context of advanced microbial genomics and bioinformatics: Advanced sequencing, genome assembly, comparative and functional genomics, metagenomics, transcriptomics, reproducible computation and genomic epidemiology.",
    "serial": 14,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC702",
    "courseTitle": "Advanced Microbial Genomics and Bioinformatics",
    "academicLevel": "PHD",
    "title": "Genomic Epidemiology and Pathogen Surveillance",
    "focus": "Genomic Epidemiology and Pathogen Surveillance in the context of advanced microbial genomics and bioinformatics: Advanced sequencing, genome assembly, comparative and functional genomics, metagenomics, transcriptomics, reproducible computation and genomic epidemiology.",
    "serial": 15,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC702",
    "courseTitle": "Advanced Microbial Genomics and Bioinformatics",
    "academicLevel": "PHD",
    "title": "Integrative Multi-Omics Research",
    "focus": "Integrative Multi-Omics Research in the context of advanced microbial genomics and bioinformatics: Advanced sequencing, genome assembly, comparative and functional genomics, metagenomics, transcriptomics, reproducible computation and genomic epidemiology.",
    "serial": 16,
    "diagram": "gene_regulation"
  },
  {
    "courseCode": "MIC703",
    "courseTitle": "Advanced Host-Microbe Interactions",
    "academicLevel": "PHD",
    "title": "Molecular Foundations of Host-Microbe Interactions",
    "focus": "Molecular Foundations of Host-Microbe Interactions in the context of advanced host-microbe interactions: Molecular recognition, host signalling, microbiome ecology, immune regulation, experimental models, data analysis and translational host-microbe research.",
    "serial": 1,
    "diagram": "t_cell_synapse"
  },
  {
    "courseCode": "MIC703",
    "courseTitle": "Advanced Host-Microbe Interactions",
    "academicLevel": "PHD",
    "title": "Recognition of Microbial Structures by Host Cells",
    "focus": "Recognition of Microbial Structures by Host Cells in the context of advanced host-microbe interactions: Molecular recognition, host signalling, microbiome ecology, immune regulation, experimental models, data analysis and translational host-microbe research.",
    "serial": 2,
    "diagram": "t_cell_synapse"
  },
  {
    "courseCode": "MIC703",
    "courseTitle": "Advanced Host-Microbe Interactions",
    "academicLevel": "PHD",
    "title": "Microbial Adhesion and Host Receptor Interactions",
    "focus": "Microbial Adhesion and Host Receptor Interactions in the context of advanced host-microbe interactions: Molecular recognition, host signalling, microbiome ecology, immune regulation, experimental models, data analysis and translational host-microbe research.",
    "serial": 3,
    "diagram": "t_cell_synapse"
  },
  {
    "courseCode": "MIC703",
    "courseTitle": "Advanced Host-Microbe Interactions",
    "academicLevel": "PHD",
    "title": "Host Cellular Signalling During Infection",
    "focus": "Host Cellular Signalling During Infection in the context of advanced host-microbe interactions: Molecular recognition, host signalling, microbiome ecology, immune regulation, experimental models, data analysis and translational host-microbe research.",
    "serial": 4,
    "diagram": "t_cell_synapse"
  },
  {
    "courseCode": "MIC703",
    "courseTitle": "Advanced Host-Microbe Interactions",
    "academicLevel": "PHD",
    "title": "Microbiome Biology and Community Function",
    "focus": "Microbiome Biology and Community Function in the context of advanced host-microbe interactions: Molecular recognition, host signalling, microbiome ecology, immune regulation, experimental models, data analysis and translational host-microbe research.",
    "serial": 5,
    "diagram": "t_cell_synapse"
  },
  {
    "courseCode": "MIC703",
    "courseTitle": "Advanced Host-Microbe Interactions",
    "academicLevel": "PHD",
    "title": "Human and Animal Microbiome Organisation",
    "focus": "Human and Animal Microbiome Organisation in the context of advanced host-microbe interactions: Molecular recognition, host signalling, microbiome ecology, immune regulation, experimental models, data analysis and translational host-microbe research.",
    "serial": 6,
    "diagram": "t_cell_synapse"
  },
  {
    "courseCode": "MIC703",
    "courseTitle": "Advanced Host-Microbe Interactions",
    "academicLevel": "PHD",
    "title": "Microbial Interactions and Community Stability",
    "focus": "Microbial Interactions and Community Stability in the context of advanced host-microbe interactions: Molecular recognition, host signalling, microbiome ecology, immune regulation, experimental models, data analysis and translational host-microbe research.",
    "serial": 7,
    "diagram": "t_cell_synapse"
  },
  {
    "courseCode": "MIC703",
    "courseTitle": "Advanced Host-Microbe Interactions",
    "academicLevel": "PHD",
    "title": "Dysbiosis and Host Health",
    "focus": "Dysbiosis and Host Health in the context of advanced host-microbe interactions: Molecular recognition, host signalling, microbiome ecology, immune regulation, experimental models, data analysis and translational host-microbe research.",
    "serial": 8,
    "diagram": "t_cell_synapse"
  },
  {
    "courseCode": "MIC703",
    "courseTitle": "Advanced Host-Microbe Interactions",
    "academicLevel": "PHD",
    "title": "Immune Regulation and Microbial Adaptation",
    "focus": "Immune Regulation and Microbial Adaptation in the context of advanced host-microbe interactions: Molecular recognition, host signalling, microbiome ecology, immune regulation, experimental models, data analysis and translational host-microbe research.",
    "serial": 9,
    "diagram": "t_cell_synapse"
  },
  {
    "courseCode": "MIC703",
    "courseTitle": "Advanced Host-Microbe Interactions",
    "academicLevel": "PHD",
    "title": "Innate and Adaptive Immune Regulation",
    "focus": "Innate and Adaptive Immune Regulation in the context of advanced host-microbe interactions: Molecular recognition, host signalling, microbiome ecology, immune regulation, experimental models, data analysis and translational host-microbe research.",
    "serial": 10,
    "diagram": "t_cell_synapse"
  },
  {
    "courseCode": "MIC703",
    "courseTitle": "Advanced Host-Microbe Interactions",
    "academicLevel": "PHD",
    "title": "Immune Tolerance and Beneficial Microorganisms",
    "focus": "Immune Tolerance and Beneficial Microorganisms in the context of advanced host-microbe interactions: Molecular recognition, host signalling, microbiome ecology, immune regulation, experimental models, data analysis and translational host-microbe research.",
    "serial": 11,
    "diagram": "t_cell_synapse"
  },
  {
    "courseCode": "MIC703",
    "courseTitle": "Advanced Host-Microbe Interactions",
    "academicLevel": "PHD",
    "title": "Microbial Strategies for Immune Modulation",
    "focus": "Microbial Strategies for Immune Modulation in the context of advanced host-microbe interactions: Molecular recognition, host signalling, microbiome ecology, immune regulation, experimental models, data analysis and translational host-microbe research.",
    "serial": 12,
    "diagram": "t_cell_synapse"
  },
  {
    "courseCode": "MIC703",
    "courseTitle": "Advanced Host-Microbe Interactions",
    "academicLevel": "PHD",
    "title": "Advanced Research in Host-Microbe Biology",
    "focus": "Advanced Research in Host-Microbe Biology in the context of advanced host-microbe interactions: Molecular recognition, host signalling, microbiome ecology, immune regulation, experimental models, data analysis and translational host-microbe research.",
    "serial": 13,
    "diagram": "t_cell_synapse"
  },
  {
    "courseCode": "MIC703",
    "courseTitle": "Advanced Host-Microbe Interactions",
    "academicLevel": "PHD",
    "title": "Experimental Models of Host-Microbe Interactions",
    "focus": "Experimental Models of Host-Microbe Interactions in the context of advanced host-microbe interactions: Molecular recognition, host signalling, microbiome ecology, immune regulation, experimental models, data analysis and translational host-microbe research.",
    "serial": 14,
    "diagram": "t_cell_synapse"
  },
  {
    "courseCode": "MIC703",
    "courseTitle": "Advanced Host-Microbe Interactions",
    "academicLevel": "PHD",
    "title": "Microbiome Data Analysis and Interpretation",
    "focus": "Microbiome Data Analysis and Interpretation in the context of advanced host-microbe interactions: Molecular recognition, host signalling, microbiome ecology, immune regulation, experimental models, data analysis and translational host-microbe research.",
    "serial": 15,
    "diagram": "t_cell_synapse"
  },
  {
    "courseCode": "MIC703",
    "courseTitle": "Advanced Host-Microbe Interactions",
    "academicLevel": "PHD",
    "title": "Translational Research and Therapeutic Applications",
    "focus": "Translational Research and Therapeutic Applications in the context of advanced host-microbe interactions: Molecular recognition, host signalling, microbiome ecology, immune regulation, experimental models, data analysis and translational host-microbe research.",
    "serial": 16,
    "diagram": "t_cell_synapse"
  },
  {
    "courseCode": "MIC704",
    "courseTitle": "Advanced Microbial Pathogenesis and Infectious Disease",
    "academicLevel": "PHD",
    "title": "Advanced Molecular Pathogenesis",
    "focus": "Advanced Molecular Pathogenesis in the context of advanced microbial pathogenesis and infectious disease: Virulence architecture, secretion, host damage, pathogen evolution, immune evasion, disease severity, integrated evidence and translational research.",
    "serial": 1,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC704",
    "courseTitle": "Advanced Microbial Pathogenesis and Infectious Disease",
    "academicLevel": "PHD",
    "title": "Molecular Architecture of Virulence",
    "focus": "Molecular Architecture of Virulence in the context of advanced microbial pathogenesis and infectious disease: Virulence architecture, secretion, host damage, pathogen evolution, immune evasion, disease severity, integrated evidence and translational research.",
    "serial": 2,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC704",
    "courseTitle": "Advanced Microbial Pathogenesis and Infectious Disease",
    "academicLevel": "PHD",
    "title": "Secretion Systems and Host Cell Manipulation",
    "focus": "Secretion Systems and Host Cell Manipulation in the context of advanced microbial pathogenesis and infectious disease: Virulence architecture, secretion, host damage, pathogen evolution, immune evasion, disease severity, integrated evidence and translational research.",
    "serial": 3,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC704",
    "courseTitle": "Advanced Microbial Pathogenesis and Infectious Disease",
    "academicLevel": "PHD",
    "title": "Pathogen-Induced Cellular Damage",
    "focus": "Pathogen-Induced Cellular Damage in the context of advanced microbial pathogenesis and infectious disease: Virulence architecture, secretion, host damage, pathogen evolution, immune evasion, disease severity, integrated evidence and translational research.",
    "serial": 4,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC704",
    "courseTitle": "Advanced Microbial Pathogenesis and Infectious Disease",
    "academicLevel": "PHD",
    "title": "Pathogen Evolution and Disease Emergence",
    "focus": "Pathogen Evolution and Disease Emergence in the context of advanced microbial pathogenesis and infectious disease: Virulence architecture, secretion, host damage, pathogen evolution, immune evasion, disease severity, integrated evidence and translational research.",
    "serial": 5,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC704",
    "courseTitle": "Advanced Microbial Pathogenesis and Infectious Disease",
    "academicLevel": "PHD",
    "title": "Evolution of Virulence and Transmission",
    "focus": "Evolution of Virulence and Transmission in the context of advanced microbial pathogenesis and infectious disease: Virulence architecture, secretion, host damage, pathogen evolution, immune evasion, disease severity, integrated evidence and translational research.",
    "serial": 6,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC704",
    "courseTitle": "Advanced Microbial Pathogenesis and Infectious Disease",
    "academicLevel": "PHD",
    "title": "Host Adaptation and Cross-Species Transmission",
    "focus": "Host Adaptation and Cross-Species Transmission in the context of advanced microbial pathogenesis and infectious disease: Virulence architecture, secretion, host damage, pathogen evolution, immune evasion, disease severity, integrated evidence and translational research.",
    "serial": 7,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC704",
    "courseTitle": "Advanced Microbial Pathogenesis and Infectious Disease",
    "academicLevel": "PHD",
    "title": "Emergence of Novel Infectious Diseases",
    "focus": "Emergence of Novel Infectious Diseases in the context of advanced microbial pathogenesis and infectious disease: Virulence architecture, secretion, host damage, pathogen evolution, immune evasion, disease severity, integrated evidence and translational research.",
    "serial": 8,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC704",
    "courseTitle": "Advanced Microbial Pathogenesis and Infectious Disease",
    "academicLevel": "PHD",
    "title": "Host Damage and Disease Progression",
    "focus": "Host Damage and Disease Progression in the context of advanced microbial pathogenesis and infectious disease: Virulence architecture, secretion, host damage, pathogen evolution, immune evasion, disease severity, integrated evidence and translational research.",
    "serial": 9,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC704",
    "courseTitle": "Advanced Microbial Pathogenesis and Infectious Disease",
    "academicLevel": "PHD",
    "title": "Inflammation and Immunopathology",
    "focus": "Inflammation and Immunopathology in the context of advanced microbial pathogenesis and infectious disease: Virulence architecture, secretion, host damage, pathogen evolution, immune evasion, disease severity, integrated evidence and translational research.",
    "serial": 10,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC704",
    "courseTitle": "Advanced Microbial Pathogenesis and Infectious Disease",
    "academicLevel": "PHD",
    "title": "Immune Evasion and Persistent Infection",
    "focus": "Immune Evasion and Persistent Infection in the context of advanced microbial pathogenesis and infectious disease: Virulence architecture, secretion, host damage, pathogen evolution, immune evasion, disease severity, integrated evidence and translational research.",
    "serial": 11,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC704",
    "courseTitle": "Advanced Microbial Pathogenesis and Infectious Disease",
    "academicLevel": "PHD",
    "title": "Determinants of Disease Severity",
    "focus": "Determinants of Disease Severity in the context of advanced microbial pathogenesis and infectious disease: Virulence architecture, secretion, host damage, pathogen evolution, immune evasion, disease severity, integrated evidence and translational research.",
    "serial": 12,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC704",
    "courseTitle": "Advanced Microbial Pathogenesis and Infectious Disease",
    "academicLevel": "PHD",
    "title": "Doctoral Research in Infectious Disease",
    "focus": "Doctoral Research in Infectious Disease in the context of advanced microbial pathogenesis and infectious disease: Virulence architecture, secretion, host damage, pathogen evolution, immune evasion, disease severity, integrated evidence and translational research.",
    "serial": 13,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC704",
    "courseTitle": "Advanced Microbial Pathogenesis and Infectious Disease",
    "academicLevel": "PHD",
    "title": "Integrating Laboratory and Epidemiological Evidence",
    "focus": "Integrating Laboratory and Epidemiological Evidence in the context of advanced microbial pathogenesis and infectious disease: Virulence architecture, secretion, host damage, pathogen evolution, immune evasion, disease severity, integrated evidence and translational research.",
    "serial": 14,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC704",
    "courseTitle": "Advanced Microbial Pathogenesis and Infectious Disease",
    "academicLevel": "PHD",
    "title": "Critical Appraisal of Pathogenesis Research",
    "focus": "Critical Appraisal of Pathogenesis Research in the context of advanced microbial pathogenesis and infectious disease: Virulence architecture, secretion, host damage, pathogen evolution, immune evasion, disease severity, integrated evidence and translational research.",
    "serial": 15,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC704",
    "courseTitle": "Advanced Microbial Pathogenesis and Infectious Disease",
    "academicLevel": "PHD",
    "title": "Developing Translational Research Questions",
    "focus": "Developing Translational Research Questions in the context of advanced microbial pathogenesis and infectious disease: Virulence architecture, secretion, host damage, pathogen evolution, immune evasion, disease severity, integrated evidence and translational research.",
    "serial": 16,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC705",
    "courseTitle": "Advanced Microbial Biotechnology and Synthetic Biology",
    "academicLevel": "PHD",
    "title": "Advanced Synthetic Biology",
    "focus": "Advanced Synthetic Biology in the context of advanced microbial biotechnology and synthetic biology: Synthetic biology, design-build-test-learn, metabolic network engineering, bioprocess translation, machine learning, biosafety and responsible innovation.",
    "serial": 1,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC705",
    "courseTitle": "Advanced Microbial Biotechnology and Synthetic Biology",
    "academicLevel": "PHD",
    "title": "Engineering Principles in Biological Systems",
    "focus": "Engineering Principles in Biological Systems in the context of advanced microbial biotechnology and synthetic biology: Synthetic biology, design-build-test-learn, metabolic network engineering, bioprocess translation, machine learning, biosafety and responsible innovation.",
    "serial": 2,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC705",
    "courseTitle": "Advanced Microbial Biotechnology and Synthetic Biology",
    "academicLevel": "PHD",
    "title": "Biological Parts, Circuits and Genetic Networks",
    "focus": "Biological Parts, Circuits and Genetic Networks in the context of advanced microbial biotechnology and synthetic biology: Synthetic biology, design-build-test-learn, metabolic network engineering, bioprocess translation, machine learning, biosafety and responsible innovation.",
    "serial": 3,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC705",
    "courseTitle": "Advanced Microbial Biotechnology and Synthetic Biology",
    "academicLevel": "PHD",
    "title": "Design-Build-Test-Learn Framework",
    "focus": "Design-Build-Test-Learn Framework in the context of advanced microbial biotechnology and synthetic biology: Synthetic biology, design-build-test-learn, metabolic network engineering, bioprocess translation, machine learning, biosafety and responsible innovation.",
    "serial": 4,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC705",
    "courseTitle": "Advanced Microbial Biotechnology and Synthetic Biology",
    "academicLevel": "PHD",
    "title": "Advanced Metabolic Engineering",
    "focus": "Advanced Metabolic Engineering in the context of advanced microbial biotechnology and synthetic biology: Synthetic biology, design-build-test-learn, metabolic network engineering, bioprocess translation, machine learning, biosafety and responsible innovation.",
    "serial": 5,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC705",
    "courseTitle": "Advanced Microbial Biotechnology and Synthetic Biology",
    "academicLevel": "PHD",
    "title": "Metabolic Network Reconstruction",
    "focus": "Metabolic Network Reconstruction in the context of advanced microbial biotechnology and synthetic biology: Synthetic biology, design-build-test-learn, metabolic network engineering, bioprocess translation, machine learning, biosafety and responsible innovation.",
    "serial": 6,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC705",
    "courseTitle": "Advanced Microbial Biotechnology and Synthetic Biology",
    "academicLevel": "PHD",
    "title": "Metabolic Flux Analysis",
    "focus": "Metabolic Flux Analysis in the context of advanced microbial biotechnology and synthetic biology: Synthetic biology, design-build-test-learn, metabolic network engineering, bioprocess translation, machine learning, biosafety and responsible innovation.",
    "serial": 7,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC705",
    "courseTitle": "Advanced Microbial Biotechnology and Synthetic Biology",
    "academicLevel": "PHD",
    "title": "Improving Microbial Production Systems",
    "focus": "Improving Microbial Production Systems in the context of advanced microbial biotechnology and synthetic biology: Synthetic biology, design-build-test-learn, metabolic network engineering, bioprocess translation, machine learning, biosafety and responsible innovation.",
    "serial": 8,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC705",
    "courseTitle": "Advanced Microbial Biotechnology and Synthetic Biology",
    "academicLevel": "PHD",
    "title": "Advanced Bioprocess and Biotechnology Applications",
    "focus": "Advanced Bioprocess and Biotechnology Applications in the context of advanced microbial biotechnology and synthetic biology: Synthetic biology, design-build-test-learn, metabolic network engineering, bioprocess translation, machine learning, biosafety and responsible innovation.",
    "serial": 9,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC705",
    "courseTitle": "Advanced Microbial Biotechnology and Synthetic Biology",
    "academicLevel": "PHD",
    "title": "Integrated Biological Production Platforms",
    "focus": "Integrated Biological Production Platforms in the context of advanced microbial biotechnology and synthetic biology: Synthetic biology, design-build-test-learn, metabolic network engineering, bioprocess translation, machine learning, biosafety and responsible innovation.",
    "serial": 10,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC705",
    "courseTitle": "Advanced Microbial Biotechnology and Synthetic Biology",
    "academicLevel": "PHD",
    "title": "Microbial Production of Novel Biomaterials",
    "focus": "Microbial Production of Novel Biomaterials in the context of advanced microbial biotechnology and synthetic biology: Synthetic biology, design-build-test-learn, metabolic network engineering, bioprocess translation, machine learning, biosafety and responsible innovation.",
    "serial": 11,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC705",
    "courseTitle": "Advanced Microbial Biotechnology and Synthetic Biology",
    "academicLevel": "PHD",
    "title": "Computational Design and Machine Learning",
    "focus": "Computational Design and Machine Learning in the context of advanced microbial biotechnology and synthetic biology: Synthetic biology, design-build-test-learn, metabolic network engineering, bioprocess translation, machine learning, biosafety and responsible innovation.",
    "serial": 12,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC705",
    "courseTitle": "Advanced Microbial Biotechnology and Synthetic Biology",
    "academicLevel": "PHD",
    "title": "Responsible Innovation and Doctoral Research",
    "focus": "Responsible Innovation and Doctoral Research in the context of advanced microbial biotechnology and synthetic biology: Synthetic biology, design-build-test-learn, metabolic network engineering, bioprocess translation, machine learning, biosafety and responsible innovation.",
    "serial": 13,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC705",
    "courseTitle": "Advanced Microbial Biotechnology and Synthetic Biology",
    "academicLevel": "PHD",
    "title": "Biosafety and Risk Assessment",
    "focus": "Biosafety and Risk Assessment in the context of advanced microbial biotechnology and synthetic biology: Synthetic biology, design-build-test-learn, metabolic network engineering, bioprocess translation, machine learning, biosafety and responsible innovation.",
    "serial": 14,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC705",
    "courseTitle": "Advanced Microbial Biotechnology and Synthetic Biology",
    "academicLevel": "PHD",
    "title": "Ethical and Regulatory Governance",
    "focus": "Ethical and Regulatory Governance in the context of advanced microbial biotechnology and synthetic biology: Synthetic biology, design-build-test-learn, metabolic network engineering, bioprocess translation, machine learning, biosafety and responsible innovation.",
    "serial": 15,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC705",
    "courseTitle": "Advanced Microbial Biotechnology and Synthetic Biology",
    "academicLevel": "PHD",
    "title": "Designing Original Synthetic Biology Research",
    "focus": "Designing Original Synthetic Biology Research in the context of advanced microbial biotechnology and synthetic biology: Synthetic biology, design-build-test-learn, metabolic network engineering, bioprocess translation, machine learning, biosafety and responsible innovation.",
    "serial": 16,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC706",
    "courseTitle": "Doctoral Seminar, Research Ethics and Scientific Publication",
    "academicLevel": "PHD",
    "title": "Doctoral Scholarship and Academic Communication",
    "focus": "Doctoral Scholarship and Academic Communication in the context of doctoral seminar, research ethics and scientific publication: Doctoral scholarship, seminar communication, research integrity, authorship, scientific writing, peer review, grants, leadership and societal impact.",
    "serial": 1,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC706",
    "courseTitle": "Doctoral Seminar, Research Ethics and Scientific Publication",
    "academicLevel": "PHD",
    "title": "The Role of Doctoral Scholarship",
    "focus": "The Role of Doctoral Scholarship in the context of doctoral seminar, research ethics and scientific publication: Doctoral scholarship, seminar communication, research integrity, authorship, scientific writing, peer review, grants, leadership and societal impact.",
    "serial": 2,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC706",
    "courseTitle": "Doctoral Seminar, Research Ethics and Scientific Publication",
    "academicLevel": "PHD",
    "title": "Scientific Seminar Preparation",
    "focus": "Scientific Seminar Preparation in the context of doctoral seminar, research ethics and scientific publication: Doctoral scholarship, seminar communication, research integrity, authorship, scientific writing, peer review, grants, leadership and societal impact.",
    "serial": 3,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC706",
    "courseTitle": "Doctoral Seminar, Research Ethics and Scientific Publication",
    "academicLevel": "PHD",
    "title": "Defending Research Arguments",
    "focus": "Defending Research Arguments in the context of doctoral seminar, research ethics and scientific publication: Doctoral scholarship, seminar communication, research integrity, authorship, scientific writing, peer review, grants, leadership and societal impact.",
    "serial": 4,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC706",
    "courseTitle": "Doctoral Seminar, Research Ethics and Scientific Publication",
    "academicLevel": "PHD",
    "title": "Research Ethics and Integrity",
    "focus": "Research Ethics and Integrity in the context of doctoral seminar, research ethics and scientific publication: Doctoral scholarship, seminar communication, research integrity, authorship, scientific writing, peer review, grants, leadership and societal impact.",
    "serial": 5,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC706",
    "courseTitle": "Doctoral Seminar, Research Ethics and Scientific Publication",
    "academicLevel": "PHD",
    "title": "Principles of Responsible Research",
    "focus": "Principles of Responsible Research in the context of doctoral seminar, research ethics and scientific publication: Doctoral scholarship, seminar communication, research integrity, authorship, scientific writing, peer review, grants, leadership and societal impact.",
    "serial": 6,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC706",
    "courseTitle": "Doctoral Seminar, Research Ethics and Scientific Publication",
    "academicLevel": "PHD",
    "title": "Plagiarism, Fabrication and Falsification",
    "focus": "Plagiarism, Fabrication and Falsification in the context of doctoral seminar, research ethics and scientific publication: Doctoral scholarship, seminar communication, research integrity, authorship, scientific writing, peer review, grants, leadership and societal impact.",
    "serial": 7,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC706",
    "courseTitle": "Doctoral Seminar, Research Ethics and Scientific Publication",
    "academicLevel": "PHD",
    "title": "Authorship, Data Management and Conflicts of Interest",
    "focus": "Authorship, Data Management and Conflicts of Interest in the context of doctoral seminar, research ethics and scientific publication: Doctoral scholarship, seminar communication, research integrity, authorship, scientific writing, peer review, grants, leadership and societal impact.",
    "serial": 8,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC706",
    "courseTitle": "Doctoral Seminar, Research Ethics and Scientific Publication",
    "academicLevel": "PHD",
    "title": "Scientific Writing and Publication",
    "focus": "Scientific Writing and Publication in the context of doctoral seminar, research ethics and scientific publication: Doctoral scholarship, seminar communication, research integrity, authorship, scientific writing, peer review, grants, leadership and societal impact.",
    "serial": 9,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC706",
    "courseTitle": "Doctoral Seminar, Research Ethics and Scientific Publication",
    "academicLevel": "PHD",
    "title": "Structure of a Scientific Manuscript",
    "focus": "Structure of a Scientific Manuscript in the context of doctoral seminar, research ethics and scientific publication: Doctoral scholarship, seminar communication, research integrity, authorship, scientific writing, peer review, grants, leadership and societal impact.",
    "serial": 10,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC706",
    "courseTitle": "Doctoral Seminar, Research Ethics and Scientific Publication",
    "academicLevel": "PHD",
    "title": "Journal Selection and Publication Strategy",
    "focus": "Journal Selection and Publication Strategy in the context of doctoral seminar, research ethics and scientific publication: Doctoral scholarship, seminar communication, research integrity, authorship, scientific writing, peer review, grants, leadership and societal impact.",
    "serial": 11,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC706",
    "courseTitle": "Doctoral Seminar, Research Ethics and Scientific Publication",
    "academicLevel": "PHD",
    "title": "Peer Review and Responding to Reviewers",
    "focus": "Peer Review and Responding to Reviewers in the context of doctoral seminar, research ethics and scientific publication: Doctoral scholarship, seminar communication, research integrity, authorship, scientific writing, peer review, grants, leadership and societal impact.",
    "serial": 12,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC706",
    "courseTitle": "Doctoral Seminar, Research Ethics and Scientific Publication",
    "academicLevel": "PHD",
    "title": "Grant Writing and Research Leadership",
    "focus": "Grant Writing and Research Leadership in the context of doctoral seminar, research ethics and scientific publication: Doctoral scholarship, seminar communication, research integrity, authorship, scientific writing, peer review, grants, leadership and societal impact.",
    "serial": 13,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC706",
    "courseTitle": "Doctoral Seminar, Research Ethics and Scientific Publication",
    "academicLevel": "PHD",
    "title": "Scientific Grant Proposal Development",
    "focus": "Scientific Grant Proposal Development in the context of doctoral seminar, research ethics and scientific publication: Doctoral scholarship, seminar communication, research integrity, authorship, scientific writing, peer review, grants, leadership and societal impact.",
    "serial": 14,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC706",
    "courseTitle": "Doctoral Seminar, Research Ethics and Scientific Publication",
    "academicLevel": "PHD",
    "title": "Research Project and Team Management",
    "focus": "Research Project and Team Management in the context of doctoral seminar, research ethics and scientific publication: Doctoral scholarship, seminar communication, research integrity, authorship, scientific writing, peer review, grants, leadership and societal impact.",
    "serial": 15,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC706",
    "courseTitle": "Doctoral Seminar, Research Ethics and Scientific Publication",
    "academicLevel": "PHD",
    "title": "Dissemination and Societal Impact of Research",
    "focus": "Dissemination and Societal Impact of Research in the context of doctoral seminar, research ethics and scientific publication: Doctoral scholarship, seminar communication, research integrity, authorship, scientific writing, peer review, grants, leadership and societal impact.",
    "serial": 16,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC501",
    "courseTitle": "Advanced Microbial Physiology and Biochemistry",
    "academicLevel": "500L–600L",
    "title": "Physiological Characterisation of Microorganisms",
    "focus": "Design and interpret integrated physiological phenotyping using growth kinetics, substrate-use profiles, metabolite measurements and stress-response assays; distinguish descriptive phenotypes from mechanistic evidence.",
    "serial": 17,
    "diagram": "growth_curve"
  },
  {
    "courseCode": "MIC501",
    "courseTitle": "Advanced Microbial Physiology and Biochemistry",
    "academicLevel": "500L–600L",
    "title": "Research Applications in Microbial Physiology",
    "focus": "Translate physiological measurements into testable research on metabolic constraints, environmental adaptation and production phenotypes, with attention to scale, controls and reproducibility.",
    "serial": 18,
    "diagram": "bioreactor"
  },
  {
    "courseCode": "MIC502",
    "courseTitle": "Advanced Medical Microbiology and Clinical Research",
    "academicLevel": "500L–600L",
    "title": "Antimicrobial Resistance in Clinical Practice",
    "focus": "Connect susceptibility phenotypes, resistance mechanisms, antimicrobial exposure and clinical outcomes while accounting for breakpoint version, specimen quality and confounding.",
    "serial": 19,
    "diagram": "clinical_workflow"
  },
  {
    "courseCode": "MIC502",
    "courseTitle": "Advanced Medical Microbiology and Clinical Research",
    "academicLevel": "500L–600L",
    "title": "Research Priorities in Medical Microbiology",
    "focus": "Develop clinically relevant research priorities by integrating disease burden, diagnostic gaps, pathogen evolution, feasibility, equity and implementation evidence.",
    "serial": 20,
    "diagram": "clinical_workflow"
  }
];

const courseReferences = {
  MIC701: [
    "Creswell, J. W. and Creswell, J. D. — Research Design: Qualitative, Quantitative, and Mixed Methods Approaches.",
    "Hulley, S. B. et al. — Designing Clinical Research.",
    "Ioannidis, J. P. A. — Why Most Published Research Findings Are False. PLoS Medicine.",
    "National Academies — Reproducibility and Replicability in Science."
  ],
  MIC702: [
    "Bourne, P. E. et al. — Ten Simple Rules for Reproducible Computational Research.",
    "Köster, J. and Rahmann, S. — Snakemake: A Scalable Bioinformatics Workflow Engine.",
    "Quince, C. et al. — Shotgun metagenomics, from sampling to analysis.",
    "Peabody, M. A. et al. — Evaluation of the quality of genome assemblies."
  ],
  MIC703: [
    "Berg, G. et al. — Microbiome definition re-visited: old concepts and new challenges.",
    "Belkaid, Y. and Hand, T. W. — Role of the microbiota in immunity and inflammation.",
    "Round, J. L. and Mazmanian, S. K. — The gut microbiota shapes intestinal immune responses.",
    "Thaiss, C. A. et al. — The microbiome and innate immunity."
  ],
  MIC704: [
    "Casadevall, A. and Pirofski, L. — The damage-response framework of microbial pathogenesis.",
    "Finlay, B. B. and Falkow, S. — Common themes in microbial pathogenicity revisited.",
    "Kaufmann, S. H. E. et al. — Host-Directed Therapies for Infectious Diseases.",
    "WHO — Global guidance and technical resources on infectious disease surveillance."
  ],
  MIC705: [
    "Cameron, D. E. et al. — A brief history of synthetic biology.",
    "Nielsen, J. and Keasling, J. D. — Engineering cellular metabolism.",
    "Keasling, J. D. — Manufacturing molecules through metabolic engineering.",
    "National Academies — Safeguarding the Bioeconomy."
  ],
  MIC706: [
    "Committee on Publication Ethics (COPE) — Core Practices.",
    "ALLEA — The European Code of Conduct for Research Integrity.",
    "ICMJE — Recommendations for the Conduct, Reporting, Editing, and Publication of Scholarly Work.",
    "National Academies — Fostering Integrity in Research."
  ],
  MIC501: [
    "Moat, A. G., Foster, J. W. and Spector, M. P. — Microbial Physiology.",
    "Madigan, M. T. et al. — Brock Biology of Microorganisms.",
    "Nelson, D. L. and Cox, M. M. — Lehninger Principles of Biochemistry."
  ],
  MIC502: [
    "Murray, P. R., Rosenthal, K. S. and Pfaller, M. A. — Medical Microbiology.",
    "CLSI — Performance Standards for Antimicrobial Susceptibility Testing.",
    "WHO — Global Antimicrobial Resistance and Use Surveillance System (GLASS)."
  ]
};

const courseVisuals = {
  MIC701: ["gene_regulation","clinical_workflow"],
  MIC702: ["gene_regulation","nitrogen_cycle"],
  MIC703: ["t_cell_synapse","clinical_workflow"],
  MIC704: ["clinical_workflow","viral_particle"],
  MIC705: ["bioreactor","gene_transfer"],
  MIC706: ["clinical_workflow","gene_regulation"],
  MIC501: ["growth_curve","bioreactor"],
  MIC502: ["clinical_workflow","susceptibility_plate"]
};

const buildLesson = (topic) => {
  const { courseCode, courseTitle, academicLevel, title, focus, serial } = topic;
  const doctoral = academicLevel === "PHD";
  const diagrams = courseVisuals[courseCode] || [topic.diagram, "clinical_workflow"];
  const researchQuestion = `How does ${title.toLowerCase()} influence the biological or analytical outcome under clearly defined experimental conditions, and which evidence would distinguish competing explanations?`;
  const methods = [
    "Define the biological unit, target population or system, primary endpoint and estimand before data collection.",
    "Use a justified sampling frame, independent biological replication and pre-specified inclusion and exclusion criteria.",
    "Select validated assays with positive, negative and process controls; document calibration, detection limits and batch effects.",
    "Record metadata, protocol versions, deviations and raw observations so that the analysis can be independently reproduced."
  ];
  const criticalAppraisal = [
    "Separate direct experimental evidence from inference, association and mechanistic speculation.",
    "Assess whether the study design supports the authors' causal claims and whether alternative explanations were tested.",
    "Compare findings across independent studies, organisms, populations and experimental platforms; investigate sources of heterogeneity.",
    "Evaluate sample size, statistical power, missing data, measurement validity, publication bias and the limits of generalisation."
  ];
  const visualTitle = `${title}: conceptual research map`;
  const lesson = createLesson({
    id: `${courseCode.toLowerCase()}-b4-${String(serial).padStart(3,"0")}`,
    courseCode,
    courseTitle,
    discipline: "Microbiology",
    title,
    academicLevel,
    duration: doctoral ? "120–150 minutes" : "90–120 minutes",
    learningObjectives: [
      `Critically explain the central principles and current evidence relating to ${title.toLowerCase()}.`,
      "Evaluate the strengths, assumptions and limitations of the principal experimental or analytical approaches.",
      "Interpret results using appropriate biological reasoning, quantitative evidence and uncertainty estimates.",
      "Develop a defensible research question and outline a reproducible strategy for investigating it."
    ],
    keyConcepts: [
      { term: "Research construct", definition: "The clearly defined biological, clinical, ecological or computational phenomenon that the study intends to measure or explain." },
      { term: "Operational definition", definition: "A reproducible specification of how a construct, exposure, outcome or variable is measured in a particular study." },
      { term: "Independent replication", definition: "Repeating an experiment with independently generated biological units rather than relying only on repeated measurements of the same unit." },
      { term: "Inference boundary", definition: "The limit beyond which the design, data and assumptions no longer justify a conclusion." }
    ],
    detailedExplanation: [
      `This lesson examines ${title.toLowerCase()} as a specialised problem in ${courseTitle}. The central focus is: ${focus}`,
      "A rigorous investigation begins by defining the biological system and the scale of analysis. Researchers should distinguish the organism, strain, host, sample, population, community or computational dataset that forms the unit of inference. Conclusions become unreliable when the unit analysed differs from the unit about which claims are made.",
      "The evidence base should be organised around competing explanations rather than a sequence of summaries. For each proposed mechanism, identify the observation that supports it, the experiment that could falsify it, and the alternative process that could produce a similar result. This approach prevents correlation from being presented as proof of causation.",
      "Experimental and analytical choices must be matched to the question. Assay sensitivity, specificity, dynamic range, sample handling, batch effects, contamination, missingness and biological heterogeneity can all alter the apparent signal. Validation should therefore include controls and independent confirmation appropriate to the measurement platform.",
      "Interpretation should integrate effect size, uncertainty, biological plausibility and external validity. A statistically significant result may be too small to matter biologically, while a non-significant result may reflect imprecision rather than evidence of no effect. Report estimates and confidence intervals, not only threshold-based decisions.",
      `For ${title.toLowerCase()}, a strong doctoral contribution would explain what existing studies cannot yet resolve, why that gap matters, and what new evidence would change current understanding. The proposed work should be feasible, ethically justified and transparent about its limitations.`
    ],
    scientificMechanisms: [
      `Define the causal or functional chain relevant to ${title.toLowerCase()}, from initiating condition through intermediate biological processes to the measurable endpoint.`,
      "Identify molecular, cellular, organismal or population-level mediators and distinguish them from confounders or correlated markers.",
      "Specify the predicted direction and timing of change, including conditions under which the mechanism should weaken, reverse or fail.",
      "Use perturbation, rescue, orthogonal measurement or independent validation where appropriate to test mechanistic necessity and sufficiency."
    ],
    equationsAndFormulas: [
      { name: "Effect estimate", formula: "Effect = Outcome(exposed/intervention) − Outcome(reference)", explanation: "Define the scale and estimand before comparing groups; use a ratio or model-based contrast when appropriate." },
      { name: "Relative change", formula: "Relative change (%) = [(X₂ − X₁) / X₁] × 100", explanation: "Useful for describing proportional change, but unstable when the baseline is close to zero." },
      { name: "Standard error of a mean", formula: "SE = s / √n", explanation: "Quantifies sampling precision under the assumptions of the sampling design; n must represent independent units." },
      { name: "Bayes' theorem", formula: "P(H|D) = P(D|H)P(H) / P(D)", explanation: "Shows how prior plausibility and the likelihood of observed data jointly inform an updated probability." }
    ],
    scientificExamples: [
      `A research group investigating ${title.toLowerCase()} compares a primary assay with an orthogonal method and reports both agreement and disagreement rather than selecting only the supportive result.`,
      "A multi-site study finds that an apparent biological effect varies by site. Investigators examine protocol differences, population structure, batch effects and genuine biological interaction before pooling estimates.",
      "A mechanistic claim is strengthened when targeted perturbation changes the predicted phenotype and a suitable rescue experiment restores it."
    ],
    realWorldApplications: [
      "Improves the reliability of microbiological evidence used in health, biotechnology, agriculture or environmental decisions.",
      "Supports more efficient allocation of laboratory resources by prioritising measurements that discriminate between competing hypotheses.",
      "Strengthens reproducibility, research translation and the responsible communication of scientific uncertainty."
    ],
    diagramsAndIllustrations: [
      { type: "scientific", title: visualTitle, diagramId: diagrams[0] },
      { type: "scientific", title: `${title}: evidence-to-conclusion pathway`, diagramId: diagrams[1] },
      { type: "flowchart", title: "Research logic and validation sequence", steps: ["Define the question and unit of inference","Specify hypotheses and competing explanations","Choose sampling and validated measurements","Collect controlled, replicated observations","Analyse effect sizes and uncertainty","Validate, interpret and report limitations"] },
      { type: "comparison", title: "Evidence appraisal framework", items: [{label:"Exploratory evidence",detail:"Generates hypotheses and identifies patterns; requires confirmation."},{label:"Confirmatory evidence",detail:"Tests pre-specified predictions with controlled analysis."},{label:"Mechanistic evidence",detail:"Uses perturbation and validation to test causal pathways."}] }
    ],
    commonMisconceptions: [
      "A large number of technical replicates automatically provides a large biological sample size.",
      "A statistically significant association proves a causal mechanism.",
      "A sophisticated instrument or computational pipeline guarantees valid data.",
      "A result that cannot be reproduced is necessarily fraudulent; technical, biological and analytical sources of variation must first be investigated."
    ],
    revisionQuestions: [
      `What is the central scientific problem addressed by ${title.toLowerCase()}, and how would you define its unit of inference?`,
      "Which alternative explanation could produce the same observed result, and how would you distinguish it experimentally?",
      "What controls, independent replication and validation steps are essential for a defensible conclusion?",
      "How should uncertainty, missing data and limitations be communicated?",
      `Propose a research question related to ${title.toLowerCase()} and outline a study capable of answering it.`
    ],
    lessonSummary: `${title} requires a clear research question, a defensible conceptual model, validated measurements, appropriate replication and cautious interpretation. The quality of the conclusion depends not only on the observed result but also on the design, assumptions, controls, uncertainty and independent evidence supporting it.`,
    references: courseReferences[courseCode] || [],
    ...(doctoral ? {
      advancedResearchMethods: [
        `Select methods that directly test the research question in ${title.toLowerCase()}, and justify the choice against credible alternatives.`,
        ...methods,
        "Use a pre-specified analysis plan, version-controlled code and an auditable record of data processing; distinguish exploratory from confirmatory analyses."
      ],
      criticalLiteratureAnalysis: [
        `Map the principal theories, methods and unresolved controversies relevant to ${title.toLowerCase()}.`,
        ...criticalAppraisal,
        "Assess whether the evidence is sufficiently diverse and independent, and whether systematic reviews or meta-analysis are appropriate given methodological heterogeneity."
      ],
      researchDesign: [
        researchQuestion,
        "State the primary hypothesis, null or competing hypotheses, primary outcome, explanatory variables and plausible confounders.",
        "Justify the study design, sampling strategy, sample-size rationale, controls, randomisation or blinding where feasible, and criteria for excluding invalid observations.",
        "Define a transparent data-management plan, quality-control checkpoints, statistical model and sensitivity analyses."
      ],
      scientificArgumentation: [
        "Build the argument from question to evidence to inference; make the logical link between each result and each conclusion explicit.",
        "Distinguish observations, model-dependent estimates and theoretical interpretations.",
        "Present the strongest counterargument and explain what evidence would resolve the disagreement.",
        "Avoid claims that exceed the sampled system, measurement resolution or study design."
      ],
      researchEthics: [
        "Obtain institutional approvals before work involving human participants, animals, identifiable data, clinical specimens or regulated biological materials.",
        "Apply appropriate biosafety, biosecurity, data-protection and responsible conduct requirements.",
        "Maintain accurate records, preserve raw data, disclose conflicts and report negative or inconclusive findings honestly.",
        "Use fair authorship criteria and acknowledge contributors, funding and limitations."
      ],
      originalResearchDevelopment: [
        `Develop a focused doctoral project around the unresolved question: ${researchQuestion}`,
        "Identify the knowledge gap, explain why closing it matters and state the specific advance expected beyond existing literature.",
        "Design a feasible sequence of linked aims, each with methods, measurable milestones, alternative strategies and decision points.",
        "Define what result would support, weaken or refute the central hypothesis and how the work could be independently validated."
      ]
    } : {})
  });
  return lesson;
};

export const microbiologyBatch04Lessons = topics.map(buildLesson);
export default microbiologyBatch04Lessons;
