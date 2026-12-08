import { COURSE_REQUIREMENTS } from "../curriculumStructure.js";

const createCourse = (code, title, academicLevel, creditUnits, description, learningOutcomes, modules, references) => ({
  id: `bps-${code.toLowerCase().replace(/\s+/g, "-")}`,
  code,
  title,
  discipline: "Biomedical and Pharmaceutical Sciences",
  disciplineId: "biomedical-pharmaceutical-sciences",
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

export const biomedicalCourses = [
  createCourse(
    "BPS 101",
    "Introduction to Biomedical Sciences",
    "100L", 2,
    "An introduction to biomedical science, its scientific foundations, major areas of investigation and applications in understanding human health, disease prevention, diagnosis and treatment.",
    [
      "Define biomedical science and its scope.",
      "Identify major biomedical science disciplines.",
      "Explain the relationship between biology and medicine.",
      "Describe basic principles of human health and disease.",
      "Identify major biomedical laboratory activities.",
      "Explain the role of biomedical research in healthcare."
    ],
    [
      { title: "Foundations of Biomedical Science", topics: ["Definition and scope of biomedical science", "Historical development", "Biomedical science and medicine", "Basic biomedical terminology", "Major areas of biomedical investigation", "Modern developments"] },
      { title: "Human Biological Foundations", topics: ["Cellular organisation", "Human tissues", "Organ systems", "Basic human anatomy", "Physiological organisation", "Homeostasis"] },
      { title: "Introduction to Human Health and Disease", topics: ["Concept of health", "Concept of disease", "Disease classification", "Risk factors", "Infectious and non-infectious diseases", "Health determinants"] },
      { title: "Biomedical Laboratory Science", topics: ["Clinical laboratory organisation", "Laboratory equipment", "Specimen collection", "Specimen handling", "Basic laboratory safety", "Quality assurance"] },
      { title: "Biomedical Research", topics: ["Scientific method", "Research questions", "Biomedical evidence", "Experimental observation", "Research ethics", "Scientific communication"] },
      { title: "Applications of Biomedical Science", topics: ["Disease diagnosis", "Clinical investigations", "Disease monitoring", "Therapeutic research", "Public health applications", "Emerging biomedical technologies"] }
    ],
    ["Pawlina — Histology: A Text and Atlas", "Tortora and Derrickson — Principles of Anatomy and Physiology", "Hoffbrand and Moss — Essential Haematology"]
  ),

  createCourse(
    "BPS 102",
    "Human Anatomy and Medical Terminology",
    "100L", 2,
    "An introductory study of human structural organisation, anatomical relationships, body regions, organ systems and the medical terminology used in biomedical and clinical sciences.",
    [
      "Explain the organisation of the human body.",
      "Identify major anatomical regions and structures.",
      "Use basic anatomical directional terminology.",
      "Describe the organisation of major organ systems.",
      "Apply standard medical terminology.",
      "Relate anatomical structures to basic clinical applications."
    ],
    [
      { title: "Anatomical Foundations", topics: ["Definition and branches of anatomy", "Levels of body organisation", "Anatomical position", "Body planes", "Directional terms", "Body cavities"] },
      { title: "Skeletal and Muscular Systems", topics: ["Major bones", "Axial and appendicular skeleton", "Joint classification", "Skeletal muscle organisation", "Major muscle groups", "Movement terminology"] },
      { title: "Cardiovascular and Respiratory Anatomy", topics: ["Heart structure", "Major blood vessels", "Blood circulation", "Respiratory tract", "Lungs", "Thoracic cavity"] },
      { title: "Digestive and Urinary Anatomy", topics: ["Digestive tract", "Accessory digestive organs", "Kidney structure", "Ureters", "Urinary bladder", "Urethra"] },
      { title: "Nervous and Endocrine Anatomy", topics: ["Brain organisation", "Spinal cord", "Peripheral nerves", "Major endocrine glands", "Anatomical relationships", "Neuroendocrine organisation"] },
      { title: "Medical Terminology", topics: ["Medical word roots", "Prefixes and suffixes", "Anatomical abbreviations", "Clinical directional terminology", "Common diagnostic terms", "Introduction to medical documentation"] }
    ],
    ["Moore, Dalley and Agur — Clinically Oriented Anatomy", "Drake, Vogl and Mitchell — Gray's Anatomy for Students", "Chabner — The Language of Medicine"]
  ),

  createCourse(
    "BPS 103",
    "Foundations of Human Physiology",
    "100L", 2,
    "An introduction to the functional organisation of the human body, basic physiological processes, regulation of internal environments and the coordination of organ systems.",
    [
      "Define human physiology.",
      "Explain the concept of homeostasis.",
      "Describe basic cellular physiological processes.",
      "Explain the functions of major organ systems.",
      "Identify mechanisms of physiological regulation.",
      "Relate physiological changes to human health."
    ],
    [
      { title: "Principles of Physiology", topics: ["Definition and scope of physiology", "Functional organisation", "Internal environment", "Homeostasis", "Feedback mechanisms", "Physiological adaptation"] },
      { title: "Cellular Physiology", topics: ["Cell membrane functions", "Membrane transport", "Diffusion and osmosis", "Active transport", "Membrane potentials", "Cellular communication"] },
      { title: "Blood and Cardiovascular Physiology", topics: ["Blood composition", "Blood functions", "Heart function", "Cardiac cycle", "Blood circulation", "Blood pressure"] },
      { title: "Respiratory and Digestive Physiology", topics: ["Mechanics of breathing", "Gas exchange", "Oxygen transport", "Digestive processes", "Nutrient absorption", "Energy metabolism"] },
      { title: "Renal and Endocrine Physiology", topics: ["Kidney functions", "Urine formation", "Fluid balance", "Hormone functions", "Endocrine regulation", "Blood glucose regulation"] },
      { title: "Nervous and Muscular Physiology", topics: ["Neuronal communication", "Nerve impulses", "Synaptic transmission", "Muscle contraction", "Reflex actions", "Physiological coordination"] }
    ],
    ["Guyton and Hall — Textbook of Medical Physiology", "Silverthorn — Human Physiology: An Integrated Approach", "Tortora and Derrickson — Principles of Anatomy and Physiology"]
  ),

  createCourse(
    "BPS 104",
    "Introduction to Pharmacology and Therapeutics",
    "100L", 2,
    "An introductory examination of pharmacology, drug classifications, basic drug actions, therapeutic applications and the principles governing the safe and responsible use of medicines.",
    [
      "Define pharmacology and its major branches.",
      "Explain basic drug terminology.",
      "Classify major groups of medicines.",
      "Differentiate pharmacokinetics from pharmacodynamics.",
      "Explain basic principles of drug administration.",
      "Recognise the importance of medication safety."
    ],
    [
      { title: "Foundations of Pharmacology", topics: ["Definition and scope of pharmacology", "Historical development", "Branches of pharmacology", "Drug terminology", "Drug sources", "Drug classification"] },
      { title: "Drug Administration", topics: ["Enteral administration", "Parenteral administration", "Topical administration", "Inhalational administration", "Routes of administration", "Factors influencing drug administration"] },
      { title: "Introduction to Pharmacokinetics", topics: ["Drug absorption", "Drug distribution", "Drug metabolism", "Drug excretion", "Bioavailability", "Half-life"] },
      { title: "Introduction to Pharmacodynamics", topics: ["Drug receptors", "Drug-receptor interactions", "Agonists", "Antagonists", "Dose-response relationships", "Therapeutic effects"] },
      { title: "Drug Classification and Therapeutic Uses", topics: ["Analgesics", "Antimicrobial medicines", "Antihypertensive medicines", "Antidiabetic medicines", "Anti-inflammatory medicines", "Basic therapeutic principles"] },
      { title: "Drug Safety and Responsible Use", topics: ["Adverse drug reactions", "Drug interactions", "Contraindications", "Medication errors", "Prescription principles", "Rational medicine use"] }
    ],
    ["Rang and Dale — Pharmacology", "Katzung and Trevor — Basic and Clinical Pharmacology", "Ritter et al. — Rang and Dale's Pharmacology"]
  ),

  createCourse(
    "BPS 105",
    "Introduction to Pathology and Disease Processes",
    "100L", 2,
    "An introduction to the scientific study of disease, its causes, mechanisms, structural and functional consequences and the basic principles of pathological investigation.",
    [
      "Define pathology and its major branches.",
      "Differentiate causes and mechanisms of disease.",
      "Explain basic cellular responses to injury.",
      "Identify major patterns of tissue adaptation.",
      "Describe fundamental inflammatory processes.",
      "Explain basic principles of disease diagnosis."
    ],
    [
      { title: "Foundations of Pathology", topics: ["Definition and scope of pathology", "Historical development", "General pathology", "Systemic pathology", "Aetiology", "Pathogenesis"] },
      { title: "Cellular Adaptation and Injury", topics: ["Cellular adaptation", "Atrophy", "Hypertrophy", "Hyperplasia", "Metaplasia", "Mechanisms of cell injury"] },
      { title: "Cell Death and Tissue Damage", topics: ["Necrosis", "Apoptosis", "Autophagy", "Cellular degeneration", "Tissue damage", "Mechanisms of cell death"] },
      { title: "Inflammation and Healing", topics: ["Acute inflammation", "Chronic inflammation", "Inflammatory mediators", "Tissue repair", "Wound healing", "Fibrosis"] },
      { title: "Basic Disease Processes", topics: ["Infectious disease processes", "Genetic disorders", "Metabolic disorders", "Neoplastic disease introduction", "Vascular disturbances", "Immune-mediated diseases"] },
      { title: "Introduction to Pathological Investigation", topics: ["Biopsy principles", "Histopathology", "Cytology", "Clinical pathology", "Laboratory diagnosis", "Pathological reporting"] }
    ],
    ["Kumar, Abbas and Aster — Robbins and Cotran Pathologic Basis of Disease", "Kumar, Abbas and Aster — Robbins Basic Pathology", "Stevens and Lowe — Human Histology"]
  ),

  createCourse(
    "BPS 106",
    "Biomedical Chemistry and Biochemistry",
    "100L", 2,
    "An introduction to the chemical foundations of human biology, biological molecules, biochemical reactions, metabolism and the relationship between biochemical processes and health.",
    [
      "Explain chemical principles relevant to biomedical science.",
      "Identify major biological molecules.",
      "Describe basic enzyme functions.",
      "Explain introductory metabolic pathways.",
      "Relate biochemical changes to human physiology.",
      "Recognise biochemical indicators used in disease investigation."
    ],
    [
      { title: "Chemical Foundations", topics: ["Atomic structure", "Chemical bonding", "Acids and bases", "pH and buffers", "Chemical equilibrium", "Biomedical chemical reactions"] },
      { title: "Biological Macromolecules", topics: ["Carbohydrates", "Lipids", "Proteins", "Amino acids", "Nucleic acids", "Biological functions of macromolecules"] },
      { title: "Enzymology", topics: ["Enzyme structure", "Enzyme classification", "Active sites", "Enzyme specificity", "Factors affecting enzyme activity", "Enzyme inhibition"] },
      { title: "Introduction to Metabolism", topics: ["Anabolism and catabolism", "ATP and biological energy", "Glycolysis", "Citric acid cycle", "Oxidative phosphorylation", "Metabolic regulation"] },
      { title: "Human Biochemical Processes", topics: ["Carbohydrate metabolism", "Lipid metabolism", "Protein metabolism", "Nitrogen metabolism", "Hormonal metabolic regulation", "Nutritional biochemistry"] },
      { title: "Clinical Biochemistry Foundations", topics: ["Blood glucose", "Plasma proteins", "Liver function indicators", "Kidney function indicators", "Enzyme biomarkers", "Introduction to biochemical diagnosis"] }
    ],
    ["Nelson and Cox — Lehninger Principles of Biochemistry", "Rodwell et al. — Harper's Illustrated Biochemistry", "Ferrier — Lippincott Illustrated Reviews: Biochemistry"]
  ),
  createCourse(
    "BPS 201",
    "General and Systemic Pathology",
    "200L", 3,
    "A systematic study of disease mechanisms affecting cells, tissues and organ systems, including inflammation, circulatory disturbances, immune disorders and neoplasia.",
    [
      "Explain major mechanisms of disease development.",
      "Analyse inflammatory and immune responses.",
      "Describe circulatory disturbances and their consequences.",
      "Explain mechanisms of tissue injury and repair.",
      "Classify major neoplastic processes.",
      "Interpret basic pathological findings."
    ],
    [
      { title: "Cellular Pathology", topics: ["Cellular adaptation", "Reversible cell injury", "Irreversible cell injury", "Necrosis patterns", "Apoptosis pathways", "Intracellular accumulations"] },
      { title: "Inflammation and Repair", topics: ["Acute inflammatory response", "Chronic inflammation", "Inflammatory mediators", "Granulomatous inflammation", "Regeneration", "Tissue repair and fibrosis"] },
      { title: "Haemodynamic Disorders", topics: ["Oedema", "Hyperemia and congestion", "Hemorrhage", "Thrombosis", "Embolism", "Infarction and shock"] },
      { title: "Immunopathology", topics: ["Hypersensitivity reactions", "Autoimmune diseases", "Immunodeficiency disorders", "Transplant rejection", "Immune-mediated tissue injury", "Amyloidosis"] },
      { title: "Neoplasia", topics: ["Benign and malignant tumours", "Tumour nomenclature", "Carcinogenesis", "Tumour invasion", "Metastasis", "Cancer grading and staging"] },
      { title: "Systemic Disease Processes", topics: ["Cardiovascular pathology", "Respiratory pathology", "Renal pathology", "Gastrointestinal pathology", "Endocrine pathology", "Nervous system pathology"] }
    ],
    ["Kumar, Abbas and Aster — Robbins and Cotran Pathologic Basis of Disease", "Kumar, Abbas and Aster — Robbins Basic Pathology", "Rubin — Rubin's Pathology: Clinicopathologic Foundations of Medicine"]
  ),

  createCourse(
    "BPS 202",
    "Principles of Pharmacokinetics and Pharmacodynamics",
    "200L", 3,
    "A detailed study of drug movement through the body and drug interactions with biological targets, including quantitative principles governing drug absorption, distribution, metabolism, elimination and response.",
    [
      "Explain the major stages of pharmacokinetics.",
      "Analyse factors influencing drug absorption and distribution.",
      "Explain drug metabolism and elimination.",
      "Interpret basic pharmacokinetic parameters.",
      "Analyse receptor-mediated drug responses.",
      "Explain dose-response relationships and therapeutic indices."
    ],
    [
      { title: "Drug Absorption", topics: ["Membrane transport", "Passive diffusion", "Carrier-mediated transport", "Drug ionisation", "Gastrointestinal absorption", "Bioavailability and first-pass metabolism"] },
      { title: "Drug Distribution", topics: ["Plasma protein binding", "Volume of distribution", "Tissue distribution", "Blood-brain barrier", "Placental transfer", "Factors affecting distribution"] },
      { title: "Drug Metabolism", topics: ["Phase I reactions", "Phase II reactions", "Cytochrome P450 enzymes", "First-pass metabolism", "Enzyme induction", "Enzyme inhibition"] },
      { title: "Drug Elimination", topics: ["Renal drug excretion", "Hepatic elimination", "Biliary excretion", "Clearance", "Elimination half-life", "Dose adjustment principles"] },
      { title: "Pharmacodynamic Mechanisms", topics: ["Drug receptors", "Receptor binding", "Agonism and antagonism", "Signal transduction", "Dose-response curves", "Potency and efficacy"] },
      { title: "Quantitative Pharmacology", topics: ["Therapeutic index", "Loading dose", "Maintenance dose", "Steady-state concentration", "Drug accumulation", "Basic pharmacokinetic calculations"] }
    ],
    ["Rang and Dale — Pharmacology", "Katzung and Trevor — Basic and Clinical Pharmacology", "Rowland and Tozer — Clinical Pharmacokinetics and Pharmacodynamics"]
  ),

  createCourse(
    "BPS 203",
    "Medical Microbiology and Infectious Diseases",
    "200L", 3,
    "A study of microorganisms responsible for human infections, mechanisms of microbial pathogenicity, host responses, laboratory diagnosis, antimicrobial treatment principles and infectious disease prevention.",
    [
      "Classify medically important microorganisms.",
      "Explain mechanisms of microbial pathogenicity.",
      "Describe host responses to infectious agents.",
      "Explain laboratory approaches to infection diagnosis.",
      "Describe principles of antimicrobial treatment.",
      "Evaluate infection prevention and control strategies."
    ],
    [
      { title: "Medical Bacteriology", topics: ["Bacterial classification", "Bacterial structure", "Pathogenic bacteria", "Virulence factors", "Bacterial toxins", "Bacterial identification"] },
      { title: "Medical Virology", topics: ["Viral structure", "Viral replication", "Human pathogenic viruses", "Viral transmission", "Viral pathogenesis", "Viral diagnostic principles"] },
      { title: "Medical Mycology and Parasitology", topics: ["Medically important fungi", "Fungal pathogenesis", "Protozoan parasites", "Helminth infections", "Parasite life cycles", "Laboratory identification"] },
      { title: "Host-Pathogen Interactions", topics: ["Innate immune responses", "Adaptive immunity", "Microbial immune evasion", "Inflammation during infection", "Host susceptibility", "Infection outcomes"] },
      { title: "Infectious Disease Diagnosis", topics: ["Specimen collection", "Microscopy", "Culture methods", "Antigen detection", "Molecular diagnosis", "Antimicrobial susceptibility testing"] },
      { title: "Infection Control and Treatment Principles", topics: ["Antimicrobial treatment principles", "Antimicrobial resistance", "Sterilisation and disinfection", "Healthcare-associated infections", "Vaccination principles", "Infection prevention"] }
    ],
    ["Murray, Rosenthal and Pfaller — Medical Microbiology", "Jawetz, Melnick and Adelberg's Medical Microbiology", "Sherris Medical Microbiology"]
  ),

  createCourse(
    "BPS 204",
    "Human Haematology and Clinical Immunology",
    "200L", 3,
    "An examination of blood cells, blood formation, haemostasis, blood disorders and immune system function, with emphasis on laboratory investigation and clinical interpretation.",
    [
      "Explain blood composition and functions.",
      "Describe haematopoiesis and blood cell development.",
      "Analyse mechanisms of haemostasis.",
      "Classify major haematological disorders.",
      "Explain basic immune system mechanisms.",
      "Interpret introductory haematological and immunological investigations."
    ],
    [
      { title: "Blood and Haematopoiesis", topics: ["Blood composition", "Plasma proteins", "Red blood cell development", "White blood cell development", "Platelet production", "Regulation of haematopoiesis"] },
      { title: "Red Cell Disorders", topics: ["Anaemia classification", "Iron deficiency anaemia", "Megaloblastic anaemia", "Haemolytic anaemia", "Sickle cell disease", "Thalassaemia"] },
      { title: "White Cell and Marrow Disorders", topics: ["Leukocyte disorders", "Leukocytosis", "Leukopenia", "Leukaemia introduction", "Bone marrow failure", "Myeloproliferative disorders"] },
      { title: "Haemostasis and Coagulation", topics: ["Platelet function", "Coagulation pathways", "Coagulation factors", "Fibrinolysis", "Bleeding disorders", "Thrombotic disorders"] },
      { title: "Clinical Immunology", topics: ["Innate immunity", "Adaptive immunity", "Antibody structure and function", "Antigen recognition", "Complement system", "Immune tolerance"] },
      { title: "Laboratory Investigation", topics: ["Full blood count", "Blood film examination", "Reticulocyte count", "Coagulation testing", "Blood grouping", "Basic immunological assays"] }
    ],
    ["Hoffbrand and Moss — Essential Haematology", "Rodak, Fritsma and Keohane — Hematology: Clinical Principles and Applications", "Abbas, Lichtman and Pillai — Cellular and Molecular Immunology"]
  ),

  createCourse(
    "BPS 205",
    "General Pharmacology and Autonomic Pharmacology",
    "200L", 3,
    "A study of major drug classes, principles of therapeutic action and pharmacological regulation of the autonomic nervous system, including the mechanisms and clinical applications of autonomic medicines.",
    [
      "Explain major pharmacological drug classifications.",
      "Describe autonomic nervous system organisation.",
      "Analyse cholinergic drug actions.",
      "Explain adrenergic drug mechanisms.",
      "Evaluate therapeutic applications of autonomic medicines.",
      "Identify important adverse effects and drug interactions."
    ],
    [
      { title: "General Pharmacological Principles", topics: ["Drug classification", "Drug discovery introduction", "Drug formulations", "Drug administration", "Drug interactions", "Adverse drug reactions"] },
      { title: "Autonomic Nervous System", topics: ["Sympathetic nervous system", "Parasympathetic nervous system", "Autonomic neurotransmitters", "Receptor classification", "Autonomic transmission", "Physiological regulation"] },
      { title: "Cholinergic Pharmacology", topics: ["Acetylcholine synthesis and release", "Muscarinic receptors", "Nicotinic receptors", "Cholinergic agonists", "Anticholinesterase agents", "Antimuscarinic drugs"] },
      { title: "Adrenergic Pharmacology", topics: ["Catecholamine synthesis", "Alpha receptors", "Beta receptors", "Adrenergic agonists", "Alpha blockers", "Beta blockers"] },
      { title: "Autonomic Therapeutics", topics: ["Cardiovascular applications", "Respiratory applications", "Ophthalmic applications", "Gastrointestinal applications", "Urological applications", "Clinical limitations"] },
      { title: "Safety and Clinical Evaluation", topics: ["Adverse autonomic effects", "Contraindications", "Drug interactions", "Therapeutic monitoring", "Clinical response assessment", "Rational prescribing principles"] }
    ],
    ["Rang and Dale — Pharmacology", "Katzung and Trevor — Basic and Clinical Pharmacology", "Goodman and Gilman's The Pharmacological Basis of Therapeutics"]
  ),

  createCourse(
    "BPS 206",
    "Clinical Biochemistry and Diagnostic Laboratory Science",
    "200L", 3,
    "A study of biochemical investigations used in disease diagnosis and monitoring, laboratory analytical principles, specimen handling, quality control and interpretation of clinical biochemical findings.",
    [
      "Explain the principles of clinical biochemistry.",
      "Describe biochemical markers of organ function.",
      "Evaluate laboratory analytical methods.",
      "Interpret basic clinical biochemical results.",
      "Explain laboratory quality control.",
      "Relate biochemical abnormalities to disease processes."
    ],
    [
      { title: "Clinical Laboratory Foundations", topics: ["Clinical biochemistry organisation", "Laboratory workflow", "Specimen collection", "Specimen preservation", "Pre-analytical variables", "Laboratory safety"] },
      { title: "Carbohydrate and Lipid Investigations", topics: ["Blood glucose measurement", "Diabetes mellitus investigations", "Glucose tolerance testing", "Lipid profile", "Dyslipidaemia", "Cardiovascular risk markers"] },
      { title: "Liver and Kidney Function Tests", topics: ["Liver enzymes", "Bilirubin metabolism", "Liver function profiles", "Renal filtration markers", "Urea and creatinine", "Electrolyte assessment"] },
      { title: "Protein and Enzyme Investigations", topics: ["Plasma proteins", "Albumin and globulins", "Protein electrophoresis", "Diagnostic enzymes", "Cardiac biomarkers", "Enzyme-based investigations"] },
      { title: "Endocrine and Metabolic Investigations", topics: ["Thyroid function tests", "Adrenal hormone investigations", "Reproductive hormones", "Calcium regulation", "Vitamin assessment", "Metabolic disease markers"] },
      { title: "Analytical Quality and Interpretation", topics: ["Spectrophotometry", "Immunoassays", "Calibration", "Internal quality control", "External quality assessment", "Reference intervals and clinical interpretation"] }
    ],
    ["Burtis and Bruns — Tietz Fundamentals of Clinical Chemistry and Molecular Diagnostics", "Bishop, Fody and Schoeff — Clinical Chemistry: Principles, Techniques, and Correlations", "Marshall, Lapsley, Day and Ayling — Clinical Biochemistry"]
  ),
  createCourse(
    "BPS 301",
    "Advanced Human Pathophysiology",
    "300L", 3,
    "An advanced study of functional disturbances associated with human disease, integrating molecular mechanisms, cellular injury, organ dysfunction and systemic physiological responses.",
    [
      "Explain mechanisms underlying major pathological conditions.",
      "Analyse physiological changes associated with disease.",
      "Relate cellular injury to organ dysfunction.",
      "Evaluate compensatory mechanisms in disease.",
      "Interpret pathophysiological findings.",
      "Explain interactions between multiple disease processes."
    ],
    [
      { title: "Cellular and Molecular Pathophysiology", topics: ["Cellular stress responses", "Oxidative injury", "Mitochondrial dysfunction", "Apoptosis and necrosis", "Inflammatory signalling", "Cellular adaptation"] },
      { title: "Cardiovascular Pathophysiology", topics: ["Hypertension", "Atherosclerosis", "Ischaemic heart disease", "Heart failure", "Cardiac arrhythmias", "Circulatory shock"] },
      { title: "Respiratory and Renal Disorders", topics: ["Obstructive lung diseases", "Restrictive lung diseases", "Respiratory failure", "Acute kidney injury", "Chronic kidney disease", "Fluid and electrolyte disturbances"] },
      { title: "Endocrine and Metabolic Disorders", topics: ["Diabetes mellitus", "Thyroid dysfunction", "Adrenal disorders", "Metabolic syndrome", "Obesity pathophysiology", "Disorders of calcium regulation"] },
      { title: "Gastrointestinal and Hepatic Disorders", topics: ["Peptic ulcer disease", "Inflammatory bowel diseases", "Malabsorption", "Hepatitis", "Liver cirrhosis", "Pancreatic disorders"] },
      { title: "Neurological and Multisystem Disorders", topics: ["Stroke mechanisms", "Neurodegeneration", "Epilepsy pathophysiology", "Autoimmune disorders", "Sepsis", "Multiple organ dysfunction"] }
    ],
    ["McCance and Huether — Pathophysiology: The Biologic Basis for Disease in Adults and Children", "Kumar, Abbas and Aster — Robbins and Cotran Pathologic Basis of Disease", "Hammer and McPhee — Pathophysiology of Disease"]
  ),

  createCourse(
    "BPS 302",
    "Systematic Pharmacology I: Cardiovascular and Renal Pharmacology",
    "300L", 3,
    "An advanced study of drugs acting on the cardiovascular and renal systems, their molecular mechanisms, therapeutic applications, pharmacokinetics and adverse effects.",
    [
      "Explain pharmacological regulation of cardiovascular function.",
      "Analyse mechanisms of antihypertensive medicines.",
      "Evaluate drugs used in heart failure.",
      "Explain pharmacological effects on renal function.",
      "Compare major cardiovascular drug classes.",
      "Assess therapeutic safety and drug interactions."
    ],
    [
      { title: "Cardiovascular Pharmacological Foundations", topics: ["Cardiac drug targets", "Vascular smooth muscle regulation", "Cardiac electrophysiology", "Autonomic cardiovascular regulation", "Drug effects on cardiac output", "Therapeutic monitoring"] },
      { title: "Antihypertensive Pharmacology", topics: ["ACE inhibitors", "Angiotensin receptor blockers", "Calcium channel blockers", "Diuretics", "Beta blockers", "Direct vasodilators"] },
      { title: "Drugs Used in Heart Failure", topics: ["Heart failure mechanisms", "Renin-angiotensin system modulation", "Beta-blocking therapy", "Diuretic therapy", "Positive inotropic agents", "Combination treatment principles"] },
      { title: "Antianginal and Antiarrhythmic Drugs", topics: ["Nitrates", "Antianginal drug mechanisms", "Sodium channel blockers", "Beta-blocking antiarrhythmics", "Potassium channel blockers", "Calcium channel-blocking antiarrhythmics"] },
      { title: "Renal Pharmacology", topics: ["Diuretic classification", "Loop diuretics", "Thiazide diuretics", "Potassium-sparing diuretics", "Osmotic diuretics", "Renal drug handling"] },
      { title: "Clinical Cardiovascular Pharmacology", topics: ["Anticoagulants", "Antiplatelet medicines", "Lipid-lowering drugs", "Drug interactions", "Adverse cardiovascular effects", "Clinical pharmacological evaluation"] }
    ],
    ["Rang and Dale — Pharmacology", "Katzung and Trevor — Basic and Clinical Pharmacology", "Goodman and Gilman's The Pharmacological Basis of Therapeutics"]
  ),

  createCourse(
    "BPS 303",
    "Systematic Pharmacology II: Neuropharmacology and Endocrine Pharmacology",
    "300L", 3,
    "An advanced examination of drugs acting on the nervous and endocrine systems, including neurotransmitter regulation, hormonal pharmacology, therapeutic mechanisms and adverse drug effects.",
    [
      "Explain pharmacological regulation of nervous system activity.",
      "Analyse mechanisms of major neuroactive drugs.",
      "Explain pharmacological control of endocrine functions.",
      "Evaluate drug actions in neurological disorders.",
      "Compare endocrine therapeutic agents.",
      "Assess safety considerations in neuroendocrine pharmacology."
    ],
    [
      { title: "Neuropharmacological Foundations", topics: ["Neurotransmitter systems", "Synaptic transmission", "Neuronal receptors", "Neurotransmitter metabolism", "Blood-brain barrier", "Central nervous system drug distribution"] },
      { title: "Psychopharmacology", topics: ["Antidepressants", "Antipsychotic medicines", "Anxiolytics", "Mood stabilisers", "Sedative-hypnotic drugs", "Adverse neuropsychiatric effects"] },
      { title: "Neurological Pharmacology", topics: ["Antiepileptic medicines", "Antiparkinsonian drugs", "Drugs used in migraine", "Neurodegenerative disease therapeutics", "Neuromuscular pharmacology", "Neurological drug monitoring"] },
      { title: "Endocrine Pharmacology", topics: ["Hypothalamic and pituitary hormones", "Thyroid medicines", "Corticosteroids", "Adrenal pharmacology", "Growth hormone therapeutics", "Hormonal feedback regulation"] },
      { title: "Reproductive and Metabolic Pharmacology", topics: ["Sex hormone pharmacology", "Contraceptive medicines", "Fertility-related medicines", "Insulin preparations", "Non-insulin antidiabetic drugs", "Bone metabolism medicines"] },
      { title: "Clinical Neuroendocrine Pharmacology", topics: ["Therapeutic drug selection", "Dose-response relationships", "Drug interactions", "Adverse effects", "Individual variability", "Clinical evidence evaluation"] }
    ],
    ["Rang and Dale — Pharmacology", "Brunton, Hilal-Dandan and Knollmann — Goodman and Gilman's The Pharmacological Basis of Therapeutics", "Katzung and Trevor — Basic and Clinical Pharmacology"]
  ),

  createCourse(
    "BPS 304",
    "Clinical Immunology and Immunopathology",
    "300L", 3,
    "An advanced study of immune system function, immune-mediated disease, hypersensitivity, autoimmunity, immunodeficiency, transplantation and immunological diagnostic methods.",
    [
      "Analyse cellular and molecular immune mechanisms.",
      "Explain mechanisms of hypersensitivity.",
      "Evaluate autoimmune disease processes.",
      "Explain primary and secondary immunodeficiency.",
      "Describe immunological laboratory investigations.",
      "Relate immune dysfunction to clinical disease."
    ],
    [
      { title: "Advanced Immune System Organisation", topics: ["Immune cell populations", "Antigen processing and presentation", "T-cell activation", "B-cell activation", "Cytokine networks", "Immune regulation"] },
      { title: "Hypersensitivity and Allergy", topics: ["Type I hypersensitivity", "Type II hypersensitivity", "Type III hypersensitivity", "Type IV hypersensitivity", "Allergic inflammation", "Clinical manifestations"] },
      { title: "Autoimmunity", topics: ["Immune tolerance", "Loss of self-tolerance", "Systemic autoimmune diseases", "Organ-specific autoimmune diseases", "Autoantibodies", "Autoimmune disease mechanisms"] },
      { title: "Immunodeficiency Disorders", topics: ["Primary immunodeficiency", "Secondary immunodeficiency", "Combined immunodeficiency", "Phagocyte disorders", "Complement deficiencies", "Immunodeficiency diagnosis"] },
      { title: "Transplantation and Tumour Immunology", topics: ["Allograft rejection", "Graft-versus-host disease", "Transplant immunosuppression", "Tumour antigens", "Cancer immune surveillance", "Immunotherapy principles"] },
      { title: "Clinical Immunological Investigation", topics: ["ELISA", "Immunofluorescence", "Flow cytometry", "Immunoblotting", "Autoantibody testing", "Interpretation of immunological results"] }
    ],
    ["Abbas, Lichtman and Pillai — Cellular and Molecular Immunology", "Murphy and Weaver — Janeway's Immunobiology", "Rich — Clinical Immunology: Principles and Practice"]
  ),

  createCourse(
    "BPS 305",
    "Medical Toxicology and Environmental Toxicology",
    "300L", 3,
    "An examination of harmful effects of chemicals, medicines, biological toxins and environmental agents on living systems, including mechanisms of toxicity, exposure assessment and toxicological investigation.",
    [
      "Explain fundamental principles of toxicology.",
      "Analyse mechanisms of chemical-induced injury.",
      "Differentiate acute and chronic toxicity.",
      "Evaluate environmental and occupational exposures.",
      "Explain toxicological investigation methods.",
      "Assess principles of poisoning prevention and management."
    ],
    [
      { title: "Foundations of Toxicology", topics: ["Definition and branches of toxicology", "Dose-response relationships", "Exposure routes", "Toxicokinetics", "Toxicodynamics", "Factors influencing toxicity"] },
      { title: "Molecular and Cellular Toxicity", topics: ["Oxidative stress", "Mitochondrial toxicity", "Genotoxicity", "Carcinogenicity", "Cellular injury", "Organ-specific toxicity"] },
      { title: "Drug and Chemical Toxicology", topics: ["Adverse drug reactions", "Drug overdose principles", "Hepatotoxicity", "Nephrotoxicity", "Neurotoxicity", "Drug-induced blood disorders"] },
      { title: "Environmental and Occupational Toxicology", topics: ["Air pollutants", "Water contaminants", "Heavy metal exposure", "Pesticide exposure", "Industrial chemicals", "Occupational exposure assessment"] },
      { title: "Biological and Food Toxicology", topics: ["Mycotoxins", "Bacterial toxins", "Marine toxins", "Food contaminants", "Natural plant toxins", "Foodborne toxic hazards"] },
      { title: "Toxicological Investigation and Risk Assessment", topics: ["Toxicological screening", "Biomarkers of exposure", "Biomarkers of effect", "Analytical toxicology", "Risk assessment", "Poisoning prevention and public health"] }
    ],
    ["Klaassen — Casarett and Doull's Toxicology: The Basic Science of Poisons", "Timbrell — Principles of Biochemical Toxicology", "Hodgson — A Textbook of Modern Toxicology"]
  ),

  createCourse(
    "BPS 306",
    "Clinical Pharmacology and Therapeutic Drug Monitoring",
    "300L", 3,
    "An integrated study of drug use in clinical settings, therapeutic decision-making, individual variation in drug response, treatment monitoring and evidence-based pharmacological practice.",
    [
      "Explain principles of clinical pharmacology.",
      "Evaluate factors influencing individual drug responses.",
      "Interpret therapeutic drug monitoring results.",
      "Explain rational medicine selection.",
      "Analyse adverse drug reactions and interactions.",
      "Evaluate clinical evidence supporting drug therapy."
    ],
    [
      { title: "Clinical Pharmacology Foundations", topics: ["Clinical drug evaluation", "Therapeutic objectives", "Individualised treatment", "Clinical pharmacokinetics", "Clinical pharmacodynamics", "Evidence-based pharmacotherapy"] },
      { title: "Individual Variation in Drug Response", topics: ["Age-related differences", "Pharmacogenetic variation", "Renal impairment", "Hepatic impairment", "Pregnancy and lactation", "Comorbidity and polypharmacy"] },
      { title: "Therapeutic Drug Monitoring", topics: ["Principles of therapeutic monitoring", "Drugs requiring monitoring", "Sampling time", "Steady-state concentration", "Therapeutic ranges", "Interpretation of drug concentrations"] },
      { title: "Adverse Drug Reactions and Interactions", topics: ["Adverse reaction classification", "Drug-drug interactions", "Drug-food interactions", "Pharmacokinetic interactions", "Pharmacodynamic interactions", "Pharmacovigilance"] },
      { title: "Rational Therapeutic Decision-Making", topics: ["Evidence-based drug selection", "Treatment guidelines", "Dose individualisation", "Treatment response assessment", "Medication review", "Medication safety"] },
      { title: "Clinical Pharmacology Research", topics: ["Clinical trial interpretation", "Pharmacokinetic study design", "Pharmacodynamic evaluation", "Clinical outcome measures", "Benefit-risk assessment", "Scientific reporting"] }
    ],
    ["Ritter et al. — Rang and Dale's Pharmacology", "Rowland and Tozer — Clinical Pharmacokinetics and Pharmacodynamics", "DiPiro et al. — Pharmacotherapy: A Pathophysiologic Approach"]
  ),
  createCourse(
    "BPS 401",
    "Advanced Molecular Pharmacology and Drug Receptor Signalling",
    "400L", 3,
    "An advanced examination of molecular drug targets, receptor structure and function, intracellular signalling, pharmacological modulation and molecular mechanisms underlying therapeutic and adverse drug responses.",
    [
      "Analyse molecular mechanisms of drug action.",
      "Explain advanced receptor signalling pathways.",
      "Evaluate receptor regulation and desensitisation.",
      "Compare molecular drug-target interactions.",
      "Interpret experimental pharmacological data.",
      "Evaluate emerging molecular pharmacology approaches."
    ],
    [
      { title: "Molecular Drug Targets", topics: ["Receptor families", "Ion channels", "Enzymatic drug targets", "Transporter proteins", "Nuclear receptors", "Target selectivity"] },
      { title: "Receptor Structure and Function", topics: ["G-protein-coupled receptors", "Ligand-gated ion channels", "Enzyme-linked receptors", "Intracellular receptors", "Receptor conformational changes", "Ligand binding"] },
      { title: "Intracellular Signalling", topics: ["G-protein signalling", "Second messengers", "Protein phosphorylation", "Calcium signalling", "Kinase cascades", "Transcriptional responses"] },
      { title: "Receptor Regulation", topics: ["Receptor desensitisation", "Receptor internalisation", "Receptor downregulation", "Receptor upregulation", "Signal amplification", "Biased agonism"] },
      { title: "Advanced Pharmacological Interactions", topics: ["Allosteric modulation", "Partial agonism", "Inverse agonism", "Competitive antagonism", "Non-competitive antagonism", "Functional selectivity"] },
      { title: "Experimental Molecular Pharmacology", topics: ["Receptor binding assays", "Functional response assays", "Signal transduction assays", "Dose-response modelling", "Target validation", "Interpretation of experimental evidence"] }
    ],
    ["Brunton, Hilal-Dandan and Knollmann — Goodman and Gilman's The Pharmacological Basis of Therapeutics", "Rang and Dale — Pharmacology", "Kenakin — A Pharmacology Primer"]
  ),

  createCourse(
    "BPS 402",
    "Advanced Pharmacotherapeutics and Clinical Drug Management",
    "400L", 3,
    "An advanced study of pharmacological management of major human diseases, integrating pathophysiology, clinical evidence, therapeutic guidelines, individualised treatment and medication safety.",
    [
      "Evaluate pharmacological management of major diseases.",
      "Integrate disease mechanisms with therapeutic selection.",
      "Compare treatment strategies using clinical evidence.",
      "Analyse complex drug interactions.",
      "Evaluate treatment effectiveness and safety.",
      "Apply evidence-based therapeutic reasoning."
    ],
    [
      { title: "Cardiovascular Therapeutics", topics: ["Hypertension management", "Heart failure treatment", "Ischaemic heart disease", "Arrhythmia management", "Thromboembolic disease", "Lipid disorders"] },
      { title: "Endocrine and Metabolic Therapeutics", topics: ["Diabetes management", "Thyroid disorders", "Adrenal disorders", "Osteoporosis pharmacotherapy", "Obesity pharmacotherapy", "Metabolic treatment monitoring"] },
      { title: "Respiratory and Gastrointestinal Therapeutics", topics: ["Asthma management", "Chronic obstructive pulmonary disease", "Peptic ulcer disease", "Inflammatory bowel disease", "Liver disease pharmacology", "Gastrointestinal drug safety"] },
      { title: "Neurological and Psychiatric Therapeutics", topics: ["Epilepsy treatment", "Parkinson's disease", "Depression", "Psychotic disorders", "Anxiety disorders", "Neurodegenerative disease treatment"] },
      { title: "Infectious Disease Pharmacotherapy", topics: ["Antibacterial treatment principles", "Antiviral therapy", "Antifungal therapy", "Antiparasitic therapy", "Antimicrobial resistance", "Combination treatment principles"] },
      { title: "Complex Clinical Drug Management", topics: ["Polypharmacy", "Medication reconciliation", "Renal dose adjustment", "Hepatic dose adjustment", "Drug safety monitoring", "Clinical outcome evaluation"] }
    ],
    ["DiPiro et al. — Pharmacotherapy: A Pathophysiologic Approach", "Katzung and Trevor — Basic and Clinical Pharmacology", "Current evidence-based clinical treatment guidelines"]
  ),

  createCourse(
    "BPS 403",
    "Advanced Clinical Pathology and Molecular Diagnostics",
    "400L", 3,
    "An advanced study of disease investigation through clinical laboratory medicine, molecular diagnostics, biomarker analysis and interpretation of complex pathological findings.",
    [
      "Evaluate advanced clinical laboratory investigations.",
      "Interpret disease-associated biomarkers.",
      "Explain molecular diagnostic technologies.",
      "Analyse pathological findings in clinical contexts.",
      "Assess diagnostic test performance.",
      "Evaluate laboratory evidence for disease monitoring."
    ],
    [
      { title: "Advanced Clinical Pathology", topics: ["Clinical diagnostic reasoning", "Pathological specimen evaluation", "Disease classification", "Laboratory-clinical correlation", "Diagnostic uncertainty", "Integrated laboratory interpretation"] },
      { title: "Advanced Clinical Biochemistry", topics: ["Cardiac biomarkers", "Liver disease markers", "Renal biomarkers", "Endocrine investigations", "Tumour biomarkers", "Metabolic disease indicators"] },
      { title: "Advanced Haematological Diagnostics", topics: ["Advanced blood film interpretation", "Coagulation disorders", "Haemoglobin analysis", "Leukaemia investigation", "Flow cytometric diagnosis", "Bone marrow evaluation"] },
      { title: "Molecular Diagnostic Technologies", topics: ["PCR-based diagnostics", "Real-time PCR", "DNA sequencing", "Molecular pathogen detection", "Genetic variant analysis", "Diagnostic assay validation"] },
      { title: "Immunological and Histopathological Diagnostics", topics: ["Immunohistochemistry", "Autoimmune disease testing", "Immunofluorescence", "Tissue diagnosis", "Cytological assessment", "Immunodiagnostic interpretation"] },
      { title: "Diagnostic Quality and Clinical Interpretation", topics: ["Diagnostic sensitivity", "Diagnostic specificity", "Predictive values", "Reference intervals", "Laboratory accreditation principles", "Clinical reporting and quality management"] }
    ],
    ["Burtis and Bruns — Tietz Fundamentals of Clinical Chemistry and Molecular Diagnostics", "McPherson and Pincus — Henry's Clinical Diagnosis and Management by Laboratory Methods", "Kumar, Abbas and Aster — Robbins and Cotran Pathologic Basis of Disease"]
  ),

  createCourse(
    "BPS 404",
    "Advanced Drug Discovery, Development and Pharmaceutical Biotechnology",
    "400L", 3,
    "An advanced examination of drug discovery pipelines, molecular target identification, pharmaceutical biotechnology, preclinical development, clinical trials and regulatory requirements for therapeutic products.",
    [
      "Explain modern drug discovery strategies.",
      "Evaluate methods of identifying therapeutic targets.",
      "Analyse stages of pharmaceutical development.",
      "Explain principles of preclinical and clinical testing.",
      "Evaluate pharmaceutical biotechnology applications.",
      "Assess regulatory and ethical requirements in drug development."
    ],
    [
      { title: "Drug Discovery Foundations", topics: ["Drug discovery history", "Therapeutic target identification", "Target validation", "High-throughput screening", "Lead identification", "Lead optimisation"] },
      { title: "Medicinal and Computational Approaches", topics: ["Structure-activity relationships", "Molecular docking principles", "Computer-aided drug design", "Drug-likeness evaluation", "Pharmacophore modelling", "Predictive drug modelling"] },
      { title: "Preclinical Drug Development", topics: ["Pharmacological evaluation", "Toxicological assessment", "Pharmacokinetic studies", "Pharmacodynamic studies", "Animal research ethics", "Preclinical safety evaluation"] },
      { title: "Clinical Drug Development", topics: ["Clinical trial phases", "Randomisation and blinding", "Clinical endpoints", "Trial design", "Clinical trial statistics", "Adverse event monitoring"] },
      { title: "Pharmaceutical Biotechnology", topics: ["Biopharmaceuticals", "Monoclonal antibodies", "Recombinant therapeutic proteins", "Vaccines", "Cell-based therapeutics", "Biological product manufacturing"] },
      { title: "Drug Regulation and Development Ethics", topics: ["Drug registration principles", "Regulatory submissions", "Good laboratory practice", "Good clinical practice", "Good manufacturing practice", "Post-marketing surveillance"] }
    ],
    ["Rang and Dale — Pharmacology", "Goodman and Gilman's The Pharmacological Basis of Therapeutics", "Aulton and Taylor — Aulton's Pharmaceutics: The Design and Manufacture of Medicines"]
  ),

  createCourse(
    "BPS 405",
    "Advanced Toxicology, Pharmacovigilance and Risk Assessment",
    "400L", 3,
    "An advanced examination of molecular and systemic toxicological mechanisms, drug safety surveillance, exposure assessment, toxicity testing and quantitative evaluation of health risks.",
    [
      "Analyse advanced mechanisms of toxic injury.",
      "Evaluate toxicological evidence.",
      "Explain pharmacovigilance systems.",
      "Interpret exposure and toxicity data.",
      "Apply principles of health risk assessment.",
      "Evaluate strategies for preventing chemical and drug-related harm."
    ],
    [
      { title: "Advanced Mechanistic Toxicology", topics: ["Reactive oxygen species", "Oxidative stress pathways", "Mitochondrial toxicity", "Genotoxic mechanisms", "Endocrine disruption", "Molecular carcinogenesis"] },
      { title: "Organ-Specific Toxicology", topics: ["Hepatotoxicity", "Nephrotoxicity", "Neurotoxicity", "Cardiotoxicity", "Reproductive toxicity", "Developmental toxicity"] },
      { title: "Drug Safety and Pharmacovigilance", topics: ["Adverse drug reaction surveillance", "Signal detection", "Causality assessment", "Post-marketing monitoring", "Medication safety reporting", "Pharmacovigilance databases"] },
      { title: "Toxicological Testing and Biomarkers", topics: ["In vitro toxicity models", "In vivo toxicity evaluation", "Genotoxicity testing", "Toxicity biomarkers", "Biological monitoring", "Alternative testing approaches"] },
      { title: "Environmental and Occupational Risk", topics: ["Exposure assessment", "Environmental contaminants", "Occupational hazards", "Chemical mixtures", "Vulnerable populations", "Environmental health surveillance"] },
      { title: "Quantitative Risk Assessment", topics: ["Hazard identification", "Dose-response assessment", "Exposure assessment", "Risk characterisation", "Uncertainty factors", "Toxicological risk communication"] }
    ],
    ["Klaassen — Casarett and Doull's Toxicology: The Basic Science of Poisons", "Timbrell — Principles of Biochemical Toxicology", "WHO — International Programme on Chemical Safety publications"]
  ),

  createCourse(
    "BPS 406",
    "Biomedical and Pharmaceutical Research Methods",
    "400L", 3,
    "An integrated research methodology course covering biomedical experimental design, pharmaceutical investigation, clinical research, biostatistics, laboratory quality and scientific communication.",
    [
      "Develop biomedical and pharmaceutical research proposals.",
      "Select appropriate experimental methodologies.",
      "Apply basic biostatistical principles.",
      "Evaluate clinical and laboratory research evidence.",
      "Apply research ethics and biosafety principles.",
      "Communicate scientific findings effectively."
    ],
    [
      { title: "Biomedical Research Design", topics: ["Research problem identification", "Research questions", "Hypothesis formulation", "Study objectives", "Experimental variables", "Research design selection"] },
      { title: "Laboratory Research Methods", topics: ["Sample collection and preparation", "Biochemical assays", "Microbiological investigations", "Histological methods", "Molecular diagnostic techniques", "Laboratory documentation"] },
      { title: "Pharmaceutical Research Methods", topics: ["Drug screening principles", "Dose-response experiments", "Pharmacokinetic study design", "Pharmacodynamic evaluation", "Toxicity study design", "Drug formulation evaluation"] },
      { title: "Clinical Research and Biostatistics", topics: ["Observational studies", "Clinical trials", "Sampling methods", "Descriptive statistics", "Hypothesis testing", "Interpretation of clinical data"] },
      { title: "Research Ethics and Quality Management", topics: ["Human research ethics", "Animal research ethics", "Informed consent", "Laboratory biosafety", "Quality control", "Research integrity"] },
      { title: "Scientific Communication", topics: ["Literature review", "Research proposal writing", "Scientific referencing", "Data presentation", "Manuscript preparation", "Research presentation and defence"] }
    ],
    ["Hulley et al. — Designing Clinical Research", "Creswell and Creswell — Research Design", "Day and Gastel — How to Write and Publish a Scientific Paper"]
  ),
  createCourse(
    "BPS 501",
    "Advanced Clinical Pharmacology and Precision Therapeutics",
    "500L-600L",
    4,
    "Advanced study of drug response variability, clinical pharmacology, precision medicine and individualised therapeutic strategies.",
    [
      "Analyse advanced pharmacokinetic and pharmacodynamic principles.",
      "Explain pharmacogenomic influences on drug response.",
      "Evaluate individualised therapeutic strategies.",
      "Interpret advanced clinical drug monitoring data."
    ],
    [
      {
        title: "Advanced Pharmacokinetics",
        topics: [
          "Multi-compartment pharmacokinetic models",
          "Nonlinear pharmacokinetics",
          "Drug clearance and volume of distribution",
          "Population pharmacokinetic modelling"
        ]
      },
      {
        title: "Advanced Pharmacodynamics",
        topics: [
          "Receptor theory and signal transduction",
          "Drug efficacy and potency",
          "Concentration-response relationships",
          "Tolerance and drug resistance"
        ]
      },
      {
        title: "Pharmacogenomics and Precision Medicine",
        topics: [
          "Genetic polymorphisms affecting drug metabolism",
          "Pharmacogenetic biomarkers",
          "Individualised drug selection",
          "Pharmacogenomic clinical applications"
        ]
      },
      {
        title: "Advanced Clinical Therapeutics",
        topics: [
          "Therapeutic drug monitoring",
          "Dose optimisation",
          "Drug interactions in complex conditions",
          "Evidence-based prescribing"
        ]
      }
    ],
    [
      "Goodman & Gilman's The Pharmacological Basis of Therapeutics",
      "Applied Clinical Pharmacokinetics",
      "Clinical Pharmacology",
      "Clinical Pharmacogenetics Implementation Consortium Guidelines"
    ]
  ),

  createCourse(
    "BPS 502",
    "Advanced Molecular Pathology and Disease Mechanisms",
    "500L-600L",
    4,
    "Advanced investigation of molecular, cellular and genetic mechanisms underlying human diseases and pathological conditions.",
    [
      "Evaluate molecular mechanisms of disease development.",
      "Interpret advanced pathological biomarkers.",
      "Explain molecular mechanisms of cancer and inherited disorders.",
      "Relate cellular abnormalities to clinical manifestations."
    ],
    [
      {
        title: "Molecular Mechanisms of Disease",
        topics: [
          "Cellular injury and molecular responses",
          "Oxidative stress and mitochondrial dysfunction",
          "Apoptosis, necrosis and autophagy",
          "Molecular mechanisms of inflammation"
        ]
      },
      {
        title: "Cancer Molecular Pathology",
        topics: [
          "Oncogenes and tumour suppressor genes",
          "Cancer-associated mutations",
          "Tumour microenvironment",
          "Molecular cancer classification"
        ]
      },
      {
        title: "Inherited and Metabolic Disorders",
        topics: [
          "Molecular basis of genetic diseases",
          "Inborn errors of metabolism",
          "Epigenetic disorders",
          "Molecular diagnostic approaches"
        ]
      },
      {
        title: "Advanced Diagnostic Pathology",
        topics: [
          "Immunohistochemistry",
          "Molecular pathology techniques",
          "Next-generation sequencing",
          "Biomarker validation and interpretation"
        ]
      }
    ],
    [
      "Robbins and Cotran Pathologic Basis of Disease",
      "Molecular Pathology",
      "The Biology of Cancer",
      "Molecular Diagnostics: Fundamentals, Methods and Clinical Applications"
    ]
  ),

  createCourse(
    "BPS 503",
    "Advanced Pharmaceutical Biotechnology and Biologics",
    "500L-600L",
    4,
    "Advanced study of biological medicines, biopharmaceutical production, molecular engineering and emerging therapeutic technologies.",
    [
      "Explain principles of biopharmaceutical development.",
      "Evaluate biological drug production systems.",
      "Analyse monoclonal antibodies and advanced biologics.",
      "Assess quality and safety requirements for biological medicines."
    ],
    [
      {
        title: "Biopharmaceutical Development",
        topics: [
          "Recombinant DNA technology",
          "Expression systems and host cells",
          "Protein engineering",
          "Biopharmaceutical process development"
        ]
      },
      {
        title: "Biological Medicines",
        topics: [
          "Monoclonal antibodies",
          "Recombinant therapeutic proteins",
          "Vaccines and immunotherapeutics",
          "Biosimilars and biological equivalence"
        ]
      },
      {
        title: "Advanced Therapeutic Technologies",
        topics: [
          "Gene therapy",
          "Cell-based therapies",
          "RNA-based therapeutics",
          "Nanomedicine and targeted delivery"
        ]
      },
      {
        title: "Biopharmaceutical Quality and Regulation",
        topics: [
          "Good manufacturing practice",
          "Sterility and contamination control",
          "Biological product characterisation",
          "Stability testing and regulatory evaluation"
        ]
      }
    ],
    [
      "Pharmaceutical Biotechnology",
      "Biopharmaceuticals: Biochemistry and Biotechnology",
      "Principles of Gene Manipulation and Genomics",
      "WHO Guidelines on Biological Products"
    ]
  ),

  createCourse(
    "BPS 504",
    "Advanced Clinical Toxicology and Pharmacovigilance",
    "500L-600L",
    4,
    "Advanced examination of toxicological mechanisms, clinical poisoning management, drug safety surveillance and risk assessment.",
    [
      "Analyse molecular and systemic mechanisms of toxicity.",
      "Evaluate clinical toxicology cases.",
      "Interpret pharmacovigilance data.",
      "Develop evidence-based approaches to medicine safety."
    ],
    [
      {
        title: "Advanced Toxicological Mechanisms",
        topics: [
          "Toxicokinetics and toxicodynamics",
          "Reactive metabolites and cellular injury",
          "Genotoxicity and carcinogenicity",
          "Organ-specific toxicity"
        ]
      },
      {
        title: "Clinical Toxicology",
        topics: [
          "Poisoning assessment and diagnosis",
          "Toxicological laboratory investigations",
          "Principles of antidotal treatment",
          "Management of complex poisoning cases"
        ]
      },
      {
        title: "Pharmacovigilance Systems",
        topics: [
          "Adverse drug reaction reporting",
          "Signal detection and evaluation",
          "Causality assessment",
          "Post-marketing safety surveillance"
        ]
      },
      {
        title: "Risk Assessment and Regulation",
        topics: [
          "Human health risk assessment",
          "Toxicological dose-response analysis",
          "Benefit-risk evaluation",
          "Medicine safety regulations"
        ]
      }
    ],
    [
      "Casarett & Doull's Toxicology",
      "Goldfrank's Toxicologic Emergencies",
      "Meyler's Side Effects of Drugs",
      "WHO Pharmacovigilance Guidelines"
    ]
  ),

  createCourse(
    "BPS 505",
    "Translational Biomedical Research and Molecular Diagnostics",
    "500L-600L",
    4,
    "Study of how laboratory discoveries are translated into clinical applications, diagnostic technologies and improved healthcare interventions.",
    [
      "Explain the stages of translational biomedical research.",
      "Evaluate molecular diagnostic technologies.",
      "Interpret clinical biomarker evidence.",
      "Assess the clinical applicability of experimental discoveries."
    ],
    [
      {
        title: "Principles of Translational Research",
        topics: [
          "Basic, translational and clinical research",
          "Preclinical research models",
          "Clinical trial development",
          "Translation of discoveries into healthcare"
        ]
      },
      {
        title: "Advanced Molecular Diagnostics",
        topics: [
          "Polymerase chain reaction technologies",
          "DNA sequencing and genomic testing",
          "Proteomics and metabolomics",
          "Molecular diagnostic assay development"
        ]
      },
      {
        title: "Biomarkers and Clinical Applications",
        topics: [
          "Diagnostic and prognostic biomarkers",
          "Predictive biomarkers",
          "Biomarker discovery and validation",
          "Clinical interpretation of diagnostic results"
        ]
      },
      {
        title: "Innovation and Clinical Translation",
        topics: [
          "Diagnostic technology development",
          "Clinical validation and utility",
          "Regulatory and implementation challenges",
          "Health technology assessment"
        ]
      }
    ],
    [
      "Principles and Practice of Clinical Research",
      "Molecular Diagnostics",
      "Translational Medicine",
      "Introduction to Clinical Research"
    ]
  ),

  createCourse(
    "BPS 506",
    "Research Design, Biostatistics and Scientific Communication in Biomedical Sciences",
    "500L-600L",
    4,
    "Advanced training in biomedical research methodology, statistical analysis, scientific reporting and research communication.",
    [
      "Design rigorous biomedical research studies.",
      "Apply advanced biostatistical techniques.",
      "Interpret scientific findings critically.",
      "Communicate biomedical research effectively."
    ],
    [
      {
        title: "Advanced Research Design",
        topics: [
          "Experimental and observational study designs",
          "Clinical and laboratory research protocols",
          "Sampling strategies and sample size estimation",
          "Bias, confounding and validity"
        ]
      },
      {
        title: "Advanced Biostatistics",
        topics: [
          "Probability distributions and statistical inference",
          "Regression and multivariable analysis",
          "Survival analysis",
          "Statistical modelling and interpretation"
        ]
      },
      {
        title: "Research Data Management",
        topics: [
          "Data collection and quality assurance",
          "Research databases",
          "Reproducible data analysis",
          "Scientific data visualisation"
        ]
      },
      {
        title: "Scientific Communication",
        topics: [
          "Scientific manuscript preparation",
          "Research proposals and grant writing",
          "Conference presentations",
          "Peer review and publication ethics"
        ]
      }
    ],
    [
      "Designing Clinical Research",
      "Medical Statistics: A Guide to Data Analysis and Critical Appraisal",
      "The Practice of Statistics in the Life Sciences",
      "How to Write and Publish a Scientific Paper"
    ]
  ),
  createCourse(
    "BPS 601",
    "Frontiers in Biomedical and Pharmaceutical Sciences",
    "PHD",
    6,
    "Critical examination of emerging discoveries, unresolved questions and advanced scientific developments across biomedical and pharmaceutical sciences.",
    [
      "Critically evaluate contemporary biomedical discoveries.",
      "Identify unresolved scientific questions.",
      "Integrate molecular, clinical and pharmaceutical evidence.",
      "Develop original perspectives on emerging research."
    ],
    [
      {
        title: "Emerging Biomedical Discoveries",
        topics: [
          "Single-cell biology and disease research",
          "Spatial omics and molecular profiling",
          "Systems medicine",
          "Emerging disease mechanisms"
        ]
      },
      {
        title: "Frontiers in Pharmaceutical Science",
        topics: [
          "AI-assisted drug discovery",
          "Precision therapeutics",
          "Advanced drug delivery systems",
          "Next-generation biological medicines"
        ]
      },
      {
        title: "Unresolved Biomedical Questions",
        topics: [
          "Mechanisms of complex diseases",
          "Drug resistance and therapeutic failure",
          "Limitations of current diagnostic systems",
          "Emerging global biomedical challenges"
        ]
      },
      {
        title: "Critical Scientific Synthesis",
        topics: [
          "Integration of multidisciplinary evidence",
          "Evaluation of competing scientific theories",
          "Identification of research gaps",
          "Development of novel research hypotheses"
        ]
      }
    ],
    [
      "Nature Reviews Drug Discovery",
      "Nature Reviews Molecular Cell Biology",
      "The Lancet",
      "New England Journal of Medicine"
    ]
  ),

  createCourse(
    "BPS 602",
    "Advanced Doctoral Research Methods in Biomedical and Pharmaceutical Sciences",
    "PHD",
    6,
    "Doctoral-level examination of advanced experimental, computational, clinical and interdisciplinary research methodologies.",
    [
      "Evaluate advanced biomedical research methodologies.",
      "Design robust and reproducible experiments.",
      "Integrate computational and experimental approaches.",
      "Defend methodological choices using scientific evidence."
    ],
    [
      {
        title: "Advanced Experimental Methodology",
        topics: [
          "Complex experimental designs",
          "Mechanistic disease modelling",
          "Advanced cell and tissue models",
          "Method validation and reproducibility"
        ]
      },
      {
        title: "Advanced Clinical Research Methods",
        topics: [
          "Adaptive clinical trial designs",
          "Pragmatic and explanatory trials",
          "Real-world evidence",
          "Advanced clinical outcome assessment"
        ]
      },
      {
        title: "Computational and Quantitative Methods",
        topics: [
          "Computational biomedical modelling",
          "Machine learning applications",
          "Multivariate statistical methods",
          "Integration of multi-omics datasets"
        ]
      },
      {
        title: "Research Quality and Methodological Defence",
        topics: [
          "Research validity and reliability",
          "Reproducibility and open science",
          "Methodological limitations",
          "Defending research methodology"
        ]
      }
    ],
    [
      "Principles and Practice of Clinical Research",
      "Designing Clinical Research",
      "Statistical Methods in Medical Research",
      "Reproducibility and Research Integrity Guidelines"
    ]
  ),

  createCourse(
    "BPS 603",
    "Critical Literature Analysis and Scientific Argumentation in Biomedical Research",
    "PHD",
    6,
    "Advanced scholarly evaluation of scientific literature, evidence synthesis, research controversies and development of defensible scientific arguments.",
    [
      "Critically appraise primary biomedical literature.",
      "Evaluate strengths and limitations of published evidence.",
      "Identify contradictions and knowledge gaps.",
      "Construct original evidence-based scientific arguments."
    ],
    [
      {
        title: "Advanced Scientific Literature Evaluation",
        topics: [
          "Critical appraisal of research articles",
          "Assessment of methodological quality",
          "Evaluation of statistical conclusions",
          "Detection of reporting bias"
        ]
      },
      {
        title: "Evidence Synthesis",
        topics: [
          "Systematic review methodology",
          "Meta-analysis and evidence integration",
          "Heterogeneity and publication bias",
          "Critical interpretation of pooled evidence"
        ]
      },
      {
        title: "Scientific Controversies",
        topics: [
          "Conflicting biomedical findings",
          "Evaluation of competing hypotheses",
          "Limitations of established scientific models",
          "Scientific uncertainty and evidence"
        ]
      },
      {
        title: "Advanced Scientific Argumentation",
        topics: [
          "Construction of scientific arguments",
          "Defence of original interpretations",
          "Scholarly debate and peer review",
          "Development of publishable critical reviews"
        ]
      }
    ],
    [
      "Systematic Approaches to a Successful Literature Review",
      "Cochrane Handbook for Systematic Reviews of Interventions",
      "How to Read a Paper",
      "Nature and Science research publications"
    ]
  ),

  createCourse(
    "BPS 604",
    "Doctoral Research Design and Original Biomedical Discovery",
    "PHD",
    6,
    "Development and defence of original doctoral research addressing significant unanswered questions in biomedical and pharmaceutical sciences.",
    [
      "Formulate original and testable research hypotheses.",
      "Develop advanced doctoral research protocols.",
      "Evaluate feasibility and scientific significance.",
      "Design research capable of generating original knowledge."
    ],
    [
      {
        title: "Original Research Development",
        topics: [
          "Identification of significant research gaps",
          "Hypothesis generation and refinement",
          "Scientific novelty and originality",
          "Research significance and impact"
        ]
      },
      {
        title: "Doctoral Research Architecture",
        topics: [
          "Development of comprehensive research protocols",
          "Selection of appropriate models and methods",
          "Sample size and statistical power",
          "Research milestones and feasibility"
        ]
      },
      {
        title: "Experimental and Translational Planning",
        topics: [
          "Laboratory and clinical research integration",
          "Validation of experimental findings",
          "Translation of discoveries",
          "Management of unexpected research outcomes"
        ]
      },
      {
        title: "Research Proposal Defence",
        topics: [
          "Preparation of doctoral proposals",
          "Scientific justification of methods",
          "Anticipation of methodological criticism",
          "Oral defence and scholarly examination"
        ]
      }
    ],
    [
      "Designing Clinical Research",
      "The Craft of Research",
      "Principles and Practice of Clinical Research",
      "Relevant peer-reviewed biomedical research"
    ]
  ),

  createCourse(
    "BPS 605",
    "Research Ethics, Clinical Governance and Responsible Pharmaceutical Innovation",
    "PHD",
    6,
    "Advanced examination of ethical, legal, regulatory and professional responsibilities in biomedical research, clinical investigation and pharmaceutical innovation.",
    [
      "Apply advanced principles of research ethics.",
      "Evaluate ethical challenges in human and animal research.",
      "Analyse clinical governance and regulatory requirements.",
      "Develop responsible approaches to pharmaceutical innovation."
    ],
    [
      {
        title: "Advanced Biomedical Research Ethics",
        topics: [
          "Ethical principles in scientific investigation",
          "Informed consent and participant autonomy",
          "Privacy and protection of research data",
          "Research misconduct and scientific integrity"
        ]
      },
      {
        title: "Human and Animal Research Governance",
        topics: [
          "Research ethics committee responsibilities",
          "Clinical trial participant protection",
          "Animal research welfare and alternatives",
          "Ethical challenges in emerging technologies"
        ]
      },
      {
        title: "Pharmaceutical Regulation and Governance",
        topics: [
          "Drug development regulatory pathways",
          "Clinical trial oversight",
          "Good clinical practice",
          "Medicine safety and post-marketing obligations"
        ]
      },
      {
        title: "Responsible Scientific Innovation",
        topics: [
          "Responsible use of artificial intelligence",
          "Gene editing and emerging biotechnology ethics",
          "Equitable access to medicines",
          "Research transparency and accountability"
        ]
      }
    ],
    [
      "The Belmont Report",
      "Declaration of Helsinki",
      "ICH Good Clinical Practice Guidelines",
      "WHO Guidelines on Research Ethics"
    ]
  ),

  createCourse(
    "BPS 606",
    "Doctoral Dissertation Research and Original Contribution to Biomedical and Pharmaceutical Sciences",
    "PHD",
    12,
    "Independent doctoral research involving original investigation, critical interpretation, scholarly publication and defence of a substantial contribution to biomedical and pharmaceutical knowledge.",
    [
      "Conduct independent original doctoral research.",
      "Generate and critically interpret research findings.",
      "Demonstrate advanced scientific reasoning.",
      "Produce and defend an original doctoral dissertation."
    ],
    [
      {
        title: "Independent Doctoral Investigation",
        topics: [
          "Execution of approved doctoral research",
          "Advanced experimental or clinical investigation",
          "Research documentation and data management",
          "Adaptation to emerging research findings"
        ]
      },
      {
        title: "Analysis and Interpretation",
        topics: [
          "Advanced quantitative and qualitative analysis",
          "Interpretation of complex research findings",
          "Integration with existing scientific knowledge",
          "Evaluation of limitations and alternative explanations"
        ]
      },
      {
        title: "Original Scholarly Contribution",
        topics: [
          "Development of novel scientific knowledge",
          "Preparation of research manuscripts",
          "Publication and scholarly dissemination",
          "Assessment of research impact"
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
      "Relevant doctoral research publications",
      "University doctoral research and thesis guidelines"
    ]
  ),
];

export default biomedicalCourses;