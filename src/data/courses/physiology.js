import { COURSE_REQUIREMENTS } from "../curriculumStructure.js";

const createCourse = (code, title, academicLevel, creditUnits, description, learningOutcomes, modules, references) => ({
  id: `phs-${code.toLowerCase().replace(/\s+/g, "-")}`,
  code,
  title,
  discipline: "Physiology",
  disciplineId: "physiology",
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

export const physiologyCourses = [
  createCourse(
    "PHS 101",
    "Introduction to Human Physiology",
    "100L", 3,
    "An introduction to the principles governing normal human body functions, physiological organisation, homeostasis and the relationships between cells, tissues, organs and organ systems.",
    [
      "Define physiology and explain its major branches.",
      "Describe levels of physiological organisation.",
      "Explain homeostasis and biological feedback mechanisms.",
      "Identify major functions of human organ systems.",
      "Explain basic physiological responses to internal and external changes.",
      "Relate physiological principles to everyday human health."
    ],
    [
      { title: "Foundations of Human Physiology", topics: ["Definition and scope of physiology", "Historical development of physiology", "Branches of physiology", "Relationship between anatomy and physiology", "Physiological research", "Importance of physiology in medicine and biology"] },
      { title: "Organisation of the Human Body", topics: ["Cells and cellular functions", "Tissues and their functions", "Organs and organ systems", "Structural and functional integration", "Internal environment", "Functional organisation of the body"] },
      { title: "Homeostasis and Regulation", topics: ["Concept of homeostasis", "Internal physiological stability", "Negative feedback mechanisms", "Positive feedback mechanisms", "Feedforward regulation", "Physiological adaptation"] },
      { title: "Basic Cellular Physiology", topics: ["Cell membranes", "Membrane transport", "Cellular communication", "Energy metabolism", "Cellular responses to stimuli", "Maintenance of cellular integrity"] },
      { title: "Introduction to Body Systems", topics: ["Nervous system functions", "Endocrine system functions", "Circulatory system functions", "Respiratory system functions", "Digestive system functions", "Renal and reproductive functions"] },
      { title: "Introduction to Physiological Investigation", topics: ["Physiological measurements", "Vital signs", "Basic laboratory instruments", "Experimental observations", "Physiological data recording", "Laboratory safety and ethics"] }
    ],
    ["Guyton and Hall — Textbook of Medical Physiology", "Tortora and Derrickson — Principles of Anatomy and Physiology", "Sherwood — Human Physiology: From Cells to Systems"]
  ),

  createCourse(
    "PHS 102",
    "Cellular and Membrane Physiology",
    "100L", 3,
    "An introduction to the functional properties of biological membranes, cellular transport, electrical potentials, cellular signalling and the physiological processes that maintain cell survival and activity.",
    [
      "Describe the structure and functional properties of cell membranes.",
      "Explain passive and active membrane transport.",
      "Differentiate major forms of cellular communication.",
      "Explain the development of membrane potentials.",
      "Describe the role of cellular organelles in physiological activity.",
      "Interpret basic cellular physiological experiments."
    ],
    [
      { title: "Cellular Functional Organisation", topics: ["Cell structure and function", "Plasma membrane organisation", "Cytoplasm and cytoskeleton", "Mitochondrial function", "Endoplasmic reticulum", "Golgi apparatus and lysosomes"] },
      { title: "Membrane Transport Mechanisms", topics: ["Simple diffusion", "Facilitated diffusion", "Osmosis", "Primary active transport", "Secondary active transport", "Vesicular transport"] },
      { title: "Membrane Potentials", topics: ["Electrical properties of membranes", "Ion distribution", "Electrochemical gradients", "Resting membrane potential", "Ion permeability", "Factors affecting membrane potentials"] },
      { title: "Cellular Communication", topics: ["Cell signalling principles", "Receptor types", "Ligand-receptor interactions", "Second messenger systems", "Intracellular signalling pathways", "Cellular responses"] },
      { title: "Cellular Energy and Function", topics: ["ATP production", "Mitochondrial respiration", "Cellular metabolism", "Energy-dependent transport", "Cellular stress responses", "Regulation of cellular activity"] },
      { title: "Practical Cellular Physiology", topics: ["Osmosis experiments", "Diffusion demonstrations", "Membrane transport investigations", "Microscopic cellular observations", "Basic experimental controls", "Interpretation of laboratory findings"] }
    ],
    ["Alberts et al. — Molecular Biology of the Cell", "Guyton and Hall — Textbook of Medical Physiology", "Boron and Boulpaep — Medical Physiology"]
  ),

  createCourse(
    "PHS 103",
    "Blood Physiology and Body Fluids",
    "100L", 3,
    "An introduction to the composition, functions and physiological properties of blood and body fluids, including plasma, blood cells, haemostasis, blood grouping and fluid balance.",
    [
      "Describe the composition and functions of blood.",
      "Explain the formation and functions of blood cells.",
      "Describe the physiological principles of haemostasis.",
      "Explain blood grouping and transfusion compatibility.",
      "Describe fluid distribution and regulation in the body.",
      "Interpret basic haematological measurements."
    ],
    [
      { title: "Composition and Functions of Blood", topics: ["Blood as a specialised connective tissue", "Plasma composition", "Formed elements", "Blood volume", "Transport functions", "Protective and regulatory functions"] },
      { title: "Red Blood Cell Physiology", topics: ["Erythrocyte structure", "Haemoglobin function", "Oxygen transport", "Carbon dioxide transport", "Erythropoiesis", "Red cell destruction and recycling"] },
      { title: "White Blood Cell and Platelet Physiology", topics: ["Leukocyte classification", "Immune defence functions", "Neutrophil physiology", "Lymphocyte functions", "Platelet formation", "Platelet activation"] },
      { title: "Haemostasis and Coagulation", topics: ["Vascular response to injury", "Platelet plug formation", "Coagulation pathways", "Fibrin formation", "Anticoagulant mechanisms", "Fibrinolysis"] },
      { title: "Blood Groups and Body Fluids", topics: ["ABO blood group system", "Rhesus blood group system", "Transfusion compatibility", "Intracellular and extracellular fluids", "Fluid compartments", "Osmotic and oncotic pressure"] },
      { title: "Introduction to Haematological Practical Work", topics: ["Haemoglobin estimation", "Packed cell volume", "Blood cell counting principles", "Blood film preparation", "Blood grouping principles", "Laboratory safety and interpretation"] }
    ],
    ["Guyton and Hall — Textbook of Medical Physiology", "Hoffbrand's Essential Haematology", "Rodak's Hematology: Clinical Principles and Applications"]
  ),

  createCourse(
    "PHS 104",
    "Introduction to Neurophysiology",
    "100L", 3,
    "An introduction to the functional organisation of the nervous system, neuronal communication, electrical signalling, synaptic transmission and basic sensory and motor physiology.",
    [
      "Describe the functional organisation of the nervous system.",
      "Explain the structure and physiological properties of neurons.",
      "Describe resting and action potentials.",
      "Explain synaptic transmission.",
      "Differentiate sensory and motor pathways.",
      "Describe basic reflex mechanisms."
    ],
    [
      { title: "Organisation of the Nervous System", topics: ["Central nervous system", "Peripheral nervous system", "Somatic nervous system", "Autonomic nervous system", "Functional divisions", "Neural integration"] },
      { title: "Neuronal Physiology", topics: ["Neuron structure", "Glial cell functions", "Resting membrane potential", "Ion channels", "Action potential generation", "Conduction of nerve impulses"] },
      { title: "Synaptic Transmission", topics: ["Chemical synapses", "Electrical synapses", "Neurotransmitter release", "Postsynaptic potentials", "Excitatory and inhibitory signalling", "Synaptic integration"] },
      { title: "Sensory Physiology", topics: ["Sensory receptors", "Receptor potentials", "Sensory transduction", "Sensory adaptation", "Ascending sensory pathways", "Basic sensory perception"] },
      { title: "Motor Physiology", topics: ["Motor neurons", "Neuromuscular junction", "Motor units", "Skeletal muscle activation", "Spinal reflexes", "Basic motor coordination"] },
      { title: "Introduction to Neurophysiological Investigation", topics: ["Reflex testing", "Basic nerve conduction concepts", "Electroencephalography principles", "Electromyography principles", "Experimental recording", "Ethical considerations"] }
    ],
    ["Kandel et al. — Principles of Neural Science", "Guyton and Hall — Textbook of Medical Physiology", "Bear, Connors and Paradiso — Neuroscience: Exploring the Brain"]
  ),

  createCourse(
    "PHS 105",
    "Introduction to Muscle Physiology and Movement",
    "100L", 3,
    "An introduction to the physiological properties of skeletal, cardiac and smooth muscles, including excitation-contraction coupling, muscle energetics, force production and movement.",
    [
      "Differentiate the three major types of muscle tissue.",
      "Explain the molecular basis of muscle contraction.",
      "Describe excitation-contraction coupling.",
      "Explain muscle energy production and fatigue.",
      "Describe the physiological regulation of muscle activity.",
      "Relate muscle function to movement and posture."
    ],
    [
      { title: "Fundamentals of Muscle Physiology", topics: ["Properties of muscle tissue", "Skeletal muscle organisation", "Cardiac muscle characteristics", "Smooth muscle characteristics", "Muscle excitability", "Muscle contractility"] },
      { title: "Molecular Mechanisms of Contraction", topics: ["Actin and myosin", "Sarcomere organisation", "Sliding filament theory", "Cross-bridge cycling", "Role of calcium ions", "Regulation by regulatory proteins"] },
      { title: "Excitation-Contraction Coupling", topics: ["Neuromuscular activation", "Action potentials in muscle", "Calcium release mechanisms", "Sarcoplasmic reticulum", "Calcium reuptake", "Muscle relaxation"] },
      { title: "Muscle Energetics", topics: ["ATP requirements", "Phosphocreatine system", "Anaerobic glycolysis", "Aerobic metabolism", "Muscle fibre types", "Physiological muscle fatigue"] },
      { title: "Muscle Performance and Movement", topics: ["Motor unit recruitment", "Muscle tone", "Muscle strength", "Force-length relationship", "Force-velocity relationship", "Coordination and posture"] },
      { title: "Introduction to Muscle Practical Studies", topics: ["Muscle response to stimulation", "Recording muscle contraction", "Electromyography principles", "Muscle fatigue demonstrations", "Exercise response observations", "Practical data interpretation"] }
    ],
    ["Hall — Guyton and Hall Textbook of Medical Physiology", "Kenney, Wilmore and Costill — Physiology of Sport and Exercise", "Silverthorn — Human Physiology: An Integrated Approach"]
  ),

  createCourse(
    "PHS 106",
    "Basic Cardiovascular and Respiratory Physiology",
    "100L", 3,
    "An introduction to the physiological functions of the heart, blood vessels and respiratory system, including circulation, cardiac activity, ventilation and gas exchange.",
    [
      "Describe the basic functional organisation of the cardiovascular system.",
      "Explain the cardiac cycle and basic electrical activity of the heart.",
      "Describe blood pressure and its regulation.",
      "Explain pulmonary ventilation and gas exchange.",
      "Describe oxygen and carbon dioxide transport.",
      "Relate cardiovascular and respiratory functions to homeostasis."
    ],
    [
      { title: "Introduction to Cardiovascular Physiology", topics: ["Functions of the cardiovascular system", "Heart as a muscular pump", "Circulatory pathways", "Blood vessels", "Blood flow", "Basic haemodynamic principles"] },
      { title: "Cardiac Physiology", topics: ["Cardiac muscle properties", "Electrical conduction system", "Cardiac action potentials", "Cardiac cycle", "Heart sounds", "Heart rate and stroke volume"] },
      { title: "Blood Pressure and Circulation", topics: ["Arterial blood pressure", "Peripheral resistance", "Venous return", "Capillary exchange", "Short-term blood pressure regulation", "Introduction to cardiovascular reflexes"] },
      { title: "Introduction to Respiratory Physiology", topics: ["Functions of the respiratory system", "Mechanics of breathing", "Lung volumes and capacities", "Airway resistance", "Pulmonary ventilation", "Alveolar ventilation"] },
      { title: "Gas Exchange and Transport", topics: ["Alveolar gas exchange", "Diffusion of respiratory gases", "Oxygen transport", "Carbon dioxide transport", "Haemoglobin oxygen dissociation", "Ventilation-perfusion relationship"] },
      { title: "Cardiorespiratory Practical Studies", topics: ["Pulse measurement", "Blood pressure measurement", "Basic electrocardiography", "Respiratory rate measurement", "Spirometry principles", "Interpretation of physiological observations"] }
    ],
    ["Guyton and Hall — Textbook of Medical Physiology", "West and Luks — West's Respiratory Physiology", "Costanzo — Physiology"]
  ),
  createCourse(
    "PHS 201",
    "Advanced Cellular Physiology and Signal Transduction",
    "200L", 3,
    "An in-depth study of cellular physiological mechanisms, membrane excitability, intracellular signalling, cellular metabolism and the regulation of specialised cellular functions.",
    [
      "Analyse advanced membrane transport mechanisms.",
      "Explain the generation and regulation of cellular electrical potentials.",
      "Evaluate major intracellular signalling pathways.",
      "Explain cellular responses to physiological stimuli.",
      "Relate cellular dysfunction to altered tissue function.",
      "Interpret experimental evidence in cellular physiology."
    ],
    [
      { title: "Advanced Membrane Transport", topics: ["Electrochemical gradients", "Ion channel selectivity", "Transporter kinetics", "Primary active transport", "Secondary active transport", "Membrane permeability regulation"] },
      { title: "Cellular Electrical Physiology", topics: ["Equilibrium potentials", "Nernst equation", "Goldman-Hodgkin-Katz equation", "Membrane resistance and capacitance", "Action potential properties", "Electrical excitability"] },
      { title: "Intracellular Signal Transduction", topics: ["G-protein-coupled receptors", "Enzyme-linked receptors", "Second messengers", "Calcium signalling", "Protein phosphorylation", "Signal amplification and termination"] },
      { title: "Cellular Metabolic Regulation", topics: ["ATP homeostasis", "Mitochondrial metabolism", "Redox regulation", "Metabolic signalling", "Oxidative stress", "Cellular energy adaptation"] },
      { title: "Specialised Cellular Physiology", topics: ["Epithelial transport", "Secretory cell function", "Excitable cell physiology", "Cellular volume regulation", "Cellular adaptation", "Cell-cell communication"] },
      { title: "Experimental Cellular Physiology", topics: ["Electrophysiological recording", "Patch-clamp principles", "Fluorescence-based measurements", "Cell culture physiology", "Experimental controls", "Quantitative data interpretation"] }
    ],
    ["Boron and Boulpaep — Medical Physiology", "Alberts et al. — Molecular Biology of the Cell", "Hille — Ion Channels of Excitable Membranes"]
  ),

  createCourse(
    "PHS 202",
    "Advanced Blood Physiology, Haematopoiesis and Haemostasis",
    "200L", 3,
    "An advanced study of blood cell production, haemoglobin physiology, immune cell functions, coagulation, haemostatic regulation and the physiological mechanisms underlying blood disorders.",
    [
      "Explain the regulation of haematopoiesis.",
      "Analyse erythrocyte production and haemoglobin metabolism.",
      "Evaluate leukocyte and platelet functions.",
      "Explain coagulation and anticoagulant regulation.",
      "Analyse physiological mechanisms underlying anaemia and bleeding disorders.",
      "Interpret advanced haematological laboratory findings."
    ],
    [
      { title: "Haematopoiesis and Blood Cell Development", topics: ["Haematopoietic stem cells", "Bone marrow microenvironment", "Erythropoiesis regulation", "Leukopoiesis", "Thrombopoiesis", "Growth factors and cytokines"] },
      { title: "Erythrocyte and Haemoglobin Physiology", topics: ["Red cell membrane physiology", "Haemoglobin structure and function", "Haem synthesis", "Iron metabolism", "Erythrocyte lifespan", "Bilirubin formation and metabolism"] },
      { title: "Leukocyte and Immune Cell Physiology", topics: ["Neutrophil function", "Monocyte and macrophage physiology", "Lymphocyte activation", "Antigen recognition", "Inflammatory responses", "Leukocyte migration"] },
      { title: "Advanced Haemostasis", topics: ["Platelet adhesion and activation", "Coagulation factor interactions", "Intrinsic and extrinsic pathways", "Thrombin generation", "Natural anticoagulants", "Fibrinolytic regulation"] },
      { title: "Physiological Basis of Blood Disorders", topics: ["Iron deficiency anaemia", "Megaloblastic anaemia", "Haemolytic mechanisms", "Haemoglobin disorders", "Thrombotic conditions", "Bleeding disorders"] },
      { title: "Advanced Haematological Laboratory Studies", topics: ["Full blood count interpretation", "Reticulocyte assessment", "Peripheral blood film analysis", "Coagulation testing principles", "Haemoglobin analysis", "Quality control and laboratory interpretation"] }
    ],
    ["Hoffbrand's Essential Haematology", "Rodak's Hematology: Clinical Principles and Applications", "Guyton and Hall — Textbook of Medical Physiology"]
  ),

  createCourse(
    "PHS 203",
    "Advanced Cardiovascular Physiology",
    "200L", 3,
    "An advanced study of cardiac electrophysiology, cardiac mechanics, vascular physiology, haemodynamics, cardiovascular regulation and physiological adaptation during exercise and stress.",
    [
      "Analyse the electrical and mechanical activity of the heart.",
      "Explain cardiac output and its determinants.",
      "Evaluate vascular resistance and blood flow regulation.",
      "Analyse cardiovascular reflex mechanisms.",
      "Explain physiological adaptation to exercise.",
      "Interpret cardiovascular physiological measurements."
    ],
    [
      { title: "Advanced Cardiac Electrophysiology", topics: ["Pacemaker cell activity", "Cardiac action potential phases", "Excitation-contraction coupling", "Electrical conduction pathways", "Electrocardiographic principles", "Arrhythmia mechanisms"] },
      { title: "Cardiac Mechanics and Performance", topics: ["Cardiac cycle dynamics", "Pressure-volume relationships", "Preload and afterload", "Frank-Starling mechanism", "Cardiac contractility", "Cardiac output regulation"] },
      { title: "Vascular Physiology and Haemodynamics", topics: ["Pressure-flow relationships", "Vascular resistance", "Arterial compliance", "Microcirculation", "Capillary fluid exchange", "Venous return"] },
      { title: "Cardiovascular Regulation", topics: ["Baroreceptor reflexes", "Chemoreceptor influences", "Autonomic regulation", "Renin-angiotensin-aldosterone system", "Endothelial regulation", "Long-term blood pressure control"] },
      { title: "Cardiovascular Adaptation and Dysfunction", topics: ["Exercise-induced cardiovascular changes", "Postural responses", "Haemorrhage compensation", "Cardiac hypertrophy", "Heart failure physiology", "Hypertension mechanisms"] },
      { title: "Cardiovascular Practical and Research Methods", topics: ["Electrocardiogram interpretation", "Blood pressure analysis", "Cardiac output measurement principles", "Exercise testing", "Haemodynamic calculations", "Experimental data analysis"] }
    ],
    ["Klabunde — Cardiovascular Physiology Concepts", "Guyton and Hall — Textbook of Medical Physiology", "Boron and Boulpaep — Medical Physiology"]
  ),

  createCourse(
    "PHS 204",
    "Advanced Respiratory Physiology and Gas Exchange",
    "200L", 3,
    "An advanced examination of pulmonary mechanics, ventilation-perfusion relationships, gas transport, respiratory control, pulmonary circulation and physiological responses to environmental challenges.",
    [
      "Analyse pulmonary mechanics and lung compliance.",
      "Explain alveolar ventilation and gas exchange.",
      "Evaluate ventilation-perfusion relationships.",
      "Analyse respiratory control mechanisms.",
      "Explain acid-base changes associated with respiratory function.",
      "Interpret pulmonary function measurements."
    ],
    [
      { title: "Pulmonary Mechanics", topics: ["Lung and chest wall compliance", "Elastic recoil", "Surface tension", "Surfactant physiology", "Airway resistance", "Work of breathing"] },
      { title: "Ventilation and Gas Exchange", topics: ["Alveolar ventilation", "Dead space", "Diffusion capacity", "Alveolar gas equation", "Oxygen transfer", "Carbon dioxide elimination"] },
      { title: "Ventilation-Perfusion Relationships", topics: ["Pulmonary blood flow", "Regional ventilation", "Regional perfusion", "Ventilation-perfusion matching", "Physiological shunts", "Physiological dead space"] },
      { title: "Transport of Respiratory Gases", topics: ["Oxygen-haemoglobin dissociation", "Factors affecting haemoglobin affinity", "Carbon dioxide transport", "Bohr effect", "Haldane effect", "Tissue gas exchange"] },
      { title: "Control and Adaptation of Respiration", topics: ["Medullary respiratory centres", "Pontine influences", "Central chemoreceptors", "Peripheral chemoreceptors", "Exercise ventilation", "High-altitude adaptation"] },
      { title: "Pulmonary Function and Research", topics: ["Spirometry interpretation", "Lung volume measurement", "Diffusion capacity testing", "Arterial blood gas principles", "Obstructive and restrictive patterns", "Respiratory research methods"] }
    ],
    ["West and Luks — West's Respiratory Physiology", "Levitzky — Pulmonary Physiology", "Guyton and Hall — Textbook of Medical Physiology"]
  ),

  createCourse(
    "PHS 205",
    "Advanced Renal Physiology and Fluid-Electrolyte Balance",
    "200L", 3,
    "An advanced study of kidney function, glomerular filtration, tubular transport, renal regulation, body fluid compartments, electrolyte balance and acid-base homeostasis.",
    [
      "Explain the functional organisation of the nephron.",
      "Analyse glomerular filtration and renal blood flow.",
      "Evaluate tubular reabsorption and secretion.",
      "Explain hormonal regulation of renal function.",
      "Analyse fluid, electrolyte and acid-base balance.",
      "Interpret basic renal physiological measurements."
    ],
    [
      { title: "Functional Organisation of the Kidney", topics: ["Renal structure-function relationships", "Nephron organisation", "Renal circulation", "Juxtaglomerular apparatus", "Renal innervation", "Functional differences between nephron segments"] },
      { title: "Glomerular Filtration", topics: ["Filtration barrier", "Starling forces", "Glomerular filtration rate", "Renal plasma flow", "Filtration fraction", "Autoregulation of renal blood flow"] },
      { title: "Tubular Transport Mechanisms", topics: ["Proximal tubular reabsorption", "Loop of Henle function", "Distal tubular transport", "Collecting duct physiology", "Tubular secretion", "Renal clearance principles"] },
      { title: "Water and Electrolyte Regulation", topics: ["Sodium balance", "Potassium regulation", "Calcium and phosphate handling", "Antidiuretic hormone", "Concentrating mechanism", "Diluting mechanism"] },
      { title: "Renal Endocrine and Acid-Base Functions", topics: ["Renin-angiotensin-aldosterone system", "Erythropoietin", "Vitamin D activation", "Bicarbonate handling", "Renal acid excretion", "Compensation in acid-base disorders"] },
      { title: "Renal Practical and Analytical Methods", topics: ["Urinalysis principles", "Glomerular filtration assessment", "Renal clearance calculations", "Fluid balance calculations", "Electrolyte interpretation", "Renal function research methods"] }
    ],
    ["Boron and Boulpaep — Medical Physiology", "Vander's Renal Physiology", "Guyton and Hall — Textbook of Medical Physiology"]
  ),

  createCourse(
    "PHS 206",
    "Gastrointestinal Physiology, Digestion and Absorption",
    "200L", 3,
    "An advanced study of gastrointestinal motility, secretion, digestion, nutrient absorption, gastrointestinal regulation and the physiological integration of digestive organs.",
    [
      "Explain the functional organisation of the gastrointestinal tract.",
      "Analyse gastrointestinal motility and its regulation.",
      "Describe digestive secretions and their control.",
      "Explain the digestion and absorption of major nutrients.",
      "Evaluate gastrointestinal hormonal and neural regulation.",
      "Relate altered digestive physiology to common disorders."
    ],
    [
      { title: "Organisation and Control of the Gastrointestinal Tract", topics: ["Gastrointestinal wall organisation", "Enteric nervous system", "Autonomic regulation", "Gastrointestinal reflexes", "Interstitial cells of Cajal", "Integrated digestive function"] },
      { title: "Gastrointestinal Motility", topics: ["Swallowing", "Oesophageal motility", "Gastric motility", "Small intestinal movement", "Colonic motility", "Defecation reflex"] },
      { title: "Digestive Secretions", topics: ["Salivary secretion", "Gastric acid secretion", "Pancreatic secretion", "Bile production and release", "Intestinal secretions", "Hormonal regulation of secretion"] },
      { title: "Digestion and Nutrient Absorption", topics: ["Carbohydrate digestion", "Protein digestion", "Lipid digestion", "Vitamin absorption", "Mineral absorption", "Water and electrolyte absorption"] },
      { title: "Gastrointestinal Hormones and Integration", topics: ["Gastrin", "Secretin", "Cholecystokinin", "Gastric inhibitory peptide", "Motilin", "Integrated regulation of digestion"] },
      { title: "Applied Gastrointestinal Physiology", topics: ["Gastro-oesophageal reflux mechanisms", "Peptic ulcer physiology", "Malabsorption", "Diarrhoea and constipation mechanisms", "Lactose intolerance", "Gastrointestinal laboratory investigations"] }
    ],
    ["Barrett — Gastrointestinal Physiology", "Johnson — Essential Medical Physiology", "Guyton and Hall — Textbook of Medical Physiology"]
  ),
  createCourse(
    "PHS 301",
    "Advanced Neurophysiology and Synaptic Integration",
    "300L", 3,
    "An advanced study of neuronal excitability, synaptic transmission, neural circuits, sensory processing and the physiological mechanisms responsible for integrated nervous system function.",
    [
      "Analyse neuronal electrical properties and excitability.",
      "Explain advanced mechanisms of synaptic transmission.",
      "Evaluate neurotransmitter systems and their functions.",
      "Analyse neural circuit organisation and integration.",
      "Explain mechanisms of sensory processing.",
      "Interpret experimental findings in neurophysiology."
    ],
    [
      { title: "Advanced Neuronal Electrophysiology", topics: ["Membrane electrical properties", "Voltage-gated ion channels", "Action potential propagation", "Saltatory conduction", "Axonal excitability", "Neuronal electrical recording"] },
      { title: "Synaptic Transmission and Plasticity", topics: ["Presynaptic mechanisms", "Postsynaptic receptor function", "Neurotransmitter release", "Synaptic integration", "Long-term potentiation", "Long-term depression"] },
      { title: "Neurotransmitter Systems", topics: ["Glutamatergic transmission", "GABAergic transmission", "Dopaminergic pathways", "Serotonergic pathways", "Cholinergic signalling", "Neuropeptide regulation"] },
      { title: "Neural Circuit Physiology", topics: ["Excitatory and inhibitory circuits", "Recurrent neural networks", "Central pattern generators", "Neural oscillations", "Circuit modulation", "Neural information processing"] },
      { title: "Sensory and Motor Integration", topics: ["Somatosensory processing", "Visual pathway physiology", "Auditory processing", "Vestibular function", "Motor control circuits", "Sensorimotor integration"] },
      { title: "Experimental Neurophysiology", topics: ["Intracellular recording", "Extracellular recording", "Electroencephalography", "Evoked potentials", "Neurophysiological data analysis", "Experimental ethics"] }
    ],
    ["Kandel et al. — Principles of Neural Science", "Bear, Connors and Paradiso — Neuroscience: Exploring the Brain", "Purves et al. — Neuroscience"]
  ),

  createCourse(
    "PHS 302",
    "Endocrine Physiology and Hormonal Regulation",
    "300L", 3,
    "An advanced examination of endocrine organs, hormone synthesis, secretion, receptor mechanisms, feedback regulation and the integration of hormonal systems in maintaining physiological balance.",
    [
      "Classify hormones and explain their mechanisms of action.",
      "Analyse endocrine feedback mechanisms.",
      "Explain hypothalamic-pituitary regulation.",
      "Evaluate hormonal control of metabolism and growth.",
      "Analyse reproductive and stress-related endocrine functions.",
      "Interpret physiological evidence of endocrine dysfunction."
    ],
    [
      { title: "Principles of Endocrine Regulation", topics: ["Endocrine system organisation", "Hormone classification", "Hormone synthesis and secretion", "Hormone transport", "Receptor interactions", "Hormone metabolism and clearance"] },
      { title: "Hormone Receptor and Signalling Mechanisms", topics: ["Cell-surface receptors", "Intracellular receptors", "Second messenger pathways", "Gene transcription regulation", "Hormone sensitivity", "Receptor desensitisation"] },
      { title: "Hypothalamic-Pituitary Physiology", topics: ["Hypothalamic releasing hormones", "Anterior pituitary hormones", "Posterior pituitary function", "Pituitary feedback regulation", "Growth hormone axis", "Prolactin regulation"] },
      { title: "Metabolic and Growth Regulation", topics: ["Thyroid hormone physiology", "Insulin and glucagon", "Calcium homeostasis", "Parathyroid hormone", "Vitamin D physiology", "Growth and metabolic integration"] },
      { title: "Reproductive and Stress Endocrinology", topics: ["Gonadal hormone physiology", "Menstrual cycle regulation", "Pregnancy-related endocrine changes", "Adrenal cortical hormones", "Adrenal medullary function", "Physiological stress responses"] },
      { title: "Applied Endocrine Physiology", topics: ["Hormone measurement principles", "Glucose tolerance testing", "Thyroid function assessment", "Endocrine feedback disorders", "Hormonal imbalance", "Clinical interpretation of endocrine findings"] }
    ],
    ["Melmed et al. — Williams Textbook of Endocrinology", "Greenspan's Basic and Clinical Endocrinology", "Guyton and Hall — Textbook of Medical Physiology"]
  ),

  createCourse(
    "PHS 303",
    "Reproductive Physiology and Human Development",
    "300L", 3,
    "An advanced study of male and female reproductive function, gametogenesis, reproductive hormonal regulation, fertilisation, pregnancy, placental physiology and lactation.",
    [
      "Explain male and female reproductive physiology.",
      "Analyse gametogenesis and reproductive hormone regulation.",
      "Describe fertilisation and early developmental events.",
      "Explain placental and maternal physiological adaptations.",
      "Analyse pregnancy, parturition and lactation.",
      "Evaluate reproductive physiological investigations."
    ],
    [
      { title: "Male Reproductive Physiology", topics: ["Testicular function", "Spermatogenesis", "Sertoli and Leydig cell functions", "Testosterone synthesis", "Hypothalamic-pituitary-gonadal axis", "Ejaculatory physiology"] },
      { title: "Female Reproductive Physiology", topics: ["Ovarian follicular development", "Oogenesis", "Ovarian hormone secretion", "Uterine cycle", "Menstrual cycle regulation", "Female reproductive ageing"] },
      { title: "Fertilisation and Early Development", topics: ["Sperm maturation", "Capacitation", "Oocyte maturation", "Fertilisation mechanisms", "Early embryonic development", "Implantation physiology"] },
      { title: "Pregnancy and Placental Physiology", topics: ["Placental structure and function", "Placental hormone production", "Maternal cardiovascular adaptation", "Maternal respiratory adaptation", "Maternal metabolic changes", "Fetal-maternal exchange"] },
      { title: "Parturition and Lactation", topics: ["Initiation of labour", "Uterine contractility", "Hormonal regulation of childbirth", "Postpartum physiological changes", "Milk synthesis", "Milk ejection reflex"] },
      { title: "Applied Reproductive Physiology", topics: ["Fertility assessment", "Pregnancy testing principles", "Assisted reproductive technologies", "Contraceptive physiology", "Reproductive endocrine investigations", "Ethical considerations in reproductive research"] }
    ],
    ["Hall — Guyton and Hall Textbook of Medical Physiology", "Strauss and Barbieri — Yen and Jaffe's Reproductive Endocrinology", "Speroff and Fritz — Clinical Gynecologic Endocrinology and Infertility"]
  ),

  createCourse(
    "PHS 304",
    "Advanced Gastrointestinal and Hepatobiliary Physiology",
    "300L", 3,
    "An advanced investigation of gastrointestinal integration, digestive regulation, intestinal transport, liver function, pancreatic physiology and the physiological basis of digestive disorders.",
    [
      "Analyse integrated gastrointestinal regulation.",
      "Evaluate intestinal absorption and secretion mechanisms.",
      "Explain hepatic metabolic and synthetic functions.",
      "Analyse pancreatic exocrine and endocrine physiology.",
      "Explain bile formation and enterohepatic circulation.",
      "Interpret advanced gastrointestinal physiological investigations."
    ],
    [
      { title: "Integrated Gastrointestinal Regulation", topics: ["Enteric neural circuits", "Autonomic regulation", "Gastrointestinal reflexes", "Motility patterns", "Migrating motor complex", "Neuroendocrine coordination"] },
      { title: "Intestinal Transport and Barrier Function", topics: ["Epithelial transport mechanisms", "Nutrient transporter regulation", "Intestinal electrolyte handling", "Water absorption", "Mucosal barrier function", "Intestinal immune interactions"] },
      { title: "Hepatic Physiology", topics: ["Hepatic blood flow", "Hepatocyte metabolic functions", "Carbohydrate metabolism", "Lipid metabolism", "Protein synthesis", "Detoxification and biotransformation"] },
      { title: "Pancreatic Physiology", topics: ["Exocrine pancreatic secretion", "Digestive enzyme regulation", "Bicarbonate secretion", "Endocrine pancreatic function", "Insulin and glucagon integration", "Pancreatic feedback mechanisms"] },
      { title: "Biliary Physiology and Metabolic Integration", topics: ["Bile synthesis", "Bile salt circulation", "Gallbladder function", "Bilirubin metabolism", "Cholesterol handling", "Hepatointestinal integration"] },
      { title: "Applied Gastrointestinal Research", topics: ["Liver function testing principles", "Gastrointestinal motility assessment", "Nutrient absorption studies", "Malabsorption mechanisms", "Hepatic dysfunction", "Research methods in digestive physiology"] }
    ],
    ["Barrett — Gastrointestinal Physiology", "Boron and Boulpaep — Medical Physiology", "Guyton and Hall — Textbook of Medical Physiology"]
  ),

  createCourse(
    "PHS 305",
    "Advanced Renal, Electrolyte and Acid-Base Physiology",
    "300L", 3,
    "An advanced study of renal haemodynamics, tubular transport, hormonal regulation, water conservation, electrolyte homeostasis and the physiological mechanisms controlling acid-base balance.",
    [
      "Analyse renal haemodynamic regulation.",
      "Evaluate segment-specific tubular transport.",
      "Explain hormonal regulation of renal function.",
      "Analyse mechanisms of water and electrolyte balance.",
      "Interpret acid-base disorders using physiological principles.",
      "Evaluate renal function testing and experimental evidence."
    ],
    [
      { title: "Advanced Renal Haemodynamics", topics: ["Renal blood flow regulation", "Glomerular filtration dynamics", "Afferent and efferent arteriolar control", "Tubuloglomerular feedback", "Autoregulation", "Renal clearance analysis"] },
      { title: "Segmental Tubular Physiology", topics: ["Proximal tubular transport", "Loop of Henle mechanisms", "Distal convoluted tubule", "Collecting duct transport", "Countercurrent multiplication", "Countercurrent exchange"] },
      { title: "Hormonal Regulation of Renal Function", topics: ["Renin-angiotensin-aldosterone system", "Antidiuretic hormone", "Atrial natriuretic peptide", "Parathyroid hormone", "Sympathetic renal regulation", "Integrated hormonal responses"] },
      { title: "Electrolyte and Water Homeostasis", topics: ["Sodium balance", "Potassium homeostasis", "Calcium regulation", "Phosphate balance", "Osmoregulation", "Body fluid compartment regulation"] },
      { title: "Acid-Base Physiology", topics: ["Bicarbonate buffer system", "Respiratory acid-base regulation", "Renal acid excretion", "Ammonium production", "Metabolic acidosis and alkalosis", "Compensatory mechanisms"] },
      { title: "Advanced Renal Investigation", topics: ["Glomerular filtration measurement", "Renal plasma flow estimation", "Urinary concentration studies", "Electrolyte analysis", "Acid-base calculations", "Interpretation of renal research data"] }
    ],
    ["Boron and Boulpaep — Medical Physiology", "Vander's Renal Physiology", "Rose and Post — Clinical Physiology of Acid-Base and Electrolyte Disorders"]
  ),

  createCourse(
    "PHS 306",
    "Integrated Exercise, Environmental and Applied Physiology",
    "300L", 3,
    "An integrated study of physiological responses to physical activity, environmental stress, temperature variation, altitude and other external challenges, including the mechanisms of adaptation and performance.",
    [
      "Analyse acute physiological responses to exercise.",
      "Explain cardiovascular and respiratory adaptations to physical activity.",
      "Evaluate muscular metabolism during exercise.",
      "Analyse thermoregulation and environmental stress.",
      "Explain physiological adaptations to altitude and immersion.",
      "Apply physiological principles to performance and health."
    ],
    [
      { title: "Exercise Physiology Foundations", topics: ["Energy systems during exercise", "Acute exercise responses", "Oxygen consumption", "Cardiorespiratory integration", "Muscle recruitment", "Exercise intensity and duration"] },
      { title: "Cardiovascular and Respiratory Adaptations", topics: ["Exercise cardiac output", "Blood flow redistribution", "Ventilatory responses", "Oxygen extraction", "Lactate threshold", "Maximal oxygen uptake"] },
      { title: "Muscle Metabolism and Performance", topics: ["Muscle fibre recruitment", "Aerobic metabolism", "Anaerobic metabolism", "Fatigue mechanisms", "Training adaptation", "Recovery physiology"] },
      { title: "Thermoregulation and Environmental Stress", topics: ["Body temperature regulation", "Heat exchange mechanisms", "Sweating and skin blood flow", "Heat acclimatisation", "Cold exposure", "Dehydration physiology"] },
      { title: "High-Altitude and Aquatic Physiology", topics: ["Hypobaric hypoxia", "Ventilatory acclimatisation", "Haematological adaptation", "Diving reflex", "Pressure-related physiological effects", "Exercise in extreme environments"] },
      { title: "Applied Exercise and Environmental Investigation", topics: ["Exercise testing", "Ergometry principles", "Physical performance assessment", "Thermoregulatory measurements", "Environmental monitoring", "Research ethics and data interpretation"] }
    ],
    ["Kenney, Wilmore and Costill — Physiology of Sport and Exercise", "McArdle, Katch and Katch — Exercise Physiology", "West — High Altitude Medicine and Physiology"]
  ),
  createCourse(
    "PHS 401",
    "Advanced Integrative and Systems Physiology",
    "400L", 3,
    "An advanced integration of organ-system physiology, examining the coordinated regulation of cardiovascular, respiratory, renal, endocrine, neural and metabolic functions under normal and challenging conditions.",
    [
      "Integrate physiological mechanisms across major organ systems.",
      "Analyse whole-body homeostatic regulation.",
      "Evaluate neural and hormonal coordination.",
      "Explain physiological adaptation to internal and external challenges.",
      "Analyse complex disturbances of physiological equilibrium.",
      "Construct evidence-based explanations of integrated body function."
    ],
    [
      { title: "Principles of Systems Integration", topics: ["Physiological hierarchy", "Organ-system interdependence", "Homeostatic networks", "Feedback and feedforward control", "Physiological reserve", "Compensatory responses"] },
      { title: "Cardiorenal Integration", topics: ["Blood pressure and renal regulation", "Fluid volume control", "Renin-angiotensin-aldosterone interactions", "Cardiac output and renal perfusion", "Volume depletion responses", "Integrated circulatory adaptation"] },
      { title: "Neuroendocrine Integration", topics: ["Hypothalamic control", "Autonomic-endocrine interactions", "Stress response coordination", "Circadian regulation", "Neuroendocrine feedback", "Behavioural and physiological interactions"] },
      { title: "Respiratory and Acid-Base Integration", topics: ["Ventilation and pH regulation", "Renal respiratory compensation", "Oxygen delivery", "Carbon dioxide homeostasis", "Exercise-related integration", "Responses to respiratory stress"] },
      { title: "Metabolic and Thermoregulatory Integration", topics: ["Energy balance", "Glucose homeostasis", "Nutrient regulation", "Thermal homeostasis", "Fasting adaptation", "Integrated metabolic responses"] },
      { title: "Integrated Physiological Case Analysis", topics: ["Multisystem physiological disturbances", "Compensatory mechanisms", "Physiological modelling", "Quantitative interpretation", "Critical evaluation of evidence", "Integrated research presentation"] }
    ],
    ["Boron and Boulpaep — Medical Physiology", "Guyton and Hall — Textbook of Medical Physiology", "Costanzo — Physiology"]
  ),

  createCourse(
    "PHS 402",
    "Advanced Pathophysiology and Mechanisms of Human Disease",
    "400L", 3,
    "An advanced examination of the physiological mechanisms underlying human disease, focusing on disturbances in cellular function, organ-system regulation, compensatory responses and the transition from normal physiology to disease.",
    [
      "Differentiate normal physiology from pathophysiological states.",
      "Analyse mechanisms underlying major disease processes.",
      "Explain cellular and systemic responses to injury.",
      "Evaluate physiological compensation and its limitations.",
      "Interpret functional investigations in disease.",
      "Relate disease mechanisms to physiological research."
    ],
    [
      { title: "Foundations of Pathophysiology", topics: ["Normal and abnormal physiological function", "Disease mechanisms", "Cellular adaptation", "Cell injury and death", "Inflammatory responses", "Systemic physiological consequences"] },
      { title: "Cardiovascular Pathophysiology", topics: ["Hypertension mechanisms", "Atherosclerotic vascular dysfunction", "Heart failure", "Ischaemic cardiac injury", "Shock physiology", "Vascular regulatory disturbances"] },
      { title: "Respiratory and Renal Pathophysiology", topics: ["Obstructive lung dysfunction", "Restrictive pulmonary dysfunction", "Respiratory failure", "Acute kidney injury", "Chronic kidney dysfunction", "Fluid and electrolyte disturbances"] },
      { title: "Endocrine and Metabolic Pathophysiology", topics: ["Diabetes mellitus mechanisms", "Thyroid dysfunction", "Adrenal disorders", "Metabolic syndrome", "Disorders of calcium regulation", "Metabolic adaptation and failure"] },
      { title: "Neural and Gastrointestinal Pathophysiology", topics: ["Neurodegenerative dysfunction", "Seizure mechanisms", "Neuromuscular disorders", "Gastrointestinal motility disorders", "Malabsorption mechanisms", "Hepatic dysfunction"] },
      { title: "Experimental and Clinical Pathophysiology", topics: ["Functional diagnostic measurements", "Biomarker interpretation", "Experimental disease models", "Physiological data analysis", "Evidence evaluation", "Ethical issues in disease research"] }
    ],
    ["McCance and Huether — Pathophysiology: The Biologic Basis for Disease in Adults and Children", "Kumar, Abbas and Aster — Robbins and Cotran Pathologic Basis of Disease", "Boron and Boulpaep — Medical Physiology"]
  ),

  createCourse(
    "PHS 403",
    "Advanced Immunophysiology and Inflammatory Regulation",
    "400L", 3,
    "An advanced study of immune system physiology, innate and adaptive immune responses, inflammatory signalling, immune-endocrine interactions and the physiological consequences of immune dysregulation.",
    [
      "Explain the physiological organisation of immune responses.",
      "Analyse innate and adaptive immune mechanisms.",
      "Evaluate inflammatory signalling and resolution.",
      "Explain immune-endocrine and nervous system interactions.",
      "Analyse mechanisms of immune-mediated dysfunction.",
      "Interpret physiological and immunological research findings."
    ],
    [
      { title: "Immune System Functional Organisation", topics: ["Primary and secondary lymphoid organs", "Immune cell populations", "Immune surveillance", "Antigen recognition", "Immune communication", "Regulation of immune responses"] },
      { title: "Innate Immune Physiology", topics: ["Physical and chemical barriers", "Pattern recognition receptors", "Phagocytosis", "Complement system", "Natural killer cell function", "Innate immune signalling"] },
      { title: "Adaptive Immune Physiology", topics: ["T lymphocyte activation", "B lymphocyte activation", "Antibody production", "Cell-mediated immunity", "Immunological memory", "Immune tolerance"] },
      { title: "Inflammation and Tissue Responses", topics: ["Inflammatory mediators", "Leukocyte recruitment", "Vascular changes", "Acute inflammation", "Chronic inflammation", "Inflammation resolution and repair"] },
      { title: "Neuroimmune and Endocrine Interactions", topics: ["Cytokine signalling", "Stress and immune regulation", "Neuroendocrine-immune communication", "Circadian immune regulation", "Systemic inflammatory responses", "Immune-metabolic interactions"] },
      { title: "Applied Immunophysiology", topics: ["Hypersensitivity mechanisms", "Autoimmune regulation", "Immunodeficiency", "Transplantation physiology", "Immunological laboratory methods", "Research ethics and evidence interpretation"] }
    ],
    ["Abbas, Lichtman and Pillai — Cellular and Molecular Immunology", "Murphy and Weaver — Janeway's Immunobiology", "Boron and Boulpaep — Medical Physiology"]
  ),

  createCourse(
    "PHS 404",
    "Advanced Cardiovascular and Respiratory Pathophysiology",
    "400L", 3,
    "An integrated advanced study of physiological disturbances affecting cardiac function, vascular regulation, pulmonary mechanics, gas exchange and oxygen delivery.",
    [
      "Analyse mechanisms of cardiovascular dysfunction.",
      "Evaluate pathological changes in pulmonary function.",
      "Explain interactions between cardiac and respiratory disorders.",
      "Interpret haemodynamic and pulmonary measurements.",
      "Evaluate compensatory mechanisms in cardiopulmonary disease.",
      "Develop evidence-based physiological research questions."
    ],
    [
      { title: "Advanced Cardiac Dysfunction", topics: ["Myocardial contractile impairment", "Cardiac remodelling", "Heart failure mechanisms", "Myocardial ischaemia", "Electrical conduction abnormalities", "Cardiac compensation"] },
      { title: "Vascular Pathophysiology", topics: ["Endothelial dysfunction", "Arterial stiffness", "Hypertension mechanisms", "Microvascular dysfunction", "Vascular inflammation", "Circulatory shock"] },
      { title: "Pulmonary Pathophysiology", topics: ["Airway obstruction", "Restrictive lung physiology", "Pulmonary fibrosis", "Pulmonary vascular disease", "Ventilation-perfusion abnormalities", "Respiratory failure"] },
      { title: "Gas Exchange and Oxygen Delivery", topics: ["Hypoxaemia mechanisms", "Hypoxia and tissue oxygenation", "Oxygen transport limitations", "Carbon dioxide retention", "Acid-base disturbances", "Oxygen delivery and consumption"] },
      { title: "Cardiopulmonary Interactions", topics: ["Right ventricular-pulmonary coupling", "Pulmonary oedema", "Cardiac effects of respiratory disease", "Effects of positive pressure ventilation", "Exercise intolerance", "Integrated cardiopulmonary compensation"] },
      { title: "Cardiopulmonary Investigation", topics: ["Echocardiographic principles", "Electrocardiographic interpretation", "Pulmonary function testing", "Arterial blood gas analysis", "Exercise cardiopulmonary testing", "Research interpretation and limitations"] }
    ],
    ["Braunwald — Braunwald's Heart Disease", "West and Luks — West's Respiratory Physiology", "Klabunde — Cardiovascular Physiology Concepts"]
  ),

  createCourse(
    "PHS 405",
    "Advanced Clinical, Diagnostic and Experimental Physiology",
    "400L", 3,
    "An advanced practical and analytical course covering human physiological measurements, clinical functional testing, experimental investigation, research methodology and evidence-based interpretation of physiological data.",
    [
      "Select appropriate physiological investigation methods.",
      "Perform and interpret advanced physiological measurements.",
      "Evaluate accuracy, reliability and validity of diagnostic tests.",
      "Design controlled physiological experiments.",
      "Analyse physiological datasets using appropriate statistical methods.",
      "Demonstrate ethical and reproducible laboratory practice."
    ],
    [
      { title: "Clinical Physiological Measurement", topics: ["Vital sign assessment", "Electrocardiography", "Blood pressure monitoring", "Pulmonary function assessment", "Neuromuscular function testing", "Clinical measurement accuracy"] },
      { title: "Advanced Diagnostic Physiology", topics: ["Cardiac functional testing", "Exercise stress testing", "Electroencephalography", "Electromyography", "Renal function assessment", "Endocrine function testing"] },
      { title: "Experimental Physiological Techniques", topics: ["Experimental preparation", "Tissue and cellular physiology", "Electrophysiological recording", "Physiological stimulation", "Biological signal acquisition", "Laboratory instrumentation"] },
      { title: "Research Design and Quality Assurance", topics: ["Research question formulation", "Experimental controls", "Sampling strategies", "Calibration", "Measurement reliability", "Laboratory quality management"] },
      { title: "Physiological Data Analysis", topics: ["Descriptive statistics", "Hypothesis testing", "Correlation and regression", "Repeated-measures analysis", "Data visualisation", "Interpretation of uncertainty"] },
      { title: "Research Ethics and Scientific Reporting", topics: ["Human participant protection", "Animal research ethics", "Informed consent", "Research data integrity", "Scientific reporting", "Reproducibility and peer review"] }
    ],
    ["Silverthorn — Human Physiology: An Integrated Approach", "Boron and Boulpaep — Medical Physiology", "Zar — Biostatistical Analysis", "Day and Gastel — How to Write and Publish a Scientific Paper"]
  ),

  createCourse(
    "PHS 406",
    "Integrated Human Physiology and Advanced Research Seminar",
    "400L", 3,
    "A capstone course integrating knowledge across human physiological systems through advanced case analysis, critical scientific discussion, independent research planning and scholarly communication.",
    [
      "Integrate knowledge across major physiological systems.",
      "Critically evaluate current physiological research.",
      "Analyse complex multisystem physiological problems.",
      "Develop a coherent independent research proposal.",
      "Communicate scientific findings effectively.",
      "Demonstrate readiness for advanced postgraduate physiological investigation."
    ],
    [
      { title: "Integrated Human Physiological Regulation", topics: ["Whole-body homeostasis", "Neural and endocrine integration", "Cardiovascular-respiratory coordination", "Renal and fluid regulation", "Metabolic integration", "Physiological adaptation"] },
      { title: "Advanced Physiological Case Analysis", topics: ["Multisystem dysfunction", "Physiological compensation", "Complex clinical measurements", "Differential physiological explanations", "Evidence-based interpretation", "Case presentation"] },
      { title: "Current Developments in Physiology", topics: ["Emerging physiological discoveries", "Advanced cellular research", "Systems biology approaches", "Human physiological diversity", "Translational physiology", "Critical evaluation of new evidence"] },
      { title: "Scientific Literature and Research Synthesis", topics: ["Literature search strategies", "Critical appraisal", "Systematic evidence synthesis", "Research limitations", "Scientific argumentation", "Identification of research gaps"] },
      { title: "Independent Research Proposal", topics: ["Research problem selection", "Hypothesis formulation", "Research objectives", "Methodological planning", "Statistical considerations", "Ethical approval requirements"] },
      { title: "Research Seminar and Academic Communication", topics: ["Scientific presentation", "Research poster development", "Academic writing", "Peer discussion", "Research defence", "Preparation for postgraduate study"] }
    ],
    ["Guyton and Hall — Textbook of Medical Physiology", "Boron and Boulpaep — Medical Physiology", "Silverthorn — Human Physiology: An Integrated Approach", "Day and Gastel — How to Write and Publish a Scientific Paper"]
  ),
  createCourse(
    "PHS 501",
    "Advanced Research Methods and Quantitative Physiology",
    "500L-600L", 3,
    "An advanced postgraduate course in physiological research design, experimental investigation, quantitative analysis, computational modelling, scientific reproducibility and research ethics.",
    [
      "Develop rigorous physiological research questions.",
      "Design advanced experimental and observational studies.",
      "Apply quantitative methods to physiological datasets.",
      "Evaluate physiological models and experimental limitations.",
      "Demonstrate research integrity and ethical competence.",
      "Develop independent postgraduate research proposals."
    ],
    [
      { title: "Advanced Physiological Research Design", topics: ["Research paradigms in physiology", "Experimental and observational designs", "Longitudinal physiological studies", "Clinical physiological investigation", "Sample size determination", "Bias and confounding"] },
      { title: "Advanced Experimental Methodology", topics: ["Cellular and tissue experiments", "Human physiological experiments", "Electrophysiological techniques", "Biological signal acquisition", "Experimental controls", "Method validation"] },
      { title: "Quantitative Physiological Analysis", topics: ["Descriptive and inferential statistics", "Multivariate analysis", "Regression modelling", "Repeated-measures analysis", "Bayesian approaches", "Uncertainty and effect estimation"] },
      { title: "Computational and Mathematical Physiology", topics: ["Mathematical modelling", "Differential equations in physiology", "Systems modelling", "Physiological simulation", "Model validation", "Sensitivity analysis"] },
      { title: "Research Ethics and Reproducibility", topics: ["Human research ethics", "Animal research governance", "Informed consent", "Research data management", "Reproducible workflows", "Scientific integrity"] },
      { title: "Postgraduate Research Development", topics: ["Critical literature analysis", "Research gap identification", "Proposal development", "Scientific writing", "Peer-review processes", "Research presentation and defence"] }
    ],
    ["Boron and Boulpaep — Medical Physiology", "Zar — Biostatistical Analysis", "Motulsky — Intuitive Biostatistics", "Day and Gastel — How to Write and Publish a Scientific Paper"]
  ),

  createCourse(
    "PHS 502",
    "Advanced Neuroendocrine and Behavioural Physiology",
    "500L-600L", 3,
    "An advanced investigation of interactions between the nervous and endocrine systems, examining stress, sleep, circadian rhythms, motivation, behaviour and physiological adaptation.",
    [
      "Analyse neuroendocrine communication mechanisms.",
      "Evaluate physiological regulation of stress responses.",
      "Explain neural and hormonal control of behaviour.",
      "Analyse circadian and sleep-related physiological processes.",
      "Evaluate neuroendocrine research methods.",
      "Develop research questions in integrative neuroendocrinology."
    ],
    [
      { title: "Neuroendocrine Organisation", topics: ["Hypothalamic neuroendocrine systems", "Neurosecretory cells", "Hypothalamic-pituitary interactions", "Hormone-neuron communication", "Neuroendocrine feedback", "Central regulation of endocrine organs"] },
      { title: "Stress Physiology", topics: ["Hypothalamic-pituitary-adrenal axis", "Sympathetic-adrenal responses", "Acute stress mechanisms", "Chronic stress adaptation", "Stress-related metabolic changes", "Neuroendocrine regulation of recovery"] },
      { title: "Sleep and Circadian Physiology", topics: ["Sleep-wake regulation", "Neural mechanisms of sleep", "Circadian timing systems", "Melatonin physiology", "Sleep stages", "Physiological consequences of sleep disruption"] },
      { title: "Behavioural and Motivational Physiology", topics: ["Neural regulation of feeding", "Thirst and fluid-seeking behaviour", "Reward pathways", "Reproductive behaviour", "Emotional stress responses", "Hormonal influences on behaviour"] },
      { title: "Neuroendocrine Disorders and Adaptation", topics: ["Hypothalamic dysfunction", "Pituitary regulatory disorders", "Stress-related endocrine changes", "Circadian rhythm disorders", "Metabolic-neural interactions", "Physiological compensation"] },
      { title: "Advanced Neuroendocrine Research", topics: ["Hormone measurement techniques", "Neurophysiological recording", "Circadian research methods", "Behavioural experimental design", "Critical literature analysis", "Research ethics and communication"] }
    ],
    ["Melmed et al. — Williams Textbook of Endocrinology", "Kandel et al. — Principles of Neural Science", "Boron and Boulpaep — Medical Physiology"]
  ),

  createCourse(
    "PHS 503",
    "Advanced Cardiovascular, Renal and Metabolic Integration",
    "500L-600L", 3,
    "An advanced examination of the integrated regulation of circulation, renal function, metabolism and body fluid balance, with emphasis on physiological networks, compensatory responses and disease mechanisms.",
    [
      "Evaluate cardiovascular-renal interactions.",
      "Analyse integrated blood pressure and fluid regulation.",
      "Explain metabolic influences on cardiovascular function.",
      "Assess physiological responses to altered circulatory conditions.",
      "Interpret complex cardiorenal and metabolic datasets.",
      "Develop independent research in integrative physiology."
    ],
    [
      { title: "Cardiorenal Physiological Integration", topics: ["Cardiac output and renal perfusion", "Renal control of blood pressure", "Volume regulation", "Renin-angiotensin-aldosterone interactions", "Natriuretic mechanisms", "Cardiorenal compensatory responses"] },
      { title: "Advanced Cardiovascular Regulation", topics: ["Autonomic cardiovascular control", "Endothelial regulation", "Vascular remodelling", "Microcirculatory control", "Cardiac adaptation", "Haemodynamic modelling"] },
      { title: "Metabolic and Cardiovascular Interactions", topics: ["Insulin and vascular function", "Adipose tissue signalling", "Lipid metabolism", "Glucose regulation", "Inflammatory-metabolic interactions", "Energy balance and circulation"] },
      { title: "Fluid and Electrolyte Integration", topics: ["Sodium and water homeostasis", "Potassium regulation", "Osmotic control", "Hormonal fluid regulation", "Acid-base integration", "Volume and pressure relationships"] },
      { title: "Integrated Disease Mechanisms", topics: ["Cardiorenal syndrome", "Metabolic syndrome", "Hypertension and renal dysfunction", "Heart failure-related fluid changes", "Diabetic cardiorenal complications", "Physiological compensation and failure"] },
      { title: "Advanced Integrative Research", topics: ["Cardiorenal research design", "Physiological monitoring", "Quantitative modelling", "Multivariable data analysis", "Critical evidence evaluation", "Research proposal development"] }
    ],
    ["Boron and Boulpaep — Medical Physiology", "Klabunde — Cardiovascular Physiology Concepts", "Vander's Renal Physiology", "Guyton and Hall — Textbook of Medical Physiology"]
  ),

  createCourse(
    "PHS 504",
    "Advanced Cellular, Molecular and Translational Physiology",
    "500L-600L", 3,
    "A postgraduate examination of molecular and cellular mechanisms underlying physiological function, including gene regulation, intracellular signalling, cellular adaptation and translation of experimental findings into biomedical applications.",
    [
      "Analyse molecular mechanisms regulating physiological function.",
      "Evaluate cellular signalling networks.",
      "Explain gene expression and physiological adaptation.",
      "Assess molecular approaches to physiological investigation.",
      "Integrate cellular findings with whole-organism physiology.",
      "Develop translational physiological research proposals."
    ],
    [
      { title: "Molecular Regulation of Physiological Function", topics: ["Gene expression regulation", "Transcriptional control", "Post-transcriptional regulation", "Protein synthesis and modification", "Epigenetic regulation", "Molecular feedback systems"] },
      { title: "Cellular Signalling Networks", topics: ["Receptor signalling", "Kinase cascades", "Calcium signalling", "Second messenger integration", "Signal cross-talk", "Network regulation"] },
      { title: "Cellular Adaptation and Stress", topics: ["Oxidative stress", "Cellular energy adaptation", "Endoplasmic reticulum stress", "Autophagy", "Apoptosis", "Cellular survival mechanisms"] },
      { title: "Molecular Physiological Investigation", topics: ["Molecular assays", "Protein analysis", "Gene expression measurement", "Cell culture models", "Live-cell imaging", "Molecular data interpretation"] },
      { title: "Translational Physiology", topics: ["Experimental-to-clinical translation", "Biomarker development", "Physiological target validation", "Disease models", "Personalised physiological approaches", "Limitations of translational models"] },
      { title: "Advanced Molecular Research", topics: ["Research hypothesis development", "Critical literature evaluation", "Experimental design", "Research ethics", "Reproducible molecular workflows", "Scientific publication"] }
    ],
    ["Alberts et al. — Molecular Biology of the Cell", "Lodish et al. — Molecular Cell Biology", "Boron and Boulpaep — Medical Physiology", "Relevant peer-reviewed molecular physiology literature"]
  ),

  createCourse(
    "PHS 505",
    "Advanced Exercise, Environmental and Human Performance Physiology",
    "500L-600L", 3,
    "An advanced study of human physiological performance, exercise adaptation, environmental stress, metabolic regulation and individual variation in responses to physical and environmental challenges.",
    [
      "Evaluate advanced mechanisms of exercise adaptation.",
      "Analyse physiological determinants of human performance.",
      "Explain environmental influences on physiological function.",
      "Assess training-related cardiovascular and metabolic changes.",
      "Evaluate performance measurement and monitoring methods.",
      "Develop independent research in exercise and environmental physiology."
    ],
    [
      { title: "Advanced Exercise Adaptation", topics: ["Cardiorespiratory training adaptations", "Muscle remodelling", "Mitochondrial adaptation", "Neuromuscular adaptation", "Endocrine responses to training", "Recovery and overtraining physiology"] },
      { title: "Metabolic and Performance Physiology", topics: ["Energy system integration", "Substrate utilisation", "Lactate metabolism", "Oxygen kinetics", "Exercise economy", "Fatigue and performance limitation"] },
      { title: "Environmental Stress Physiology", topics: ["Heat stress", "Cold exposure", "Hypobaric hypoxia", "Hyperbaric environments", "Hydration and thermoregulation", "Physiological acclimatisation"] },
      { title: "Human Performance and Individual Variation", topics: ["Physiological determinants of performance", "Sex-related physiological variation", "Ageing and performance", "Genetic influences", "Training responsiveness", "Measurement of performance differences"] },
      { title: "Advanced Performance Assessment", topics: ["Cardiopulmonary exercise testing", "Gas exchange analysis", "Lactate threshold assessment", "Muscle function testing", "Wearable physiological monitoring", "Data quality and interpretation"] },
      { title: "Exercise and Environmental Research", topics: ["Experimental study design", "Training intervention research", "Environmental exposure research", "Statistical analysis", "Research ethics", "Scientific reporting"] }
    ],
    ["Kenney, Wilmore and Costill — Physiology of Sport and Exercise", "McArdle, Katch and Katch — Exercise Physiology", "West — High Altitude Medicine and Physiology"]
  ),

  createCourse(
    "PHS 506",
    "Advanced Systems Physiology, Modelling and Biomedical Innovation",
    "500L-600L", 3,
    "An integrative postgraduate course examining complex physiological systems through mathematical modelling, computational simulation, interdisciplinary research and emerging biomedical technologies.",
    [
      "Develop and evaluate mathematical models of physiological systems.",
      "Analyse complex interactions within biological regulatory networks.",
      "Evaluate computational approaches to physiological research.",
      "Integrate physiological knowledge with biomedical innovation.",
      "Assess model assumptions and limitations.",
      "Develop an interdisciplinary postgraduate research project."
    ],
    [
      { title: "Mathematical Foundations of Systems Physiology", topics: ["Dynamic systems", "Differential equations", "Nonlinear systems", "Feedback control", "Stability analysis", "Parameter estimation"] },
      { title: "Physiological Systems Modelling", topics: ["Cardiovascular modelling", "Respiratory modelling", "Renal regulation models", "Neuroendocrine networks", "Metabolic systems", "Multisystem integration"] },
      { title: "Computational Physiology", topics: ["Numerical simulation", "Computational data analysis", "Model calibration", "Sensitivity analysis", "Model verification", "Prediction and uncertainty"] },
      { title: "Biological Networks and Systems Biology", topics: ["Regulatory networks", "Cellular signalling networks", "Physiological network interactions", "Emergent system behaviour", "Network perturbations", "Systems-level interpretation"] },
      { title: "Biomedical Innovation", topics: ["Physiological monitoring technologies", "Wearable sensors", "Digital health systems", "Physiological decision-support tools", "Translational technology assessment", "Responsible innovation"] },
      { title: "Postgraduate Research and Innovation", topics: ["Interdisciplinary research design", "Critical literature synthesis", "Research ethics", "Model validation", "Scientific communication", "Research proposal defence"] }
    ],
    ["Boron and Boulpaep — Medical Physiology", "Keener and Sneyd — Mathematical Physiology", "Relevant peer-reviewed computational and systems physiology literature"]
  ),
  createCourse(
    "PHS 601",
    "Doctoral Frontiers in Integrative Human Physiology",
    "PHD", 3,
    "A doctoral-level investigation of emerging concepts in integrative human physiology, complex biological regulation, physiological adaptation and unresolved questions across interconnected organ systems.",
    [
      "Critically evaluate contemporary theories of integrated physiological regulation.",
      "Analyse complex interactions across multiple organ systems.",
      "Identify major unresolved questions in human physiology.",
      "Develop original and testable physiological hypotheses.",
      "Defend scientific interpretations using advanced evidence.",
      "Design independent doctoral investigations."
    ],
    [
      { title: "Frontiers in Integrative Physiology", topics: ["Contemporary physiological paradigms", "Whole-organism regulation", "Multisystem interactions", "Physiological complexity", "Emergent biological properties", "Unresolved questions in physiology"] },
      { title: "Advanced Homeostatic Networks", topics: ["Multilevel feedback systems", "Neuroendocrine regulation", "Cardiorenal networks", "Metabolic regulation", "Immune-physiological interactions", "Dynamic homeostatic adaptation"] },
      { title: "Human Physiological Diversity", topics: ["Interindividual physiological variation", "Developmental influences", "Ageing and physiological reserve", "Environmental adaptation", "Sex-related physiological variation", "Population-level research considerations"] },
      { title: "Advanced Physiological Evidence", topics: ["Critical literature synthesis", "Conflicting experimental findings", "Research reproducibility", "Evidence quality", "Methodological limitations", "Scientific uncertainty"] },
      { title: "Original Research Development", topics: ["Research gap identification", "Original hypothesis development", "Conceptual framework construction", "Advanced research design", "Feasibility and validation", "Research ethics"] },
      { title: "Doctoral Scientific Argumentation", topics: ["Independent scientific reasoning", "Critical interpretation", "Alternative explanations", "Research defence", "Scholarly communication", "Doctoral publication planning"] }
    ],
    ["Boron and Boulpaep — Medical Physiology", "Guyton and Hall — Textbook of Medical Physiology", "Relevant current peer-reviewed integrative physiology literature"]
  ),

  createCourse(
    "PHS 602",
    "Doctoral Neural Systems, Neurophysiological Dynamics and Plasticity",
    "PHD", 3,
    "A doctoral investigation of neural systems, electrical and chemical signalling, network dynamics, neural plasticity and the physiological foundations of cognition, behaviour and neurological adaptation.",
    [
      "Evaluate advanced models of neural systems function.",
      "Analyse complex neural network dynamics.",
      "Investigate mechanisms of synaptic and systems-level plasticity.",
      "Evaluate advanced neurophysiological research methods.",
      "Identify unresolved problems in neural systems physiology.",
      "Develop original doctoral neurophysiology research."
    ],
    [
      { title: "Advanced Neural Systems Organisation", topics: ["Distributed neural systems", "Neural circuit architecture", "Hierarchical neural processing", "Sensory-motor integration", "Neural network coordination", "Systems-level physiological regulation"] },
      { title: "Neural Dynamics", topics: ["Neural oscillations", "Population coding", "Network synchronisation", "Neural excitability", "Dynamical systems approaches", "Computational neural models"] },
      { title: "Synaptic and Systems Plasticity", topics: ["Synaptic strengthening and weakening", "Activity-dependent plasticity", "Homeostatic plasticity", "Structural neural plasticity", "Developmental plasticity", "Experience-dependent adaptation"] },
      { title: "Physiology of Cognition and Behaviour", topics: ["Learning mechanisms", "Memory formation", "Attention systems", "Decision-making networks", "Motivation and reward", "Neural regulation of behaviour"] },
      { title: "Advanced Neurophysiological Investigation", topics: ["Intracellular electrophysiology", "Extracellular recordings", "Neuroimaging integration", "Optogenetic principles", "Neural data analysis", "Experimental model limitations"] },
      { title: "Original Doctoral Neurophysiology Research", topics: ["Critical literature analysis", "Research hypothesis development", "Novel experimental design", "Scientific argumentation", "Research ethics", "Publication and doctoral defence"] }
    ],
    ["Kandel et al. — Principles of Neural Science", "Bear, Connors and Paradiso — Neuroscience: Exploring the Brain", "Purves et al. — Neuroscience", "Relevant current peer-reviewed neurophysiology literature"]
  ),

  createCourse(
    "PHS 603",
    "Doctoral Molecular Endocrinology and Physiological Regulation",
    "PHD", 3,
    "A doctoral-level study of molecular endocrine mechanisms, hormonal signalling networks, gene regulation, endocrine adaptation and the integration of molecular discoveries with whole-body physiology.",
    [
      "Analyse advanced molecular mechanisms of hormone action.",
      "Evaluate endocrine signalling networks and regulatory interactions.",
      "Investigate molecular mechanisms of endocrine adaptation.",
      "Critically assess emerging endocrine research technologies.",
      "Identify unresolved questions in molecular endocrinology.",
      "Develop original doctoral endocrine physiology research."
    ],
    [
      { title: "Molecular Endocrine Signalling", topics: ["Hormone receptor architecture", "Receptor activation and regulation", "Intracellular signalling cascades", "Nuclear receptor mechanisms", "Signal integration", "Receptor desensitisation"] },
      { title: "Endocrine Gene Regulation", topics: ["Hormone-responsive gene expression", "Transcriptional regulation", "Epigenetic mechanisms", "Non-coding RNA regulation", "Post-transcriptional control", "Endocrine developmental programming"] },
      { title: "Advanced Hormonal Networks", topics: ["Hypothalamic-pituitary networks", "Metabolic endocrine interactions", "Reproductive endocrine integration", "Stress endocrine networks", "Circadian endocrine regulation", "Hormonal feedback dynamics"] },
      { title: "Molecular Endocrine Dysfunction", topics: ["Hormone resistance", "Receptor dysfunction", "Endocrine tumour physiology", "Metabolic endocrine disturbances", "Autoimmune endocrine mechanisms", "Molecular basis of endocrine adaptation"] },
      { title: "Advanced Endocrine Research Technologies", topics: ["Hormone quantification", "Molecular profiling", "Receptor analysis", "Single-cell approaches", "Endocrine experimental models", "Computational endocrine analysis"] },
      { title: "Original Doctoral Endocrine Research", topics: ["Research gap identification", "Critical literature synthesis", "Original research design", "Ethical research practice", "Scientific argumentation", "Doctoral publication and defence"] }
    ],
    ["Melmed et al. — Williams Textbook of Endocrinology", "Gardner and Shoback — Greenspan's Basic and Clinical Endocrinology", "Alberts et al. — Molecular Biology of the Cell", "Relevant current peer-reviewed endocrine research literature"]
  ),

  createCourse(
    "PHS 604",
    "Doctoral Cardiopulmonary and Renal Systems Physiology",
    "PHD", 3,
    "A doctoral investigation of integrated cardiovascular, respiratory and renal function, focusing on physiological network interactions, compensatory mechanisms, advanced modelling and complex systemic responses.",
    [
      "Evaluate integrated cardiorespiratory and renal regulation.",
      "Analyse advanced physiological responses to systemic challenges.",
      "Investigate mechanisms of organ-system adaptation and failure.",
      "Evaluate quantitative models of cardiorenal and pulmonary function.",
      "Critically assess emerging research in integrated organ physiology.",
      "Develop original doctoral research in cardiorespiratory and renal physiology."
    ],
    [
      { title: "Advanced Cardiovascular Systems Physiology", topics: ["Cardiac-vascular coupling", "Microvascular regulation", "Endothelial signalling", "Haemodynamic networks", "Cardiovascular adaptation", "Systems-level circulatory control"] },
      { title: "Advanced Respiratory Systems Physiology", topics: ["Pulmonary gas exchange", "Ventilation-perfusion regulation", "Pulmonary vascular interactions", "Respiratory control networks", "Oxygen delivery", "Pulmonary adaptation"] },
      { title: "Advanced Renal Systems Physiology", topics: ["Renal haemodynamic regulation", "Tubuloglomerular feedback", "Tubular transport networks", "Fluid-electrolyte integration", "Renal endocrine regulation", "Renal compensatory mechanisms"] },
      { title: "Cardiorenal and Cardiopulmonary Interactions", topics: ["Cardiorenal signalling", "Heart-lung interactions", "Pulmonary-renal relationships", "Systemic fluid regulation", "Multiorgan compensatory responses", "Integrated organ failure mechanisms"] },
      { title: "Advanced Modelling and Investigation", topics: ["Cardiovascular modelling", "Respiratory simulation", "Renal mathematical models", "Multisystem physiological datasets", "Model validation", "Quantitative research uncertainty"] },
      { title: "Original Doctoral Systems Research", topics: ["Critical literature analysis", "Research gap identification", "Original study development", "Research ethics", "Scientific interpretation", "Publication and doctoral defence"] }
    ],
    ["Boron and Boulpaep — Medical Physiology", "Guyton and Hall — Textbook of Medical Physiology", "West and Luks — West's Respiratory Physiology", "Vander's Renal Physiology"]
  ),

  createCourse(
    "PHS 605",
    "Doctoral Experimental, Computational and Translational Physiology",
    "PHD", 3,
    "A doctoral-level investigation of advanced experimental physiology, computational modelling, biological data integration and the translation of physiological discoveries into biomedical applications.",
    [
      "Develop innovative experimental physiological methodologies.",
      "Evaluate advanced computational approaches to physiological systems.",
      "Integrate molecular, cellular and whole-organism datasets.",
      "Validate physiological models and experimental findings.",
      "Assess translational potential and research limitations.",
      "Produce original and reproducible physiological research."
    ],
    [
      { title: "Advanced Experimental Physiology", topics: ["Experimental systems development", "Advanced electrophysiology", "Tissue and cellular investigation", "Human physiological monitoring", "Experimental reproducibility", "Methodological innovation"] },
      { title: "Computational and Mathematical Physiology", topics: ["Nonlinear physiological models", "Differential equation systems", "Multiscale modelling", "Computational simulation", "Model fitting", "Sensitivity and uncertainty analysis"] },
      { title: "Physiological Data Integration", topics: ["Multimodal physiological datasets", "Biological signal processing", "Longitudinal data", "High-dimensional data", "Data integration methods", "Computational reproducibility"] },
      { title: "Systems and Translational Investigation", topics: ["Experimental-to-clinical translation", "Physiological biomarker development", "Disease model validation", "Digital physiological tools", "Technology evaluation", "Translational limitations"] },
      { title: "Research Integrity and Advanced Validation", topics: ["Independent replication", "Model verification", "Data provenance", "Open research practices", "Research ethics", "Scientific uncertainty"] },
      { title: "Original Doctoral Research Production", topics: ["Original research planning", "Advanced methodological selection", "Independent investigation", "Critical interpretation", "Scholarly publication", "Doctoral research defence"] }
    ],
    ["Keener and Sneyd — Mathematical Physiology", "Boron and Boulpaep — Medical Physiology", "Relevant current peer-reviewed computational and translational physiology literature"]
  ),

  createCourse(
    "PHS 606",
    "Independent Doctoral Research, Scientific Innovation and Dissertation in Physiology",
    "PHD", 3,
    "A culminating doctoral research course requiring original investigation into a significant physiological problem, advanced scientific reasoning, rigorous methodology, research dissemination and defence of an independent contribution to physiological knowledge.",
    [
      "Identify a significant unresolved problem in physiology.",
      "Develop an original and defensible doctoral research programme.",
      "Apply advanced and reproducible physiological research methods.",
      "Critically interpret original experimental findings.",
      "Produce scholarly research outputs.",
      "Defend an independent contribution to physiological science."
    ],
    [
      { title: "Independent Physiological Research Development", topics: ["Identification of major knowledge gaps", "Research originality and significance", "Research problem formulation", "Hypothesis development", "Research objectives", "Conceptual framework construction"] },
      { title: "Advanced Doctoral Research Design", topics: ["Experimental and observational approaches", "Human and laboratory investigation", "Quantitative methodology", "Sampling and statistical power", "Method validation", "Research feasibility"] },
      { title: "Critical Literature and Scientific Argumentation", topics: ["Advanced literature synthesis", "Critical appraisal of evidence", "Conflicting physiological findings", "Alternative scientific explanations", "Methodological critique", "Defence of research conclusions"] },
      { title: "Research Ethics and Scientific Responsibility", topics: ["Human participant protection", "Animal research governance", "Informed consent", "Research data integrity", "Authorship and publication ethics", "Responsible scientific innovation"] },
      { title: "Original Research Production and Dissemination", topics: ["Independent experimental investigation", "Advanced data analysis", "Interpretation of original findings", "Reproducible research outputs", "Scientific manuscript preparation", "Peer-review engagement"] },
      { title: "Doctoral Dissertation and Defence", topics: ["Dissertation structure", "Original contribution assessment", "Scientific presentation", "Thesis examination standards", "Viva voce preparation", "Future research directions"] }
    ],
    ["Day and Gastel — How to Write and Publish a Scientific Paper", "Zar — Biostatistical Analysis", "Boron and Boulpaep — Medical Physiology", "Relevant current peer-reviewed physiological research literature"]
  ),
];

export default physiologyCourses;