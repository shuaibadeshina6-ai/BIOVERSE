import createLesson from "../../lessonStructure.js";

const lesson = createLesson({
  id: "mic101-lesson-01",
  courseCode: "MIC101",
  discipline: "Microbiology",
  academicLevel: "100L",
  title: "Meaning, Scope and Importance of Microbiology",
  duration: 45,

  learningObjectives: [
    "Define microbiology scientifically.",
    "Explain the scope of microbiology.",
    "Identify major branches of microbiology.",
    "Distinguish microorganisms from acellular biological agents.",
    "Discuss the importance of microorganisms in society."
  ],

  keyConcepts: [
    "Microbiology",
    "Microorganisms",
    "Bacteria",
    "Archaea",
    "Fungi",
    "Protozoa",
    "Microscopic algae",
    "Viruses",
    "Microbial diversity"
  ],

  detailedExplanation: [
    {
      heading: "1. Meaning of Microbiology",
      content: "Microbiology is the scientific discipline concerned with the study of microorganisms and other microscopic biological agents. The term originates from three Greek words: mikros, meaning small; bios, meaning life; and logos, meaning study. It investigates the structure, classification, physiology, genetics, ecology and activities of microscopic organisms."
    },
    {
      heading: "2. What Are Microorganisms?",
      content: "Microorganisms are organisms that are generally too small to be observed clearly with the unaided human eye. They include bacteria, archaea, microscopic fungi, protozoa and microscopic algae. Viruses are also studied in microbiology, although they are acellular infectious agents rather than independently living cellular organisms."
    },
    {
      heading: "3. Scope of Microbiology",
      content: "Microbiology covers microbial structure, growth, reproduction, metabolism, genetics, evolution, classification and interactions with other organisms. It also examines how microorganisms influence human health, agriculture, food systems, industrial production and environmental processes."
    },
    {
      heading: "4. Major Branches",
      content: "Bacteriology studies bacteria; virology investigates viruses; mycology studies fungi; protozoology examines protozoa; phycology studies algae; immunology investigates immune responses; and medical microbiology focuses on microorganisms associated with human health and disease."
    },
    {
      heading: "5. Microbiology and Other Sciences",
      content: "Microbiology is closely connected to biochemistry, genetics, molecular biology, immunology, ecology and biotechnology. These connections allow scientists to investigate microbial processes from the molecular level to entire ecosystems."
    }
  ],

  scientificMechanisms: [
    {
      heading: "Microbial metabolism",
      explanation: "Microorganisms obtain and transform energy and nutrients through metabolic reactions. These reactions may involve respiration, fermentation or photosynthesis, depending on the organism."
    },
    {
      heading: "Microbial reproduction",
      explanation: "Many bacteria reproduce through binary fission, while fungi and protozoa may use different reproductive strategies. Viral multiplication requires a suitable host cell."
    }
  ],

  equationsAndFormulas: [
    {
      name: "Total magnification",
      formula: "Total magnification = Eyepiece magnification × Objective magnification",
      example: "A 10× eyepiece and a 40× objective produce 400× total magnification."
    }
  ],

  scientificExamples: [
    {
      example: "Saccharomyces cerevisiae",
      explanation: "A yeast used in bread making and fermentation."
    },
    {
      example: "Lactobacillus species",
      explanation: "Bacteria involved in lactic acid fermentation and certain food production processes."
    },
    {
      example: "Rhizobium species",
      explanation: "Bacteria associated with nitrogen fixation in the root nodules of leguminous plants."
    },
    {
      example: "Escherichia coli",
      explanation: "A bacterium commonly found in the intestinal tract. Some strains are harmless, while others can cause disease."
    }
  ],

  realWorldApplications: [
    "Production of yoghurt, cheese and fermented foods.",
    "Development of antibiotics and vaccines.",
    "Biological treatment of wastewater.",
    "Industrial production of enzymes and organic acids.",
    "Agricultural nutrient cycling and nitrogen fixation.",
    "Biotechnology and genetic research."
  ],

  diagramsAndIllustrations: [
    {
      title: "Major Groups Studied in Microbiology",
      description: "A classification chart showing bacteria, archaea, fungi, protozoa, microscopic algae and viruses, distinguishing cellular organisms from acellular agents."
    },
    {
      title: "Branches of Microbiology",
      description: "A concept map connecting bacteriology, virology, mycology, immunology, medical microbiology and environmental microbiology."
    }
  ],

  commonMisconceptions: [
    {
      misconception: "All microorganisms cause diseases.",
      correction: "Many microorganisms are beneficial and essential for ecosystems, food production and human health."
    },
    {
      misconception: "Viruses are cellular organisms.",
      correction: "Viruses are acellular infectious agents that depend on host cells for replication."
    },
    {
      misconception: "All bacteria are harmful.",
      correction: "Many bacteria are harmless or beneficial, although some are pathogenic."
    }
  ],

  revisionQuestions: [
    {
      type: "short-answer",
      question: "Define microbiology and explain its scope.",
      answer: "Microbiology is the scientific study of microorganisms and microscopic biological agents. Its scope includes their structure, classification, physiology, genetics, ecology and applications."
    },
    {
      type: "short-answer",
      question: "List six major groups studied in microbiology.",
      answer: "Bacteria, archaea, fungi, protozoa, microscopic algae and viruses."
    },
    {
      type: "essay",
      question: "Discuss five ways microbiology contributes to human society.",
      answer: "Relevant areas include medicine, agriculture, food production, biotechnology and environmental management."
    },
    {
      type: "critical-thinking",
      question: "Why should viruses be studied in microbiology even though they are not cellular organisms?",
      answer: "They interact with microorganisms and other host cells, cause infectious diseases and are important in molecular biology, genetics and biotechnology."
    }
  ],

  lessonSummary: [
    "Microbiology investigates microorganisms and microscopic biological agents.",
    "Its scope includes microbial structure, physiology, genetics, classification and ecology.",
    "Major groups include bacteria, archaea, fungi, protozoa, microscopic algae and viruses.",
    "Microorganisms have important beneficial, harmful and industrial activities.",
    "Microbiology contributes to medicine, agriculture, food production and environmental science."
  ],

  references: [
    "Tortora, Funke and Case — Microbiology: An Introduction.",
    "Madigan et al. — Brock Biology of Microorganisms.",
    "Willey, Sherwood and Woolverton — Prescott's Microbiology."
  ]
});

export default lesson;