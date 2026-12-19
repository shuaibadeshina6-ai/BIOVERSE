import createLesson from "../../lessonStructure.js";

// Faculty-authored MIC101 teaching notes. These lessons are bundled with
// the curriculum so students can read them directly without AI generation.
const base = {
  courseCode: "MIC101",
  discipline: "Microbiology",
  academicLevel: "100L",
};

const makeLesson = (number, title, duration, objectives, concepts, explanation, mechanisms, examples, applications, visuals, misconceptions, questions, summary) =>
  createLesson({
    ...base,
    id: `mic101-lesson-${String(number).padStart(2, "0")}`,
    title,
    duration,
    learningObjectives: objectives,
    keyConcepts: concepts,
    detailedExplanation: explanation,
    scientificMechanisms: mechanisms,
    equationsAndFormulas: [],
    scientificExamples: examples,
    realWorldApplications: applications,
    diagramsAndIllustrations: visuals,
    commonMisconceptions: misconceptions,
    revisionQuestions: questions,
    lessonSummary: summary,
    references: [
      "Tortora, Funke and Case — Microbiology: An Introduction.",
      "Madigan et al. — Brock Biology of Microorganisms.",
      "Willey, Sherwood and Woolverton — Prescott's Microbiology.",
    ],
  });

export const mic101AdditionalLessons = [
  makeLesson(
    3,
    "Major Branches of Microbiology",
    50,
    [
      "Define a branch of microbiology and explain why the discipline is divided into specialised fields.",
      "Describe the major organism-based branches of microbiology.",
      "Distinguish basic branches from applied and interdisciplinary branches.",
      "Relate selected branches to medicine, agriculture, food, industry and environmental management.",
    ],
    ["Bacteriology","Virology","Mycology","Protozoology","Phycology","Parasitology","Immunology","Medical microbiology","Food microbiology","Industrial microbiology","Environmental microbiology"],
    [
      { heading:"1. Why Microbiology Has Different Branches", content:"Microbiology covers an enormous range of organisms, processes and applications. Specialisation allows scientists to develop detailed knowledge of particular microbial groups or problems. The branches overlap: a researcher investigating a bacterial food-poisoning outbreak may use bacteriology, food microbiology, molecular biology, epidemiology and immunology at the same time. Branches are therefore complementary areas of study rather than isolated subjects." },
      { heading:"2. Organism-Based Branches", content:"Bacteriology is the study of bacteria, including their cell structure, classification, physiology, genetics and ecological roles. Virology studies viruses, their structures, replication, evolution and relationships with host cells. Mycology focuses on fungi, including yeasts, moulds and mushrooms. Protozoology studies protozoa, a diverse collection of mostly unicellular eukaryotes. Phycology, also called algology, studies algae, including microscopic photosynthetic forms. Parasitology examines parasites and their relationships with hosts; it includes many organisms that are not microorganisms, but it has important overlap with medical microbiology." },
      { heading:"3. Medical and Health-Related Branches", content:"Medical microbiology investigates microorganisms associated with human disease and the laboratory methods used to detect, identify and understand them. Clinical microbiology applies this knowledge to patient specimens and supports diagnosis, infection prevention and treatment decisions. Immunology studies the body's defence mechanisms and responses to foreign substances, including microbial antigens. Epidemiology examines the distribution and determinants of health events in populations; infectious-disease epidemiology uses microbiological evidence to understand transmission and control." },
      { heading:"4. Food and Industrial Microbiology", content:"Food microbiology studies microorganisms that cause food spoilage, foodborne illness and useful fermentation. It supports hygienic processing, preservation, quality assurance and the production of foods such as yoghurt, cheese, bread and fermented vegetables. Industrial microbiology uses microorganisms or their products in controlled manufacturing. Organisms may produce antibiotics, enzymes, organic acids, vitamins, amino acids, solvents and other valuable compounds. Industrial microbiologists consider strain selection, nutrient supply, process conditions, product recovery and quality control." },
      { heading:"5. Agricultural and Environmental Microbiology", content:"Agricultural microbiology investigates microorganisms in soil, plants, livestock systems and agricultural production. Examples include decomposers, nitrogen-fixing bacteria, plant-growth-promoting organisms and plant pathogens. Environmental microbiology studies microorganisms in natural and engineered environments such as soil, freshwater, oceans, sediments and wastewater-treatment systems. Microbes drive decomposition and biogeochemical cycling and can transform pollutants. Their activities are important to ecosystem function and environmental management." },
      { heading:"6. Molecular, Cellular and Evolutionary Approaches", content:"Microbial genetics examines heredity, mutation, gene expression and the exchange of genetic material. Microbial physiology investigates how microorganisms obtain nutrients, generate energy, grow and respond to conditions. Microbial ecology studies interactions among microbes and between microbes and their environments. Molecular microbiology uses biochemical and molecular methods to investigate microbial processes. Bioinformatics analyses biological data, including microbial genome sequences. These approaches are used across nearly every branch." },
      { heading:"7. Choosing the Appropriate Branch", content:"A scientific question determines which branch or combination of branches is most useful. Identifying an organism from a wound specimen is a clinical microbiology problem supported by bacteriology or mycology. Improving yoghurt fermentation is a food microbiology and industrial microbiology problem. Studying bacterial nutrient cycling in a river is an environmental microbiology and microbial ecology problem. Modern research commonly combines multiple specialisations." },
    ],
    [
      { heading:"Specialisation and integration", explanation:"A focused branch supplies specialised concepts and methods, while interdisciplinary work combines them to answer broader questions. The choice of method should follow the research question, organism and setting." },
      { heading:"From sample to public-health action", explanation:"Clinical or food samples may be examined using culture, microscopy, biochemical tests or molecular assays. Results are interpreted alongside clinical or epidemiological information before appropriate action is taken." },
    ],
    [
      { example:"Bacteriology", explanation:"Investigation of Escherichia coli strains in a clinical or food sample." },
      { example:"Mycology", explanation:"Identification of Candida yeasts or moulds associated with spoilage." },
      { example:"Food microbiology", explanation:"Monitoring lactic acid bacteria during yoghurt fermentation." },
      { example:"Environmental microbiology", explanation:"Studying microbial communities involved in wastewater treatment." },
    ],
    ["Diagnosis and surveillance of infectious diseases.","Safe food processing, fermentation and spoilage prevention.","Production of antibiotics, enzymes and organic acids.","Soil fertility, plant health and sustainable agriculture.","Wastewater treatment, bioremediation and ecosystem monitoring."],
    [
      { type:"comparison", title:"Organism-based branches", items:["Bacteriology — bacteria","Virology — viruses","Mycology — fungi","Protozoology — protozoa","Phycology — algae"] },
      { type:"flowchart", title:"Applying branches to a research question", steps:["Define the scientific problem","Identify the organism or environment","Select the relevant microbiology branch or branches","Choose suitable methods","Interpret findings in context"] },
    ],
    [
      { misconception:"Every branch studies a completely separate group of organisms.", correction:"Branches overlap. A single investigation may require several areas of microbiology and related sciences." },
      { misconception:"Parasitology and microbiology are identical.", correction:"Parasitology includes microscopic parasites but also larger parasites such as helminths; it is broader than microbiology." },
      { misconception:"Medical microbiology only studies bacteria.", correction:"It also includes viruses, fungi and medically important parasites." },
    ],
    [
      { type:"short-answer", question:"Differentiate bacteriology from virology.", answer:"Bacteriology studies bacteria, which are cellular prokaryotes; virology studies viruses, which are acellular infectious agents that require host cells to replicate." },
      { type:"short-answer", question:"State four applied branches of microbiology.", answer:"Examples include medical, food, industrial, agricultural and environmental microbiology." },
      { type:"essay", question:"Explain how microbiology branches contribute to public health.", answer:"Medical and clinical microbiology support diagnosis; immunology explains host defence; epidemiology studies distribution and transmission; food and environmental microbiology help identify and control sources of exposure." },
      { type:"critical-thinking", question:"Which branches might be combined to investigate a foodborne outbreak, and why?", answer:"Food microbiology, bacteriology or virology, clinical microbiology, molecular microbiology and epidemiology may be combined to identify the agent, trace the source and understand transmission." },
    ],
    ["Microbiology is divided into branches to manage its broad subject matter.","Branches may be based on organism groups, processes or practical applications.","Medical, food, industrial, agricultural and environmental microbiology address important societal needs.","Modern microbiological research is commonly interdisciplinary."]
  ),
  makeLesson(
    4,
    "Major Groups of Microorganisms",
    55,
    ["Identify the major groups studied in introductory microbiology.","Distinguish cellular microorganisms from acellular infectious agents.","Describe basic structural and biological features of bacteria, archaea, fungi, protozoa and microscopic algae.","Explain why viruses are included in microbiology despite being acellular."],
    ["Bacteria","Archaea","Fungi","Yeasts","Moulds","Protozoa","Microscopic algae","Viruses","Cellular organisation","Acellular agents"],
    [
      { heading:"1. Overview of Microbial Diversity", content:"Microorganisms are diverse in structure, metabolism, habitat and evolutionary history. The main cellular groups commonly introduced in microbiology are bacteria, archaea and microscopic eukaryotes such as fungi, protozoa and algae. Viruses and some other acellular infectious agents are also studied because of their interactions with cells and their importance in disease, ecology and biotechnology. Not every member of these groups is microscopic in every life stage; the emphasis here is on forms and stages studied using microbiological methods." },
      { heading:"2. Bacteria", content:"Bacteria are cellular prokaryotes. They usually possess a plasma membrane, cytoplasm, ribosomes and a chromosome located in a nucleoid region rather than inside a membrane-bound nucleus. Many have a cell wall containing peptidoglycan, although wall structure varies and some bacteria lack a typical wall. Bacteria occur in many shapes, including cocci (spherical), bacilli (rod-shaped) and spiral forms. They occupy soil, water, air, food and host-associated habitats. Some cause disease, while many are harmless or beneficial in nutrient cycling, digestion, fermentation and biotechnology." },
      { heading:"3. Archaea", content:"Archaea are prokaryotic cellular organisms that form a domain distinct from Bacteria. Their membranes contain distinctive ether-linked lipids, and their cell walls do not contain bacterial peptidoglycan. Some archaea are extremophiles, living in very hot, salty, acidic or oxygen-free environments, but many occur in ordinary soils, oceans and animal digestive systems. Methanogenic archaea produce methane under anaerobic conditions. Archaea are not simply unusual bacteria; molecular and biochemical evidence demonstrates their distinct evolutionary lineage." },
      { heading:"4. Fungi: Yeasts and Moulds", content:"Fungi are eukaryotes with a nucleus and membrane-bound organelles. Their cell walls commonly contain chitin and glucans. Yeasts are generally unicellular fungi that reproduce by budding or fission, while moulds grow as branching filaments called hyphae. A mass of hyphae is called a mycelium. Some fungi are dimorphic and can occur in yeast-like or filamentous forms under different conditions. Fungi are important decomposers and are used in food production and biotechnology; some also cause infections, allergies or food spoilage." },
      { heading:"5. Protozoa", content:"Protozoa are a varied collection of mostly unicellular eukaryotic organisms. They commonly lack the rigid cell wall typical of many fungi and algae. Many move using cilia, flagella or pseudopodia, although movement varies. Protozoa may feed by engulfing particles, absorbing dissolved nutrients or other strategies. They occur in aquatic and moist environments and as members of host-associated communities. Some are free-living predators of bacteria; others are parasites responsible for diseases such as malaria and amoebiasis." },
      { heading:"6. Microscopic Algae", content:"Microscopic algae are photosynthetic eukaryotes found mainly in aquatic and moist environments. They contain photosynthetic pigments and contribute to primary production by converting light energy into chemical energy. They release oxygen and form the base of many aquatic food webs. Algae are diverse and are not all closely related as a single evolutionary group. Some are unicellular, while others form colonies or filaments. Certain algal blooms can produce toxins or cause ecological problems when conditions favour excessive growth." },
      { heading:"7. Viruses and Other Acellular Agents", content:"Viruses are acellular infectious agents. A typical virus contains genetic material, either DNA or RNA, enclosed in a protein coat called a capsid; some possess an outer lipid envelope. Viruses lack independent ribosomes and energy-generating metabolism, so they rely on host-cell machinery to produce new virus particles. They infect animals, plants, fungi, bacteria and archaea. Viruses are studied in microbiology because they interact with microbial and other cellular hosts, influence evolution and ecosystems, and cause important diseases. Viroids and prions are additional acellular infectious agents with distinct structures." },
      { heading:"8. Comparing the Groups", content:"The major groups differ in cell organisation, genetic material, cell walls, reproduction and metabolism. Bacteria and archaea are prokaryotic cells; fungi, protozoa and algae are eukaryotic cells; viruses are acellular. This distinction is fundamental because it influences how organisms obtain nutrients, reproduce, respond to antimicrobial agents and interact with hosts. Identification should use multiple characteristics rather than appearance alone." },
    ],
    [
      { heading:"Cellular organisation", explanation:"Cellular organisms maintain a plasma membrane, cytoplasm and systems for protein synthesis. Prokaryotes lack a membrane-bound nucleus, whereas eukaryotes possess one and have more complex internal compartmentalisation." },
      { heading:"Viral replication", explanation:"A virus attaches to a susceptible host cell, delivers its genome, uses host and sometimes viral components to make viral nucleic acid and proteins, assembles new particles and releases them. The details vary widely among virus groups." },
      { heading:"Photosynthesis in algae", explanation:"Photosynthetic pigments capture light energy, which supports the conversion of carbon dioxide and water into organic compounds. Oxygenic photosynthesis releases oxygen and supports aquatic food webs." },
    ],
    [
      { example:"Escherichia coli", explanation:"A bacterium; many strains live in the intestine, while some strains cause disease." },
      { example:"Methanobrevibacter", explanation:"A genus of methanogenic archaea found in anaerobic environments, including animal digestive systems." },
      { example:"Saccharomyces cerevisiae", explanation:"A yeast used in baking, brewing and research." },
      { example:"Plasmodium", explanation:"A protozoan parasite responsible for malaria." },
      { example:"Chlorella", explanation:"A unicellular green alga used in research and biotechnology." },
      { example:"Influenza virus", explanation:"An enveloped RNA virus that infects respiratory epithelial cells." },
    ],
    ["Microbial identification and disease diagnosis.","Fermentation and production of foods and beverages.","Photosynthetic primary production and oxygen release.","Industrial enzymes, biofuels and other bioproducts.","Understanding microbial ecology and host-associated communities."],
    [
      { type:"comparison", title:"Cellular versus acellular groups", items:["Prokaryotic cells: Bacteria and Archaea","Eukaryotic cells: Fungi, Protozoa and microscopic Algae","Acellular agents: Viruses; also viroids and prions"] },
      { type:"diagram", title:"Basic virus organisation", parts:["Genetic material (DNA or RNA)","Protein capsid surrounding the genome","Optional lipid envelope with viral proteins","No independent cytoplasm, ribosomes or cellular organelles"] },
    ],
    [
      { misconception:"All microorganisms are bacteria.", correction:"Microbiology includes many cellular groups and acellular infectious agents." },
      { misconception:"Archaea are just bacteria that live in extreme environments.", correction:"Archaea form a distinct domain and many live in ordinary environments." },
      { misconception:"All fungi are moulds.", correction:"Fungi include yeasts, moulds and larger forms; many yeasts are unicellular." },
      { misconception:"Viruses reproduce by ordinary cell division.", correction:"Viruses are assembled from components produced inside host cells; they do not divide like cells." },
    ],
    [
      { type:"short-answer", question:"Name the three domains of cellular life.", answer:"Bacteria, Archaea and Eukarya." },
      { type:"short-answer", question:"Differentiate a yeast from a mould.", answer:"Yeasts are generally unicellular fungi; moulds grow as multicellular filaments called hyphae, which form a mycelium." },
      { type:"essay", question:"Compare bacteria, fungi and viruses in terms of cellular organisation.", answer:"Bacteria are prokaryotic cells; fungi are eukaryotic cells with nuclei and organelles; viruses are acellular agents consisting of a genome and protein coat, sometimes with an envelope, and depend on host cells for replication." },
      { type:"critical-thinking", question:"Why are viruses studied in microbiology if they are not cells?", answer:"They infect microorganisms and other organisms, affect microbial evolution and ecology, cause disease and have important applications in molecular biology and biotechnology." },
    ],
    ["Microbial diversity includes prokaryotic and eukaryotic cellular organisms.","Bacteria and archaea are prokaryotes; fungi, protozoa and algae are eukaryotes.","Viruses are acellular and depend on host cells for replication.","Each group has distinctive structural, ecological and applied importance."]
  ),
  makeLesson(
    5,
    "Prokaryotic and Eukaryotic Microorganisms",
    55,
    ["Define prokaryotic and eukaryotic cell organisation.","Compare the nucleus, genetic material, ribosomes and organelles in the two cell types.","Describe important structures of bacterial and eukaryotic microbial cells.","Explain how structural differences influence cell function and antimicrobial selectivity."],
    ["Prokaryote","Eukaryote","Nucleoid","Nucleus","Plasma membrane","Cell wall","Ribosome","Plasmid","Mitochondrion","Endoplasmic reticulum"],
    [
      { heading:"1. The Cell as the Basic Unit", content:"Cells are the basic structural and functional units of cellular life. All cells have a plasma membrane, cytoplasm, genetic information and ribosomes, but they differ in size and internal organisation. The two broad cell-organisation patterns are prokaryotic and eukaryotic. Bacteria and archaea are prokaryotes; fungi, protozoa, algae, plants and animals are eukaryotes." },
      { heading:"2. Prokaryotic Cell Organisation", content:"A prokaryotic cell does not have a membrane-bound nucleus. Its chromosome is located in a region called the nucleoid. Many bacteria have a single main circular chromosome, although exceptions occur, and may also contain plasmids, which are smaller independently replicating DNA molecules. Prokaryotic cells lack membrane-bound organelles such as mitochondria and the endoplasmic reticulum. Their ribosomes are generally 70S, composed of 50S and 30S subunits. Many bacteria have a peptidoglycan cell wall outside the plasma membrane." },
      { heading:"3. Eukaryotic Cell Organisation", content:"Eukaryotic cells possess a membrane-bound nucleus that encloses most of their genetic material. Their chromosomes are generally linear and associated with histone proteins. Eukaryotic cells contain membrane-bound organelles that perform specialised functions. Mitochondria are involved in aerobic energy conversion; the endoplasmic reticulum participates in protein and lipid synthesis; the Golgi apparatus modifies and sorts molecules; lysosomes carry out intracellular digestion in many cells. Eukaryotic cytoplasmic ribosomes are generally 80S, although mitochondria and chloroplasts contain bacterial-type ribosomes." },
      { heading:"4. Cell Membranes and Cell Walls", content:"The plasma membrane is a selectively permeable boundary that regulates movement of substances and supports energy-related processes. Bacterial membranes generally contain ester-linked fatty-acid lipids, while archaeal membranes have distinctive ether-linked lipids. Many bacteria possess a peptidoglycan wall that provides shape and resistance to osmotic pressure. Fungal walls commonly contain chitin and glucans. Protozoa generally lack a rigid cell wall, although some possess specialised coverings. Algal wall composition varies among groups." },
      { heading:"5. Size, Shape and Internal Complexity", content:"Most prokaryotic cells are smaller than typical eukaryotic cells, but size ranges overlap and exceptions exist. Bacterial shapes include cocci, bacilli and spiral forms. Eukaryotic microorganisms may be spherical, elongated, irregular or filamentous. Eukaryotic internal compartmentalisation allows specialised reactions to occur in different organelles. Prokaryotes organise many processes in the cytoplasm and plasma membrane, and some possess specialised internal structures." },
      { heading:"6. Reproduction and Cell Division", content:"Many bacteria reproduce by binary fission: the chromosome is replicated, the cell elongates, and a septum forms to separate daughter cells. This is a form of asexual reproduction and should not be confused with mitosis. Eukaryotic cells divide by mitosis during growth and asexual reproduction; meiosis is involved in sexual life cycles and reduces chromosome number. Fungi and protozoa show varied reproductive strategies, including budding, spore formation and sexual processes." },
      { heading:"7. Why the Differences Matter", content:"Cellular structure influences how organisms obtain energy, reproduce and respond to drugs. Some antibacterial medicines target bacterial ribosomes or peptidoglycan synthesis, structures that differ from those in human cells. Antifungal medicines must target fungal features while limiting harm to human cells, which are also eukaryotic. Understanding cell organisation therefore supports classification, laboratory identification and rational treatment." },
    ],
    [
      { heading:"Selective permeability", explanation:"Membrane proteins and the lipid bilayer regulate the movement of nutrients, ions and waste. Transport may be passive, facilitated or energy-dependent." },
      { heading:"Binary fission", explanation:"The bacterial chromosome is copied, copies segregate as the cell grows, and a division septum forms. The process produces two daughter cells, usually genetically similar apart from mutations." },
      { heading:"Compartmentalisation", explanation:"Eukaryotic organelles create specialised environments for processes such as ATP generation, protein processing and intracellular digestion. This spatial organisation supports complex cellular regulation." },
    ],
    [
      { example:"Bacterial cell", explanation:"A typical Escherichia coli cell has a nucleoid, 70S ribosomes, plasma membrane and peptidoglycan-containing wall." },
      { example:"Yeast cell", explanation:"Saccharomyces cerevisiae is a eukaryotic cell with a nucleus, mitochondria, endoplasmic reticulum and a fungal cell wall." },
      { example:"Protozoan cell", explanation:"Amoeba is a eukaryote that uses pseudopodia for movement and engulfment of food particles." },
    ],
    ["Understanding why some antibiotics target bacterial cell walls or ribosomes.","Interpreting Gram-stain and other cell-structure-based observations.","Explaining differences between bacterial, fungal and protozoan infections.","Understanding cell evolution and the organisation of living systems."],
    [
      { type:"comparison", title:"Prokaryotic and eukaryotic cells", items:["Nucleus: absent in prokaryotes; present in eukaryotes","Membrane-bound organelles: generally absent in prokaryotes; present in eukaryotes","Typical cytoplasmic ribosomes: 70S in prokaryotes; 80S in eukaryotes","DNA: nucleoid region in prokaryotes; chromosomes in nucleus in eukaryotes","Cell division: binary fission common in bacteria; mitosis in eukaryotes"] },
      { type:"labelled", title:"Generalised bacterial cell", parts:["Capsule or glycocalyx (when present)","Cell wall","Plasma membrane","Cytoplasm","Nucleoid chromosome","Ribosomes","Plasmids (when present)","Flagellum or pili (when present)"] },
    ],
    [
      { misconception:"All prokaryotes have a cell wall.", correction:"Many do, but some bacteria lack a typical cell wall; archaeal walls also differ from bacterial peptidoglycan." },
      { misconception:"Prokaryotes have no internal organisation at all.", correction:"They lack a membrane-bound nucleus and typical membrane-bound organelles but still organise DNA, ribosomes and metabolic processes." },
      { misconception:"Binary fission is the same as mitosis.", correction:"Binary fission is a prokaryotic cell-division process; mitosis is the nuclear division process in eukaryotes." },
      { misconception:"All eukaryotic ribosomes are 80S.", correction:"Mitochondria and chloroplasts contain ribosomes with bacterial-like features." },
    ],
    [
      { type:"short-answer", question:"What is the nucleoid?", answer:"The region of a prokaryotic cell where its main chromosome is located; it is not enclosed by a nuclear membrane." },
      { type:"short-answer", question:"State two differences between prokaryotic and eukaryotic cells.", answer:"Prokaryotes lack a membrane-bound nucleus and typical membrane-bound organelles; eukaryotes possess both. Their typical cytoplasmic ribosomes also differ, being 70S and 80S respectively." },
      { type:"essay", question:"Describe the structure and functions of the main components of a bacterial cell.", answer:"A bacterial cell has a plasma membrane for selective transport and energy-related processes, cytoplasm containing enzymes and ribosomes, a nucleoid containing DNA, and often a peptidoglycan wall for shape and protection. Some possess capsules, plasmids, pili or flagella." },
      { type:"critical-thinking", question:"Why can a drug that targets peptidoglycan affect many bacteria without directly targeting human cells?", answer:"Human cells do not have peptidoglycan cell walls, so a drug specifically inhibiting its synthesis can show selective toxicity, although adverse effects and resistance remain possible." },
    ],
    ["Prokaryotes include Bacteria and Archaea; eukaryotes include fungi, protozoa and algae.","Prokaryotes lack a membrane-bound nucleus and typical membrane-bound organelles.","Eukaryotes have a nucleus and specialised organelles.","Structural differences are important in classification, laboratory identification and antimicrobial action."]
  ),
  makeLesson(
    6,
    "Microbial Classification and Nomenclature",
    55,
    ["Explain the purposes of microbial classification, identification and nomenclature.","Describe the taxonomic hierarchy and the three-domain system.","Apply binomial nomenclature and correct scientific-name formatting.","Explain phenotypic and molecular approaches to microbial identification."],
    ["Taxonomy","Classification","Nomenclature","Identification","Domain","Kingdom","Phylum","Class","Order","Family","Genus","Species","Binomial nomenclature","Phylogeny"],
    [
      { heading:"1. Meaning and Purpose of Taxonomy", content:"Microbial taxonomy is the science of naming, describing and classifying microorganisms. Classification arranges organisms into groups based on shared characteristics and evolutionary relationships. Nomenclature provides standard scientific names. Identification determines the identity of an unknown organism by comparing its characteristics with known organisms. These activities support communication, research, diagnosis, biodiversity studies and public-health surveillance." },
      { heading:"2. Taxonomic Hierarchy", content:"A commonly used hierarchy proceeds from broad to increasingly specific groups: domain, kingdom, phylum, class, order, family, genus and species. Not every taxonomic scheme uses all ranks in the same way, and microbial classification changes as new evidence becomes available. A genus contains closely related species; a species is a basic unit used to group organisms sharing defining characteristics and evolutionary relatedness. Microbial species concepts can be more complex than those used for many animals and plants because microbes reproduce in varied ways and may exchange genes." },
      { heading:"3. The Three-Domain System", content:"The three-domain system recognises Bacteria, Archaea and Eukarya as the major domains of cellular life. It was strongly informed by comparisons of ribosomal RNA sequences, which revealed deep evolutionary differences between Bacteria and Archaea. Eukarya includes organisms with eukaryotic cells, including animals, plants, fungi and many protists. Viruses are not placed within the three domains because they are acellular and do not share the cellular features on which this system is based." },
      { heading:"4. Binomial Nomenclature", content:"In binomial nomenclature, each species is designated by a two-part scientific name: the genus name followed by the specific epithet. The genus begins with a capital letter and the specific epithet begins with a lowercase letter. Both words are italicised when typed, for example Escherichia coli; when handwritten, they are conventionally underlined separately. After the first full use, the genus may be abbreviated if the meaning remains clear, as E. coli. A scientific name is not the same as a strain designation." },
      { heading:"5. Phenotypic Classification and Identification", content:"Phenotypic methods examine observable characteristics. These include cell shape and arrangement, staining reactions, colony appearance, growth requirements, temperature and oxygen preferences, biochemical activities and metabolic products. Such tests remain useful in teaching and diagnostic laboratories. However, unrelated organisms can share similar traits, and one species may show variation, so phenotypic evidence is often combined with other methods." },
      { heading:"6. Molecular and Genomic Approaches", content:"Molecular classification compares biological molecules, especially nucleic-acid sequences. The 16S ribosomal RNA gene is widely used in bacterial and archaeal identification because it occurs broadly and contains conserved and variable regions. Fungal identification may use ribosomal DNA regions such as ITS. Whole-genome sequencing provides much larger datasets for comparing organisms and investigating evolutionary relationships. Sequence-based methods require good-quality reference databases and careful interpretation; a sequence match alone does not automatically settle every taxonomic question." },
      { heading:"7. Phylogeny and Modern Classification", content:"Phylogeny is the evolutionary history and relationships of organisms. A phylogenetic tree is a hypothesis showing inferred relationships based on selected evidence. Modern microbial taxonomy integrates molecular data with morphology, physiology, ecology and other evidence. Classification is therefore a scientific model that can be revised when stronger evidence becomes available. Correct identification is especially important when distinguishing harmless organisms from pathogens or tracking the spread of related strains." },
    ],
    [
      { heading:"Comparative sequence analysis", explanation:"Homologous gene sequences are aligned and compared. Similarity patterns are used with suitable evolutionary models to infer relationships, while recognising that gene histories can differ from organism histories." },
      { heading:"Identification workflow", explanation:"A laboratory may begin with specimen quality and microscopy, proceed to culture and biochemical tests where appropriate, and use targeted molecular testing or sequencing when needed. Results are checked against clinical and epidemiological context." },
    ],
    [
      { example:"Escherichia coli", explanation:"A binomial scientific name: Escherichia is the genus and coli is the specific epithet." },
      { example:"Bacillus subtilis", explanation:"A bacterial species commonly used in studies of bacterial physiology and genetics." },
      { example:"Candida albicans", explanation:"A yeast species of medical importance." },
      { example:"16S rRNA gene", explanation:"A widely used molecular marker for bacterial and archaeal identification and comparison." },
    ],
    ["Consistent scientific communication across countries and languages.","Identification of microorganisms in clinical, food and environmental samples.","Tracing related microbial strains during outbreak investigations.","Studying biodiversity and evolutionary relationships."],
    [
      { type:"flowchart", title:"From unknown isolate to identification", steps:["Obtain a suitable specimen or isolate","Observe cellular and colony characteristics","Perform appropriate staining and biochemical tests","Use molecular tests or sequencing when indicated","Compare evidence with validated references","Report identity with appropriate confidence and limitations"] },
      { type:"comparison", title:"Phenotypic and molecular evidence", items:["Phenotypic: morphology, staining, growth and biochemical reactions","Molecular: DNA or RNA sequence comparison","Genomic: whole-genome comparisons and relatedness","Best practice: combine evidence and interpret in context"] },
    ],
    [
      { misconception:"Scientific names are ordinary common names.", correction:"Scientific names follow internationally governed nomenclature conventions and identify taxa consistently." },
      { misconception:"The species name is written before the genus.", correction:"In binomial nomenclature, genus comes first and the specific epithet second." },
      { misconception:"A single test always identifies a microorganism with certainty.", correction:"Identification should use multiple appropriate lines of evidence and acknowledge uncertainty." },
      { misconception:"Viruses belong to one of the three cellular domains.", correction:"The three-domain system classifies cellular life; viruses are acellular agents." },
    ],
    [
      { type:"short-answer", question:"Differentiate classification, nomenclature and identification.", answer:"Classification groups organisms; nomenclature assigns standard names; identification determines the identity of an unknown organism." },
      { type:"short-answer", question:"Write Escherichia coli correctly and explain its parts.", answer:"Escherichia coli. Escherichia is the capitalised genus; coli is the lowercase specific epithet; both are italicised." },
      { type:"essay", question:"Discuss the importance of molecular methods in modern microbial taxonomy.", answer:"Molecular methods compare genetic sequences, reveal evolutionary relationships, help identify organisms that are difficult to culture and improve resolution beyond some phenotypic methods. They must be interpreted using reliable databases and complementary evidence." },
      { type:"critical-thinking", question:"Why might two bacteria that look alike belong to different species?", answer:"Similar morphology can evolve in unrelated lineages or be shared by many taxa. Genetic, biochemical, physiological and ecological evidence may reveal important differences." },
    ],
    ["Taxonomy includes classification, nomenclature and identification.","Microbial classification uses a hierarchy and increasingly integrates evolutionary evidence.","Binomial names consist of a capitalised genus and lowercase specific epithet.","Phenotypic and molecular methods complement one another."]
  ),
  makeLesson(
    7,
    "Beneficial Activities of Microorganisms",
    55,
    ["Explain the beneficial roles of microorganisms in ecosystems and human society.","Describe microbial decomposition and nutrient cycling.","Explain the roles of microorganisms in food fermentation, medicine and biotechnology.","Discuss beneficial host-associated microorganisms and agricultural applications."],
    ["Decomposition","Nutrient cycling","Nitrogen fixation","Fermentation","Probiotics","Antibiotics","Enzymes","Bioremediation","Microbiome","Biotechnology"],
    [
      { heading:"1. Microorganisms as Essential Partners", content:"Microorganisms are not merely agents of disease. Most microbial species do not cause disease in humans, and many perform functions essential to ecosystems and society. They decompose organic matter, recycle nutrients, support plant growth, contribute to food production, produce useful chemicals and interact with animal and human hosts. Their activities connect microscopic processes to agriculture, medicine, industry and environmental stability." },
      { heading:"2. Decomposition and Nutrient Cycling", content:"Bacteria and fungi break down dead organisms, plant litter and organic wastes. Decomposition releases simpler compounds and returns elements such as carbon, nitrogen, phosphorus and sulphur to environmental cycles. Without microbial decomposers, nutrients would remain locked in organic material and ecosystem productivity would be severely affected. Microorganisms also transform inorganic compounds through oxidation and reduction reactions." },
      { heading:"3. Nitrogen Fixation and Soil Fertility", content:"Nitrogen is essential for proteins and nucleic acids, but atmospheric nitrogen gas is not directly usable by most plants. Certain bacteria and archaea possess nitrogenase enzymes that reduce atmospheric nitrogen to ammonia under oxygen-sensitive conditions. Some nitrogen-fixing bacteria live in association with legumes; Rhizobium species form root nodules in which plant and bacterium exchange resources. Other microbes participate in nitrification, denitrification and ammonification, completing important parts of the nitrogen cycle." },
      { heading:"4. Food and Beverage Fermentation", content:"Food fermentation uses selected microorganisms and their enzymes to transform food components. Lactic acid bacteria convert sugars mainly into lactic acid, lowering pH and contributing to flavour, texture and preservation in foods such as yoghurt and some fermented vegetables. Yeast Saccharomyces cerevisiae produces carbon dioxide and ethanol during alcoholic fermentation; carbon dioxide helps bread dough rise. Fermentation outcomes depend on the organism, raw material, temperature, time, hygiene and process control." },
      { heading:"5. Medicine and Pharmaceutical Production", content:"Microorganisms are sources of antibiotics, vaccines, enzymes and other therapeutic products. Penicillin was discovered from a Penicillium mould, while many other antibiotics were first obtained from bacteria or fungi. Modern biotechnology also uses microbial cells to produce medically useful proteins. Microorganisms are used in vaccine research and manufacture, although the production system varies with the vaccine technology." },
      { heading:"6. Industrial Biotechnology", content:"Industrial microbiology uses microorganisms or their enzymes to manufacture products at scale. Examples include citric acid, amino acids, industrial enzymes, vitamins, solvents, biofuels and biopolymers. A production process commonly involves selecting a productive strain, preparing nutrients, maintaining suitable conditions in a bioreactor, monitoring growth and product formation, and recovering and purifying the product. Process control is necessary to maintain quality and prevent contamination." },
      { heading:"7. Human and Animal Health", content:"The human microbiota consists of microorganisms living in and on the body; the microbiome may refer to these communities and their genetic or functional potential, depending on context. Many resident microbes contribute to digestion, produce metabolites, compete with invading organisms and interact with immune development. Benefits depend on the microbial species, location and host context. A microorganism beneficial in one body site may cause disease if it enters another site or if host defences are disrupted." },
      { heading:"8. Environmental Applications", content:"Microorganisms are used in wastewater treatment to remove organic matter and transform nutrients. In bioremediation, selected or naturally occurring microbes transform or immobilise certain contaminants. Microbial processes can assist in composting, waste stabilisation and recovery of useful resources. Their effectiveness depends on the contaminant, environmental conditions, microbial capabilities and risk management." },
    ],
    [
      { heading:"Biological nitrogen fixation", explanation:"Nitrogenase catalyses the energy-demanding reduction of N₂ to ammonia. The process requires ATP and reducing power and is sensitive to oxygen; symbiotic systems use specialised structures and regulation to protect nitrogenase." },
      { heading:"Lactic acid fermentation", explanation:"Under suitable conditions, lactic acid bacteria metabolise sugars and regenerate NAD⁺ by reducing pyruvate or related intermediates to lactate. Acid production lowers pH and changes food texture and flavour." },
      { heading:"Aerobic wastewater treatment", explanation:"Microbial communities oxidise biodegradable organic matter using oxygen as an electron acceptor. Biomass and treated water are then separated, and process conditions are monitored to maintain treatment performance." },
    ],
    [
      { example:"Rhizobium", explanation:"Forms nitrogen-fixing symbioses with the roots of many leguminous plants." },
      { example:"Lactobacillus and related lactic acid bacteria", explanation:"Contribute to fermentation of yoghurt and other foods." },
      { example:"Saccharomyces cerevisiae", explanation:"Produces carbon dioxide and ethanol during fermentation." },
      { example:"Penicillium", explanation:"A fungal genus that includes species historically important in antibiotic discovery and food production." },
      { example:"Activated-sludge microbial communities", explanation:"Help remove organic pollutants during biological wastewater treatment." },
    ],
    ["Improving soil fertility and agricultural productivity.","Producing fermented foods and beverages.","Manufacturing antibiotics, enzymes, vitamins and organic acids.","Supporting digestion and colonisation resistance in host-associated ecosystems.","Treating wastewater and assisting bioremediation."],
    [
      { type:"flowchart", title:"Symbiotic nitrogen fixation", steps:["Legume roots release signals","Compatible Rhizobium bacteria associate with root hairs","Root nodule develops","Bacteria differentiate into nitrogen-fixing forms","Nitrogen is reduced to ammonia","Plant supplies carbon compounds; fixed nitrogen supports plant growth"] },
      { type:"cycle", title:"Microbial role in decomposition and nutrient return", steps:["Dead organic matter accumulates","Bacteria and fungi secrete degradative enzymes","Complex materials are broken into simpler compounds","Microbes assimilate nutrients and release mineral products","Nutrients become available to plants and other organisms"] },
    ],
    [
      { misconception:"All microorganisms are harmful.", correction:"Many are beneficial or essential; pathogenicity is a property of particular organisms in particular host contexts." },
      { misconception:"Plants can use atmospheric nitrogen gas directly in large amounts.", correction:"Most plants depend on biologically available nitrogen compounds; nitrogen-fixing microbes convert N₂ into usable forms." },
      { misconception:"Fermentation always produces alcohol.", correction:"Different fermentation pathways produce different end products; lactic acid fermentation mainly produces lactate." },
      { misconception:"Every probiotic product has proven benefits for every person.", correction:"Evidence is strain- and condition-specific; benefits should not be generalised to all microbes or products." },
    ],
    [
      { type:"short-answer", question:"What is biological nitrogen fixation?", answer:"The conversion of atmospheric nitrogen gas into ammonia by microorganisms possessing nitrogenase." },
      { type:"short-answer", question:"Name two microorganisms used in food fermentation and state their roles.", answer:"Saccharomyces cerevisiae produces carbon dioxide in bread and ethanol in alcoholic fermentation; lactic acid bacteria produce acid in yoghurt and other fermented foods." },
      { type:"essay", question:"Discuss five beneficial activities of microorganisms.", answer:"They decompose organic matter, recycle nutrients, fix nitrogen, ferment foods, produce medicines and industrial products, support host health and treat wastes." },
      { type:"critical-thinking", question:"Why can a normally beneficial microorganism sometimes cause disease?", answer:"Its effect depends on location, abundance, host immunity and environmental context. Entry into normally sterile tissues or disruption of host defences can allow opportunistic infection." },
    ],
    ["Microorganisms are essential to ecosystem function and human activities.","Decomposition and nutrient cycling return elements to the environment.","Microbes support agriculture, fermentation, medicine and industrial production.","Host-associated communities can contribute to health, while benefits remain context-dependent."]
  ),
  makeLesson(
    8,
    "Microorganisms and Disease",
    60,
    ["Define infection, disease, pathogen, pathogenicity and virulence.","Explain the general stages by which pathogens cause infectious disease.","Distinguish routes of transmission and major sources of infection.","Describe host defences and basic principles of infection prevention and control."],
    ["Pathogen","Pathogenicity","Virulence","Infection","Disease","Reservoir","Transmission","Portal of entry","Virulence factor","Host susceptibility","Incubation period","Epidemiology"],
    [
      { heading:"1. Infection and Disease", content:"Infection occurs when a microorganism enters or establishes itself in a host and interacts with host tissues. Infection does not always produce noticeable illness. Disease occurs when normal body function is disturbed and signs or symptoms develop. A pathogen is an organism or agent capable of causing disease under suitable conditions. Pathogenicity refers to the ability to cause disease, while virulence describes the relative degree of pathogenic effect. Outcomes depend on both microbial properties and host factors." },
      { heading:"2. Pathogens and Opportunistic Microorganisms", content:"Some pathogens can cause disease in otherwise healthy hosts, while opportunistic pathogens usually cause disease when host defences are weakened, normal barriers are breached or the organism reaches an unusual body site. Normal microbiota can provide colonisation resistance by competing for nutrients and attachment sites or producing inhibitory substances. However, members of the microbiota may become opportunistic pathogens under changed conditions." },
      { heading:"3. General Stages of Infectious Disease", content:"A simplified sequence includes exposure, entry through a portal, attachment or colonisation, multiplication, possible invasion or toxin production, host response and outcome. Not every pathogen follows every stage in the same way. Some remain localised, some spread through blood or lymph, and others cause damage mainly through toxins or immune responses. The infection may be cleared, persist, become latent or cause severe disease." },
      { heading:"4. Virulence Factors and Host Damage", content:"Virulence factors are microbial features that contribute to colonisation, invasion, immune evasion or host damage. They may include adhesins, capsules, enzymes, toxins, secretion systems and mechanisms that alter antigen presentation or immune signalling. Damage may result directly from microbial activity or indirectly from the host inflammatory response. The presence of a virulence factor does not guarantee disease; expression, dose, host susceptibility and site all matter." },
      { heading:"5. Reservoirs and Routes of Transmission", content:"A reservoir is the natural habitat in which an infectious agent normally lives and may multiply. Sources and reservoirs can include humans, animals, soil and water. Transmission may occur by direct contact, indirect contact through contaminated objects, droplets, airborne particles, contaminated food or water, blood exposure, sexual contact or vectors such as mosquitoes and ticks. The route depends on the agent and its biology." },
      { heading:"6. Host Defences", content:"The body protects itself through physical and chemical barriers, innate immunity and adaptive immunity. Skin and mucous membranes provide barriers; mucus, cilia, stomach acid and antimicrobial molecules contribute to defence. Innate immune cells and inflammatory responses act rapidly. Adaptive immunity involves antigen-specific lymphocytes and immunological memory. Vaccination prepares adaptive immune responses against selected pathogens. No single defence is completely effective against every microorganism." },
      { heading:"7. Factors Affecting Disease Severity", content:"Disease outcome is influenced by pathogen dose, virulence traits, route of entry, tissue tropism and ability to evade host defences. Host age, immune status, nutrition, genetics, underlying conditions and access to healthcare also matter. Environmental and social factors influence exposure and transmission. Therefore, the same organism may cause different outcomes in different individuals." },
      { heading:"8. Prevention and Control", content:"Infection prevention combines measures appropriate to the transmission route and setting. These include hand hygiene, safe water and food practices, vaccination, cleaning and disinfection, sterilisation of appropriate equipment, safe waste management, respiratory hygiene, appropriate personal protective equipment and isolation precautions when indicated. Antimicrobial medicines should be used appropriately; antibiotics do not treat viral infections. Public-health surveillance helps detect patterns and guide control measures." },
    ],
    [
      { heading:"Colonisation and invasion", explanation:"Adhesins help a pathogen attach to host cells or surfaces. Some organisms then invade tissues or cross barriers, while others remain on mucosal surfaces and cause effects through toxins or inflammation." },
      { heading:"Toxin-mediated damage", explanation:"Some bacteria produce exotoxins that interfere with host-cell processes. Other bacterial components, including lipopolysaccharide from many Gram-negative bacteria, can stimulate strong inflammatory responses." },
      { heading:"Transmission chain", explanation:"Infection spread requires an infectious agent, a reservoir or source, an exit route, a transmission pathway, a portal of entry and a susceptible host. Breaking one or more links can reduce transmission." },
    ],
    [
      { example:"Mycobacterium tuberculosis", explanation:"A bacterial pathogen that can cause tuberculosis, usually involving the lungs but sometimes other organs." },
      { example:"Plasmodium species", explanation:"Protozoan parasites transmitted by infected female Anopheles mosquitoes and responsible for malaria." },
      { example:"Influenza viruses", explanation:"Respiratory viruses transmitted mainly through respiratory particles and close-contact routes." },
      { example:"Candida species", explanation:"Yeasts that may be part of normal microbiota but can cause opportunistic infections." },
    ],
    ["Clinical diagnosis and appropriate treatment of infectious diseases.","Vaccination and community infection prevention.","Hospital infection-control procedures and safe laboratory practice.","Food, water and environmental hygiene.","Surveillance and outbreak investigation."],
    [
      { type:"flowchart", title:"Simplified chain of infection", steps:["Infectious agent","Reservoir or source","Portal of exit","Mode of transmission","Portal of entry","Susceptible host"] },
      { type:"diagram", title:"Host-pathogen outcome", parts:["Pathogen exposure and dose","Microbial attachment or colonisation","Host barriers and immune response","Microbial virulence factors","Possible outcomes: clearance, asymptomatic infection, disease or persistence"] },
    ],
    [
      { misconception:"Every infection causes symptoms.", correction:"Some infections are asymptomatic or subclinical, although transmission may still occur." },
      { misconception:"A pathogen always causes the same severity of disease.", correction:"Disease severity varies with microbial traits, host susceptibility, dose, route and environment." },
      { misconception:"Antibiotics treat all infectious diseases.", correction:"Antibiotics act against susceptible bacteria; they do not directly treat viral infections." },
      { misconception:"A microorganism found on a body surface must be causing disease.", correction:"It may be normal microbiota or transient contamination; interpretation requires clinical and laboratory context." },
    ],
    [
      { type:"short-answer", question:"Differentiate infection from infectious disease.", answer:"Infection is the establishment or presence of an infectious agent in a host; disease involves disruption of normal function with signs or symptoms, although infection may be asymptomatic." },
      { type:"short-answer", question:"Define virulence factor and give two examples.", answer:"A microbial feature contributing to disease potential; examples include adhesins, capsules, toxins and tissue-degrading enzymes." },
      { type:"essay", question:"Explain the chain of infection and how it can be interrupted.", answer:"The chain includes agent, reservoir, portal of exit, transmission route, portal of entry and susceptible host. Hand hygiene, sanitation, vaccination, protective equipment, safe food and water, isolation and vector control can interrupt relevant links." },
      { type:"critical-thinking", question:"Why can a member of the normal microbiota sometimes cause an opportunistic infection?", answer:"Changes in host immunity, disruption of normal barriers, antibiotic-related changes in microbial communities or movement to a normally sterile site can allow it to cause disease." },
    ],
    ["Infection does not always produce disease.","Pathogenicity and virulence describe different aspects of disease-causing ability.","Disease depends on interactions among pathogen, host and environment.","Prevention works by reducing exposure, interrupting transmission and strengthening host protection."]
  ),
  makeLesson(
    9,
    "Microbiology in Agriculture and Industry",
    55,
    ["Explain the roles of microorganisms in soil fertility and plant health.","Describe microbial applications in crop production and animal agriculture.","Explain the basic stages of industrial fermentation and bioprocessing.","Discuss quality control, contamination prevention and biosafety in microbial industries."],
    ["Soil microbiology","Biofertiliser","Biopesticide","Nitrogen fixation","Composting","Fermentation","Bioreactor","Inoculum","Downstream processing","Quality control"],
    [
      { heading:"1. Microorganisms in Agricultural Systems", content:"Agricultural microbiology studies microorganisms associated with soil, plants, animals and agricultural products. Microbes influence nutrient availability, soil structure, plant growth, disease and the decomposition of crop residues. Their activities can improve productivity and sustainability when suitable organisms and management practices are used. Microbial products are not automatic substitutes for good soil management, appropriate crop varieties or responsible farming." },
      { heading:"2. Soil Microorganisms and Nutrient Availability", content:"Soil contains bacteria, archaea, fungi, algae, protozoa and viruses. Bacteria and fungi decompose organic matter and release nutrients. Some microbes fix atmospheric nitrogen, while others convert nitrogen compounds through nitrification and denitrification. Mycorrhizal fungi form associations with plant roots and can improve access to phosphorus and water in many conditions. Soil microbial activity depends on moisture, temperature, pH, aeration, organic matter and land-management practices." },
      { heading:"3. Biofertilisers and Plant Growth-Promoting Microbes", content:"Biofertilisers are products containing selected living microorganisms that support plant nutrient acquisition or growth. Rhizobium inoculants can support nitrogen fixation in compatible legumes. Some free-living or root-associated bacteria contribute to nutrient mobilisation, produce plant-growth-regulating compounds or improve root development. Mycorrhizal fungi extend the effective absorptive area of roots. Product effectiveness depends on strain quality, crop compatibility, soil conditions, storage and correct application." },
      { heading:"4. Biological Control and Plant Health", content:"Some microorganisms suppress plant pathogens or pests. They may compete for nutrients and space, produce inhibitory compounds, parasitise pathogens or stimulate plant defence responses. Examples include selected Bacillus and Pseudomonas bacteria and Trichoderma fungi. Biological control should be evaluated for effectiveness, target specificity, environmental safety and compatibility with other agricultural practices." },
      { heading:"5. Livestock and Agricultural Waste Management", content:"Microorganisms support digestion in ruminant animals by fermenting plant fibres in the rumen. They are also used in silage fermentation, composting and treatment of animal wastes. Composting is a managed biological process in which microbial communities decompose organic materials, producing a more stable soil amendment. Proper temperature, moisture, aeration and feedstock balance influence compost quality and pathogen reduction." },
      { heading:"6. Principles of Industrial Microbiology", content:"Industrial microbiology uses microorganisms or their enzymes to produce useful materials on a controlled scale. Products include antibiotics, enzymes, organic acids, amino acids, vitamins, solvents, fermented foods and biofuels. A production strain should be stable, productive and suitable for the process. The organism is cultivated in a nutrient medium under controlled conditions, and the product is recovered and processed to meet quality requirements." },
      { heading:"7. Stages of a Fermentation Process", content:"A typical process includes strain selection, preparation of a pure inoculum, medium formulation, sterilisation of equipment and medium where required, inoculation, controlled cultivation, monitoring, harvest and downstream processing. Parameters may include temperature, pH, dissolved oxygen, agitation, aeration and nutrient concentration. Not all fermentations require oxygen; the process is designed around the metabolism of the production organism and desired product." },
      { heading:"8. Contamination, Quality and Biosafety", content:"Unwanted microorganisms can compete with the production strain, reduce yield, alter product quality or create safety risks. Industrial processes therefore use suitable cleaning, sterilisation, monitoring, validated procedures and quality-control testing. The required containment and oversight depend on the organism, product, scale and applicable regulations. Product purity, consistency, worker safety and environmental protection are central considerations." },
    ],
    [
      { heading:"Root nodule symbiosis", explanation:"Compatible rhizobia signal to legume roots, enter through infection structures and stimulate nodule formation. Within nodules, bacterial nitrogen fixation supplies reduced nitrogen to the plant in exchange for carbon compounds." },
      { heading:"Submerged fermentation", explanation:"A microorganism grows in a liquid nutrient medium inside a bioreactor. Sensors and control systems may regulate temperature, pH, mixing, aeration and feeding to support reproducible production." },
      { heading:"Downstream processing", explanation:"After cultivation, the product is separated from cells and medium, then concentrated and purified as required. The sequence depends on whether the product is secreted, cell-associated or part of the biomass." },
    ],
    [
      { example:"Rhizobium-legume association", explanation:"A biological nitrogen-fixation system supporting compatible leguminous crops." },
      { example:"Mycorrhizal fungi", explanation:"Root-associated fungi that can improve plant acquisition of phosphorus and water." },
      { example:"Trichoderma species", explanation:"Fungi used in some biological-control products and studies of plant-pathogen suppression." },
      { example:"Aspergillus niger", explanation:"An industrial fungus used in the production of citric acid and enzymes." },
      { example:"Bacillus species", explanation:"Some strains are used in enzyme production and biological control." },
    ],
    ["Biofertilisers and improved nutrient-use efficiency.","Biological control as part of integrated pest management.","Composting, silage and agricultural waste treatment.","Manufacture of antibiotics, enzymes, acids and other bioproducts.","Food and beverage fermentation at industrial scale."],
    [
      { type:"flowchart", title:"Industrial microbial production", steps:["Select and maintain a productive strain","Prepare inoculum and nutrient medium","Clean and sterilise the process equipment as required","Inoculate the production vessel","Control growth and product-forming conditions","Harvest and recover the product","Purify, test and package the final product"] },
      { type:"diagram", title:"Agricultural microbial support", parts:["Plant roots and surrounding rhizosphere","Nitrogen-fixing bacteria in compatible root nodules","Mycorrhizal fungal hyphae extending nutrient absorption","Decomposer microbes recycling organic matter","Biocontrol organisms interacting with plant pathogens"] },
    ],
    [
      { misconception:"All soil microorganisms are beneficial to crops.", correction:"Soil contains beneficial, neutral and harmful organisms; effects depend on species and context." },
      { misconception:"A biofertiliser will work equally well in every soil and crop.", correction:"Performance depends on strain-crop compatibility, environmental conditions, product quality and application." },
      { misconception:"Industrial fermentation always requires oxygen.", correction:"Some processes are aerobic and others are anaerobic; conditions depend on the organism and product." },
      { misconception:"Sterilisation and disinfection mean the same thing.", correction:"Sterilisation eliminates all forms of microbial life, including resistant spores, when properly validated; disinfection reduces or inactivates specified microorganisms on inanimate surfaces." },
    ],
    [
      { type:"short-answer", question:"What is a biofertiliser?", answer:"A preparation containing selected living microorganisms that improve plant nutrient availability or growth." },
      { type:"short-answer", question:"State four factors that may be controlled in a bioreactor.", answer:"Temperature, pH, dissolved oxygen, agitation, aeration and nutrient supply are examples." },
      { type:"essay", question:"Discuss the contributions of microorganisms to agriculture.", answer:"Microbes contribute to decomposition, nutrient cycling, nitrogen fixation, mycorrhizal nutrient uptake, biological control, silage fermentation, animal digestion and waste management." },
      { type:"critical-thinking", question:"Why is contamination control important in industrial fermentation?", answer:"Contaminants may consume nutrients, inhibit the production strain, reduce yield, alter product quality or introduce safety hazards." },
    ],
    ["Microorganisms influence soil fertility, plant health and livestock systems.","Biofertilisers and biological-control agents can support sustainable agriculture when properly selected and applied.","Industrial microbiology uses controlled microbial growth to manufacture valuable products.","Process control, contamination prevention, quality assurance and biosafety are essential."]
  ),
  makeLesson(
    10,
    "Laboratory Safety and Good Laboratory Practice",
    60,
    ["Explain the purpose of laboratory safety and good laboratory practice.","Identify common microbiological hazards and routes of exposure.","Describe appropriate personal protective equipment, hygiene and safe work practices.","Explain disinfection, sterilisation, waste segregation and incident reporting.","Recognise the importance of risk assessment and institutional biosafety procedures."],
    ["Biosafety","Biosecurity","Risk assessment","Personal protective equipment","Aseptic technique","Disinfection","Sterilisation","Decontamination","Sharps safety","Good laboratory practice","Incident reporting"],
    [
      { heading:"1. Why Laboratory Safety Matters", content:"Microbiology laboratories handle living organisms, clinical or environmental specimens, chemicals, glassware, heat sources and equipment. Hazards may cause infection, injury, chemical exposure or environmental contamination. Laboratory safety protects students, staff, visitors, the community and the environment. Safe work is a shared responsibility and must follow the institution's written procedures, supervisor instructions and applicable regulations." },
      { heading:"2. Hazard, Risk and Risk Assessment", content:"A hazard is something with the potential to cause harm. Risk considers the likelihood and severity of harm under particular circumstances. Risk assessment identifies the material or activity, possible exposure routes, people who may be affected, existing controls and additional measures required. Common exposure routes include inhalation of aerosols, splashes to eyes or mucous membranes, ingestion from contaminated hands, contact with broken skin and sharps injuries. The appropriate controls depend on the organism, procedure, quantity and setting." },
      { heading:"3. Biosafety and Biosecurity", content:"Biosafety refers to practices and containment measures that prevent accidental exposure to biological agents or their unintended release. Biosecurity concerns measures that prevent loss, theft, misuse or unauthorised access to biological materials and related information. Both require appropriate training, access control, accountability and institutional oversight. Students must never handle unfamiliar or potentially hazardous specimens outside authorised procedures." },
      { heading:"4. Personal Protective Equipment and Personal Hygiene", content:"Personal protective equipment (PPE) may include a laboratory coat, gloves, closed footwear and eye or face protection where the risk assessment requires them. PPE must be worn correctly, removed safely and not used outside designated laboratory areas. Hands should be washed before leaving the laboratory, after handling specimens, after removing gloves and whenever contamination is suspected. Eating, drinking, smoking, applying cosmetics and mouth pipetting are prohibited in microbiology work areas." },
      { heading:"5. Safe Work Practices and Aseptic Technique", content:"Aseptic technique reduces contamination of cultures, specimens, workers and the environment. Work surfaces should be prepared and disinfected according to local procedures. Cultures and specimens should be clearly labelled, securely contained and handled gently to minimise splashes and aerosols. Pipetting devices must be used; pipetting by mouth is never acceptable. Needles and other sharps should be avoided where possible and disposed of immediately in approved puncture-resistant containers. Work should not continue if a spill, equipment failure or unsafe condition makes the procedure uncontrolled." },
      { heading:"6. Disinfection, Sterilisation and Decontamination", content:"Cleaning physically removes soil and organic material and is often needed before disinfection or sterilisation. Disinfection reduces or inactivates specified microorganisms on inanimate surfaces but may not destroy bacterial spores. Sterilisation is a validated process intended to eliminate all forms of microbial life, including spores. An autoclave uses saturated steam under pressure and must be operated according to validated cycle requirements and institutional training. Chemical disinfectants must be selected and used at the correct concentration and contact time, with attention to compatibility and safety." },
      { heading:"7. Waste Management and Incident Response", content:"Microbiological waste must be segregated into the appropriate categories and treated or disposed of through approved institutional systems. Sharps belong in designated sharps containers, never in ordinary waste bags. Biological spills should be managed using the laboratory's spill-response procedure by trained personnel with suitable PPE. Exposure, injury, spills, equipment failures and near misses must be reported promptly to the supervisor or designated safety officer. Do not conceal incidents or improvise beyond your training." },
      { heading:"8. Good Laboratory Practice and Documentation", content:"Good laboratory practice includes following approved procedures, maintaining clean and organised workspaces, using calibrated equipment, checking reagent labels and expiry dates, recording observations accurately and documenting deviations. Samples should be traceable through unique identifiers and appropriate records. Results must not be invented, altered or selectively omitted. Training, supervision, maintenance, quality control and honest reporting support reliable science and safe laboratory work." },
    ],
    [
      { heading:"Hierarchy of controls", explanation:"Risk reduction should prioritise eliminating a hazard where possible, substituting safer materials or methods, using engineering controls, applying administrative procedures and then using PPE. PPE is important but should not be the only control." },
      { heading:"Autoclave sterilisation", explanation:"Saturated steam transfers heat efficiently and denatures essential cellular components. Effective sterilisation depends on validated temperature, pressure, exposure time, load arrangement and equipment performance; the cycle must follow local protocols." },
      { heading:"Hand hygiene", explanation:"Handwashing with soap and water physically removes soil and transient microorganisms. Technique, duration and timing matter; gloves do not replace hand hygiene." },
    ],
    [
      { example:"Laboratory coat", explanation:"Protects skin and clothing from routine splashes and contamination; it must remain in designated laboratory areas." },
      { example:"Autoclave", explanation:"Equipment used for validated steam sterilisation of suitable materials." },
      { example:"Sharps container", explanation:"A puncture-resistant container for needles, blades and other designated sharps." },
      { example:"Biological safety cabinet", explanation:"A specialised containment device that provides defined levels of personnel, product and environmental protection when correctly selected, certified and used." },
    ],
    ["Preventing laboratory-acquired infections and accidental exposure.","Protecting the reliability of cultures, specimens and experimental results.","Ensuring safe handling and disposal of microbiological waste.","Meeting institutional, professional and regulatory responsibilities."],
    [
      { type:"flowchart", title:"Basic risk-assessment sequence", steps:["Identify the biological or chemical hazard","Consider the procedure and exposure routes","Estimate likelihood and potential severity","Select controls using the hierarchy of controls","Confirm training, equipment and emergency arrangements","Review controls and report incidents or changes"] },
      { type:"comparison", title:"Cleaning, disinfection and sterilisation", items:["Cleaning: removes dirt and organic material","Disinfection: inactivates specified microorganisms on surfaces; spores may remain","Sterilisation: validated process intended to eliminate all forms of microbial life, including spores"] },
    ],
    [
      { misconception:"Wearing gloves means handwashing is unnecessary.", correction:"Gloves can be contaminated or damaged; hand hygiene is required at the appropriate times, including after glove removal." },
      { misconception:"Disinfection always kills bacterial spores.", correction:"Many disinfectants do not reliably destroy spores; sterilisation requires a validated process." },
      { misconception:"A laboratory coat can be worn outside the laboratory.", correction:"Protective clothing should remain in designated areas to avoid spreading contamination." },
      { misconception:"Small spills do not need to be reported.", correction:"All incidents and near misses must be handled and reported according to institutional procedures." },
    ],
    [
      { type:"short-answer", question:"Differentiate biosafety from biosecurity.", answer:"Biosafety prevents accidental exposure or release of biological agents; biosecurity prevents loss, theft, misuse or unauthorised access." },
      { type:"short-answer", question:"State four routes by which laboratory exposure may occur.", answer:"Inhalation of aerosols, splashes to eyes or mucous membranes, ingestion from contaminated hands, contact with broken skin and sharps injuries." },
      { type:"essay", question:"Explain the importance of good laboratory practice in microbiology.", answer:"GLP supports safety, contamination control, reliable records, traceability, equipment quality, reproducibility and ethical scientific reporting." },
      { type:"critical-thinking", question:"Why should a student report a near miss even when nobody was injured?", answer:"A near miss reveals a weakness in procedures or controls. Reporting allows the laboratory to correct the problem before it causes harm." },
    ],
    ["Laboratory safety protects people, samples and the environment.","Risk assessment guides the selection of appropriate controls.","PPE, hygiene, aseptic technique and safe waste handling reduce exposure.","Disinfection and sterilisation are different processes.","Good laboratory practice supports reliable, traceable and ethical scientific results."]
  ),
];

export default mic101AdditionalLessons;
