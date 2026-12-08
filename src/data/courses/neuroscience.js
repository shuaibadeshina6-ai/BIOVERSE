import { COURSE_REQUIREMENTS } from "../curriculumStructure.js";

const createCourse = (code, title, academicLevel, creditUnits, description, learningOutcomes, modules, references) => ({
  id: `neuroscience-${code.toLowerCase().replace(/\s+/g, "-")}`,
  code,
  title,
  discipline: "Neuroscience",
  disciplineId: "neuroscience",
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

export const neuroscienceCourses = [
  createCourse(
    "NEU 101",
    "Introduction to Neuroscience",
    "100L",
    3,
    "An introduction to the nervous system, its organisation, major functions and importance in human and animal biology.",
    [
      "Define neuroscience and describe its major branches.",
      "Identify the major divisions of the nervous system.",
      "Explain basic nervous system functions.",
      "Describe the relationship between the nervous system and behaviour."
    ],
    [
      {
        title: "Foundations of Neuroscience",
        topics: [
          "Definition and scope of neuroscience",
          "Historical development of neuroscience",
          "Major branches of neuroscience",
          "Neuroscience research approaches"
        ]
      },
      {
        title: "Organisation of the Nervous System",
        topics: [
          "Central nervous system",
          "Peripheral nervous system",
          "Somatic and autonomic divisions",
          "Structural and functional organisation"
        ]
      },
      {
        title: "Basic Nervous System Functions",
        topics: [
          "Sensory reception",
          "Information processing",
          "Motor responses",
          "Homeostatic regulation"
        ]
      },
      {
        title: "Neuroscience and Behaviour",
        topics: [
          "Brain and behaviour relationships",
          "Biological basis of learning",
          "Emotion and motivation",
          "Introduction to neurological disorders"
        ]
      }
    ],
    [
      "Neuroscience: Exploring the Brain — Bear, Connors and Paradiso",
      "Principles of Neural Science — Kandel et al.",
      "Fundamental Neuroscience — Squire et al."
    ]
  ),

  createCourse(
    "NEU 102",
    "Cellular and Molecular Foundations of Neuroscience",
    "100L",
    3,
    "Introduction to the cellular structures, molecular components and biological processes that support nervous system activity.",
    [
      "Describe the structure of neurons and glial cells.",
      "Explain basic neuronal membrane organisation.",
      "Identify major molecules involved in neural communication.",
      "Describe cellular processes supporting nervous system function."
    ],
    [
      {
        title: "Neural Cell Biology",
        topics: [
          "Structure of neurons",
          "Dendrites, axons and synapses",
          "Types and functions of glial cells",
          "Neural cell diversity"
        ]
      },
      {
        title: "Molecular Organisation",
        topics: [
          "Neuronal membranes",
          "Membrane proteins and ion channels",
          "Cytoskeletal components",
          "Cellular organelles in neurons"
        ]
      },
      {
        title: "Neural Cell Communication",
        topics: [
          "Cell signalling principles",
          "Receptor molecules",
          "Intracellular signalling pathways",
          "Cell adhesion and neural interactions"
        ]
      },
      {
        title: "Neural Cell Maintenance",
        topics: [
          "Neuronal metabolism",
          "Axonal transport",
          "Cellular repair mechanisms",
          "Introduction to neuronal degeneration"
        ]
      }
    ],
    [
      "Molecular Biology of the Cell — Alberts et al.",
      "Neuroscience: Exploring the Brain — Bear et al.",
      "Principles of Neural Science — Kandel et al."
    ]
  ),

  createCourse(
    "NEU 103",
    "Human Anatomy of the Nervous System",
    "100L",
    3,
    "Basic anatomical organisation of the human brain, spinal cord, cranial nerves and peripheral nervous structures.",
    [
      "Identify major anatomical structures of the brain.",
      "Describe the organisation of the spinal cord.",
      "Identify major cranial and spinal nerves.",
      "Relate neural structures to their basic functions."
    ],
    [
      {
        title: "Gross Anatomy of the Brain",
        topics: [
          "Cerebral hemispheres",
          "Cerebral lobes",
          "Diencephalon",
          "Brainstem and cerebellum"
        ]
      },
      {
        title: "Spinal Cord Anatomy",
        topics: [
          "External structure of the spinal cord",
          "Grey and white matter",
          "Spinal nerve roots",
          "Spinal cord segments"
        ]
      },
      {
        title: "Peripheral Nervous System",
        topics: [
          "Cranial nerves",
          "Spinal nerves",
          "Nerve plexuses",
          "Peripheral ganglia"
        ]
      },
      {
        title: "Protection and Blood Supply",
        topics: [
          "Meninges",
          "Cerebrospinal fluid",
          "Ventricular system",
          "Cerebral circulation and blood-brain barrier"
        ]
      }
    ],
    [
      "Gray's Anatomy for Students",
      "Clinically Oriented Anatomy — Moore et al.",
      "Neuroanatomy: An Atlas of Structures, Sections, and Systems — Haines"
    ]
  ),

  createCourse(
    "NEU 104",
    "Basic Neurophysiology",
    "100L",
    3,
    "Introduction to the electrical and physiological processes responsible for nerve impulses, neural communication and nervous system activity.",
    [
      "Explain the resting membrane potential.",
      "Describe the generation of action potentials.",
      "Explain basic synaptic transmission.",
      "Describe the physiological basis of sensory and motor functions."
    ],
    [
      {
        title: "Neuronal Membrane Physiology",
        topics: [
          "Membrane permeability",
          "Ion concentration gradients",
          "Resting membrane potential",
          "Sodium-potassium pump"
        ]
      },
      {
        title: "Action Potentials",
        topics: [
          "Depolarisation and repolarisation",
          "Voltage-gated ion channels",
          "Threshold and refractory periods",
          "Propagation of nerve impulses"
        ]
      },
      {
        title: "Synaptic Physiology",
        topics: [
          "Electrical synapses",
          "Chemical synapses",
          "Neurotransmitter release",
          "Excitatory and inhibitory transmission"
        ]
      },
      {
        title: "Basic Neural Integration",
        topics: [
          "Synaptic summation",
          "Neural circuits",
          "Reflex activity",
          "Introduction to sensory and motor physiology"
        ]
      }
    ],
    [
      "Guyton and Hall Textbook of Medical Physiology",
      "Principles of Neural Science — Kandel et al.",
      "Neuroscience — Purves et al."
    ]
  ),

  createCourse(
    "NEU 105",
    "Introduction to Sensory and Motor Systems",
    "100L",
    3,
    "Foundational study of sensory reception, neural pathways, movement control and coordination of motor activities.",
    [
      "Explain how sensory receptors detect stimuli.",
      "Describe basic sensory pathways.",
      "Explain the organisation of motor control.",
      "Describe the role of the brain and spinal cord in movement."
    ],
    [
      {
        title: "Sensory Receptors",
        topics: [
          "Classification of sensory receptors",
          "Mechanoreceptors",
          "Chemoreceptors",
          "Photoreceptors and thermoreceptors"
        ]
      },
      {
        title: "Sensory Processing",
        topics: [
          "Sensory transduction",
          "Receptor potentials",
          "Sensory coding",
          "Ascending sensory pathways"
        ]
      },
      {
        title: "Motor System Organisation",
        topics: [
          "Upper and lower motor neurons",
          "Motor units",
          "Neuromuscular junction",
          "Spinal reflexes"
        ]
      },
      {
        title: "Movement and Coordination",
        topics: [
          "Cerebral motor areas",
          "Cerebellar functions",
          "Basal ganglia",
          "Posture and movement coordination"
        ]
      }
    ],
    [
      "Neuroscience — Purves et al.",
      "Principles of Neural Science — Kandel et al.",
      "Medical Physiology — Boron and Boulpaep"
    ]
  ),

  createCourse(
    "NEU 106",
    "Introduction to Behavioural Neuroscience",
    "100L",
    3,
    "Introduction to the biological foundations of behaviour, including learning, memory, emotion, motivation and biological rhythms.",
    [
      "Explain the relationship between brain activity and behaviour.",
      "Describe basic mechanisms of learning and memory.",
      "Identify neural systems involved in emotion and motivation.",
      "Explain biological influences on sleep and behaviour."
    ],
    [
      {
        title: "Foundations of Behavioural Neuroscience",
        topics: [
          "Biological approaches to behaviour",
          "Brain-behaviour relationships",
          "Genetic and environmental influences",
          "Behavioural research methods"
        ]
      },
      {
        title: "Learning and Memory",
        topics: [
          "Types of learning",
          "Memory formation and storage",
          "Neural plasticity",
          "Introduction to memory disorders"
        ]
      },
      {
        title: "Emotion and Motivation",
        topics: [
          "Neural basis of emotion",
          "Limbic system",
          "Reward and motivation pathways",
          "Stress responses"
        ]
      },
      {
        title: "Sleep and Biological Rhythms",
        topics: [
          "Sleep stages",
          "Neural regulation of sleep",
          "Circadian rhythms",
          "Sleep deprivation and behaviour"
        ]
      }
    ],
    [
      "Biological Psychology — James W. Kalat",
      "Behavioral Neuroscience — Breedlove and Watson",
      "Neuroscience — Purves et al."
    ]
  ),
  createCourse(
    "NEU 201",
    "Advanced Neuroanatomy",
    "200L",
    4,
    "Detailed examination of the structural organisation of the brain, spinal cord, neural pathways and functional anatomical systems.",
    [
      "Analyse the organisation of major brain regions.",
      "Trace important ascending and descending pathways.",
      "Explain the anatomical organisation of functional neural systems.",
      "Relate neuroanatomical lesions to clinical manifestations."
    ],
    [
      {
        title: "Advanced Cerebral Anatomy",
        topics: [
          "Cerebral cortex organisation",
          "Functional cortical areas",
          "Basal ganglia anatomy",
          "Limbic system structures"
        ]
      },
      {
        title: "Brainstem and Cerebellum",
        topics: [
          "Midbrain anatomy",
          "Pons and medulla",
          "Cerebellar divisions",
          "Brainstem nuclei"
        ]
      },
      {
        title: "Neural Pathways",
        topics: [
          "Ascending sensory pathways",
          "Descending motor pathways",
          "Corticospinal tract",
          "Extrapyramidal pathways"
        ]
      },
      {
        title: "Clinical Neuroanatomy",
        topics: [
          "Vascular territories of the brain",
          "Localisation of neurological lesions",
          "Spinal cord injuries",
          "Neuroanatomical basis of common disorders"
        ]
      }
    ],
    [
      "Neuroanatomy: An Atlas of Structures, Sections, and Systems — Haines",
      "Gray's Anatomy",
      "Clinical Neuroanatomy — Snell"
    ]
  ),

  createCourse(
    "NEU 202",
    "Advanced Cellular and Molecular Neuroscience",
    "200L",
    4,
    "Detailed study of neuronal development, molecular signalling, membrane proteins, neural plasticity and cellular mechanisms of nervous system function.",
    [
      "Explain molecular mechanisms of neuronal communication.",
      "Analyse intracellular signalling in neurons.",
      "Describe mechanisms of neuronal development.",
      "Evaluate cellular mechanisms of neural plasticity."
    ],
    [
      {
        title: "Neuronal Development",
        topics: [
          "Neural induction",
          "Neurogenesis",
          "Neuronal migration",
          "Axonal guidance and synapse formation"
        ]
      },
      {
        title: "Molecular Neural Signalling",
        topics: [
          "Neurotransmitter receptors",
          "G-protein-coupled signalling",
          "Second messenger systems",
          "Ion channel regulation"
        ]
      },
      {
        title: "Synaptic Molecular Mechanisms",
        topics: [
          "Synaptic vesicle cycling",
          "Calcium-dependent neurotransmitter release",
          "Postsynaptic signalling",
          "Synaptic modulation"
        ]
      },
      {
        title: "Neural Plasticity",
        topics: [
          "Long-term potentiation",
          "Long-term depression",
          "Structural synaptic plasticity",
          "Molecular basis of learning and memory"
        ]
      }
    ],
    [
      "Principles of Neural Science — Kandel et al.",
      "Molecular Biology of the Cell — Alberts et al.",
      "Fundamental Neuroscience — Squire et al."
    ]
  ),

  createCourse(
    "NEU 203",
    "Neurophysiology of Sensory Systems",
    "200L",
    4,
    "Advanced physiological study of sensory transduction, neural coding and central processing of visual, auditory, somatosensory, olfactory and gustatory information.",
    [
      "Analyse mechanisms of sensory transduction.",
      "Explain neural coding and sensory adaptation.",
      "Compare major sensory processing pathways.",
      "Evaluate physiological mechanisms underlying sensory disorders."
    ],
    [
      {
        title: "Somatosensory Physiology",
        topics: [
          "Touch and pressure receptors",
          "Pain and temperature pathways",
          "Proprioception",
          "Somatosensory cortical processing"
        ]
      },
      {
        title: "Visual Neuroscience",
        topics: [
          "Retinal organisation",
          "Phototransduction",
          "Visual pathways",
          "Visual cortical processing"
        ]
      },
      {
        title: "Auditory and Vestibular Systems",
        topics: [
          "Mechanisms of hearing",
          "Cochlear physiology",
          "Auditory neural pathways",
          "Vestibular balance mechanisms"
        ]
      },
      {
        title: "Chemical Senses",
        topics: [
          "Olfactory transduction",
          "Gustatory receptors",
          "Central processing of smell and taste",
          "Sensory integration"
        ]
      }
    ],
    [
      "Principles of Neural Science — Kandel et al.",
      "Neuroscience — Purves et al.",
      "Medical Physiology — Boron and Boulpaep"
    ]
  ),

  createCourse(
    "NEU 204",
    "Motor Control and Neural Coordination",
    "200L",
    4,
    "Examination of the neural mechanisms controlling voluntary movement, posture, reflexes, motor learning and coordination.",
    [
      "Explain the organisation of motor pathways.",
      "Analyse the roles of the cerebellum and basal ganglia.",
      "Describe spinal and supraspinal motor control.",
      "Explain neural mechanisms of motor learning."
    ],
    [
      {
        title: "Organisation of Motor Systems",
        topics: [
          "Motor cortex organisation",
          "Upper and lower motor neurons",
          "Descending motor pathways",
          "Motor unit recruitment"
        ]
      },
      {
        title: "Spinal Motor Control",
        topics: [
          "Stretch and withdrawal reflexes",
          "Spinal interneurons",
          "Central pattern generators",
          "Muscle tone and posture"
        ]
      },
      {
        title: "Cerebellum and Basal Ganglia",
        topics: [
          "Cerebellar motor functions",
          "Basal ganglia circuits",
          "Movement initiation and regulation",
          "Motor coordination disorders"
        ]
      },
      {
        title: "Motor Learning",
        topics: [
          "Motor skill acquisition",
          "Feedback and feedforward control",
          "Neural adaptation",
          "Motor memory and rehabilitation"
        ]
      }
    ],
    [
      "Neuroscience — Purves et al.",
      "Principles of Neural Science — Kandel et al.",
      "Guyton and Hall Textbook of Medical Physiology"
    ]
  ),

  createCourse(
    "NEU 205",
    "Neuropharmacology and Neurotransmitter Systems",
    "200L",
    4,
    "Study of chemical neurotransmission, receptor pharmacology and the effects of therapeutic and experimental substances on nervous system function.",
    [
      "Classify major neurotransmitter systems.",
      "Explain neurotransmitter synthesis, release and degradation.",
      "Analyse neural receptor pharmacology.",
      "Describe pharmacological modulation of neural activity."
    ],
    [
      {
        title: "Principles of Neurotransmission",
        topics: [
          "Neurotransmitter classification",
          "Synthesis and storage",
          "Release and reuptake",
          "Enzymatic degradation"
        ]
      },
      {
        title: "Major Neurotransmitter Systems",
        topics: [
          "Cholinergic transmission",
          "Dopaminergic and noradrenergic systems",
          "Serotonergic pathways",
          "GABAergic and glutamatergic transmission"
        ]
      },
      {
        title: "Neural Receptor Pharmacology",
        topics: [
          "Ionotropic and metabotropic receptors",
          "Agonists and antagonists",
          "Receptor regulation",
          "Signal transduction and drug response"
        ]
      },
      {
        title: "Pharmacological Modulation",
        topics: [
          "Principles of psychopharmacology",
          "Antidepressant mechanisms",
          "Antipsychotic mechanisms",
          "Antiepileptic and neuroprotective agents"
        ]
      }
    ],
    [
      "Basic Neurochemistry",
      "Goodman & Gilman's The Pharmacological Basis of Therapeutics",
      "Principles of Neural Science — Kandel et al."
    ]
  ),

  createCourse(
    "NEU 206",
    "Behavioural Neuroscience and Cognitive Processes",
    "200L",
    4,
    "Advanced introduction to neural mechanisms underlying cognition, emotion, motivation, memory, decision-making and complex behaviour.",
    [
      "Analyse neural mechanisms of cognitive processes.",
      "Explain biological foundations of emotion and motivation.",
      "Evaluate neural mechanisms of learning and memory.",
      "Relate changes in brain function to behavioural outcomes."
    ],
    [
      {
        title: "Neural Basis of Cognition",
        topics: [
          "Attention and executive function",
          "Working memory",
          "Language processing",
          "Decision-making"
        ]
      },
      {
        title: "Learning and Memory Systems",
        topics: [
          "Declarative and non-declarative memory",
          "Hippocampal function",
          "Memory consolidation",
          "Neural mechanisms of forgetting"
        ]
      },
      {
        title: "Emotion and Motivation",
        topics: [
          "Amygdala and emotional processing",
          "Reward pathways",
          "Stress and neural regulation",
          "Motivational behaviour"
        ]
      },
      {
        title: "Social and Complex Behaviour",
        topics: [
          "Social cognition",
          "Biological foundations of aggression",
          "Neural mechanisms of addiction",
          "Brain mechanisms of decision-making"
        ]
      }
    ],
    [
      "Principles of Neural Science — Kandel et al.",
      "Biological Psychology — Kalat",
      "Cognitive Neuroscience — Gazzaniga, Ivry and Mangun"
    ]
  ),
  createCourse(
    "NEU 301",
    "Advanced Neurophysiology and Neural Integration",
    "300L",
    4,
    "Advanced examination of neuronal excitability, synaptic integration, neural circuits and physiological mechanisms coordinating nervous system activity.",
    [
      "Analyse mechanisms governing neuronal excitability.",
      "Explain synaptic integration and neural network activity.",
      "Evaluate mechanisms of neural adaptation.",
      "Interpret electrophysiological findings."
    ],
    [
      {
        title: "Advanced Membrane Electrophysiology",
        topics: [
          "Membrane biophysics",
          "Nernst and Goldman equations",
          "Voltage-clamp and current-clamp techniques",
          "Ion channel kinetics"
        ]
      },
      {
        title: "Synaptic Integration",
        topics: [
          "Excitatory and inhibitory postsynaptic potentials",
          "Temporal and spatial summation",
          "Dendritic integration",
          "Synaptic plasticity"
        ]
      },
      {
        title: "Neural Circuit Physiology",
        topics: [
          "Feedforward and feedback circuits",
          "Neural oscillations",
          "Network synchronisation",
          "Central pattern generators"
        ]
      },
      {
        title: "Experimental Neurophysiology",
        topics: [
          "Electroencephalography",
          "Electromyography",
          "Evoked potentials",
          "Interpretation of electrophysiological recordings"
        ]
      }
    ],
    [
      "Principles of Neural Science — Kandel et al.",
      "Neuroscience — Purves et al.",
      "From Neuron to Brain — Nicholls et al."
    ]
  ),

  createCourse(
    "NEU 302",
    "Developmental Neuroscience",
    "300L",
    4,
    "Study of the formation, differentiation, maturation and refinement of the nervous system from embryonic development through adulthood.",
    [
      "Explain molecular regulation of neural development.",
      "Analyse neuronal differentiation and migration.",
      "Describe formation and refinement of neural circuits.",
      "Evaluate developmental causes of neurological disorders."
    ],
    [
      {
        title: "Early Nervous System Development",
        topics: [
          "Neural induction and neurulation",
          "Neural tube formation",
          "Regional patterning of the neural tube",
          "Neural crest development"
        ]
      },
      {
        title: "Neuronal Differentiation",
        topics: [
          "Neural stem cells",
          "Neurogenesis and gliogenesis",
          "Neuronal migration",
          "Axonal guidance and growth cones"
        ]
      },
      {
        title: "Synapse Formation and Circuit Refinement",
        topics: [
          "Synaptogenesis",
          "Activity-dependent development",
          "Programmed cell death",
          "Myelination and neural maturation"
        ]
      },
      {
        title: "Developmental Neuropathology",
        topics: [
          "Neural tube defects",
          "Neurodevelopmental disorders",
          "Genetic and environmental influences",
          "Critical periods of brain development"
        ]
      }
    ],
    [
      "Development of the Nervous System — Sanes, Reh and Harris",
      "Principles of Neural Science — Kandel et al.",
      "Neuroscience — Purves et al."
    ]
  ),

  createCourse(
    "NEU 303",
    "Cognitive Neuroscience",
    "300L",
    4,
    "Investigation of the neural systems supporting attention, perception, language, memory, executive function and higher cognitive activities.",
    [
      "Explain neural mechanisms underlying cognition.",
      "Evaluate brain networks involved in attention and memory.",
      "Analyse neural processing of language and perception.",
      "Interpret findings from cognitive neuroscience experiments."
    ],
    [
      {
        title: "Neural Foundations of Cognition",
        topics: [
          "Cognitive neuroscience principles",
          "Functional organisation of the cerebral cortex",
          "Distributed neural networks",
          "Brain lateralisation"
        ]
      },
      {
        title: "Attention and Perception",
        topics: [
          "Selective and sustained attention",
          "Visual and auditory attention",
          "Perceptual processing",
          "Neural mechanisms of awareness"
        ]
      },
      {
        title: "Memory and Executive Function",
        topics: [
          "Working memory networks",
          "Long-term memory systems",
          "Prefrontal cortical functions",
          "Cognitive control and planning"
        ]
      },
      {
        title: "Language and Cognitive Research",
        topics: [
          "Neural language networks",
          "Speech production and comprehension",
          "Neuroimaging in cognitive research",
          "Cognitive assessment methods"
        ]
      }
    ],
    [
      "Cognitive Neuroscience — Gazzaniga, Ivry and Mangun",
      "Principles of Neural Science — Kandel et al.",
      "The Cognitive Neurosciences — Gazzaniga et al."
    ]
  ),

  createCourse(
    "NEU 304",
    "Neuroendocrinology and Autonomic Neuroscience",
    "300L",
    4,
    "Study of interactions between the nervous and endocrine systems, autonomic regulation, neurohormonal signalling and physiological homeostasis.",
    [
      "Explain hypothalamic regulation of endocrine activity.",
      "Analyse sympathetic and parasympathetic functions.",
      "Describe neuroendocrine feedback mechanisms.",
      "Evaluate neural regulation of physiological homeostasis."
    ],
    [
      {
        title: "Hypothalamic Neuroendocrinology",
        topics: [
          "Hypothalamic nuclei",
          "Hypothalamic-pituitary relationships",
          "Releasing and inhibiting hormones",
          "Neuroendocrine feedback loops"
        ]
      },
      {
        title: "Autonomic Nervous System",
        topics: [
          "Sympathetic organisation",
          "Parasympathetic organisation",
          "Enteric nervous system",
          "Autonomic neurotransmission"
        ]
      },
      {
        title: "Neural Regulation of Hormones",
        topics: [
          "Stress and hypothalamic-pituitary-adrenal axis",
          "Reproductive neuroendocrinology",
          "Growth and metabolic regulation",
          "Circadian endocrine rhythms"
        ]
      },
      {
        title: "Homeostasis and Disease",
        topics: [
          "Autonomic control of cardiovascular function",
          "Neural regulation of temperature",
          "Neuroendocrine disorders",
          "Dysautonomia and clinical manifestations"
        ]
      }
    ],
    [
      "Principles of Neural Science — Kandel et al.",
      "Williams Textbook of Endocrinology",
      "Guyton and Hall Textbook of Medical Physiology"
    ]
  ),

  createCourse(
    "NEU 305",
    "Clinical Neuroscience and Neurological Disorders",
    "300L",
    4,
    "Introduction to the mechanisms, clinical manifestations, investigation and management principles of major neurological diseases.",
    [
      "Describe major neurological disorders.",
      "Relate disease mechanisms to neurological symptoms.",
      "Interpret basic neurological examination findings.",
      "Explain principles of neurological diagnosis and treatment."
    ],
    [
      {
        title: "Clinical Neurological Assessment",
        topics: [
          "History taking in neurological practice",
          "Mental status examination",
          "Cranial nerve examination",
          "Motor, sensory and reflex assessment"
        ]
      },
      {
        title: "Cerebrovascular and Traumatic Disorders",
        topics: [
          "Ischaemic and haemorrhagic stroke",
          "Cerebral vascular pathology",
          "Traumatic brain injury",
          "Spinal cord injury"
        ]
      },
      {
        title: "Degenerative and Movement Disorders",
        topics: [
          "Parkinsonian disorders",
          "Alzheimer's disease",
          "Huntington's disease",
          "Motor neuron diseases"
        ]
      },
      {
        title: "Seizure and Other Neurological Disorders",
        topics: [
          "Epilepsy and seizure mechanisms",
          "Multiple sclerosis",
          "Peripheral neuropathies",
          "Principles of neurological rehabilitation"
        ]
      }
    ],
    [
      "Adams and Victor's Principles of Neurology",
      "Neurology and Clinical Neuroscience",
      "Bradley's Neurology in Clinical Practice"
    ]
  ),

  createCourse(
    "NEU 306",
    "Experimental Neuroscience and Research Techniques",
    "300L",
    4,
    "Practical and theoretical introduction to experimental approaches used to investigate neural structure, function, activity and behaviour.",
    [
      "Explain major experimental neuroscience techniques.",
      "Evaluate strengths and limitations of neural investigation methods.",
      "Interpret basic experimental neuroscience data.",
      "Apply research ethics and laboratory safety principles."
    ],
    [
      {
        title: "Neuroanatomical and Histological Methods",
        topics: [
          "Brain tissue preparation",
          "Neural staining techniques",
          "Immunohistochemistry",
          "Microscopic examination of neural tissue"
        ]
      },
      {
        title: "Electrophysiological Techniques",
        topics: [
          "Extracellular recordings",
          "Intracellular recordings",
          "Patch-clamp principles",
          "EEG and evoked potential recording"
        ]
      },
      {
        title: "Neuroimaging and Molecular Methods",
        topics: [
          "Magnetic resonance imaging",
          "Functional MRI principles",
          "Positron emission tomography",
          "Molecular analysis of neural tissue"
        ]
      },
      {
        title: "Experimental Design and Analysis",
        topics: [
          "Experimental controls",
          "Behavioural testing methods",
          "Neuroscience data analysis",
          "Laboratory ethics and reproducibility"
        ]
      }
    ],
    [
      "Current Protocols in Neuroscience",
      "Neuroscience: Exploring the Brain — Bear et al.",
      "Principles of Neural Science — Kandel et al."
    ]
  ),
  createCourse(
    "NEU 401",
    "Advanced Systems Neuroscience",
    "400L",
    4,
    "Advanced analysis of neural circuits and distributed brain systems responsible for sensory processing, movement, cognition and behaviour.",
    [
      "Analyse complex neural circuit organisation.",
      "Evaluate interactions between distributed brain networks.",
      "Explain neural coding and information processing.",
      "Interpret systems neuroscience research findings."
    ],
    [
      {
        title: "Neural Coding and Information Processing",
        topics: [
          "Rate and temporal coding",
          "Population coding",
          "Information theory in neuroscience",
          "Neural decoding"
        ]
      },
      {
        title: "Distributed Brain Networks",
        topics: [
          "Functional connectivity",
          "Structural connectivity",
          "Large-scale brain networks",
          "Network dynamics and integration"
        ]
      },
      {
        title: "Advanced Sensory and Motor Systems",
        topics: [
          "Multisensory integration",
          "Sensorimotor transformations",
          "Predictive motor control",
          "Adaptive neural circuits"
        ]
      },
      {
        title: "Systems Neuroscience Research",
        topics: [
          "Optogenetics and circuit manipulation",
          "Chemogenetic approaches",
          "Functional connectivity analysis",
          "Computational interpretation of neural systems"
        ]
      }
    ],
    [
      "Principles of Neural Science — Kandel et al.",
      "Theoretical Neuroscience — Dayan and Abbott",
      "Fundamental Neuroscience — Squire et al."
    ]
  ),

  createCourse(
    "NEU 402",
    "Neurogenetics and Epigenetics",
    "400L",
    4,
    "Advanced study of genetic and epigenetic regulation of nervous system development, neural function, behaviour and neurological disease.",
    [
      "Explain genetic regulation of neural development.",
      "Analyse epigenetic mechanisms in brain function.",
      "Evaluate genetic contributions to neurological disorders.",
      "Interpret findings from neurogenetic investigations."
    ],
    [
      {
        title: "Genetic Foundations of Neuroscience",
        topics: [
          "Neural gene expression",
          "Genetic regulation of neuronal differentiation",
          "Neurodevelopmental gene networks",
          "Genetic variation and neural phenotypes"
        ]
      },
      {
        title: "Epigenetic Regulation",
        topics: [
          "DNA methylation",
          "Histone modifications",
          "Non-coding RNAs",
          "Chromatin remodelling in neurons"
        ]
      },
      {
        title: "Neurogenetic Disorders",
        topics: [
          "Inherited neurodegenerative diseases",
          "Genetic epilepsy syndromes",
          "Neurodevelopmental genetic disorders",
          "Genetic risk and complex neurological diseases"
        ]
      },
      {
        title: "Advanced Neurogenetic Methods",
        topics: [
          "Genome sequencing",
          "Transcriptomic analysis",
          "Genome editing in neuroscience",
          "Ethical issues in neurogenetic research"
        ]
      }
    ],
    [
      "Principles of Neural Science — Kandel et al.",
      "Molecular Biology of the Cell — Alberts et al.",
      "Human Molecular Genetics — Strachan and Read"
    ]
  ),

  createCourse(
    "NEU 403",
    "Neurodegeneration and Neuroinflammation",
    "400L",
    4,
    "Advanced examination of cellular degeneration, neuroimmune interactions, inflammatory pathways and mechanisms underlying progressive neurological disorders.",
    [
      "Analyse molecular mechanisms of neurodegeneration.",
      "Explain the role of neuroinflammation in disease.",
      "Evaluate mechanisms of neuronal survival and cell death.",
      "Assess emerging neuroprotective research approaches."
    ],
    [
      {
        title: "Molecular Mechanisms of Neurodegeneration",
        topics: [
          "Protein misfolding and aggregation",
          "Mitochondrial dysfunction",
          "Oxidative stress",
          "Impaired protein clearance"
        ]
      },
      {
        title: "Neuroimmune Interactions",
        topics: [
          "Microglial activation",
          "Astrocyte responses",
          "Blood-brain barrier dysfunction",
          "Cytokines and inflammatory signalling"
        ]
      },
      {
        title: "Major Neurodegenerative Diseases",
        topics: [
          "Alzheimer's disease mechanisms",
          "Parkinson's disease mechanisms",
          "Huntington's disease",
          "Amyotrophic lateral sclerosis"
        ]
      },
      {
        title: "Neuroprotection and Therapeutic Research",
        topics: [
          "Mechanisms of neuronal survival",
          "Neuroprotective drug development",
          "Immunomodulatory strategies",
          "Challenges in disease-modifying therapy"
        ]
      }
    ],
    [
      "Neurobiology of Disease",
      "Principles of Neural Science — Kandel et al.",
      "Nature Reviews Neuroscience"
    ]
  ),

  createCourse(
    "NEU 404",
    "Advanced Neuropharmacology and Psychopharmacology",
    "400L",
    4,
    "Advanced investigation of pharmacological mechanisms affecting neural circuits, psychiatric conditions, neurological diseases and behavioural processes.",
    [
      "Analyse advanced mechanisms of neuroactive drugs.",
      "Evaluate pharmacological treatment of neurological disorders.",
      "Explain molecular mechanisms of psychotropic medicines.",
      "Assess emerging approaches to neural therapeutics."
    ],
    [
      {
        title: "Advanced Neuropharmacological Mechanisms",
        topics: [
          "Neurotransmitter receptor subtypes",
          "Receptor signalling and regulation",
          "Neural drug transport and metabolism",
          "Neuropharmacological tolerance and dependence"
        ]
      },
      {
        title: "Psychopharmacology",
        topics: [
          "Antidepressant pharmacology",
          "Antipsychotic pharmacology",
          "Anxiolytic and sedative medicines",
          "Mood stabilisers"
        ]
      },
      {
        title: "Pharmacology of Neurological Disorders",
        topics: [
          "Antiepileptic medicines",
          "Parkinson's disease pharmacotherapy",
          "Alzheimer's disease therapeutics",
          "Management of neuropathic pain"
        ]
      },
      {
        title: "Emerging Neural Therapeutics",
        topics: [
          "Neuroprotective agents",
          "Targeted drug delivery to the brain",
          "Neuroimmune therapeutics",
          "Limitations of current neurotherapeutic approaches"
        ]
      }
    ],
    [
      "Goodman & Gilman's The Pharmacological Basis of Therapeutics",
      "Stahl's Essential Psychopharmacology",
      "Basic Neurochemistry"
    ]
  ),

  createCourse(
    "NEU 405",
    "Advanced Cognitive and Computational Neuroscience",
    "400L",
    4,
    "Integration of cognitive neuroscience, mathematical modelling and computational approaches to understand neural information processing and complex behaviour.",
    [
      "Evaluate computational models of neural function.",
      "Analyse neural mechanisms underlying higher cognition.",
      "Apply quantitative approaches to neuroscience problems.",
      "Interpret computational and cognitive neuroscience research."
    ],
    [
      {
        title: "Computational Foundations",
        topics: [
          "Mathematical foundations of neural modelling",
          "Neural representation and coding",
          "Neural network models",
          "Dynamical systems in neuroscience"
        ]
      },
      {
        title: "Learning and Decision Models",
        topics: [
          "Reinforcement learning",
          "Bayesian models of cognition",
          "Decision-making and uncertainty",
          "Predictive processing"
        ]
      },
      {
        title: "Computational Cognitive Neuroscience",
        topics: [
          "Attention and working memory models",
          "Language processing models",
          "Cognitive control",
          "Computational models of learning"
        ]
      },
      {
        title: "Data and Model Evaluation",
        topics: [
          "Neural data preprocessing",
          "Model fitting and validation",
          "Machine learning in neuroscience",
          "Interpretation and limitations of computational models"
        ]
      }
    ],
    [
      "Theoretical Neuroscience — Dayan and Abbott",
      "Computational Neuroscience — Trappenberg",
      "Cognitive Neuroscience — Gazzaniga et al."
    ]
  ),

  createCourse(
    "NEU 406",
    "Neuroimaging and Advanced Neuroscience Laboratory",
    "400L",
    4,
    "Advanced practical and theoretical study of neuroimaging, neural recording, experimental neuroscience and quantitative analysis of brain structure and function.",
    [
      "Evaluate advanced neuroimaging techniques.",
      "Analyse neural recording and imaging data.",
      "Design appropriate neuroscience laboratory investigations.",
      "Assess technical and ethical limitations of advanced neural research."
    ],
    [
      {
        title: "Structural and Functional Neuroimaging",
        topics: [
          "Advanced MRI principles",
          "Functional MRI experimental design",
          "Diffusion tensor imaging",
          "Positron emission tomography"
        ]
      },
      {
        title: "Neural Recording and Stimulation",
        topics: [
          "Advanced EEG analysis",
          "Intracranial electrophysiology",
          "Transcranial magnetic stimulation",
          "Neural stimulation research principles"
        ]
      },
      {
        title: "Advanced Laboratory Methods",
        topics: [
          "Immunofluorescence and neural microscopy",
          "Neural tissue analysis",
          "Molecular neuroscience experiments",
          "Behavioural neuroscience laboratory methods"
        ]
      },
      {
        title: "Research Analysis and Interpretation",
        topics: [
          "Image preprocessing and analysis",
          "Statistical analysis of neural data",
          "Experimental reproducibility",
          "Research reporting and laboratory ethics"
        ]
      }
    ],
    [
      "Functional Magnetic Resonance Imaging — Huettel, Song and McCarthy",
      "Electroencephalography: Basic Principles, Clinical Applications, and Related Fields",
      "Current Protocols in Neuroscience"
    ]
  ),
  createCourse(
    "NEU 501",
    "Advanced Molecular and Cellular Neuroscience",
    "500L-600L",
    4,
    "Advanced investigation of molecular signalling, cellular organisation, synaptic mechanisms and molecular regulation of nervous system function.",
    [
      "Evaluate advanced molecular mechanisms of neuronal function.",
      "Analyse synaptic signalling and plasticity.",
      "Interpret molecular neuroscience research.",
      "Explain cellular mechanisms underlying neurological diseases."
    ],
    [
      {
        title: "Advanced Neuronal Signalling",
        topics: [
          "Molecular organisation of neuronal membranes",
          "Ion channel regulation",
          "G-protein-coupled receptor signalling",
          "Intracellular calcium signalling"
        ]
      },
      {
        title: "Synaptic Molecular Biology",
        topics: [
          "Synaptic vesicle trafficking",
          "SNARE proteins and neurotransmitter release",
          "Postsynaptic receptor organisation",
          "Molecular regulation of synaptic strength"
        ]
      },
      {
        title: "Neural Plasticity Mechanisms",
        topics: [
          "Long-term potentiation and depression",
          "Activity-dependent gene expression",
          "Structural synaptic remodelling",
          "Molecular basis of memory consolidation"
        ]
      },
      {
        title: "Cellular Mechanisms of Neural Disease",
        topics: [
          "Protein aggregation and cellular stress",
          "Mitochondrial dysfunction",
          "Neuronal autophagy",
          "Cellular mechanisms of neuroprotection"
        ]
      }
    ],
    [
      "Principles of Neural Science — Kandel et al.",
      "Basic Neurochemistry",
      "Molecular Biology of the Cell — Alberts et al.",
      "Nature Reviews Neuroscience"
    ]
  ),

  createCourse(
    "NEU 502",
    "Advanced Systems and Network Neuroscience",
    "500L-600L",
    4,
    "Advanced analysis of large-scale brain networks, neural population dynamics, connectivity and integrated nervous system function.",
    [
      "Analyse large-scale functional and structural brain networks.",
      "Evaluate neural population dynamics.",
      "Interpret advanced connectivity measurements.",
      "Apply systems-level reasoning to neurological research."
    ],
    [
      {
        title: "Advanced Brain Network Organisation",
        topics: [
          "Structural and functional connectomes",
          "Network topology",
          "Small-world and modular organisation",
          "Hub regions and network efficiency"
        ]
      },
      {
        title: "Neural Population Dynamics",
        topics: [
          "Population coding",
          "Neural synchronisation",
          "Oscillatory network activity",
          "Information transmission across neural populations"
        ]
      },
      {
        title: "Integrated Brain Systems",
        topics: [
          "Large-scale cognitive networks",
          "Default mode network",
          "Salience and executive control networks",
          "Dynamic functional connectivity"
        ]
      },
      {
        title: "Network Neuroscience Applications",
        topics: [
          "Network changes in neurological disorders",
          "Computational network modelling",
          "Brain connectivity biomarkers",
          "Limitations of network-based interpretations"
        ]
      }
    ],
    [
      "Theoretical Neuroscience — Dayan and Abbott",
      "Networks of the Brain — Olaf Sporns",
      "Principles of Neural Science — Kandel et al."
    ]
  ),

  createCourse(
    "NEU 503",
    "Advanced Neurodegenerative Disease Mechanisms and Therapeutics",
    "500L-600L",
    4,
    "Advanced study of the molecular, cellular, genetic and immune mechanisms of neurodegeneration and the development of disease-modifying interventions.",
    [
      "Critically evaluate mechanisms of neurodegeneration.",
      "Analyse interactions between genetic and environmental risk factors.",
      "Evaluate emerging therapeutic strategies.",
      "Interpret evidence from neurodegenerative disease research."
    ],
    [
      {
        title: "Molecular Pathogenesis",
        topics: [
          "Protein misfolding and aggregation",
          "Tau and amyloid pathology",
          "Alpha-synuclein pathology",
          "Mitochondrial and proteostasis dysfunction"
        ]
      },
      {
        title: "Neuroimmune and Cellular Mechanisms",
        topics: [
          "Microglial activation and phenotypes",
          "Astrocyte-mediated responses",
          "Neuroinflammatory signalling",
          "Blood-brain barrier alterations"
        ]
      },
      {
        title: "Disease Models and Biomarkers",
        topics: [
          "Experimental models of neurodegeneration",
          "Human cellular disease models",
          "Fluid and imaging biomarkers",
          "Limitations of disease models"
        ]
      },
      {
        title: "Therapeutic Development",
        topics: [
          "Disease-modifying treatment strategies",
          "Immunotherapy approaches",
          "Gene and cell-based interventions",
          "Clinical translation challenges"
        ]
      }
    ],
    [
      "Neurobiology of Disease",
      "Principles of Neural Science — Kandel et al.",
      "Nature Reviews Neurology",
      "The Lancet Neurology"
    ]
  ),

  createCourse(
    "NEU 504",
    "Advanced Neurogenetics and Precision Neuroscience",
    "500L-600L",
    4,
    "Advanced examination of genetic architecture, epigenetic regulation, genomic technologies and personalised approaches to neurological disease.",
    [
      "Evaluate genomic contributions to neurological conditions.",
      "Analyse advanced neurogenetic datasets.",
      "Explain epigenetic regulation of brain function.",
      "Assess precision approaches to neurological diagnosis and treatment."
    ],
    [
      {
        title: "Advanced Neurogenomics",
        topics: [
          "Genetic architecture of neurological disorders",
          "Genome-wide association studies",
          "Rare variants and inherited risk",
          "Polygenic risk and complex traits"
        ]
      },
      {
        title: "Epigenomics and Gene Regulation",
        topics: [
          "DNA methylation in neural tissues",
          "Histone modifications",
          "Non-coding RNA regulation",
          "Epigenetic influences on neural plasticity"
        ]
      },
      {
        title: "Advanced Genomic Technologies",
        topics: [
          "Whole-genome and exome sequencing",
          "Single-cell transcriptomics",
          "Spatial transcriptomics",
          "Genome editing and functional validation"
        ]
      },
      {
        title: "Precision Neuroscience",
        topics: [
          "Genotype-phenotype relationships",
          "Genetic neurological diagnosis",
          "Pharmacogenomics in neurology",
          "Ethical issues in personalised neuroscience"
        ]
      }
    ],
    [
      "Human Molecular Genetics — Strachan and Read",
      "Principles of Neural Science — Kandel et al.",
      "Nature Genetics",
      "Nature Reviews Neurology"
    ]
  ),

  createCourse(
    "NEU 505",
    "Advanced Cognitive, Affective and Social Neuroscience",
    "500L-600L",
    4,
    "Integrated examination of neural systems supporting complex cognition, emotional regulation, social interaction, consciousness and human behaviour.",
    [
      "Evaluate advanced theories of cognitive brain function.",
      "Analyse neural mechanisms of emotion and social behaviour.",
      "Interpret experimental evidence on consciousness.",
      "Critically assess interactions between cognition and emotion."
    ],
    [
      {
        title: "Advanced Cognitive Systems",
        topics: [
          "Executive control and metacognition",
          "Attention and cognitive flexibility",
          "Language and semantic processing",
          "Reasoning and decision-making"
        ]
      },
      {
        title: "Affective Neuroscience",
        topics: [
          "Neural regulation of emotion",
          "Reward and punishment processing",
          "Emotion regulation networks",
          "Stress, emotion and cognition"
        ]
      },
      {
        title: "Social Neuroscience",
        topics: [
          "Theory of mind",
          "Empathy and social cognition",
          "Neural mechanisms of social learning",
          "Social decision-making"
        ]
      },
      {
        title: "Consciousness and Individual Differences",
        topics: [
          "Neural correlates of consciousness",
          "Sleep and altered states",
          "Individual differences in brain function",
          "Neurobiological foundations of personality"
        ]
      }
    ],
    [
      "The Cognitive Neurosciences — Gazzaniga et al.",
      "Principles of Neural Science — Kandel et al.",
      "Social Neuroscience: Toward Understanding the Underpinnings of the Social Mind",
      "Nature Reviews Neuroscience"
    ]
  ),

  createCourse(
    "NEU 506",
    "Advanced Neuroscience Research Design, Biostatistics and Scientific Communication",
    "500L-600L",
    4,
    "Advanced preparation in experimental design, computational analysis, statistical inference and scientific communication for neuroscience research.",
    [
      "Design rigorous neuroscience research investigations.",
      "Apply advanced statistical methods to neural datasets.",
      "Evaluate reproducibility and research validity.",
      "Communicate neuroscience findings through scholarly publications."
    ],
    [
      {
        title: "Advanced Neuroscience Research Design",
        topics: [
          "Experimental and observational designs",
          "Power analysis and sample size determination",
          "Randomisation and blinding",
          "Bias and confounding in neuroscience"
        ]
      },
      {
        title: "Neuroscience Biostatistics",
        topics: [
          "Linear and nonlinear modelling",
          "Multilevel and mixed-effects models",
          "Time-series and signal analysis",
          "Multiple comparisons and statistical correction"
        ]
      },
      {
        title: "Computational Research and Reproducibility",
        topics: [
          "Neural data preprocessing",
          "Computational pipelines",
          "Reproducible analysis and open datasets",
          "Data sharing and research transparency"
        ]
      },
      {
        title: "Scientific Communication",
        topics: [
          "Neuroscience manuscript preparation",
          "Research proposal and grant writing",
          "Conference presentations",
          "Peer review and publication ethics"
        ]
      }
    ],
    [
      "Theoretical Neuroscience — Dayan and Abbott",
      "Designing Clinical Research",
      "Statistical Methods for the Analysis of Repeated Measurements",
      "How to Write and Publish a Scientific Paper"
    ]
  ),
  createCourse(
    "NEU 601",
    "Frontiers in Contemporary Neuroscience",
    "PHD",
    6,
    "Critical investigation of emerging discoveries, theoretical developments and unresolved questions across modern neuroscience.",
    [
      "Critically evaluate contemporary neuroscience discoveries.",
      "Identify major unresolved questions in neural science.",
      "Integrate evidence from molecular, cellular and systems neuroscience.",
      "Develop original hypotheses addressing important scientific problems."
    ],
    [
      {
        title: "Frontiers in Molecular and Cellular Neuroscience",
        topics: [
          "Single-cell and spatial neuroscience",
          "Molecular organisation of neural circuits",
          "Advanced neural plasticity",
          "Emerging mechanisms of neurological disease"
        ]
      },
      {
        title: "Frontiers in Systems Neuroscience",
        topics: [
          "Large-scale brain network dynamics",
          "Neural population computation",
          "Brain-wide recording technologies",
          "Adaptive and predictive brain systems"
        ]
      },
      {
        title: "Emerging Clinical and Translational Neuroscience",
        topics: [
          "Precision neurology",
          "Novel neurological biomarkers",
          "Advanced neurotherapeutics",
          "Translation of experimental discoveries"
        ]
      },
      {
        title: "Critical Research Synthesis",
        topics: [
          "Evaluation of competing scientific models",
          "Identification of knowledge gaps",
          "Integration of multidisciplinary evidence",
          "Development of original research questions"
        ]
      }
    ],
    [
      "Nature Reviews Neuroscience",
      "Nature Neuroscience",
      "Neuron",
      "Principles of Neural Science — Kandel et al."
    ]
  ),

  createCourse(
    "NEU 602",
    "Advanced Doctoral Methods in Experimental and Computational Neuroscience",
    "PHD",
    6,
    "Doctoral-level mastery of advanced experimental, electrophysiological, imaging, molecular and computational methods used to investigate nervous system function.",
    [
      "Evaluate advanced neuroscience research methodologies.",
      "Design rigorous and reproducible neural experiments.",
      "Integrate experimental and computational techniques.",
      "Defend methodological decisions using scientific evidence."
    ],
    [
      {
        title: "Advanced Experimental Neuroscience",
        topics: [
          "In vivo and ex vivo neural investigation",
          "Advanced electrophysiology",
          "Optogenetics and chemogenetics",
          "Neural circuit manipulation"
        ]
      },
      {
        title: "Advanced Imaging and Molecular Methods",
        topics: [
          "Advanced functional neuroimaging",
          "Two-photon and advanced microscopy",
          "Single-cell molecular profiling",
          "Spatial analysis of neural tissues"
        ]
      },
      {
        title: "Computational and Quantitative Methods",
        topics: [
          "Computational neural modelling",
          "Machine learning for neural data",
          "Neural signal processing",
          "Advanced statistical inference"
        ]
      },
      {
        title: "Methodological Evaluation",
        topics: [
          "Validation of experimental methods",
          "Reproducibility and methodological bias",
          "Integration of multimodal datasets",
          "Scientific defence of research methods"
        ]
      }
    ],
    [
      "Current Protocols in Neuroscience",
      "Theoretical Neuroscience — Dayan and Abbott",
      "Principles of Neural Science — Kandel et al.",
      "Relevant advanced neuroscience methodology publications"
    ]
  ),

  createCourse(
    "NEU 603",
    "Critical Literature Analysis and Scientific Argumentation in Neuroscience",
    "PHD",
    6,
    "Advanced critical examination of neuroscience literature, research controversies, theoretical models and evidence supporting scientific conclusions.",
    [
      "Critically appraise advanced neuroscience publications.",
      "Evaluate methodological and statistical limitations.",
      "Identify unresolved scientific controversies.",
      "Construct defensible original scientific arguments."
    ],
    [
      {
        title: "Critical Appraisal of Neuroscience Literature",
        topics: [
          "Evaluation of experimental design",
          "Assessment of statistical validity",
          "Critical interpretation of neuroimaging findings",
          "Evaluation of mechanistic claims"
        ]
      },
      {
        title: "Advanced Evidence Synthesis",
        topics: [
          "Systematic neuroscience reviews",
          "Meta-analysis of neural research",
          "Heterogeneity and publication bias",
          "Integration of experimental and clinical evidence"
        ]
      },
      {
        title: "Scientific Controversies and Theoretical Models",
        topics: [
          "Competing models of consciousness",
          "Debates in neural plasticity",
          "Interpretation of brain network findings",
          "Limitations of reductionist approaches"
        ]
      },
      {
        title: "Scholarly Argumentation",
        topics: [
          "Construction of original scientific arguments",
          "Defence of theoretical interpretations",
          "Critical research seminars",
          "Preparation of publishable review articles"
        ]
      }
    ],
    [
      "The Cognitive Neurosciences — Gazzaniga et al.",
      "Principles of Neural Science — Kandel et al.",
      "Cochrane Handbook for Systematic Reviews of Interventions",
      "Leading neuroscience journals"
    ]
  ),

  createCourse(
    "NEU 604",
    "Doctoral Research Design and Original Discovery in Neuroscience",
    "PHD",
    6,
    "Development and defence of original doctoral investigations addressing significant unanswered questions in neuroscience.",
    [
      "Identify significant and original neuroscience research problems.",
      "Develop testable hypotheses and comprehensive research protocols.",
      "Evaluate feasibility and scientific significance.",
      "Design investigations capable of producing original knowledge."
    ],
    [
      {
        title: "Original Research Development",
        topics: [
          "Identification of major research gaps",
          "Hypothesis generation",
          "Scientific novelty and originality",
          "Research significance and potential impact"
        ]
      },
      {
        title: "Advanced Doctoral Research Architecture",
        topics: [
          "Selection of experimental models",
          "Design of integrated research approaches",
          "Sample size and statistical power",
          "Research milestones and feasibility"
        ]
      },
      {
        title: "Experimental Validation and Interpretation",
        topics: [
          "Validation of novel findings",
          "Independent replication",
          "Alternative explanations",
          "Management of unexpected results"
        ]
      },
      {
        title: "Research Proposal and Defence",
        topics: [
          "Preparation of doctoral proposals",
          "Scientific justification of methods",
          "Anticipation of critical questions",
          "Oral defence and scholarly examination"
        ]
      }
    ],
    [
      "The Craft of Research",
      "Designing Clinical Research",
      "Theoretical Neuroscience — Dayan and Abbott",
      "Relevant doctoral neuroscience research publications"
    ]
  ),

  createCourse(
    "NEU 605",
    "Neuroscience Research Ethics, Governance and Responsible Innovation",
    "PHD",
    6,
    "Advanced examination of ethical, regulatory and professional responsibilities in human neuroscience, animal experimentation, neurotechnology and emerging neural interventions.",
    [
      "Apply advanced ethical principles to neuroscience research.",
      "Evaluate ethical challenges in human and animal investigations.",
      "Assess governance of emerging neurotechnologies.",
      "Develop responsible approaches to neuroscience innovation."
    ],
    [
      {
        title: "Ethics in Human Neuroscience Research",
        topics: [
          "Informed consent and decision-making capacity",
          "Privacy of brain imaging and neural data",
          "Research involving vulnerable participants",
          "Incidental findings and disclosure"
        ]
      },
      {
        title: "Animal Research Ethics",
        topics: [
          "Principles of replacement, reduction and refinement",
          "Animal welfare in neuroscience",
          "Experimental justification",
          "Alternative research models"
        ]
      },
      {
        title: "Neurotechnology and Emerging Ethical Questions",
        topics: [
          "Brain-computer interfaces",
          "Neural data privacy",
          "Cognitive enhancement technologies",
          "Neurotechnology and human autonomy"
        ]
      },
      {
        title: "Research Governance and Integrity",
        topics: [
          "Research ethics committee oversight",
          "Scientific misconduct and responsible conduct",
          "Data governance and transparency",
          "Responsible translation of neuroscience discoveries"
        ]
      }
    ],
    [
      "The Belmont Report",
      "Declaration of Helsinki",
      "The Oxford Handbook of Neuroethics",
      "Relevant WHO and international research ethics guidelines"
    ]
  ),

  createCourse(
    "NEU 606",
    "Doctoral Dissertation Research and Original Contribution to Neuroscience",
    "PHD",
    12,
    "Independent doctoral research involving original neuroscience investigation, advanced analysis, scholarly publication and defence of a substantial contribution to knowledge.",
    [
      "Conduct independent original neuroscience research.",
      "Generate and critically interpret novel findings.",
      "Demonstrate advanced scientific reasoning and independence.",
      "Produce and defend an original doctoral dissertation."
    ],
    [
      {
        title: "Independent Doctoral Investigation",
        topics: [
          "Execution of approved doctoral research",
          "Advanced experimental or computational investigation",
          "Research documentation and data management",
          "Adaptation to emerging findings"
        ]
      },
      {
        title: "Advanced Data Analysis and Interpretation",
        topics: [
          "Quantitative and computational analysis",
          "Interpretation of complex neural datasets",
          "Integration with existing scientific knowledge",
          "Evaluation of limitations and alternative explanations"
        ]
      },
      {
        title: "Original Scholarly Contribution",
        topics: [
          "Development of original neuroscience knowledge",
          "Preparation of scientific manuscripts",
          "Peer-reviewed publication",
          "Research dissemination and scientific impact"
        ]
      },
      {
        title: "Dissertation and Doctoral Defence",
        topics: [
          "Preparation of doctoral dissertation",
          "Critical discussion of original findings",
          "Scientific argumentation and defence",
          "Response to doctoral examination questions"
        ]
      }
    ],
    [
      "The Craft of Research",
      "How to Write and Publish a Scientific Paper",
      "Principles of Neural Science — Kandel et al.",
      "University doctoral research and thesis guidelines"
    ]
  ),
];

export default neuroscienceCourses;