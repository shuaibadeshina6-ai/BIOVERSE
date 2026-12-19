import createLesson from "../../lessonStructure.js";

// MIC202 — Microbial Cell Biology and Ultrastructure
// Ten curriculum-aligned, prewritten lessons for the BIOVERSE Learning Centre.
export const mic202Lessons01to10 = [
  createLesson({
    id: "mic202-01",
    courseCode: "MIC202",
    courseTitle: "Microbial Cell Biology and Ultrastructure",
    discipline: "Microbiology",
    title: "General Structure of a Prokaryotic Cell",
    academicLevel: "200L",
    duration: "55 minutes",
    learningObjectives: [
      "Define and explain general structure of a prokaryotic cell using accurate microbiological terminology.",
      "Describe the principal structural components and their organisation.",
      "Explain the mechanisms by which the structures perform their functions.",
      "Relate the topic to microbial physiology, laboratory practice and applied microbiology.",
      "Interpret relevant examples and distinguish established facts from common misconceptions."
    ],
    keyConcepts: ["Cell architecture","Structure-function relationship","Membrane","Cytoplasm","Cell envelope","Microbial adaptation"],
    detailedExplanation: "Prokaryotic cells are cellular organisms whose DNA is not enclosed within a membrane-bound nucleus. Bacteria and Archaea are prokaryotes, but they are evolutionarily distinct domains with important differences in membrane chemistry, cell walls and information-processing machinery. A typical bacterial cell contains a cytoplasmic membrane, cytosol, chromosome concentrated in a nucleoid region, 70S ribosomes and, in many species, a peptidoglycan wall. Plasmids, storage inclusions, capsules, pili and flagella occur in particular organisms rather than universally. This topic should be understood comparatively: microbial structures are not identical across all taxa, and a feature observed in one model organism should not automatically be generalised to every bacterium or archaeon. Structural interpretation is strongest when microscopy, biochemical evidence and molecular information are considered together.",
    scientificMechanisms: [
      "The cytoplasmic membrane forms a selectively permeable boundary and supports transport and energy conservation. The nucleoid is a dynamic DNA-protein region, not a membrane-bound organelle. Transcription and translation can be coupled because there is no nuclear envelope separating them. Ribosomes translate messenger RNA into polypeptides; enzymes in the cytosol catalyse central metabolic reactions. Cell structures vary with species and environmental conditions.",
      "Structure and function are linked through molecular composition, spatial organisation and interactions with the surrounding environment. Changes in environmental conditions can alter gene expression, membrane composition and the abundance or activity of structural proteins.",
      "A sound mechanistic explanation identifies the relevant components, describes their interactions in sequence, and explains the resulting cellular outcome rather than merely naming the structure."
    ],
    equationsAndFormulas: [
      { name: "Relevant quantitative relationship", expression: "Bacterial cells are commonly described as having 70S ribosomes composed of 50S and 30S subunits. The S value is a sedimentation coefficient and is not an arithmetic sum of molecular masses.", meaning: "Use the relationship only under its stated assumptions; explain the biological meaning of each term and include units where applicable." },
      { name: "Metric conversion", expression: "1 µm = 10⁻⁶ m; 1 nm = 10⁻⁹ m", meaning: "Micrometres and nanometres are common units for microbial cells and ultrastructural features." }
    ],
    scientificExamples: [
      "Escherichia coli provides a well-studied model of a rod-shaped bacterium with a circular chromosome, plasma membrane, peptidoglycan wall and outer membrane. Mycoplasma species lack a conventional peptidoglycan wall, demonstrating that not every bacterium has the same envelope.",
      "Comparative analysis of representative bacteria and archaea shows that apparently similar cellular functions may be achieved using different molecular structures."
    ],
    realWorldApplications: [
      "Understanding cell organisation informs antimicrobial drug design, microscopy, genetic engineering and interpretation of microbial physiology.",
      "In laboratory investigations, combine appropriate microscopy or staining with culture characteristics and confirmatory biochemical or molecular tests. Record controls, method limitations and observations clearly."
    ],
    diagramsAndIllustrations: [
      { type: "labelled", title: "General Structure of a Prokaryotic Cell — structural overview", parts: ["External environment","Cell envelope or boundary","Cytoplasmic membrane","Cytoplasm","Genetic material and ribosomes","Specialised structures where present"] },
      { type: "flowchart", title: "General Structure of a Prokaryotic Cell — analytical approach", steps: ["Identify the organism and growth conditions","Observe or measure the relevant cellular feature","Relate the observation to molecular composition","Explain the mechanism and cellular function","Compare with alternative microbial groups","State limitations and biological significance"] }
    ],
    commonMisconceptions: [
      "All bacteria possess every structure shown in a typical textbook diagram; in reality, many structures are optional or restricted to particular groups.",
      "A single staining or microscopic observation is enough to identify every microorganism; reliable identification generally requires multiple independent lines of evidence.",
      "Similar appearance always means close evolutionary relationship; morphology can be convergent and must be interpreted with molecular and other data."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define general structure of a prokaryotic cell and state two reasons it is important in microbial cell biology.", answer: "Prokaryotic cells are cellular organisms whose DNA is not enclosed within a membrane-bound nucleus. Bacteria and Archaea are prokaryotes, but they are evolutionarily distinct domains with important differences in membrane chemistry, cell walls and information-processing machinery. A typical bacterial cell contains a cytoplasmic membrane, cytosol, c" },
      { type: "explanation", question: "Explain the mechanism described in this lesson in a logical sequence.", answer: "The cytoplasmic membrane forms a selectively permeable boundary and supports transport and energy conservation. The nucleoid is a dynamic DNA-protein region, not a membrane-bound organelle. Transcription and translation can be coupled because there is no nuclear envelope separating them. Ribosomes translate messenger RNA into polypeptides; enzymes in the cytosol catalyse central metabolic reactions. Cell structures vary with species and environmental conditions." },
      { type: "application", question: "Give one microbial example and explain an applied or laboratory significance.", answer: "Escherichia coli provides a well-studied model of a rod-shaped bacterium with a circular chromosome, plasma membrane, peptidoglycan wall and outer membrane. Mycoplasma species lack a conventional peptidoglycan wall, demonstrating that not every bacterium has the same envelope. Understanding cell organisation informs antimicrobial drug design, microscopy, genetic engineering and interpretation of microbial physiology." },
      { type: "critical_thinking", question: "Why should a single structural observation not be treated as definitive identification?", answer: "Microbial features vary with species, growth conditions and physiological state. Similar structures can occur in unrelated organisms, while related organisms may differ. Confirmatory evidence from independent methods is therefore required." }
    ],
    lessonSummary: "General Structure of a Prokaryotic Cell is a core part of understanding microbial cell organisation. Its importance lies in the relationship between molecular composition, cellular architecture and biological function. Interpret examples in their taxonomic and environmental context, use quantitative relationships carefully, and support laboratory conclusions with complementary evidence.",
    references: ["Madigan et al., Brock Biology of Microorganisms, 16th ed.","Willey, Sherwood & Woolverton, Prescott's Microbiology, 11th ed.","Beveridge, T.J. (1999). Structures of Gram-negative cell walls and their derived membrane vesicles. Journal of Bacteriology."]
  }),
  createLesson({
    id: "mic202-02",
    courseCode: "MIC202",
    courseTitle: "Microbial Cell Biology and Ultrastructure",
    discipline: "Microbiology",
    title: "Bacterial Cell Shapes and Arrangements",
    academicLevel: "200L",
    duration: "55 minutes",
    learningObjectives: [
      "Define and explain bacterial cell shapes and arrangements using accurate microbiological terminology.",
      "Describe the principal structural components and their organisation.",
      "Explain the mechanisms by which the structures perform their functions.",
      "Relate the topic to microbial physiology, laboratory practice and applied microbiology.",
      "Interpret relevant examples and distinguish established facts from common misconceptions."
    ],
    keyConcepts: ["Cell architecture","Structure-function relationship","Membrane","Cytoplasm","Cell envelope","Microbial adaptation"],
    detailedExplanation: "Bacterial morphology describes cell shape, size and the spatial arrangements produced by cell division and daughter-cell separation. Common forms include cocci (spherical), bacilli (rod-shaped), coccobacilli (short rods), vibrios (curved rods), spirilla (rigid spirals) and spirochetes (flexible helices). These categories are useful descriptions, not complete taxonomic identities. Cell shape is influenced by cytoskeletal proteins, peptidoglycan synthesis and growth conditions. This topic should be understood comparatively: microbial structures are not identical across all taxa, and a feature observed in one model organism should not automatically be generalised to every bacterium or archaeon. Structural interpretation is strongest when microscopy, biochemical evidence and molecular information are considered together.",
    scientificMechanisms: [
      "Division in one plane may produce pairs or chains when daughter cells remain attached. Division in multiple planes can produce clusters, packets or cubical groups. Cocci may occur as diplococci, streptococci, staphylococci, tetrads or sarcinae. Rods may occur singly, in pairs, chains or palisades. Arrangement therefore reflects division orientation and separation, not simply random grouping.",
      "Structure and function are linked through molecular composition, spatial organisation and interactions with the surrounding environment. Changes in environmental conditions can alter gene expression, membrane composition and the abundance or activity of structural proteins.",
      "A sound mechanistic explanation identifies the relevant components, describes their interactions in sequence, and explains the resulting cellular outcome rather than merely naming the structure."
    ],
    equationsAndFormulas: [
      { name: "Relevant quantitative relationship", expression: "Cell dimensions are usually expressed in micrometres (µm); 1 µm = 10⁻⁶ m. Morphology is assessed using calibrated microscopy and should be interpreted with staining and culture information.", meaning: "Use the relationship only under its stated assumptions; explain the biological meaning of each term and include units where applicable." },
      { name: "Metric conversion", expression: "1 µm = 10⁻⁶ m; 1 nm = 10⁻⁹ m", meaning: "Micrometres and nanometres are common units for microbial cells and ultrastructural features." }
    ],
    scientificExamples: [
      "Staphylococcus aureus commonly appears as Gram-positive cocci in irregular clusters, whereas Streptococcus species often form chains or pairs. Bacillus species are typically rod-shaped, although morphology can vary with growth stage.",
      "Comparative analysis of representative bacteria and archaea shows that apparently similar cellular functions may be achieved using different molecular structures."
    ],
    realWorldApplications: [
      "Morphology supports preliminary identification, quality control in clinical laboratories, food microbiology and environmental surveys, but should be combined with biochemical or molecular evidence.",
      "In laboratory investigations, combine appropriate microscopy or staining with culture characteristics and confirmatory biochemical or molecular tests. Record controls, method limitations and observations clearly."
    ],
    diagramsAndIllustrations: [
      { type: "labelled", title: "Bacterial Cell Shapes and Arrangements — structural overview", parts: ["External environment","Cell envelope or boundary","Cytoplasmic membrane","Cytoplasm","Genetic material and ribosomes","Specialised structures where present"] },
      { type: "flowchart", title: "Bacterial Cell Shapes and Arrangements — analytical approach", steps: ["Identify the organism and growth conditions","Observe or measure the relevant cellular feature","Relate the observation to molecular composition","Explain the mechanism and cellular function","Compare with alternative microbial groups","State limitations and biological significance"] }
    ],
    commonMisconceptions: [
      "All bacteria possess every structure shown in a typical textbook diagram; in reality, many structures are optional or restricted to particular groups.",
      "A single staining or microscopic observation is enough to identify every microorganism; reliable identification generally requires multiple independent lines of evidence.",
      "Similar appearance always means close evolutionary relationship; morphology can be convergent and must be interpreted with molecular and other data."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define bacterial cell shapes and arrangements and state two reasons it is important in microbial cell biology.", answer: "Bacterial morphology describes cell shape, size and the spatial arrangements produced by cell division and daughter-cell separation. Common forms include cocci (spherical), bacilli (rod-shaped), coccobacilli (short rods), vibrios (curved rods), spirilla (rigid spirals) and spirochetes (flexible helices). These categories are useful descriptions, no" },
      { type: "explanation", question: "Explain the mechanism described in this lesson in a logical sequence.", answer: "Division in one plane may produce pairs or chains when daughter cells remain attached. Division in multiple planes can produce clusters, packets or cubical groups. Cocci may occur as diplococci, streptococci, staphylococci, tetrads or sarcinae. Rods may occur singly, in pairs, chains or palisades. Arrangement therefore reflects division orientation and separation, not simply random grouping." },
      { type: "application", question: "Give one microbial example and explain an applied or laboratory significance.", answer: "Staphylococcus aureus commonly appears as Gram-positive cocci in irregular clusters, whereas Streptococcus species often form chains or pairs. Bacillus species are typically rod-shaped, although morphology can vary with growth stage. Morphology supports preliminary identification, quality control in clinical laboratories, food microbiology and environmental surveys, but should be combined with biochemical or molecular evidence." },
      { type: "critical_thinking", question: "Why should a single structural observation not be treated as definitive identification?", answer: "Microbial features vary with species, growth conditions and physiological state. Similar structures can occur in unrelated organisms, while related organisms may differ. Confirmatory evidence from independent methods is therefore required." }
    ],
    lessonSummary: "Bacterial Cell Shapes and Arrangements is a core part of understanding microbial cell organisation. Its importance lies in the relationship between molecular composition, cellular architecture and biological function. Interpret examples in their taxonomic and environmental context, use quantitative relationships carefully, and support laboratory conclusions with complementary evidence.",
    references: ["Madigan et al., Brock Biology of Microorganisms, 16th ed.","Willey, Sherwood & Woolverton, Prescott's Microbiology, 11th ed.","Beveridge, T.J. (1999). Structures of Gram-negative cell walls and their derived membrane vesicles. Journal of Bacteriology."]
  }),
  createLesson({
    id: "mic202-03",
    courseCode: "MIC202",
    courseTitle: "Microbial Cell Biology and Ultrastructure",
    discipline: "Microbiology",
    title: "Cytoplasm, Nucleoid and Ribosomes",
    academicLevel: "200L",
    duration: "55 minutes",
    learningObjectives: [
      "Define and explain cytoplasm, nucleoid and ribosomes using accurate microbiological terminology.",
      "Describe the principal structural components and their organisation.",
      "Explain the mechanisms by which the structures perform their functions.",
      "Relate the topic to microbial physiology, laboratory practice and applied microbiology.",
      "Interpret relevant examples and distinguish established facts from common misconceptions."
    ],
    keyConcepts: ["Cell architecture","Structure-function relationship","Membrane","Cytoplasm","Cell envelope","Microbial adaptation"],
    detailedExplanation: "The cytoplasm is the aqueous, crowded interior of a cell containing metabolites, ions, enzymes, ribosomes and macromolecular assemblies. The bacterial chromosome occupies a nucleoid region rather than a membrane-bound nucleus. Many bacteria also contain plasmids, smaller independently replicating DNA molecules that may carry accessory traits. Ribosomes translate mRNA and are essential for protein synthesis. This topic should be understood comparatively: microbial structures are not identical across all taxa, and a feature observed in one model organism should not automatically be generalised to every bacterium or archaeon. Structural interpretation is strongest when microscopy, biochemical evidence and molecular information are considered together.",
    scientificMechanisms: [
      "DNA-binding proteins and supercoiling compact the chromosome while allowing replication, transcription and repair. The nucleoid changes organisation during growth and cell division. Bacterial ribosomes contain 30S and 50S subunits that assemble into a 70S particle during translation. Initiation, elongation and termination coordinate mRNA decoding, peptide-bond formation and release of the completed polypeptide.",
      "Structure and function are linked through molecular composition, spatial organisation and interactions with the surrounding environment. Changes in environmental conditions can alter gene expression, membrane composition and the abundance or activity of structural proteins.",
      "A sound mechanistic explanation identifies the relevant components, describes their interactions in sequence, and explains the resulting cellular outcome rather than merely naming the structure."
    ],
    equationsAndFormulas: [
      { name: "Relevant quantitative relationship", expression: "70S = 30S + 50S is not a valid arithmetic relationship: Svedberg units depend on particle shape, density and friction as well as mass.", meaning: "Use the relationship only under its stated assumptions; explain the biological meaning of each term and include units where applicable." },
      { name: "Metric conversion", expression: "1 µm = 10⁻⁶ m; 1 nm = 10⁻⁹ m", meaning: "Micrometres and nanometres are common units for microbial cells and ultrastructural features." }
    ],
    scientificExamples: [
      "In E. coli, the chromosome is highly folded and associated with nucleoid-associated proteins. Plasmids can encode antibiotic-resistance determinants or specialised metabolic functions, depending on the plasmid.",
      "Comparative analysis of representative bacteria and archaea shows that apparently similar cellular functions may be achieved using different molecular structures."
    ],
    realWorldApplications: [
      "These structures are targets for antibiotics, genetic analysis and biotechnology. Understanding plasmids is particularly important when investigating horizontal gene transfer.",
      "In laboratory investigations, combine appropriate microscopy or staining with culture characteristics and confirmatory biochemical or molecular tests. Record controls, method limitations and observations clearly."
    ],
    diagramsAndIllustrations: [
      { type: "labelled", title: "Cytoplasm, Nucleoid and Ribosomes — structural overview", parts: ["External environment","Cell envelope or boundary","Cytoplasmic membrane","Cytoplasm","Genetic material and ribosomes","Specialised structures where present"] },
      { type: "flowchart", title: "Cytoplasm, Nucleoid and Ribosomes — analytical approach", steps: ["Identify the organism and growth conditions","Observe or measure the relevant cellular feature","Relate the observation to molecular composition","Explain the mechanism and cellular function","Compare with alternative microbial groups","State limitations and biological significance"] }
    ],
    commonMisconceptions: [
      "All bacteria possess every structure shown in a typical textbook diagram; in reality, many structures are optional or restricted to particular groups.",
      "A single staining or microscopic observation is enough to identify every microorganism; reliable identification generally requires multiple independent lines of evidence.",
      "Similar appearance always means close evolutionary relationship; morphology can be convergent and must be interpreted with molecular and other data."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define cytoplasm, nucleoid and ribosomes and state two reasons it is important in microbial cell biology.", answer: "The cytoplasm is the aqueous, crowded interior of a cell containing metabolites, ions, enzymes, ribosomes and macromolecular assemblies. The bacterial chromosome occupies a nucleoid region rather than a membrane-bound nucleus. Many bacteria also contain plasmids, smaller independently replicating DNA molecules that may carry accessory traits. Ribos" },
      { type: "explanation", question: "Explain the mechanism described in this lesson in a logical sequence.", answer: "DNA-binding proteins and supercoiling compact the chromosome while allowing replication, transcription and repair. The nucleoid changes organisation during growth and cell division. Bacterial ribosomes contain 30S and 50S subunits that assemble into a 70S particle during translation. Initiation, elongation and termination coordinate mRNA decoding, peptide-bond formation and release of the completed polypeptide." },
      { type: "application", question: "Give one microbial example and explain an applied or laboratory significance.", answer: "In E. coli, the chromosome is highly folded and associated with nucleoid-associated proteins. Plasmids can encode antibiotic-resistance determinants or specialised metabolic functions, depending on the plasmid. These structures are targets for antibiotics, genetic analysis and biotechnology. Understanding plasmids is particularly important when investigating horizontal gene transfer." },
      { type: "critical_thinking", question: "Why should a single structural observation not be treated as definitive identification?", answer: "Microbial features vary with species, growth conditions and physiological state. Similar structures can occur in unrelated organisms, while related organisms may differ. Confirmatory evidence from independent methods is therefore required." }
    ],
    lessonSummary: "Cytoplasm, Nucleoid and Ribosomes is a core part of understanding microbial cell organisation. Its importance lies in the relationship between molecular composition, cellular architecture and biological function. Interpret examples in their taxonomic and environmental context, use quantitative relationships carefully, and support laboratory conclusions with complementary evidence.",
    references: ["Madigan et al., Brock Biology of Microorganisms, 16th ed.","Willey, Sherwood & Woolverton, Prescott's Microbiology, 11th ed.","Beveridge, T.J. (1999). Structures of Gram-negative cell walls and their derived membrane vesicles. Journal of Bacteriology."]
  }),
  createLesson({
    id: "mic202-04",
    courseCode: "MIC202",
    courseTitle: "Microbial Cell Biology and Ultrastructure",
    discipline: "Microbiology",
    title: "Bacterial Cell Wall",
    academicLevel: "200L",
    duration: "55 minutes",
    learningObjectives: [
      "Define and explain bacterial cell wall using accurate microbiological terminology.",
      "Describe the principal structural components and their organisation.",
      "Explain the mechanisms by which the structures perform their functions.",
      "Relate the topic to microbial physiology, laboratory practice and applied microbiology.",
      "Interpret relevant examples and distinguish established facts from common misconceptions."
    ],
    keyConcepts: ["Cell architecture","Structure-function relationship","Membrane","Cytoplasm","Cell envelope","Microbial adaptation"],
    detailedExplanation: "The bacterial cell wall is a mechanically strong layer outside the cytoplasmic membrane. In most bacteria, its principal structural polymer is peptidoglycan, a mesh-like macromolecule made from alternating N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM) residues joined by peptide cross-links. This network helps maintain shape and prevents osmotic lysis when water enters the cell. This topic should be understood comparatively: microbial structures are not identical across all taxa, and a feature observed in one model organism should not automatically be generalised to every bacterium or archaeon. Structural interpretation is strongest when microscopy, biochemical evidence and molecular information are considered together.",
    scientificMechanisms: [
      "Peptidoglycan assembly involves synthesis of precursor units, transport across the membrane and polymerisation by transglycosylation and transpeptidation reactions. Penicillin-binding proteins catalyse important late steps. Lysozyme cleaves the glycan backbone, while beta-lactam antibiotics inhibit susceptible penicillin-binding proteins and weaken wall construction. Some bacteria modify their wall or use alternative protective strategies.",
      "Structure and function are linked through molecular composition, spatial organisation and interactions with the surrounding environment. Changes in environmental conditions can alter gene expression, membrane composition and the abundance or activity of structural proteins.",
      "A sound mechanistic explanation identifies the relevant components, describes their interactions in sequence, and explains the resulting cellular outcome rather than merely naming the structure."
    ],
    equationsAndFormulas: [
      { name: "Relevant quantitative relationship", expression: "Osmotic pressure depends on solute concentration differences across a selectively permeable membrane. Water movement can cause swelling and lysis if the wall cannot resist the resulting mechanical stress.", meaning: "Use the relationship only under its stated assumptions; explain the biological meaning of each term and include units where applicable." },
      { name: "Metric conversion", expression: "1 µm = 10⁻⁶ m; 1 nm = 10⁻⁹ m", meaning: "Micrometres and nanometres are common units for microbial cells and ultrastructural features." }
    ],
    scientificExamples: [
      "The thick peptidoglycan layer of many Gram-positive bacteria is a major structural feature. Mycoplasma lack a conventional peptidoglycan wall, while acid-fast bacteria possess a complex envelope containing mycolic acids in addition to peptidoglycan-associated structures.",
      "Comparative analysis of representative bacteria and archaea shows that apparently similar cellular functions may be achieved using different molecular structures."
    ],
    realWorldApplications: [
      "Cell-wall composition underlies Gram staining, susceptibility to several antibiotic classes, lysozyme activity and the design of selective antimicrobial agents.",
      "In laboratory investigations, combine appropriate microscopy or staining with culture characteristics and confirmatory biochemical or molecular tests. Record controls, method limitations and observations clearly."
    ],
    diagramsAndIllustrations: [
      { type: "labelled", title: "Bacterial Cell Wall — structural overview", parts: ["External environment","Cell envelope or boundary","Cytoplasmic membrane","Cytoplasm","Genetic material and ribosomes","Specialised structures where present"] },
      { type: "flowchart", title: "Bacterial Cell Wall — analytical approach", steps: ["Identify the organism and growth conditions","Observe or measure the relevant cellular feature","Relate the observation to molecular composition","Explain the mechanism and cellular function","Compare with alternative microbial groups","State limitations and biological significance"] }
    ],
    commonMisconceptions: [
      "All bacteria possess every structure shown in a typical textbook diagram; in reality, many structures are optional or restricted to particular groups.",
      "A single staining or microscopic observation is enough to identify every microorganism; reliable identification generally requires multiple independent lines of evidence.",
      "Similar appearance always means close evolutionary relationship; morphology can be convergent and must be interpreted with molecular and other data."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define bacterial cell wall and state two reasons it is important in microbial cell biology.", answer: "The bacterial cell wall is a mechanically strong layer outside the cytoplasmic membrane. In most bacteria, its principal structural polymer is peptidoglycan, a mesh-like macromolecule made from alternating N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM) residues joined by peptide cross-links. This network helps maintain shape and prevents " },
      { type: "explanation", question: "Explain the mechanism described in this lesson in a logical sequence.", answer: "Peptidoglycan assembly involves synthesis of precursor units, transport across the membrane and polymerisation by transglycosylation and transpeptidation reactions. Penicillin-binding proteins catalyse important late steps. Lysozyme cleaves the glycan backbone, while beta-lactam antibiotics inhibit susceptible penicillin-binding proteins and weaken wall construction. Some bacteria modify their wall or use alternative protective strategies." },
      { type: "application", question: "Give one microbial example and explain an applied or laboratory significance.", answer: "The thick peptidoglycan layer of many Gram-positive bacteria is a major structural feature. Mycoplasma lack a conventional peptidoglycan wall, while acid-fast bacteria possess a complex envelope containing mycolic acids in addition to peptidoglycan-associated structures. Cell-wall composition underlies Gram staining, susceptibility to several antibiotic classes, lysozyme activity and the design of selective antimicrobial agents." },
      { type: "critical_thinking", question: "Why should a single structural observation not be treated as definitive identification?", answer: "Microbial features vary with species, growth conditions and physiological state. Similar structures can occur in unrelated organisms, while related organisms may differ. Confirmatory evidence from independent methods is therefore required." }
    ],
    lessonSummary: "Bacterial Cell Wall is a core part of understanding microbial cell organisation. Its importance lies in the relationship between molecular composition, cellular architecture and biological function. Interpret examples in their taxonomic and environmental context, use quantitative relationships carefully, and support laboratory conclusions with complementary evidence.",
    references: ["Madigan et al., Brock Biology of Microorganisms, 16th ed.","Willey, Sherwood & Woolverton, Prescott's Microbiology, 11th ed.","Beveridge, T.J. (1999). Structures of Gram-negative cell walls and their derived membrane vesicles. Journal of Bacteriology."]
  }),
  createLesson({
    id: "mic202-05",
    courseCode: "MIC202",
    courseTitle: "Microbial Cell Biology and Ultrastructure",
    discipline: "Microbiology",
    title: "Gram-Positive and Gram-Negative Envelopes",
    academicLevel: "200L",
    duration: "55 minutes",
    learningObjectives: [
      "Define and explain gram-positive and gram-negative envelopes using accurate microbiological terminology.",
      "Describe the principal structural components and their organisation.",
      "Explain the mechanisms by which the structures perform their functions.",
      "Relate the topic to microbial physiology, laboratory practice and applied microbiology.",
      "Interpret relevant examples and distinguish established facts from common misconceptions."
    ],
    keyConcepts: ["Gram-positive envelope","Gram-negative envelope","Peptidoglycan","Teichoic acids","Lipopolysaccharide","Periplasm","Differential staining"],
    detailedExplanation: "Gram-positive and Gram-negative bacteria differ in envelope architecture and their response to the Gram stain. Gram-positive cells generally have a thick, multilayered peptidoglycan wall containing teichoic and lipoteichoic acids. Gram-negative cells have a thinner peptidoglycan layer located in the periplasm and an additional outer membrane. The outer membrane contains lipopolysaccharide (LPS), phospholipids and proteins such as porins. This topic should be understood comparatively: microbial structures are not identical across all taxa, and a feature observed in one model organism should not automatically be generalised to every bacterium or archaeon. Structural interpretation is strongest when microscopy, biochemical evidence and molecular information are considered together.",
    scientificMechanisms: [
      "During Gram staining, crystal violet and iodine form a dye complex. Alcohol or acetone decolourisation removes the complex more readily from many Gram-negative envelopes, while the thick peptidoglycan of Gram-positive cells retains it. A counterstain such as safranin makes decolourised cells appear pink or red. Culture age, excessive decolourisation, cell damage and technique can affect results. LPS includes lipid A, a core oligosaccharide and an O-antigen in many species.",
      "Structure and function are linked through molecular composition, spatial organisation and interactions with the surrounding environment. Changes in environmental conditions can alter gene expression, membrane composition and the abundance or activity of structural proteins.",
      "A sound mechanistic explanation identifies the relevant components, describes their interactions in sequence, and explains the resulting cellular outcome rather than merely naming the structure."
    ],
    equationsAndFormulas: [
      { name: "Relevant quantitative relationship", expression: "The Gram reaction is a differential staining outcome, not a direct measurement of pathogenicity or evolutionary relatedness.", meaning: "Use the relationship only under its stated assumptions; explain the biological meaning of each term and include units where applicable." },
      { name: "Metric conversion", expression: "1 µm = 10⁻⁶ m; 1 nm = 10⁻⁹ m", meaning: "Micrometres and nanometres are common units for microbial cells and ultrastructural features." }
    ],
    scientificExamples: [
      "Staphylococcus aureus is typically Gram-positive; Escherichia coli is typically Gram-negative. Some organisms, including Mycobacterium, are not reliably classified by routine Gram staining and require acid-fast methods.",
      "Comparative analysis of representative bacteria and archaea shows that apparently similar cellular functions may be achieved using different molecular structures."
    ],
    realWorldApplications: [
      "Envelope differences influence permeability, host interactions, disinfectant susceptibility and antibiotic access. The Gram stain remains a rapid preliminary laboratory tool, not a definitive species identification.",
      "In laboratory investigations, combine appropriate microscopy or staining with culture characteristics and confirmatory biochemical or molecular tests. Record controls, method limitations and observations clearly."
    ],
    diagramsAndIllustrations: [
      { type: "labelled", title: "Gram-Positive and Gram-Negative Envelopes — structural overview", parts: ["External environment","Cell envelope or boundary","Cytoplasmic membrane","Cytoplasm","Genetic material and ribosomes","Specialised structures where present"] },
      { type: "flowchart", title: "Gram-Positive and Gram-Negative Envelopes — analytical approach", steps: ["Identify the organism and growth conditions","Observe or measure the relevant cellular feature","Relate the observation to molecular composition","Explain the mechanism and cellular function","Compare with alternative microbial groups","State limitations and biological significance"] }
    ],
    commonMisconceptions: [
      "All bacteria possess every structure shown in a typical textbook diagram; in reality, many structures are optional or restricted to particular groups.",
      "A single staining or microscopic observation is enough to identify every microorganism; reliable identification generally requires multiple independent lines of evidence.",
      "Similar appearance always means close evolutionary relationship; morphology can be convergent and must be interpreted with molecular and other data."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define gram-positive and gram-negative envelopes and state two reasons it is important in microbial cell biology.", answer: "Gram-positive and Gram-negative bacteria differ in envelope architecture and their response to the Gram stain. Gram-positive cells generally have a thick, multilayered peptidoglycan wall containing teichoic and lipoteichoic acids. Gram-negative cells have a thinner peptidoglycan layer located in the periplasm and an additional outer membrane. The o" },
      { type: "explanation", question: "Explain the mechanism described in this lesson in a logical sequence.", answer: "During Gram staining, crystal violet and iodine form a dye complex. Alcohol or acetone decolourisation removes the complex more readily from many Gram-negative envelopes, while the thick peptidoglycan of Gram-positive cells retains it. A counterstain such as safranin makes decolourised cells appear pink or red. Culture age, excessive decolourisation, cell damage and technique can affect results. LPS includes lipid A, a core oligosaccharide and an O-antigen in many species." },
      { type: "application", question: "Give one microbial example and explain an applied or laboratory significance.", answer: "Staphylococcus aureus is typically Gram-positive; Escherichia coli is typically Gram-negative. Some organisms, including Mycobacterium, are not reliably classified by routine Gram staining and require acid-fast methods. Envelope differences influence permeability, host interactions, disinfectant susceptibility and antibiotic access. The Gram stain remains a rapid preliminary laboratory tool, not a definitive species identification." },
      { type: "critical_thinking", question: "Why should a single structural observation not be treated as definitive identification?", answer: "Microbial features vary with species, growth conditions and physiological state. Similar structures can occur in unrelated organisms, while related organisms may differ. Confirmatory evidence from independent methods is therefore required." }
    ],
    lessonSummary: "Gram-Positive and Gram-Negative Envelopes is a core part of understanding microbial cell organisation. Its importance lies in the relationship between molecular composition, cellular architecture and biological function. Interpret examples in their taxonomic and environmental context, use quantitative relationships carefully, and support laboratory conclusions with complementary evidence.",
    references: ["Madigan et al., Brock Biology of Microorganisms, 16th ed.","Willey, Sherwood & Woolverton, Prescott's Microbiology, 11th ed.","Beveridge, T.J. (1999). Structures of Gram-negative cell walls and their derived membrane vesicles. Journal of Bacteriology."]
  }),
  createLesson({
    id: "mic202-06",
    courseCode: "MIC202",
    courseTitle: "Microbial Cell Biology and Ultrastructure",
    discipline: "Microbiology",
    title: "Capsules, Slime Layers and Biofilms",
    academicLevel: "200L",
    duration: "55 minutes",
    learningObjectives: [
      "Define and explain capsules, slime layers and biofilms using accurate microbiological terminology.",
      "Describe the principal structural components and their organisation.",
      "Explain the mechanisms by which the structures perform their functions.",
      "Relate the topic to microbial physiology, laboratory practice and applied microbiology.",
      "Interpret relevant examples and distinguish established facts from common misconceptions."
    ],
    keyConcepts: ["Cell architecture","Structure-function relationship","Membrane","Cytoplasm","Cell envelope","Microbial adaptation"],
    detailedExplanation: "Some microorganisms produce extracellular polymeric material outside the cell envelope. A well-organised, firmly associated layer is commonly called a capsule; a diffuse, loosely associated layer is often called a slime layer. These structures may contain polysaccharides, proteins or other polymers. A biofilm is a surface-associated or interface-associated microbial community embedded in a self-produced matrix, often containing multiple species. This topic should be understood comparatively: microbial structures are not identical across all taxa, and a feature observed in one model organism should not automatically be generalised to every bacterium or archaeon. Structural interpretation is strongest when microscopy, biochemical evidence and molecular information are considered together.",
    scientificMechanisms: [
      "Extracellular matrix components promote attachment, retain water and nutrients, and influence diffusion. Biofilm development often involves initial reversible attachment, stronger adhesion, microcolony formation, maturation and dispersal. Cell-to-cell signalling can coordinate group behaviours in some species. Biofilm cells may show altered gene expression and increased tolerance to antimicrobial stress; this is not necessarily the same as inherited genetic resistance.",
      "Structure and function are linked through molecular composition, spatial organisation and interactions with the surrounding environment. Changes in environmental conditions can alter gene expression, membrane composition and the abundance or activity of structural proteins.",
      "A sound mechanistic explanation identifies the relevant components, describes their interactions in sequence, and explains the resulting cellular outcome rather than merely naming the structure."
    ],
    equationsAndFormulas: [
      { name: "Relevant quantitative relationship", expression: "Biofilm tolerance can arise from matrix effects, slow-growing subpopulations, physiological heterogeneity and stress responses. These mechanisms differ from a heritable increase in minimum inhibitory concentration caused by resistance mutations or genes.", meaning: "Use the relationship only under its stated assumptions; explain the biological meaning of each term and include units where applicable." },
      { name: "Metric conversion", expression: "1 µm = 10⁻⁶ m; 1 nm = 10⁻⁹ m", meaning: "Micrometres and nanometres are common units for microbial cells and ultrastructural features." }
    ],
    scientificExamples: [
      "Dental plaque is a multispecies biofilm. Pseudomonas aeruginosa can form biofilms in chronic infections and on medical devices. Industrial biofilms may either support useful treatment processes or cause fouling and corrosion.",
      "Comparative analysis of representative bacteria and archaea shows that apparently similar cellular functions may be achieved using different molecular structures."
    ],
    realWorldApplications: [
      "The concepts are central to infection control, medical-device safety, water treatment, food processing and industrial hygiene.",
      "In laboratory investigations, combine appropriate microscopy or staining with culture characteristics and confirmatory biochemical or molecular tests. Record controls, method limitations and observations clearly."
    ],
    diagramsAndIllustrations: [
      { type: "labelled", title: "Capsules, Slime Layers and Biofilms — structural overview", parts: ["External environment","Cell envelope or boundary","Cytoplasmic membrane","Cytoplasm","Genetic material and ribosomes","Specialised structures where present"] },
      { type: "flowchart", title: "Capsules, Slime Layers and Biofilms — analytical approach", steps: ["Identify the organism and growth conditions","Observe or measure the relevant cellular feature","Relate the observation to molecular composition","Explain the mechanism and cellular function","Compare with alternative microbial groups","State limitations and biological significance"] }
    ],
    commonMisconceptions: [
      "All bacteria possess every structure shown in a typical textbook diagram; in reality, many structures are optional or restricted to particular groups.",
      "A single staining or microscopic observation is enough to identify every microorganism; reliable identification generally requires multiple independent lines of evidence.",
      "Similar appearance always means close evolutionary relationship; morphology can be convergent and must be interpreted with molecular and other data."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define capsules, slime layers and biofilms and state two reasons it is important in microbial cell biology.", answer: "Some microorganisms produce extracellular polymeric material outside the cell envelope. A well-organised, firmly associated layer is commonly called a capsule; a diffuse, loosely associated layer is often called a slime layer. These structures may contain polysaccharides, proteins or other polymers. A biofilm is a surface-associated or interface-as" },
      { type: "explanation", question: "Explain the mechanism described in this lesson in a logical sequence.", answer: "Extracellular matrix components promote attachment, retain water and nutrients, and influence diffusion. Biofilm development often involves initial reversible attachment, stronger adhesion, microcolony formation, maturation and dispersal. Cell-to-cell signalling can coordinate group behaviours in some species. Biofilm cells may show altered gene expression and increased tolerance to antimicrobial stress; this is not necessarily the same as inherited genetic resistance." },
      { type: "application", question: "Give one microbial example and explain an applied or laboratory significance.", answer: "Dental plaque is a multispecies biofilm. Pseudomonas aeruginosa can form biofilms in chronic infections and on medical devices. Industrial biofilms may either support useful treatment processes or cause fouling and corrosion. The concepts are central to infection control, medical-device safety, water treatment, food processing and industrial hygiene." },
      { type: "critical_thinking", question: "Why should a single structural observation not be treated as definitive identification?", answer: "Microbial features vary with species, growth conditions and physiological state. Similar structures can occur in unrelated organisms, while related organisms may differ. Confirmatory evidence from independent methods is therefore required." }
    ],
    lessonSummary: "Capsules, Slime Layers and Biofilms is a core part of understanding microbial cell organisation. Its importance lies in the relationship between molecular composition, cellular architecture and biological function. Interpret examples in their taxonomic and environmental context, use quantitative relationships carefully, and support laboratory conclusions with complementary evidence.",
    references: ["Madigan et al., Brock Biology of Microorganisms, 16th ed.","Willey, Sherwood & Woolverton, Prescott's Microbiology, 11th ed.","Beveridge, T.J. (1999). Structures of Gram-negative cell walls and their derived membrane vesicles. Journal of Bacteriology."]
  }),
  createLesson({
    id: "mic202-07",
    courseCode: "MIC202",
    courseTitle: "Microbial Cell Biology and Ultrastructure",
    discipline: "Microbiology",
    title: "Structure of Microbial Membranes",
    academicLevel: "200L",
    duration: "55 minutes",
    learningObjectives: [
      "Define and explain structure of microbial membranes using accurate microbiological terminology.",
      "Describe the principal structural components and their organisation.",
      "Explain the mechanisms by which the structures perform their functions.",
      "Relate the topic to microbial physiology, laboratory practice and applied microbiology.",
      "Interpret relevant examples and distinguish established facts from common misconceptions."
    ],
    keyConcepts: ["Cell architecture","Structure-function relationship","Membrane","Cytoplasm","Cell envelope","Microbial adaptation"],
    detailedExplanation: "The cytoplasmic membrane is a selectively permeable boundary that separates the cytoplasm from the external environment. Bacterial membranes are commonly phospholipid bilayers containing integral and peripheral proteins. Lipid composition influences fluidity and permeability. Archaeal membranes differ: their lipids use ether linkages and isoprenoid chains, and some archaea possess tetraether monolayers that can provide stability under extreme conditions. This topic should be understood comparatively: microbial structures are not identical across all taxa, and a feature observed in one model organism should not automatically be generalised to every bacterium or archaeon. Structural interpretation is strongest when microscopy, biochemical evidence and molecular information are considered together.",
    scientificMechanisms: [
      "The hydrophilic lipid head groups face aqueous environments while hydrophobic tails form the membrane interior. Membrane proteins function as transporters, receptors, enzymes and energy-conserving complexes. In many bacteria, the membrane houses components of the electron transport chain and ATP synthase. Membrane fluidity is influenced by temperature and lipid composition; organisms adjust lipid profiles to maintain suitable membrane function.",
      "Structure and function are linked through molecular composition, spatial organisation and interactions with the surrounding environment. Changes in environmental conditions can alter gene expression, membrane composition and the abundance or activity of structural proteins.",
      "A sound mechanistic explanation identifies the relevant components, describes their interactions in sequence, and explains the resulting cellular outcome rather than merely naming the structure."
    ],
    equationsAndFormulas: [
      { name: "Relevant quantitative relationship", expression: "A concentration gradient describes a difference in solute concentration; an electrochemical gradient combines concentration and electrical potential differences across a membrane.", meaning: "Use the relationship only under its stated assumptions; explain the biological meaning of each term and include units where applicable." },
      { name: "Metric conversion", expression: "1 µm = 10⁻⁶ m; 1 nm = 10⁻⁹ m", meaning: "Micrometres and nanometres are common units for microbial cells and ultrastructural features." }
    ],
    scientificExamples: [
      "Bacterial membranes support respiration and ATP generation. Archaeal ether-linked lipids are chemically distinct from bacterial and eukaryotic ester-linked membrane lipids.",
      "Comparative analysis of representative bacteria and archaea shows that apparently similar cellular functions may be achieved using different molecular structures."
    ],
    realWorldApplications: [
      "Membrane structure is relevant to selective toxicity, antimicrobial development, energy metabolism and microbial adaptation to temperature, salinity and pH.",
      "In laboratory investigations, combine appropriate microscopy or staining with culture characteristics and confirmatory biochemical or molecular tests. Record controls, method limitations and observations clearly."
    ],
    diagramsAndIllustrations: [
      { type: "labelled", title: "Structure of Microbial Membranes — structural overview", parts: ["External environment","Cell envelope or boundary","Cytoplasmic membrane","Cytoplasm","Genetic material and ribosomes","Specialised structures where present"] },
      { type: "flowchart", title: "Structure of Microbial Membranes — analytical approach", steps: ["Identify the organism and growth conditions","Observe or measure the relevant cellular feature","Relate the observation to molecular composition","Explain the mechanism and cellular function","Compare with alternative microbial groups","State limitations and biological significance"] }
    ],
    commonMisconceptions: [
      "All bacteria possess every structure shown in a typical textbook diagram; in reality, many structures are optional or restricted to particular groups.",
      "A single staining or microscopic observation is enough to identify every microorganism; reliable identification generally requires multiple independent lines of evidence.",
      "Similar appearance always means close evolutionary relationship; morphology can be convergent and must be interpreted with molecular and other data."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define structure of microbial membranes and state two reasons it is important in microbial cell biology.", answer: "The cytoplasmic membrane is a selectively permeable boundary that separates the cytoplasm from the external environment. Bacterial membranes are commonly phospholipid bilayers containing integral and peripheral proteins. Lipid composition influences fluidity and permeability. Archaeal membranes differ: their lipids use ether linkages and isoprenoid" },
      { type: "explanation", question: "Explain the mechanism described in this lesson in a logical sequence.", answer: "The hydrophilic lipid head groups face aqueous environments while hydrophobic tails form the membrane interior. Membrane proteins function as transporters, receptors, enzymes and energy-conserving complexes. In many bacteria, the membrane houses components of the electron transport chain and ATP synthase. Membrane fluidity is influenced by temperature and lipid composition; organisms adjust lipid profiles to maintain suitable membrane function." },
      { type: "application", question: "Give one microbial example and explain an applied or laboratory significance.", answer: "Bacterial membranes support respiration and ATP generation. Archaeal ether-linked lipids are chemically distinct from bacterial and eukaryotic ester-linked membrane lipids. Membrane structure is relevant to selective toxicity, antimicrobial development, energy metabolism and microbial adaptation to temperature, salinity and pH." },
      { type: "critical_thinking", question: "Why should a single structural observation not be treated as definitive identification?", answer: "Microbial features vary with species, growth conditions and physiological state. Similar structures can occur in unrelated organisms, while related organisms may differ. Confirmatory evidence from independent methods is therefore required." }
    ],
    lessonSummary: "Structure of Microbial Membranes is a core part of understanding microbial cell organisation. Its importance lies in the relationship between molecular composition, cellular architecture and biological function. Interpret examples in their taxonomic and environmental context, use quantitative relationships carefully, and support laboratory conclusions with complementary evidence.",
    references: ["Madigan et al., Brock Biology of Microorganisms, 16th ed.","Willey, Sherwood & Woolverton, Prescott's Microbiology, 11th ed.","Beveridge, T.J. (1999). Structures of Gram-negative cell walls and their derived membrane vesicles. Journal of Bacteriology."]
  }),
  createLesson({
    id: "mic202-08",
    courseCode: "MIC202",
    courseTitle: "Microbial Cell Biology and Ultrastructure",
    discipline: "Microbiology",
    title: "Passive and Active Transport",
    academicLevel: "200L",
    duration: "55 minutes",
    learningObjectives: [
      "Define and explain passive and active transport using accurate microbiological terminology.",
      "Describe the principal structural components and their organisation.",
      "Explain the mechanisms by which the structures perform their functions.",
      "Relate the topic to microbial physiology, laboratory practice and applied microbiology.",
      "Interpret relevant examples and distinguish established facts from common misconceptions."
    ],
    keyConcepts: ["Simple diffusion","Facilitated diffusion","Primary active transport","Secondary active transport","Symport","Antiport","Electrochemical gradient"],
    detailedExplanation: "Microorganisms must acquire nutrients and ions while controlling internal concentrations. Passive transport moves substances down their concentration or electrochemical gradient without direct metabolic energy input. Simple diffusion occurs through the membrane, while facilitated diffusion uses channels or carriers. Active transport moves substances against a gradient and requires an energy source, commonly ATP hydrolysis or a coupled ion gradient. This topic should be understood comparatively: microbial structures are not identical across all taxa, and a feature observed in one model organism should not automatically be generalised to every bacterium or archaeon. Structural interpretation is strongest when microscopy, biochemical evidence and molecular information are considered together.",
    scientificMechanisms: [
      "In primary active transport, a transporter directly uses an energy source such as ATP. In secondary active transport, movement of one solute down its gradient drives another solute uphill; symport moves substrates in the same direction and antiport moves them in opposite directions. Transport proteins are selective and may be regulated according to nutrient availability and cellular demand.",
      "Structure and function are linked through molecular composition, spatial organisation and interactions with the surrounding environment. Changes in environmental conditions can alter gene expression, membrane composition and the abundance or activity of structural proteins.",
      "A sound mechanistic explanation identifies the relevant components, describes their interactions in sequence, and explains the resulting cellular outcome rather than merely naming the structure."
    ],
    equationsAndFormulas: [
      { name: "Relevant quantitative relationship", expression: "For an uncharged solute, diffusion tends to proceed from higher to lower concentration. For ions, transport depends on both concentration and electrical potential; the electrochemical gradient determines the energetically favoured direction.", meaning: "Use the relationship only under its stated assumptions; explain the biological meaning of each term and include units where applicable." },
      { name: "Metric conversion", expression: "1 µm = 10⁻⁶ m; 1 nm = 10⁻⁹ m", meaning: "Micrometres and nanometres are common units for microbial cells and ultrastructural features." }
    ],
    scientificExamples: [
      "Bacteria use proton-motive force to drive nutrient uptake and flagellar rotation. ATP-binding cassette (ABC) transporters use ATP to move diverse substrates across membranes.",
      "Comparative analysis of representative bacteria and archaea shows that apparently similar cellular functions may be achieved using different molecular structures."
    ],
    realWorldApplications: [
      "Transport physiology explains nutrient acquisition, drug uptake and efflux, osmoregulation and the ability of microbes to colonise changing environments.",
      "In laboratory investigations, combine appropriate microscopy or staining with culture characteristics and confirmatory biochemical or molecular tests. Record controls, method limitations and observations clearly."
    ],
    diagramsAndIllustrations: [
      { type: "labelled", title: "Passive and Active Transport — structural overview", parts: ["External environment","Cell envelope or boundary","Cytoplasmic membrane","Cytoplasm","Genetic material and ribosomes","Specialised structures where present"] },
      { type: "flowchart", title: "Passive and Active Transport — analytical approach", steps: ["Identify the organism and growth conditions","Observe or measure the relevant cellular feature","Relate the observation to molecular composition","Explain the mechanism and cellular function","Compare with alternative microbial groups","State limitations and biological significance"] }
    ],
    commonMisconceptions: [
      "All bacteria possess every structure shown in a typical textbook diagram; in reality, many structures are optional or restricted to particular groups.",
      "A single staining or microscopic observation is enough to identify every microorganism; reliable identification generally requires multiple independent lines of evidence.",
      "Similar appearance always means close evolutionary relationship; morphology can be convergent and must be interpreted with molecular and other data."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define passive and active transport and state two reasons it is important in microbial cell biology.", answer: "Microorganisms must acquire nutrients and ions while controlling internal concentrations. Passive transport moves substances down their concentration or electrochemical gradient without direct metabolic energy input. Simple diffusion occurs through the membrane, while facilitated diffusion uses channels or carriers. Active transport moves substance" },
      { type: "explanation", question: "Explain the mechanism described in this lesson in a logical sequence.", answer: "In primary active transport, a transporter directly uses an energy source such as ATP. In secondary active transport, movement of one solute down its gradient drives another solute uphill; symport moves substrates in the same direction and antiport moves them in opposite directions. Transport proteins are selective and may be regulated according to nutrient availability and cellular demand." },
      { type: "application", question: "Give one microbial example and explain an applied or laboratory significance.", answer: "Bacteria use proton-motive force to drive nutrient uptake and flagellar rotation. ATP-binding cassette (ABC) transporters use ATP to move diverse substrates across membranes. Transport physiology explains nutrient acquisition, drug uptake and efflux, osmoregulation and the ability of microbes to colonise changing environments." },
      { type: "critical_thinking", question: "Why should a single structural observation not be treated as definitive identification?", answer: "Microbial features vary with species, growth conditions and physiological state. Similar structures can occur in unrelated organisms, while related organisms may differ. Confirmatory evidence from independent methods is therefore required." }
    ],
    lessonSummary: "Passive and Active Transport is a core part of understanding microbial cell organisation. Its importance lies in the relationship between molecular composition, cellular architecture and biological function. Interpret examples in their taxonomic and environmental context, use quantitative relationships carefully, and support laboratory conclusions with complementary evidence.",
    references: ["Madigan et al., Brock Biology of Microorganisms, 16th ed.","Willey, Sherwood & Woolverton, Prescott's Microbiology, 11th ed.","Beveridge, T.J. (1999). Structures of Gram-negative cell walls and their derived membrane vesicles. Journal of Bacteriology."]
  }),
  createLesson({
    id: "mic202-09",
    courseCode: "MIC202",
    courseTitle: "Microbial Cell Biology and Ultrastructure",
    discipline: "Microbiology",
    title: "Membrane Transport Systems",
    academicLevel: "200L",
    duration: "55 minutes",
    learningObjectives: [
      "Define and explain membrane transport systems using accurate microbiological terminology.",
      "Describe the principal structural components and their organisation.",
      "Explain the mechanisms by which the structures perform their functions.",
      "Relate the topic to microbial physiology, laboratory practice and applied microbiology.",
      "Interpret relevant examples and distinguish established facts from common misconceptions."
    ],
    keyConcepts: ["Cell architecture","Structure-function relationship","Membrane","Cytoplasm","Cell envelope","Microbial adaptation"],
    detailedExplanation: "Microbial transport systems include channels, carriers, pumps and group-translocation systems. Channels provide selective pathways for ions or water, while carriers bind substrates and change conformation. Pumps use energy to move substrates against gradients. Group translocation chemically modifies a substrate during transport, so the transported molecule differs from the form outside the cell. This topic should be understood comparatively: microbial structures are not identical across all taxa, and a feature observed in one model organism should not automatically be generalised to every bacterium or archaeon. Structural interpretation is strongest when microscopy, biochemical evidence and molecular information are considered together.",
    scientificMechanisms: [
      "Transporters can be highly specific and saturable because they have a finite number of binding sites. The phosphotransferase system (PTS) in many bacteria couples phosphoenolpyruvate-dependent phosphorylation to sugar uptake. ABC transporters use ATP-binding components, while secondary transporters harness ion gradients. Transport gene expression often changes in response to nutrient availability and environmental conditions.",
      "Structure and function are linked through molecular composition, spatial organisation and interactions with the surrounding environment. Changes in environmental conditions can alter gene expression, membrane composition and the abundance or activity of structural proteins.",
      "A sound mechanistic explanation identifies the relevant components, describes their interactions in sequence, and explains the resulting cellular outcome rather than merely naming the structure."
    ],
    equationsAndFormulas: [
      { name: "Relevant quantitative relationship", expression: "Transport rate may approach a maximum when carrier binding sites become saturated. In a simplified Michaelis-Menten-like description, v = Vmax[S]/(Km + [S]); this is a conceptual model for saturable carrier transport, not a universal law for every transporter.", meaning: "Use the relationship only under its stated assumptions; explain the biological meaning of each term and include units where applicable." },
      { name: "Metric conversion", expression: "1 µm = 10⁻⁶ m; 1 nm = 10⁻⁹ m", meaning: "Micrometres and nanometres are common units for microbial cells and ultrastructural features." }
    ],
    scientificExamples: [
      "The E. coli PTS transports and phosphorylates glucose and other sugars. Bacterial efflux pumps can export toxic compounds, including some antimicrobial agents.",
      "Comparative analysis of representative bacteria and archaea shows that apparently similar cellular functions may be achieved using different molecular structures."
    ],
    realWorldApplications: [
      "Transport systems are important in microbial nutrition, metabolic regulation, antimicrobial susceptibility and biotechnology.",
      "In laboratory investigations, combine appropriate microscopy or staining with culture characteristics and confirmatory biochemical or molecular tests. Record controls, method limitations and observations clearly."
    ],
    diagramsAndIllustrations: [
      { type: "labelled", title: "Membrane Transport Systems — structural overview", parts: ["External environment","Cell envelope or boundary","Cytoplasmic membrane","Cytoplasm","Genetic material and ribosomes","Specialised structures where present"] },
      { type: "flowchart", title: "Membrane Transport Systems — analytical approach", steps: ["Identify the organism and growth conditions","Observe or measure the relevant cellular feature","Relate the observation to molecular composition","Explain the mechanism and cellular function","Compare with alternative microbial groups","State limitations and biological significance"] }
    ],
    commonMisconceptions: [
      "All bacteria possess every structure shown in a typical textbook diagram; in reality, many structures are optional or restricted to particular groups.",
      "A single staining or microscopic observation is enough to identify every microorganism; reliable identification generally requires multiple independent lines of evidence.",
      "Similar appearance always means close evolutionary relationship; morphology can be convergent and must be interpreted with molecular and other data."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define membrane transport systems and state two reasons it is important in microbial cell biology.", answer: "Microbial transport systems include channels, carriers, pumps and group-translocation systems. Channels provide selective pathways for ions or water, while carriers bind substrates and change conformation. Pumps use energy to move substrates against gradients. Group translocation chemically modifies a substrate during transport, so the transported " },
      { type: "explanation", question: "Explain the mechanism described in this lesson in a logical sequence.", answer: "Transporters can be highly specific and saturable because they have a finite number of binding sites. The phosphotransferase system (PTS) in many bacteria couples phosphoenolpyruvate-dependent phosphorylation to sugar uptake. ABC transporters use ATP-binding components, while secondary transporters harness ion gradients. Transport gene expression often changes in response to nutrient availability and environmental conditions." },
      { type: "application", question: "Give one microbial example and explain an applied or laboratory significance.", answer: "The E. coli PTS transports and phosphorylates glucose and other sugars. Bacterial efflux pumps can export toxic compounds, including some antimicrobial agents. Transport systems are important in microbial nutrition, metabolic regulation, antimicrobial susceptibility and biotechnology." },
      { type: "critical_thinking", question: "Why should a single structural observation not be treated as definitive identification?", answer: "Microbial features vary with species, growth conditions and physiological state. Similar structures can occur in unrelated organisms, while related organisms may differ. Confirmatory evidence from independent methods is therefore required." }
    ],
    lessonSummary: "Membrane Transport Systems is a core part of understanding microbial cell organisation. Its importance lies in the relationship between molecular composition, cellular architecture and biological function. Interpret examples in their taxonomic and environmental context, use quantitative relationships carefully, and support laboratory conclusions with complementary evidence.",
    references: ["Madigan et al., Brock Biology of Microorganisms, 16th ed.","Willey, Sherwood & Woolverton, Prescott's Microbiology, 11th ed.","Beveridge, T.J. (1999). Structures of Gram-negative cell walls and their derived membrane vesicles. Journal of Bacteriology."]
  }),
  createLesson({
    id: "mic202-10",
    courseCode: "MIC202",
    courseTitle: "Microbial Cell Biology and Ultrastructure",
    discipline: "Microbiology",
    title: "Flagella and Motility",
    academicLevel: "200L",
    duration: "55 minutes",
    learningObjectives: [
      "Define and explain flagella and motility using accurate microbiological terminology.",
      "Describe the principal structural components and their organisation.",
      "Explain the mechanisms by which the structures perform their functions.",
      "Relate the topic to microbial physiology, laboratory practice and applied microbiology.",
      "Interpret relevant examples and distinguish established facts from common misconceptions."
    ],
    keyConcepts: ["Cell architecture","Structure-function relationship","Membrane","Cytoplasm","Cell envelope","Microbial adaptation"],
    detailedExplanation: "Motility is the ability of a microorganism to move actively. Many bacteria swim using flagella: long protein filaments connected through a hook to a basal body embedded in the cell envelope. Bacterial flagella are commonly rotary machines powered by ion flow through the motor. Flagellar arrangement varies among species and may be polar, lophotrichous, amphitrichous or peritrichous. This topic should be understood comparatively: microbial structures are not identical across all taxa, and a feature observed in one model organism should not automatically be generalised to every bacterium or archaeon. Structural interpretation is strongest when microscopy, biochemical evidence and molecular information are considered together.",
    scientificMechanisms: [
      "Rotation of the basal motor drives filament rotation and propels the cell through liquid. Chemotaxis biases movement: sensory pathways detect attractants or repellents and alter the frequency of changes in swimming direction. In peritrichous bacteria, flagellar bundles can support runs, while changes in rotation promote reorientation. Motility may also occur by mechanisms other than flagella, including twitching and gliding.",
      "Structure and function are linked through molecular composition, spatial organisation and interactions with the surrounding environment. Changes in environmental conditions can alter gene expression, membrane composition and the abundance or activity of structural proteins.",
      "A sound mechanistic explanation identifies the relevant components, describes their interactions in sequence, and explains the resulting cellular outcome rather than merely naming the structure."
    ],
    equationsAndFormulas: [
      { name: "Relevant quantitative relationship", expression: "Chemotaxis is a biased random walk rather than a cell steering along a perfectly straight path. Cells compare changing chemical signals over time and adjust movement accordingly.", meaning: "Use the relationship only under its stated assumptions; explain the biological meaning of each term and include units where applicable." },
      { name: "Metric conversion", expression: "1 µm = 10⁻⁶ m; 1 nm = 10⁻⁹ m", meaning: "Micrometres and nanometres are common units for microbial cells and ultrastructural features." }
    ],
    scientificExamples: [
      "Escherichia coli swims using peritrichous flagella and exhibits chemotaxis toward favourable nutrients. Vibrio species may possess polar flagella adapted to their environments.",
      "Comparative analysis of representative bacteria and archaea shows that apparently similar cellular functions may be achieved using different molecular structures."
    ],
    realWorldApplications: [
      "Motility affects colonisation, biofilm formation, nutrient seeking and virulence in some pathogens. Motility tests can assist laboratory characterisation but are not sufficient alone for identification.",
      "In laboratory investigations, combine appropriate microscopy or staining with culture characteristics and confirmatory biochemical or molecular tests. Record controls, method limitations and observations clearly."
    ],
    diagramsAndIllustrations: [
      { type: "labelled", title: "Flagella and Motility — structural overview", parts: ["External environment","Cell envelope or boundary","Cytoplasmic membrane","Cytoplasm","Genetic material and ribosomes","Specialised structures where present"] },
      { type: "flowchart", title: "Flagella and Motility — analytical approach", steps: ["Identify the organism and growth conditions","Observe or measure the relevant cellular feature","Relate the observation to molecular composition","Explain the mechanism and cellular function","Compare with alternative microbial groups","State limitations and biological significance"] }
    ],
    commonMisconceptions: [
      "All bacteria possess every structure shown in a typical textbook diagram; in reality, many structures are optional or restricted to particular groups.",
      "A single staining or microscopic observation is enough to identify every microorganism; reliable identification generally requires multiple independent lines of evidence.",
      "Similar appearance always means close evolutionary relationship; morphology can be convergent and must be interpreted with molecular and other data."
    ],
    revisionQuestions: [
      { type: "short_answer", question: "Define flagella and motility and state two reasons it is important in microbial cell biology.", answer: "Motility is the ability of a microorganism to move actively. Many bacteria swim using flagella: long protein filaments connected through a hook to a basal body embedded in the cell envelope. Bacterial flagella are commonly rotary machines powered by ion flow through the motor. Flagellar arrangement varies among species and may be polar, lophotricho" },
      { type: "explanation", question: "Explain the mechanism described in this lesson in a logical sequence.", answer: "Rotation of the basal motor drives filament rotation and propels the cell through liquid. Chemotaxis biases movement: sensory pathways detect attractants or repellents and alter the frequency of changes in swimming direction. In peritrichous bacteria, flagellar bundles can support runs, while changes in rotation promote reorientation. Motility may also occur by mechanisms other than flagella, including twitching and gliding." },
      { type: "application", question: "Give one microbial example and explain an applied or laboratory significance.", answer: "Escherichia coli swims using peritrichous flagella and exhibits chemotaxis toward favourable nutrients. Vibrio species may possess polar flagella adapted to their environments. Motility affects colonisation, biofilm formation, nutrient seeking and virulence in some pathogens. Motility tests can assist laboratory characterisation but are not sufficient alone for identification." },
      { type: "critical_thinking", question: "Why should a single structural observation not be treated as definitive identification?", answer: "Microbial features vary with species, growth conditions and physiological state. Similar structures can occur in unrelated organisms, while related organisms may differ. Confirmatory evidence from independent methods is therefore required." }
    ],
    lessonSummary: "Flagella and Motility is a core part of understanding microbial cell organisation. Its importance lies in the relationship between molecular composition, cellular architecture and biological function. Interpret examples in their taxonomic and environmental context, use quantitative relationships carefully, and support laboratory conclusions with complementary evidence.",
    references: ["Madigan et al., Brock Biology of Microorganisms, 16th ed.","Willey, Sherwood & Woolverton, Prescott's Microbiology, 11th ed.","Beveridge, T.J. (1999). Structures of Gram-negative cell walls and their derived membrane vesicles. Journal of Bacteriology."]
  })
];

export default mic202Lessons01to10;
