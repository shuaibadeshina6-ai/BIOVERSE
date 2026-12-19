import createLesson from "../../lessonStructure.js";

const lessons = [
  {
    title:"Taxonomy, Classification and Nomenclature",
    focus:"the foundations of microbial taxonomy",
    explanation:"Microbial taxonomy is the discipline concerned with describing, naming and classifying microorganisms. Its three closely related activities are classification, nomenclature and identification. Classification arranges organisms into groups according to shared characteristics and inferred relationships. Nomenclature assigns names under internationally accepted codes. Identification determines which known taxon an unknown isolate or sequence most closely represents. Taxonomic ranks commonly include domain, phylum, class, order, family, genus and species, although additional ranks may be used. A species is a fundamental unit, but species concepts and operational criteria differ among microbial groups because many microorganisms reproduce asexually and exchange genes horizontally. Modern taxonomy integrates phenotypic, genotypic and phylogenetic evidence rather than relying on one trait.",
    mechanism:"A taxonomic assignment is built by comparing a microorganism's observable and molecular characteristics with validated reference data, then placing it within a classification framework that reflects evidence and nomenclatural rules.",
    formula:"Taxonomy = classification + nomenclature + identification",
    example:"An unknown bacterial isolate may first be described by cell morphology and staining, then assessed using biochemical traits and sequence data before a taxonomic name is assigned.",
    application:"Reliable taxonomy supports clinical communication, epidemiological surveillance, biodiversity studies, food microbiology and the reproducible exchange of microbial information.",
    questions:[["Name the three major activities of taxonomy.","Classification, nomenclature and identification."],["How does classification differ from identification?","Classification organises organisms into groups; identification determines the identity or closest taxonomic placement of an unknown organism."],["Why is microbial species definition sometimes difficult?","Many microorganisms reproduce asexually, exchange genes and show extensive variation, so no single species criterion works universally."]]
  },
  {
    title:"Phenotypic and Genotypic Classification",
    focus:"phenotypic and molecular evidence in microbial classification",
    explanation:"Phenotypic classification uses expressed characteristics such as cell shape, arrangement, staining reaction, colony appearance, nutritional requirements, metabolic capabilities, enzyme activities and environmental tolerances. These traits are useful for routine identification and can connect classification to observable biology, but they may change with growth conditions and may be shared by unrelated organisms. Genotypic classification compares genetic material, including nucleotide composition, conserved genes and whole-genome sequences. Molecular data can reveal relationships that are not apparent from morphology or physiology. However, sequence similarity must be interpreted with appropriate markers, reference quality, genome context and evolutionary models. Strong classification combines independent evidence and recognises that horizontal gene transfer can complicate simple evolutionary patterns.",
    mechanism:"Phenotypic tests measure expressed properties, while genotypic methods compare inherited sequence information. Agreement across independent datasets increases confidence; disagreement signals that further analysis or a revised interpretation may be needed.",
    formula:"Polyphasic taxonomy = phenotypic evidence + genotypic evidence + phylogenetic context",
    example:"Two isolates may look alike under a microscope but differ substantially in genome sequence; molecular comparison can show that their similar appearance does not necessarily indicate close relationship.",
    application:"Combining phenotypic and genotypic methods improves identification of pathogens, industrial strains and environmental isolates and helps avoid misclassification based on one trait.",
    questions:[["Give three phenotypic characteristics used in bacterial classification.","Examples include cell morphology, Gram reaction, colony characteristics, biochemical reactions and nutritional requirements."],["What is one limitation of phenotypic classification?","Traits may vary with environmental conditions or be shared by unrelated organisms."],["Why combine phenotype and genotype?","Each provides different evidence; integration improves reliability and biological interpretation."]]
  },
  {
    title:"Modern Microbial Systematics",
    focus:"microbial systematics and evolutionary relationships",
    explanation:"Systematics studies microbial diversity and the evolutionary relationships among organisms. Taxonomy provides the practical framework for naming and classification, while systematics seeks to understand how groups are related and how diversity arose. Modern microbial systematics uses comparative genomics, conserved molecular markers, phylogenetic reconstruction, ecological information and carefully characterised phenotypes. Ribosomal RNA genes have been especially important because they occur widely and contain both conserved and variable regions. Whole-genome comparisons provide much richer information, but results depend on genome completeness, contamination, sampling and analytical methods. A classification is a scientific model that can be revised when new evidence changes the inferred relationships.",
    mechanism:"Homologous molecular sequences are aligned and compared. Shared changes are used to infer relatedness under an explicit evolutionary model, and the resulting tree is evaluated for support and sampling limitations.",
    formula:"Evolutionary inference: sequence alignment → evolutionary model → tree estimation → support assessment",
    example:"Comparisons of small-subunit ribosomal RNA sequences helped demonstrate that Archaea form a distinct major lineage separate from Bacteria.",
    application:"Systematics underpins microbial evolution research, metagenomic interpretation, discovery of novel taxa and the selection of suitable reference organisms.",
    questions:[["What is the central concern of systematics?","Understanding biological diversity and evolutionary relationships."],["Why are conserved genes useful in phylogeny?","They are broadly shared and contain regions suitable for comparison across organisms."],["Why can a phylogenetic tree change?","New taxa, improved sequences, different models or better analyses may alter the inferred relationships."]]
  },
  {
    title:"Bacterial Diversity",
    focus:"the structural, metabolic and ecological diversity of bacteria",
    explanation:"Bacteria are a highly diverse domain of prokaryotic organisms. They vary in cell shape, cell wall architecture, genome organisation, metabolism, motility, environmental tolerance and ecological function. Common morphologies include cocci, rods, curved rods and spiral forms, but morphology alone cannot define evolutionary relationships. Bacteria occupy soil, freshwater, oceans, sediments, extreme habitats, plants and animals. Their metabolisms include aerobic and anaerobic respiration, fermentation, photosynthesis and numerous specialised pathways. Many are essential decomposers and nutrient transformers; others form beneficial symbioses or cause disease. Traditional group names are useful in teaching, but bacterial classification continues to change as genome-scale evidence reshapes relationships.",
    mechanism:"Bacterial diversity reflects evolutionary variation in cellular structures, metabolic pathways and regulatory systems, shaped by mutation, selection, gene transfer, drift and ecological interactions.",
    formula:"Bacterial ecological role = metabolic capability × environmental conditions × community interactions",
    example:"Cyanobacteria perform oxygenic photosynthesis, while many heterotrophic bacteria decompose organic matter and recycle nutrients.",
    application:"Understanding bacterial diversity supports environmental monitoring, biotechnology, agriculture, food production, clinical microbiology and conservation of microbial resources.",
    questions:[["Why is cell shape insufficient for bacterial identification?","Different lineages can share similar shapes, and morphology alone provides limited discriminatory evidence."],["Name two broad bacterial metabolic lifestyles.","Examples include aerobic respiration, anaerobic respiration, fermentation and oxygenic photosynthesis."],["Give one beneficial ecological role of bacteria.","Decomposition, nitrogen transformation, nutrient cycling or photosynthetic primary production."]]
  },
  {
    title:"Archaea and Their Characteristics",
    focus:"the distinctive biology and diversity of Archaea",
    explanation:"Archaea are prokaryotic microorganisms that form a domain distinct from Bacteria. They lack a membrane-bound nucleus but differ from bacteria in important molecular and biochemical features. Archaeal membranes contain ether-linked isoprenoid lipids, and their cell walls do not contain bacterial peptidoglycan. Their information-processing machinery has several features more similar to eukaryotes than to bacteria. Some archaea are methanogens, producing methane under anaerobic conditions; others are extreme halophiles or thermophiles. Archaea are not restricted to extreme environments and are widespread in oceans, soils, sediments and animal-associated communities. Their ecological importance includes carbon and nitrogen transformations.",
    mechanism:"Archaeal membrane chemistry, information-processing systems and metabolic pathways reflect a distinct evolutionary history. Adaptations such as membrane lipid composition and specialised enzymes permit activity in diverse environmental conditions.",
    formula:"Archaeal membrane lipids: glycerol–ether linkages with isoprenoid chains",
    example:"Methanogenic archaea produce methane during anaerobic metabolism and contribute to carbon cycling in wetlands, sediments and digestive systems.",
    application:"Archaeal biology is important in environmental microbiology, methane cycling, evolution, biotechnology and understanding the diversity of cellular life.",
    questions:[["State two features distinguishing Archaea from Bacteria.","Archaea have ether-linked isoprenoid membrane lipids and lack bacterial peptidoglycan; their transcription machinery also differs."],["What are methanogens?","Archaea that produce methane as part of their energy metabolism."],["Are all archaea extremophiles?","No. Many archaea inhabit ordinary marine, soil and host-associated environments."]]
  },
  {
    title:"Major Bacterial Groups",
    focus:"major bacterial lineages and their distinguishing features",
    explanation:"Bacterial diversity is organised into many phyla and smaller taxonomic groups. Traditional introductory descriptions often discuss Proteobacteria (now commonly treated within Pseudomonadota in updated nomenclature), Firmicutes (Bacillota), Actinobacteria (Actinomycetota) and Cyanobacteria, among many others. These broad groups include organisms with varied shapes, cell envelope properties, metabolisms and ecological roles. Gram reaction can be useful but does not map perfectly onto evolutionary groupings. Some lineages contain medically important pathogens, while others are essential soil organisms, symbionts, fermenters or photosynthetic microbes. Classification names may change as taxonomic systems are revised; students should understand both familiar traditional terms and current nomenclature used by their course or reference source.",
    mechanism:"Lineages are recognised through shared evolutionary ancestry supported by conserved molecular markers and genome comparisons, with phenotypic and ecological traits helping describe their biological diversity.",
    formula:"Reliable group assignment = comparative molecular evidence + validated phenotype + current nomenclature",
    example:"Cyanobacteria are oxygenic phototrophs; many Actinobacteria are high-GC Gram-positive bacteria and include soil decomposers and antibiotic producers.",
    application:"Knowledge of major groups supports clinical identification, environmental surveys, industrial strain selection and interpretation of microbial diversity databases.",
    questions:[["Name four commonly taught major bacterial groups.","Proteobacteria/Pseudomonadota, Firmicutes/Bacillota, Actinobacteria/Actinomycetota and Cyanobacteria."],["What is a key metabolic feature of Cyanobacteria?","Oxygenic photosynthesis."],["Why should older and newer bacterial group names both be recognised?","Taxonomy is revised as evidence improves, while older names remain common in textbooks and scientific literature."]]
  },
  {
    title:"Fungal Diversity",
    focus:"the diversity, structure and ecological roles of fungi",
    explanation:"Fungi are eukaryotic organisms that obtain nutrients by absorption. They include unicellular yeasts, filamentous moulds and larger forms such as mushrooms. Fungal cell walls commonly contain chitin and glucans, while their membranes contain ergosterol. Filamentous fungi grow as hyphae, which collectively form a mycelium; hyphae may be septate or coenocytic. Fungi reproduce through asexual and sexual spores, budding or other specialised processes. They are major decomposers, plant symbionts, food organisms and industrial producers, while some cause disease in plants, animals and humans. Fungal classification increasingly uses molecular phylogeny alongside morphology and reproductive biology.",
    mechanism:"Fungal hyphae extend by polar growth and secrete enzymes that digest external substrates; soluble products are absorbed across the cell surface. Reproductive structures produce spores that disperse and establish new growth when conditions permit.",
    formula:"Hyphal network (mycelium) = interconnected or branching fungal hyphae",
    example:"Yeasts such as Saccharomyces are unicellular fungi used in fermentation, whereas moulds such as Aspergillus grow as branching hyphae.",
    application:"Fungi are important in food fermentation, antibiotic and enzyme production, decomposition, plant health, biotechnology and medical mycology.",
    questions:[["What is a hypha?","A tubular filament that forms the basic structural unit of many filamentous fungi."],["What substance is commonly present in fungal cell walls?","Chitin, together with glucans and other components."],["Give two ecological or industrial roles of fungi.","Decomposition, plant symbiosis, fermentation, enzyme production or antibiotic production."]]
  },
  {
    title:"Protozoan Diversity",
    focus:"the diversity and biology of protozoan microorganisms",
    explanation:"Protozoa are a broad traditional grouping of mostly unicellular eukaryotic microorganisms, many of which are heterotrophic. They inhabit freshwater, marine, soil and host-associated environments. Movement may occur by flagella, cilia, pseudopodia or gliding mechanisms, although some stages are non-motile. Life cycles can include trophozoite, cyst or other specialised stages. Some protozoa are free-living predators that regulate bacterial populations; others are parasites responsible for diseases in humans and animals. The term protozoa is convenient in introductory teaching but does not represent one single natural evolutionary lineage in modern eukaryotic classification. Modern systematics places these organisms in diverse eukaryotic groups.",
    mechanism:"Protozoan feeding may involve phagocytosis, uptake of dissolved nutrients or specialised host interactions. Motility structures support movement, feeding and environmental responses, while cyst formation in some species supports survival and transmission.",
    formula:"Trophic role: protozoan grazing can regulate bacterial abundance and transfer microbial biomass through food webs.",
    example:"Amoeboid protozoa use pseudopodia for movement and engulfment, while ciliates use coordinated ciliary beating for locomotion and feeding.",
    application:"Protozoan biology informs parasitology, water quality monitoring, aquatic ecology, soil food-web studies and understanding microbial predation.",
    questions:[["Why is 'protozoa' considered a traditional grouping?","The organisms grouped under the term do not form one single evolutionary lineage."],["Name two structures used for protozoan movement.","Flagella, cilia and pseudopodia."],["What is a cyst stage?","A specialised, often resistant life-cycle stage that can support survival or transmission in some protozoa."]]
  },
  {
    title:"Microscopic Algae",
    focus:"microscopic photosynthetic eukaryotes and their ecological roles",
    explanation:"Microscopic algae are photosynthetic organisms found mainly in aquatic and moist environments. The term includes diverse eukaryotic lineages rather than one single taxonomic group. They contain chlorophyll and, depending on the lineage, additional pigments that influence light absorption and colour. Many are unicellular or colonial, while others form filaments or more complex thalli. Through photosynthesis, microscopic algae fix carbon dioxide into organic matter and release oxygen in oxygenic photosynthesis. They form the base of many aquatic food webs and contribute substantially to global primary production. Algal blooms may be harmless, beneficial or harmful depending on the organisms and conditions; some species produce toxins or cause oxygen depletion when biomass decomposes.",
    mechanism:"Light energy drives photosynthetic electron transport and carbon fixation. The resulting organic compounds support algal growth and become available to consumers and microbial decomposers.",
    formula:"Simplified oxygenic photosynthesis: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂",
    example:"Diatoms possess silica-containing cell walls and are important primary producers in freshwater and marine ecosystems.",
    application:"Microscopic algae are studied in aquatic ecology, biofuel research, food and feed production, carbon cycling and water quality assessment.",
    questions:[["Why are microscopic algae ecologically important?","They perform primary production, fix carbon and support aquatic food webs."],["What are diatoms known for?","Their distinctive silica-containing cell walls, called frustules."],["Can algal blooms affect water quality?","Yes. Some blooms produce toxins or lead to oxygen depletion during decomposition."]]
  },
  {
    title:"Morphological and Biochemical Identification",
    focus:"classical laboratory approaches to microbial identification",
    explanation:"Morphological identification examines cell shape, size, arrangement, motility, colony appearance and staining reactions. Microscopy and staining can provide rapid preliminary information, but appearance is affected by culture conditions, age and preparation. Biochemical identification assesses metabolic capabilities and enzyme activities, such as carbohydrate utilisation, substrate hydrolysis or production of characteristic metabolic products. A profile of several tests is generally more informative than a single reaction. Identification requires appropriate controls, pure cultures where relevant, standardised methods and reliable reference databases. Classical methods remain useful, but ambiguous or high-consequence identifications may require molecular confirmation.",
    mechanism:"A diagnostic profile is generated by observing reproducible reactions under defined conditions and comparing the combined pattern with validated reference characteristics.",
    formula:"Identification confidence increases when independent diagnostic characteristics agree.",
    example:"Cell morphology and Gram reaction can narrow possibilities for a bacterial isolate, while a panel of biochemical reactions provides additional discriminatory evidence.",
    application:"Classical identification supports teaching laboratories, food and water testing, clinical microbiology and preliminary characterisation of environmental isolates.",
    questions:[["Why is colony morphology alone insufficient for species identification?","Many organisms produce similar colonies, and appearance changes with medium and incubation conditions."],["Why use several biochemical tests?","A combined profile is more discriminatory and less vulnerable to an atypical single reaction."],["What is the purpose of a control in a biochemical test?","It verifies that the test reagents and procedure produce the expected response."]]
  }
];

export const mic201Lessons01to10 = lessons.map((lesson, index) => createLesson({
  id:`mic201-${String(index+1).padStart(2,"0")}`,
  courseCode:"MIC201",
  courseTitle:"Microbial Diversity and Systematics",
  title:lesson.title,
  academicLevel:"200L",
  learningObjectives:[
    `Explain the major concepts and evidence involved in ${lesson.focus}.`,
    "Compare relevant microbial groups, methods or biological properties.",
    "Interpret examples using current microbiological terminology.",
    "Evaluate limitations of the evidence or classification method."
  ],
  keyConcepts:[lesson.focus,"Microbial diversity and evolutionary evidence","Phenotypic and molecular characteristics","Identification, interpretation and limitations"],
  detailedExplanation:[
    {heading:"Core concepts",content:lesson.explanation},
    {heading:"Scientific interpretation",content:"Microbial classification is evidence-based and changes as sampling, sequencing and analytical methods improve. A characteristic that is useful for identification is not automatically proof of common ancestry. Interpret names and groupings in the context of the reference system and date of publication."},
    {heading:"Connecting structure, function and ecology",content:"Microbial traits influence how organisms obtain nutrients, interact with other organisms, occupy habitats and respond to environmental pressures. Linking these dimensions gives a more complete understanding than memorising names alone."}
  ],
  scientificMechanisms:[
    {heading:"Biological basis",explanation:lesson.mechanism},
    {heading:"Evidence and validation",explanation:"Use multiple independent observations, appropriate reference strains or sequence databases, suitable controls and transparent methods. Unexpected or conflicting evidence should prompt review rather than forced assignment."}
  ],
  equationsAndFormulas:[{name:"Key relationship",expression:lesson.formula,meaning:"A concise summary of a central taxonomic, ecological or biological relationship discussed in the lesson."}],
  scientificExamples:[{example:lesson.example,explanation:"The example illustrates how a microbial characteristic or method contributes to understanding diversity. It should be interpreted alongside other relevant evidence."}],
  realWorldApplications:[lesson.application,"Accurate microbial systematics supports the organisation and interpretation of scientific collections, sequence databases and research findings."],
  diagramsAndIllustrations:[
    {type:"flowchart",title:"Evidence-based microbial study",steps:["Define the organism or group under investigation","Collect reliable phenotypic and/or molecular evidence","Compare observations with validated references","Assess agreement and possible limitations","Assign a cautious identification or interpretation","Record the evidence and nomenclature used"]},
    {type:"comparison",title:"Evidence types in microbial systematics",items:["Morphology: shape, arrangement and visible structures","Physiology: growth conditions and metabolic capabilities","Biochemistry: enzymes and substrate transformations","Molecular data: genes, genomes and inferred evolutionary relationships"]}
  ],
  commonMisconceptions:[
    {misconception:"Microorganisms with similar shapes must be closely related.",correction:"Similar morphology can evolve independently; molecular and other evidence is needed to assess evolutionary relationships."},
    {misconception:"One test or one gene always gives a definitive microbial identity.",correction:"Identification depends on method suitability, reference quality, organism group and agreement across independent evidence."},
    {misconception:"All organisms traditionally called protozoa form one natural taxonomic group.",correction:"The traditional term groups diverse eukaryotic lineages and is not a single monophyletic group."}
  ],
  revisionQuestions:lesson.questions.map((item,index)=>({type:index===2?"application":"short-answer",question:item[0],answer:item[1]})),
  lessonSummary:[lesson.focus+" is central to describing and interpreting microbial diversity.",lesson.mechanism,"Reliable conclusions integrate evidence, use current terminology and acknowledge methodological limitations."],
  references:["Madigan et al. Brock Biology of Microorganisms. Pearson.","Willey, Sherwood and Woolverton. Prescott's Microbiology. McGraw-Hill.","Bergey's Manual of Systematics of Archaea and Bacteria. Wiley.","Parker, T. J. and Garrity, G. M. (eds.). Bergey's Manual of Systematic Bacteriology."]
}));

export default mic201Lessons01to10;
