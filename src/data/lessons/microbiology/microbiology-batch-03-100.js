import createLesson from "../../lessonStructure.js";

// BIOVERSE — Batch 03: 100 advanced microbiology lessons (MIC403–MIC406, MIC501–MIC506).
// Topic titles and course alignment follow src/data/courses/microbiology.js.
const topics = [
  {
    "courseCode": "MIC403",
    "courseTitle": "Industrial and Applied Microbiology",
    "academicLevel": "400L",
    "title": "Industrial Microbial Systems",
    "focus": "Compare microbial production systems by organism, substrate, reactor configuration, product destination and operating constraints.",
    "serial": 1
  },
  {
    "courseCode": "MIC403",
    "courseTitle": "Industrial and Applied Microbiology",
    "academicLevel": "400L",
    "title": "Industrial Strain Development",
    "focus": "Evaluate screening, selection and improvement strategies using productivity, stability, safety and reproducibility criteria.",
    "serial": 2
  },
  {
    "courseCode": "MIC403",
    "courseTitle": "Industrial and Applied Microbiology",
    "academicLevel": "400L",
    "title": "Industrial Microbial Product Development",
    "focus": "Connect target-product properties to strain choice, process design, recovery strategy, quality specifications and market use.",
    "serial": 3
  },
  {
    "courseCode": "MIC403",
    "courseTitle": "Industrial and Applied Microbiology",
    "academicLevel": "400L",
    "title": "Bioreactor Design and Scale-Up",
    "focus": "Explain vessel geometry, mixing, aeration, heat transfer, shear and scale-dependent gradients in reactor design.",
    "serial": 4
  },
  {
    "courseCode": "MIC403",
    "courseTitle": "Industrial and Applied Microbiology",
    "academicLevel": "400L",
    "title": "Bioprocess Kinetics and Optimisation",
    "focus": "Use growth, substrate-consumption and product-formation kinetics to identify limiting variables and optimise process performance.",
    "serial": 5
  },
  {
    "courseCode": "MIC403",
    "courseTitle": "Industrial and Applied Microbiology",
    "academicLevel": "400L",
    "title": "Process Monitoring and Control",
    "focus": "Interpret sensor measurements, control loops, alarms and process trends for maintaining a reproducible fermentation.",
    "serial": 6
  },
  {
    "courseCode": "MIC403",
    "courseTitle": "Industrial and Applied Microbiology",
    "academicLevel": "400L",
    "title": "Industrial Microbial Products",
    "focus": "Classify primary and secondary metabolites, biomass products, enzymes and biopolymers by formation pattern and use.",
    "serial": 7
  },
  {
    "courseCode": "MIC403",
    "courseTitle": "Industrial and Applied Microbiology",
    "academicLevel": "400L",
    "title": "Antibiotics and Pharmaceutical Products",
    "focus": "Explain microbial production of pharmaceutical metabolites and the influence of strain, fermentation and purification.",
    "serial": 8
  },
  {
    "courseCode": "MIC403",
    "courseTitle": "Industrial and Applied Microbiology",
    "academicLevel": "400L",
    "title": "Industrial Enzymes and Organic Acids",
    "focus": "Relate enzyme specificity and microbial acid pathways to production, recovery, formulation and industrial application.",
    "serial": 9
  },
  {
    "courseCode": "MIC403",
    "courseTitle": "Industrial and Applied Microbiology",
    "academicLevel": "400L",
    "title": "Biofuels and Biobased Chemicals",
    "focus": "Compare microbial routes for bioethanol, biogas and platform chemicals using feedstock, yield, process and sustainability criteria.",
    "serial": 10
  },
  {
    "courseCode": "MIC404",
    "courseTitle": "Advanced Food and Dairy Microbiology",
    "academicLevel": "400L",
    "title": "Microbial Communities in Food",
    "focus": "Analyse food-associated communities as interacting populations shaped by nutrients, processing, storage and microbial competition.",
    "serial": 11
  },
  {
    "courseCode": "MIC404",
    "courseTitle": "Advanced Food and Dairy Microbiology",
    "academicLevel": "400L",
    "title": "Food Spoilage Ecology",
    "focus": "Relate food matrix, storage conditions and microbial succession to spoilage pathways and product rejection.",
    "serial": 12
  },
  {
    "courseCode": "MIC404",
    "courseTitle": "Advanced Food and Dairy Microbiology",
    "academicLevel": "400L",
    "title": "Predictive Food Microbiology",
    "focus": "Interpret predictive models for microbial growth, survival and inactivation while recognising model assumptions and validation needs.",
    "serial": 13
  },
  {
    "courseCode": "MIC404",
    "courseTitle": "Advanced Food and Dairy Microbiology",
    "academicLevel": "400L",
    "title": "Pathogen Survival in Food Systems",
    "focus": "Evaluate how food composition, processing, stress adaptation and storage affect pathogen survival and exposure.",
    "serial": 14
  },
  {
    "courseCode": "MIC404",
    "courseTitle": "Advanced Food and Dairy Microbiology",
    "academicLevel": "400L",
    "title": "Foodborne Outbreak Investigation",
    "focus": "Integrate case definitions, exposure histories, specimen testing, traceback and epidemiological evidence in outbreak investigation.",
    "serial": 15
  },
  {
    "courseCode": "MIC404",
    "courseTitle": "Advanced Food and Dairy Microbiology",
    "academicLevel": "400L",
    "title": "Microbial Risk Assessment",
    "focus": "Apply hazard identification, exposure assessment, dose-response reasoning and risk characterisation to food hazards.",
    "serial": 16
  },
  {
    "courseCode": "MIC404",
    "courseTitle": "Advanced Food and Dairy Microbiology",
    "academicLevel": "400L",
    "title": "Starter Cultures and Their Selection",
    "focus": "Assess starter strains for identity, technological performance, safety, phage resistance and consistent fermentation.",
    "serial": 17
  },
  {
    "courseCode": "MIC404",
    "courseTitle": "Advanced Food and Dairy Microbiology",
    "academicLevel": "400L",
    "title": "Protective Cultures and Bacteriocins",
    "focus": "Explain competitive exclusion, acidification and bacteriocin activity as complementary food biopreservation mechanisms.",
    "serial": 18
  },
  {
    "courseCode": "MIC404",
    "courseTitle": "Advanced Food and Dairy Microbiology",
    "academicLevel": "400L",
    "title": "Emerging Food Preservation Technologies",
    "focus": "Compare high-pressure processing, pulsed electric fields and other emerging methods by mechanism, product quality and validation.",
    "serial": 19
  },
  {
    "courseCode": "MIC404",
    "courseTitle": "Advanced Food and Dairy Microbiology",
    "academicLevel": "400L",
    "title": "Food Safety Auditing and Traceability",
    "focus": "Evaluate audit evidence, supplier controls, batch records and traceability systems for preventive food safety.",
    "serial": 20
  },
  {
    "courseCode": "MIC405",
    "courseTitle": "Microbial Biotechnology and Genetic Engineering",
    "academicLevel": "400L",
    "title": "Recombinant DNA Technology",
    "focus": "Explain DNA isolation, restriction or assembly strategies, ligation, transformation and verification in recombinant workflows.",
    "serial": 21
  },
  {
    "courseCode": "MIC405",
    "courseTitle": "Microbial Biotechnology and Genetic Engineering",
    "academicLevel": "400L",
    "title": "Vectors and Expression Constructs",
    "focus": "Compare vector elements including origins, selectable markers, promoters, tags and regulatory sequences.",
    "serial": 22
  },
  {
    "courseCode": "MIC405",
    "courseTitle": "Microbial Biotechnology and Genetic Engineering",
    "academicLevel": "400L",
    "title": "Host Systems for Recombinant Expression",
    "focus": "Select bacterial, yeast or other host systems according to folding, modification, toxicity, secretion and scale requirements.",
    "serial": 23
  },
  {
    "courseCode": "MIC405",
    "courseTitle": "Microbial Biotechnology and Genetic Engineering",
    "academicLevel": "400L",
    "title": "Gene Cloning and Functional Analysis",
    "focus": "Connect cloning design with sequence verification, expression analysis, controls and functional evidence.",
    "serial": 24
  },
  {
    "courseCode": "MIC405",
    "courseTitle": "Microbial Biotechnology and Genetic Engineering",
    "academicLevel": "400L",
    "title": "Genome Editing Concepts",
    "focus": "Explain targeted genome modification, guide-directed recognition, repair outcomes and the importance of off-target assessment.",
    "serial": 25
  },
  {
    "courseCode": "MIC405",
    "courseTitle": "Microbial Biotechnology and Genetic Engineering",
    "academicLevel": "400L",
    "title": "Metabolic Engineering",
    "focus": "Analyse pathway balancing, precursor supply, cofactor demand and competing fluxes in engineered microbial metabolism.",
    "serial": 26
  },
  {
    "courseCode": "MIC405",
    "courseTitle": "Microbial Biotechnology and Genetic Engineering",
    "academicLevel": "400L",
    "title": "Recombinant Proteins and Biopharmaceuticals",
    "focus": "Evaluate expression, folding, purification, potency, impurity control and quality requirements for recombinant biologics.",
    "serial": 27
  },
  {
    "courseCode": "MIC405",
    "courseTitle": "Microbial Biotechnology and Genetic Engineering",
    "academicLevel": "400L",
    "title": "Agricultural and Environmental Biotechnology",
    "focus": "Assess microbial applications in plant health, nutrient cycling, pollutant treatment and environmental monitoring.",
    "serial": 28
  },
  {
    "courseCode": "MIC405",
    "courseTitle": "Microbial Biotechnology and Genetic Engineering",
    "academicLevel": "400L",
    "title": "Microbial Biosensors and Diagnostic Applications",
    "focus": "Explain biological recognition elements, signal transduction, calibration, detection limits and analytical validation.",
    "serial": 29
  },
  {
    "courseCode": "MIC405",
    "courseTitle": "Microbial Biotechnology and Genetic Engineering",
    "academicLevel": "400L",
    "title": "Ethical and Regulatory Issues",
    "focus": "Evaluate containment, environmental release, consent, transparency, intellectual property and regulatory oversight in biotechnology.",
    "serial": 30
  },
  {
    "courseCode": "MIC406",
    "courseTitle": "Antimicrobial Agents, Resistance and Stewardship",
    "academicLevel": "400L",
    "title": "Classification of Antimicrobial Agents",
    "focus": "Classify antibacterial, antifungal, antiviral and antiparasitic agents by target, spectrum and therapeutic context.",
    "serial": 31
  },
  {
    "courseCode": "MIC406",
    "courseTitle": "Antimicrobial Agents, Resistance and Stewardship",
    "academicLevel": "400L",
    "title": "Inhibition of Cell Wall and Membrane Functions",
    "focus": "Explain how antimicrobial compounds disrupt peptidoglycan synthesis or membrane integrity and why selectivity matters.",
    "serial": 32
  },
  {
    "courseCode": "MIC406",
    "courseTitle": "Antimicrobial Agents, Resistance and Stewardship",
    "academicLevel": "400L",
    "title": "Inhibition of Protein and Nucleic Acid Synthesis",
    "focus": "Compare drug targets in ribosomes, DNA replication and RNA synthesis, including selective toxicity and resistance.",
    "serial": 33
  },
  {
    "courseCode": "MIC406",
    "courseTitle": "Antimicrobial Agents, Resistance and Stewardship",
    "academicLevel": "400L",
    "title": "Intrinsic and Acquired Resistance",
    "focus": "Distinguish species-associated intrinsic traits from resistance acquired through mutation or genetic exchange.",
    "serial": 34
  },
  {
    "courseCode": "MIC406",
    "courseTitle": "Antimicrobial Agents, Resistance and Stewardship",
    "academicLevel": "400L",
    "title": "Enzymatic Inactivation and Target Modification",
    "focus": "Explain drug degradation or modification and target alteration as mechanisms that reduce antimicrobial activity.",
    "serial": 35
  },
  {
    "courseCode": "MIC406",
    "courseTitle": "Antimicrobial Agents, Resistance and Stewardship",
    "academicLevel": "400L",
    "title": "Efflux Pumps, Reduced Permeability and Biofilms",
    "focus": "Analyse reduced intracellular drug exposure through transport, membrane permeability and biofilm-associated tolerance.",
    "serial": 36
  },
  {
    "courseCode": "MIC406",
    "courseTitle": "Antimicrobial Agents, Resistance and Stewardship",
    "academicLevel": "400L",
    "title": "Principles of Susceptibility Testing",
    "focus": "Explain standardised inoculum, media, incubation, endpoints, controls and interpretive standards in susceptibility testing.",
    "serial": 37
  },
  {
    "courseCode": "MIC406",
    "courseTitle": "Antimicrobial Agents, Resistance and Stewardship",
    "academicLevel": "400L",
    "title": "Minimum Inhibitory Concentration and Interpretation",
    "focus": "Interpret MIC values in relation to organism, drug exposure, breakpoints and clinical context.",
    "serial": 38
  },
  {
    "courseCode": "MIC406",
    "courseTitle": "Antimicrobial Agents, Resistance and Stewardship",
    "academicLevel": "400L",
    "title": "Resistance Surveillance and Molecular Detection",
    "focus": "Compare phenotypic surveillance with molecular detection and explain sampling and interpretation limitations.",
    "serial": 39
  },
  {
    "courseCode": "MIC406",
    "courseTitle": "Antimicrobial Agents, Resistance and Stewardship",
    "academicLevel": "400L",
    "title": "One Health and the Future of Antimicrobial Resistance",
    "focus": "Integrate human, animal, food and environmental pathways in resistance prevention and surveillance.",
    "serial": 40
  },
  {
    "courseCode": "MIC501",
    "courseTitle": "Advanced Microbial Physiology and Biochemistry",
    "academicLevel": "500L–600L",
    "title": "Integration of Central Metabolic Pathways",
    "focus": "Trace carbon flow through glycolysis, pentose phosphate pathways, Entner-Doudoroff routes and central biosynthetic nodes.",
    "serial": 41
  },
  {
    "courseCode": "MIC501",
    "courseTitle": "Advanced Microbial Physiology and Biochemistry",
    "academicLevel": "500L–600L",
    "title": "Metabolic Flux and Cellular Resource Allocation",
    "focus": "Interpret flux as a network property shaped by enzyme capacity, thermodynamics, regulation and cellular resource limits.",
    "serial": 42
  },
  {
    "courseCode": "MIC501",
    "courseTitle": "Advanced Microbial Physiology and Biochemistry",
    "academicLevel": "500L–600L",
    "title": "Regulation of Carbon and Nitrogen Metabolism",
    "focus": "Explain global and pathway-specific regulation coordinating carbon utilisation, nitrogen assimilation and nutrient preference.",
    "serial": 43
  },
  {
    "courseCode": "MIC501",
    "courseTitle": "Advanced Microbial Physiology and Biochemistry",
    "academicLevel": "500L–600L",
    "title": "Electron Transport and Energy Conservation",
    "focus": "Relate electron donors, carriers, terminal acceptors and proton motive force to microbial energy conservation.",
    "serial": 44
  },
  {
    "courseCode": "MIC501",
    "courseTitle": "Advanced Microbial Physiology and Biochemistry",
    "academicLevel": "500L–600L",
    "title": "Oxidative and Substrate-Level Phosphorylation",
    "focus": "Compare ATP generation through chemiosmotic coupling with direct phosphate transfer to ADP.",
    "serial": 45
  },
  {
    "courseCode": "MIC501",
    "courseTitle": "Advanced Microbial Physiology and Biochemistry",
    "academicLevel": "500L–600L",
    "title": "Alternative Energy Metabolism",
    "focus": "Evaluate fermentation, anaerobic respiration, phototrophy and chemolithotrophy in contrasting microbial niches.",
    "serial": 46
  },
  {
    "courseCode": "MIC501",
    "courseTitle": "Advanced Microbial Physiology and Biochemistry",
    "academicLevel": "500L–600L",
    "title": "Heat, Cold and Osmotic Stress Responses",
    "focus": "Explain membrane adaptation, chaperones, compatible solutes and regulatory responses under physical stress.",
    "serial": 47
  },
  {
    "courseCode": "MIC501",
    "courseTitle": "Advanced Microbial Physiology and Biochemistry",
    "academicLevel": "500L–600L",
    "title": "Oxidative Stress and Antioxidant Systems",
    "focus": "Analyse reactive oxygen species formation, cellular damage and enzymatic or non-enzymatic defence systems.",
    "serial": 48
  },
  {
    "courseCode": "MIC501",
    "courseTitle": "Advanced Microbial Physiology and Biochemistry",
    "academicLevel": "500L–600L",
    "title": "Starvation and Persistence",
    "focus": "Distinguish growth arrest, stringent responses, persister phenotypes and long-term survival during nutrient limitation.",
    "serial": 49
  },
  {
    "courseCode": "MIC501",
    "courseTitle": "Advanced Microbial Physiology and Biochemistry",
    "academicLevel": "500L–600L",
    "title": "Systems Biology and Microbial Physiology",
    "focus": "Integrate genome-scale, transcriptomic, proteomic, metabolomic and flux data to interpret microbial physiology.",
    "serial": 50
  },
  {
    "courseCode": "MIC502",
    "courseTitle": "Advanced Medical and Clinical Microbiology",
    "academicLevel": "500L–600L",
    "title": "Molecular Determinants of Pathogenesis",
    "focus": "Connect adhesins, secretion systems, toxins, invasion factors and immune evasion to pathogen-specific disease mechanisms.",
    "serial": 51
  },
  {
    "courseCode": "MIC502",
    "courseTitle": "Advanced Medical and Clinical Microbiology",
    "academicLevel": "500L–600L",
    "title": "Host Susceptibility and Disease Outcomes",
    "focus": "Evaluate age, immunity, genetics, comorbidities, microbiota and exposure as interacting determinants of disease.",
    "serial": 52
  },
  {
    "courseCode": "MIC502",
    "courseTitle": "Advanced Medical and Clinical Microbiology",
    "academicLevel": "500L–600L",
    "title": "Persistent, Latent and Recurrent Infections",
    "focus": "Compare mechanisms of persistence, latency, relapse and reinfection using organism and host evidence.",
    "serial": 53
  },
  {
    "courseCode": "MIC502",
    "courseTitle": "Advanced Medical and Clinical Microbiology",
    "academicLevel": "500L–600L",
    "title": "Molecular Diagnostic Platforms",
    "focus": "Compare PCR, amplification, sequencing and hybridisation methods by target, workflow, sensitivity and limitations.",
    "serial": 54
  },
  {
    "courseCode": "MIC502",
    "courseTitle": "Advanced Medical and Clinical Microbiology",
    "academicLevel": "500L–600L",
    "title": "Mass Spectrometry and Automated Identification",
    "focus": "Explain protein-profile identification, database matching, instrument quality and confirmatory testing.",
    "serial": 55
  },
  {
    "courseCode": "MIC502",
    "courseTitle": "Advanced Medical and Clinical Microbiology",
    "academicLevel": "500L–600L",
    "title": "Diagnostic Accuracy and Test Evaluation",
    "focus": "Calculate and interpret sensitivity, specificity, predictive values, likelihood ratios and uncertainty.",
    "serial": 56
  },
  {
    "courseCode": "MIC502",
    "courseTitle": "Advanced Medical and Clinical Microbiology",
    "academicLevel": "500L–600L",
    "title": "Epidemiological Measures in Infectious Disease",
    "focus": "Calculate incidence, prevalence, attack rates and association measures while defining populations and time periods.",
    "serial": 57
  },
  {
    "courseCode": "MIC502",
    "courseTitle": "Advanced Medical and Clinical Microbiology",
    "academicLevel": "500L–600L",
    "title": "Healthcare-Associated Infection Surveillance",
    "focus": "Design surveillance definitions, denominators and feedback systems for monitoring healthcare-associated infections.",
    "serial": 58
  },
  {
    "courseCode": "MIC502",
    "courseTitle": "Advanced Medical and Clinical Microbiology",
    "academicLevel": "500L–600L",
    "title": "Outbreak Analysis and Molecular Epidemiology",
    "focus": "Combine temporal, spatial, exposure and genomic evidence while avoiding unsupported claims of direct transmission.",
    "serial": 59
  },
  {
    "courseCode": "MIC502",
    "courseTitle": "Advanced Medical and Clinical Microbiology",
    "academicLevel": "500L–600L",
    "title": "Evidence-Based Clinical Microbiology",
    "focus": "Integrate diagnostic performance, clinical presentation, local epidemiology and antimicrobial evidence into interpretation.",
    "serial": 60
  },
  {
    "courseCode": "MIC503",
    "courseTitle": "Advanced Virology and Viral Pathogenesis",
    "academicLevel": "500L–600L",
    "title": "Viral Genome Organisation and Diversity",
    "focus": "Compare DNA and RNA genome architectures, segmentation, polarity, coding capacity and evolutionary diversity.",
    "serial": 61
  },
  {
    "courseCode": "MIC503",
    "courseTitle": "Advanced Virology and Viral Pathogenesis",
    "academicLevel": "500L–600L",
    "title": "Viral Replication Strategies",
    "focus": "Explain genome replication and gene expression strategies across major viral genome classes.",
    "serial": 62
  },
  {
    "courseCode": "MIC503",
    "courseTitle": "Advanced Virology and Viral Pathogenesis",
    "academicLevel": "500L–600L",
    "title": "Viral Assembly, Maturation and Release",
    "focus": "Relate capsid assembly, genome packaging, proteolytic maturation and cellular egress to infectivity.",
    "serial": 63
  },
  {
    "courseCode": "MIC503",
    "courseTitle": "Advanced Virology and Viral Pathogenesis",
    "academicLevel": "500L–600L",
    "title": "Viral Attachment and Cellular Entry",
    "focus": "Analyse receptor binding, co-receptors, endocytosis and membrane fusion as determinants of entry.",
    "serial": 64
  },
  {
    "courseCode": "MIC503",
    "courseTitle": "Advanced Virology and Viral Pathogenesis",
    "academicLevel": "500L–600L",
    "title": "Viral Tropism and Tissue Damage",
    "focus": "Explain how receptor distribution, intracellular compatibility and host responses shape tissue tropism and injury.",
    "serial": 65
  },
  {
    "courseCode": "MIC503",
    "courseTitle": "Advanced Virology and Viral Pathogenesis",
    "academicLevel": "500L–600L",
    "title": "Viral Persistence and Latency",
    "focus": "Compare persistent replication, latency, reactivation and chronic infection using molecular and clinical evidence.",
    "serial": 66
  },
  {
    "courseCode": "MIC503",
    "courseTitle": "Advanced Virology and Viral Pathogenesis",
    "academicLevel": "500L–600L",
    "title": "Innate and Adaptive Antiviral Responses",
    "focus": "Explain interferon signalling, innate sensing, antibodies, T-cell responses and immune coordination in antiviral defence.",
    "serial": 67
  },
  {
    "courseCode": "MIC503",
    "courseTitle": "Advanced Virology and Viral Pathogenesis",
    "academicLevel": "500L–600L",
    "title": "Viral Mutation, Recombination and Reassortment",
    "focus": "Distinguish mutation, recombination and segment reassortment as mechanisms generating viral diversity.",
    "serial": 68
  },
  {
    "courseCode": "MIC503",
    "courseTitle": "Advanced Virology and Viral Pathogenesis",
    "academicLevel": "500L–600L",
    "title": "Immune Evasion and Antigenic Variation",
    "focus": "Evaluate antigenic change, immune antagonism, latency and altered antigen presentation as viral evasion strategies.",
    "serial": 69
  },
  {
    "courseCode": "MIC503",
    "courseTitle": "Advanced Virology and Viral Pathogenesis",
    "academicLevel": "500L–600L",
    "title": "Advanced Virological Research Methods",
    "focus": "Assess cell-based assays, molecular quantification, sequencing and infectivity measurements with appropriate controls.",
    "serial": 70
  },
  {
    "courseCode": "MIC504",
    "courseTitle": "Advanced Environmental and Aquatic Microbiology",
    "academicLevel": "500L–600L",
    "title": "Structure of Environmental Microbial Communities",
    "focus": "Interpret taxonomic and functional structure in communities while considering sampling and compositional effects.",
    "serial": 71
  },
  {
    "courseCode": "MIC504",
    "courseTitle": "Advanced Environmental and Aquatic Microbiology",
    "academicLevel": "500L–600L",
    "title": "Microbial Diversity and Community Dynamics",
    "focus": "Explain succession, dispersal, selection, drift and interaction as drivers of microbial community change.",
    "serial": 72
  },
  {
    "courseCode": "MIC504",
    "courseTitle": "Advanced Environmental and Aquatic Microbiology",
    "academicLevel": "500L–600L",
    "title": "Microbial Adaptation to Extreme Environments",
    "focus": "Relate molecular and cellular adaptations to temperature, salinity, pressure, acidity and low-water conditions.",
    "serial": 73
  },
  {
    "courseCode": "MIC504",
    "courseTitle": "Advanced Environmental and Aquatic Microbiology",
    "academicLevel": "500L–600L",
    "title": "Microbial Carbon Cycling",
    "focus": "Trace microbial fixation, degradation, respiration and methane-related transformations in carbon cycling.",
    "serial": 74
  },
  {
    "courseCode": "MIC504",
    "courseTitle": "Advanced Environmental and Aquatic Microbiology",
    "academicLevel": "500L–600L",
    "title": "Microbial Nitrogen Cycling",
    "focus": "Explain fixation, ammonification, nitrification, denitrification and anammox in ecosystem nitrogen balance.",
    "serial": 75
  },
  {
    "courseCode": "MIC504",
    "courseTitle": "Advanced Environmental and Aquatic Microbiology",
    "academicLevel": "500L–600L",
    "title": "Sulfur and Phosphorus Transformations",
    "focus": "Compare microbial oxidation and reduction of sulfur compounds with phosphate mobilisation and immobilisation.",
    "serial": 76
  },
  {
    "courseCode": "MIC504",
    "courseTitle": "Advanced Environmental and Aquatic Microbiology",
    "academicLevel": "500L–600L",
    "title": "Microbial Ecology of Freshwater and Marine Systems",
    "focus": "Analyse salinity, nutrient gradients, light, mixing and food-web interactions in aquatic microbial ecology.",
    "serial": 77
  },
  {
    "courseCode": "MIC504",
    "courseTitle": "Advanced Environmental and Aquatic Microbiology",
    "academicLevel": "500L–600L",
    "title": "Microbial Indicators of Water Quality",
    "focus": "Evaluate indicator organisms and microbial measurements while distinguishing indicator evidence from direct pathogen detection.",
    "serial": 78
  },
  {
    "courseCode": "MIC504",
    "courseTitle": "Advanced Environmental and Aquatic Microbiology",
    "academicLevel": "500L–600L",
    "title": "Microbiology of Wastewater Treatment",
    "focus": "Explain microbial roles in organic matter removal, nitrification, denitrification and biological phosphorus removal.",
    "serial": 79
  },
  {
    "courseCode": "MIC504",
    "courseTitle": "Advanced Environmental and Aquatic Microbiology",
    "academicLevel": "500L–600L",
    "title": "Bioremediation and Environmental Biotechnology",
    "focus": "Assess microbial degradation, transformation and immobilisation strategies for contaminated environments.",
    "serial": 80
  },
  {
    "courseCode": "MIC505",
    "courseTitle": "Advanced Industrial Microbiology and Biotechnology",
    "academicLevel": "500L–600L",
    "title": "Microbial Cell Factories",
    "focus": "Evaluate microbial hosts as production platforms by physiology, genetic stability, secretion and product burden.",
    "serial": 81
  },
  {
    "courseCode": "MIC505",
    "courseTitle": "Advanced Industrial Microbiology and Biotechnology",
    "academicLevel": "500L–600L",
    "title": "Host Selection and Production Performance",
    "focus": "Compare host organisms using growth, product quality, folding, post-translational modification and process compatibility.",
    "serial": 82
  },
  {
    "courseCode": "MIC505",
    "courseTitle": "Advanced Industrial Microbiology and Biotechnology",
    "academicLevel": "500L–600L",
    "title": "Strain Stability and Production Consistency",
    "focus": "Explain genetic and phenotypic instability and design monitoring strategies for consistent production.",
    "serial": 83
  },
  {
    "courseCode": "MIC505",
    "courseTitle": "Advanced Industrial Microbiology and Biotechnology",
    "academicLevel": "500L–600L",
    "title": "Bioprocess Kinetics and Productivity",
    "focus": "Use biomass, substrate and product profiles to distinguish yield, rate, titre and volumetric productivity.",
    "serial": 84
  },
  {
    "courseCode": "MIC505",
    "courseTitle": "Advanced Industrial Microbiology and Biotechnology",
    "academicLevel": "500L–600L",
    "title": "Experimental Design and Process Optimisation",
    "focus": "Apply factorial design, response-surface reasoning, replication and validation to process optimisation.",
    "serial": 85
  },
  {
    "courseCode": "MIC505",
    "courseTitle": "Advanced Industrial Microbiology and Biotechnology",
    "academicLevel": "500L–600L",
    "title": "Scale-Up Challenges in Industrial Fermentation",
    "focus": "Evaluate oxygen transfer, mixing, heat removal, shear and heterogeneity during scale-up.",
    "serial": 86
  },
  {
    "courseCode": "MIC505",
    "courseTitle": "Advanced Industrial Microbiology and Biotechnology",
    "academicLevel": "500L–600L",
    "title": "Engineering Microbial Metabolic Pathways",
    "focus": "Analyse pathway insertion, deletion, regulation, precursor supply and cofactor balancing in metabolic engineering.",
    "serial": 87
  },
  {
    "courseCode": "MIC505",
    "courseTitle": "Advanced Industrial Microbiology and Biotechnology",
    "academicLevel": "500L–600L",
    "title": "Microbial Production of High-Value Compounds",
    "focus": "Compare production of enzymes, therapeutic molecules, biopolymers and specialty chemicals using product-specific criteria.",
    "serial": 88
  },
  {
    "courseCode": "MIC505",
    "courseTitle": "Advanced Industrial Microbiology and Biotechnology",
    "academicLevel": "500L–600L",
    "title": "Recovery and Purification of Bioproducts",
    "focus": "Design downstream unit-operation sequences based on product location, stability, purity and recovery yield.",
    "serial": 89
  },
  {
    "courseCode": "MIC505",
    "courseTitle": "Advanced Industrial Microbiology and Biotechnology",
    "academicLevel": "500L–600L",
    "title": "Techno-Economic and Sustainability Evaluation",
    "focus": "Interpret material and energy balances, operating costs, life-cycle impacts and process feasibility.",
    "serial": 90
  },
  {
    "courseCode": "MIC506",
    "courseTitle": "Advanced Antimicrobial Research and Resistance",
    "academicLevel": "500L–600L",
    "title": "Genetic Determinants of Antimicrobial Resistance",
    "focus": "Identify chromosomal and mobile resistance determinants and relate genotype to validated phenotype.",
    "serial": 91
  },
  {
    "courseCode": "MIC506",
    "courseTitle": "Advanced Antimicrobial Research and Resistance",
    "academicLevel": "500L–600L",
    "title": "Regulation and Evolution of Resistance",
    "focus": "Explain inducible expression, selection, fitness costs, compensatory evolution and changing resistance frequencies.",
    "serial": 92
  },
  {
    "courseCode": "MIC506",
    "courseTitle": "Advanced Antimicrobial Research and Resistance",
    "academicLevel": "500L–600L",
    "title": "Multidrug Resistance and Co-Resistance",
    "focus": "Distinguish multidrug resistance, cross-resistance and co-resistance and explain genetic or physiological bases.",
    "serial": 93
  },
  {
    "courseCode": "MIC506",
    "courseTitle": "Advanced Antimicrobial Research and Resistance",
    "academicLevel": "500L–600L",
    "title": "Horizontal Transfer of Resistance Genes",
    "focus": "Compare plasmid-mediated conjugation, transformation and transduction as routes of resistance dissemination.",
    "serial": 94
  },
  {
    "courseCode": "MIC506",
    "courseTitle": "Advanced Antimicrobial Research and Resistance",
    "academicLevel": "500L–600L",
    "title": "Clonal Spread and Resistance Dissemination",
    "focus": "Integrate typing, genomic relatedness, patient or animal movement and sampling to assess clonal spread.",
    "serial": 95
  },
  {
    "courseCode": "MIC506",
    "courseTitle": "Advanced Antimicrobial Research and Resistance",
    "academicLevel": "500L–600L",
    "title": "Global and One Health Resistance Surveillance",
    "focus": "Design surveillance that connects clinical, veterinary, food and environmental data using comparable methods.",
    "serial": 96
  },
  {
    "courseCode": "MIC506",
    "courseTitle": "Advanced Antimicrobial Research and Resistance",
    "academicLevel": "500L–600L",
    "title": "Sources of New Antimicrobial Compounds",
    "focus": "Evaluate natural products, synthetic libraries and computational approaches for discovery potential and bias.",
    "serial": 97
  },
  {
    "courseCode": "MIC506",
    "courseTitle": "Advanced Antimicrobial Research and Resistance",
    "academicLevel": "500L–600L",
    "title": "Laboratory Evaluation of Antimicrobial Activity",
    "focus": "Compare screening assays, MIC determination, time-kill analysis and controls for antimicrobial evaluation.",
    "serial": 98
  },
  {
    "courseCode": "MIC506",
    "courseTitle": "Advanced Antimicrobial Research and Resistance",
    "academicLevel": "500L–600L",
    "title": "Research Design in Antimicrobial Resistance",
    "focus": "Develop research questions, sampling plans, controls and analysis strategies for resistance studies.",
    "serial": 99
  },
  {
    "courseCode": "MIC506",
    "courseTitle": "Advanced Antimicrobial Research and Resistance",
    "academicLevel": "500L–600L",
    "title": "Antimicrobial Stewardship Research",
    "focus": "Evaluate stewardship interventions using prescribing, resistance, clinical outcome and implementation measures.",
    "serial": 100
  }
];

const profiles = {
  "MIC403": {
    "context": "Industrial systems convert microbial metabolism into products at a defined quality and scale. Performance depends on strain phenotype, medium, reactor design, mass and heat transfer, contamination control, recovery and economic constraints.",
    "mechanisms": [
      "Microbial cells convert substrates through enzyme-catalysed pathways; carbon and reducing equivalents are partitioned among biomass, maintenance and product. Product formation may be growth-associated, non-growth-associated or mixed.",
      "Reactor performance is governed by oxygen-transfer rate, mixing, heat removal and local gradients. Scale-up cannot rely on volume ratio alone because geometry, power input, superficial gas velocity and mixing time change together.",
      "Strain screening separates candidates by measurable phenotype. Stability testing checks whether productivity persists across generations and process conditions; genetic identity alone does not guarantee industrial performance.",
      "Downstream processing begins with broth conditioning and product recovery, followed by concentration and purification. Product stability, purity specifications and recovery losses determine the appropriate sequence."
    ],
    "formula": "Volumetric productivity = product formed / (working volume × elapsed time)",
    "diagram": "bioreactor",
    "refs": [
      "Stanbury, Whitaker & Hall, Principles of Fermentation Technology.",
      "Doran, Bioprocess Engineering Principles.",
      "Waites et al., Industrial Microbiology: An Introduction."
    ]
  },
  "MIC404": {
    "context": "Food microbial ecology is shaped by food composition, processing history, storage temperature, water activity, acidity, packaging atmosphere and interactions among microorganisms. Risk decisions require evidence about both hazard presence and likely exposure.",
    "mechanisms": [
      "Food matrices select microbial populations through nutrient availability, pH, water activity, redox potential and preservatives. These variables interact; a single hurdle rarely predicts safety by itself.",
      "Microbial growth and inactivation can be modelled over time, but model parameters depend on strain, food matrix and process conditions. Validation in the actual product is essential before operational use.",
      "Outbreak investigation combines epidemiological case definitions, laboratory confirmation, exposure histories and traceback. Genomic similarity can support linkage but does not independently prove the direction or route of transmission.",
      "Protective cultures may inhibit competitors through acidification, nutrient competition, hydrogen peroxide or bacteriocins. Efficacy and safety must be demonstrated in the intended food and storage conditions."
    ],
    "formula": "Risk characterisation integrates hazard severity, likelihood of exposure and dose-response evidence; no single universal numerical equation applies to every food hazard.",
    "diagram": "food_hurdles",
    "refs": [
      "Doyle, Diez-Gonzalez & Hill, Food Microbiology: Fundamentals and Frontiers.",
      "Adams & Moss, Food Microbiology.",
      "ICMSF, Microorganisms in Foods."
    ]
  },
  "MIC405": {
    "context": "Microbial genetic engineering uses molecular tools to alter, analyse or deploy biological systems. Experimental success requires a traceable design, verified construct, appropriate host, controls for unintended effects and a realistic assessment of biosafety and product quality.",
    "mechanisms": [
      "A recombinant construct combines a DNA sequence of interest with regulatory and maintenance elements. Construct identity and integrity should be confirmed by sequence-level evidence rather than selection phenotype alone.",
      "Expression depends on promoter activity, copy number, transcript stability, translation, folding, secretion and host physiology. Strong transcription may increase burden or produce insoluble or inactive protein.",
      "Genome editing outcomes depend on target recognition and cellular DNA repair. Researchers must distinguish intended edits from off-target changes, mosaic outcomes and secondary mutations.",
      "Metabolic engineering changes pathway flux by modifying enzyme abundance, regulation, transport or competing reactions. A change in one node can redirect flux elsewhere, so product titre and cell fitness must both be measured."
    ],
    "formula": "Transformation efficiency = number of verified transformants / amount of DNA introduced (report units and protocol-specific denominator)",
    "diagram": "gene_transfer",
    "refs": [
      "Brown, Gene Cloning and DNA Analysis.",
      "Glick, Pasternak & Patten, Molecular Biotechnology.",
      "Primrose & Twyman, Principles of Gene Manipulation and Genomics."
    ]
  },
  "MIC406": {
    "context": "Antimicrobial effectiveness depends on drug target, organism susceptibility, achievable exposure, infection site and host factors. Resistance may arise through altered targets, drug inactivation, reduced accumulation, bypass pathways or population-level protection.",
    "mechanisms": [
      "Antimicrobial agents act on essential or selectively vulnerable microbial processes such as cell-wall synthesis, ribosomal translation, nucleic-acid metabolism or membrane function.",
      "Resistance can be intrinsic to a species or acquired through mutation and horizontal gene transfer. Genotype and phenotype may disagree because expression, gene integrity and assay conditions influence observed susceptibility.",
      "Susceptibility testing standardises inoculum, medium, incubation and endpoint interpretation. Breakpoints are linked to defined methods and exposure assumptions; an MIC is not itself a universal treatment instruction.",
      "Stewardship combines appropriate indication, agent, dose, route and duration with infection prevention, diagnostics and surveillance. Individual prescribing and institutional policy should follow current local guidelines."
    ],
    "formula": "MIC is the lowest tested antimicrobial concentration preventing visible growth under the specified standardised test conditions.",
    "diagram": "susceptibility_plate",
    "refs": [
      "Murray, Rosenthal & Pfaller, Medical Microbiology.",
      "CLSI, Performance Standards for Antimicrobial Susceptibility Testing.",
      "EUCAST, Clinical Breakpoint Tables and methodology."
    ]
  },
  "MIC501": {
    "context": "Advanced microbial physiology links biochemical pathways, energy conservation, regulation and stress adaptation. Cellular behaviour emerges from interacting networks rather than isolated reactions, and measurements must be interpreted in relation to growth state and environment.",
    "mechanisms": [
      "Central metabolic pathways distribute carbon among energy generation, precursor synthesis and redox balancing. Pathway use depends on organism-specific enzymes, substrate availability and regulatory state.",
      "Respiratory chains transfer electrons through carriers to terminal acceptors. Coupled ion translocation establishes an electrochemical gradient that can drive ATP synthesis and transport.",
      "Stress responses alter membrane composition, chaperone activity, compatible-solute pools, antioxidant defence and gene expression. The response depends on stress intensity, duration and prior adaptation.",
      "Systems biology integrates multi-omics and quantitative physiology. Correlation across datasets can suggest regulatory relationships, but causal claims require perturbation, controls and independent validation."
    ],
    "formula": "ATP yield depends on pathway architecture, coupling efficiency and terminal electron acceptor; theoretical yields should not be treated as universal observed yields.",
    "diagram": "growth_curve",
    "refs": [
      "Madigan et al., Brock Biology of Microorganisms.",
      "Nelson & Cox, Lehninger Principles of Biochemistry.",
      "Gottschalk, Bacterial Metabolism."
    ]
  },
  "MIC502": {
    "context": "Advanced clinical microbiology combines pathogenesis, diagnostic science and epidemiology. Results should be interpreted using specimen quality, pre-test probability, assay performance, clinical context and population-level evidence.",
    "mechanisms": [
      "Pathogenesis reflects the interaction of microbial traits with host barriers, immunity, tissue environment and exposure. Similar clinical syndromes can arise from different mechanisms and organisms.",
      "Diagnostic platforms detect different targets: nucleic acid, antigen, antibody, protein profile or viable organisms. Detection of a target does not always establish active disease or infectiousness.",
      "Sensitivity and specificity describe test performance relative to a reference classification; predictive values also depend on prevalence or pre-test probability. Confidence intervals and bias matter.",
      "Surveillance requires consistent case definitions and denominators. Molecular relatedness can strengthen an outbreak hypothesis but must be combined with temporal, spatial and contact evidence."
    ],
    "formula": "Sensitivity = TP/(TP+FN); Specificity = TN/(TN+FP); PPV = TP/(TP+FP); NPV = TN/(TN+FN)",
    "diagram": "clinical_workflow",
    "refs": [
      "Murray, Rosenthal & Pfaller, Medical Microbiology.",
      "Bennett, Dolin & Blaser, Mandell, Douglas, and Bennett's Principles and Practice of Infectious Diseases.",
      "Fletcher et al., Clinical Epidemiology."
    ]
  },
  "MIC503": {
    "context": "Viral biology is shaped by genome architecture, replication strategy, host-cell compatibility, immune pressure and transmission ecology. Molecular measurements, infectivity assays and clinical observations answer different questions and should not be conflated.",
    "mechanisms": [
      "Viral genomes encode replication and structural functions using diverse strategies. Genome polarity, segmentation and polymerase requirements determine how messenger RNA and progeny genomes are produced.",
      "Entry requires compatible attachment and penetration mechanisms. Receptor expression contributes to tropism but intracellular restriction factors and tissue environment also influence productive infection.",
      "Host antiviral defence includes pattern-recognition receptors, interferon signalling, natural killer cells, antibodies and cytotoxic T cells. Viruses may counter several stages of these responses.",
      "Mutation, recombination and reassortment generate diversity through distinct mechanisms. Their occurrence and consequences depend on genome type, replication biology and coinfection context."
    ],
    "formula": "Infectious titre and genome-copy concentration are distinct measurements; a genome-copy rise alone does not establish a corresponding rise in infectious units.",
    "diagram": "viral_particle",
    "refs": [
      "Flint et al., Principles of Virology.",
      "Knipe & Howley, Fields Virology.",
      "Wagner, Hewlett, Bloom & Camerini, Basic Virology."
    ]
  },
  "MIC504": {
    "context": "Environmental and aquatic microbiology examines microbial populations as drivers and indicators of ecosystem processes. Community composition, function and activity vary with geochemistry, hydrology, resource supply and disturbance.",
    "mechanisms": [
      "Environmental communities are assembled through dispersal, selection, ecological drift and interactions. Sampling design and sequencing biases affect observed community profiles.",
      "Microbial biogeochemical transformations depend on electron donors and acceptors, redox gradients and nutrient availability. Multiple microbial guilds can link sequential reactions across habitats.",
      "Aquatic microbial processes vary with light, temperature, salinity, mixing and nutrient inputs. Indicators provide evidence of contamination or ecosystem condition but do not directly identify every pathogen.",
      "Bioremediation depends on pollutant bioavailability, microbial catabolic capacity, electron acceptors, environmental conditions and toxicity of intermediates. Field performance may differ from laboratory potential."
    ],
    "formula": "Areal process rate = measured transformation per unit area per unit time; specify sampling depth, time interval and analytical method.",
    "diagram": "nitrogen_cycle",
    "refs": [
      "Atlas & Bartha, Microbial Ecology: Fundamentals and Applications.",
      "Maier, Pepper & Gerba, Environmental Microbiology.",
      "Madigan et al., Brock Biology of Microorganisms."
    ]
  },
  "MIC505": {
    "context": "Advanced industrial biotechnology connects strain physiology, process engineering, product recovery and commercial feasibility. The best-performing biological design is not necessarily the best process if stability, product quality or downstream cost is poor.",
    "mechanisms": [
      "Cell factories allocate resources among growth, maintenance and product formation. Product burden can alter growth and stress responses, so performance must be measured over the full production cycle.",
      "Bioprocess optimisation uses defined responses and controlled experimental designs. Replication, randomisation and validation distinguish robust effects from noise and overfitting.",
      "Scale-up changes mixing, oxygen transfer, heat removal and local substrate concentrations. Process equivalence requires relevant engineering criteria rather than matching vessel volume alone.",
      "Downstream recovery depends on whether product is intracellular, extracellular, soluble or particulate. Each unit operation has recovery, purity, cost and stability consequences."
    ],
    "formula": "Yield = product formed/substrate consumed; titre = product concentration; volumetric productivity = product formed/(volume × time).",
    "diagram": "bioreactor",
    "refs": [
      "Doran, Bioprocess Engineering Principles.",
      "Nielsen, Villadsen & Lidén, Bioreaction Engineering Principles.",
      "Stanbury, Whitaker & Hall, Principles of Fermentation Technology."
    ]
  },
  "MIC506": {
    "context": "Antimicrobial resistance research spans molecular mechanisms, population genetics, clinical practice and environmental transmission. Reliable conclusions require validated phenotypes, representative sampling and careful separation of association from causation.",
    "mechanisms": [
      "Resistance determinants may be chromosomal or carried on plasmids, transposons and integrative elements. Detection should consider gene integrity, expression and phenotypic confirmation.",
      "Selection changes the frequency of resistant variants when antimicrobial exposure creates differential survival or reproduction. Fitness costs may be reduced by compensatory evolution.",
      "Resistance dissemination occurs through expansion of resistant clones and transfer of mobile genetic elements. These processes require different evidence and may occur simultaneously.",
      "Antimicrobial discovery studies require appropriate positive and negative controls, reproducible assays, toxicity assessment and a clear distinction between screening activity and therapeutic potential."
    ],
    "formula": "Resistance proportion = resistant isolates / all isolates tested; report organism, specimen source, period, method and sampling frame.",
    "diagram": "gene_transfer",
    "refs": [
      "Davies & Davies, Origins and Evolution of Antibiotic Resistance.",
      "Murray, Rosenthal & Pfaller, Medical Microbiology.",
      "WHO, Global Antimicrobial Resistance and Use Surveillance System (GLASS) guidance."
    ]
  }
};

const buildLesson = (topic) => {
  const p = profiles[topic.courseCode];
  const title = topic.title;
  const mechanismText = p.mechanisms.join("\n\n");
  const explanation = `${title} is an advanced topic in ${topic.courseTitle}. ${topic.focus} The scientific interpretation begins by identifying the organism or system, the biological level being examined, the relevant environmental or host context, and the measurable outcome. The same process may vary among taxa, strains, growth states and experimental conditions; therefore, conclusions should specify the conditions under which evidence was obtained.\n\n${p.context}\n\nA rigorous analysis links molecular events to cellular or population-level consequences. Investigators should distinguish direct observations from mechanistic inference, identify plausible alternative explanations and use appropriate controls. Methods must be fit for purpose, measurements reported with units and uncertainty, and conclusions limited to the population or conditions actually studied.`;
  const mechanisms = [...p.mechanisms, `For this topic, the mechanism should be evaluated as a sequence of linked events: initiating condition or signal, molecular or cellular response, intermediate changes, and final measurable outcome. The sequence should be tested with suitable controls rather than assumed from correlation alone.`, `Biological context modifies the process. Organism identity, strain background, nutrient status, temperature, pH, oxygen, host condition and prior exposure can change the observed response. Record these variables when comparing studies.`];
  const questions = [
    {type:"short_answer",question:`Define ${title.toLowerCase()} and state its significance in advanced microbiology.`,answer:`${topic.focus} Its significance is that it connects microbial mechanisms with measurable biological, clinical, environmental or industrial outcomes.`},
    {type:"mechanism",question:"Explain the principal mechanisms and show how the stages are connected.",answer:mechanismText},
    {type:"critical_analysis",question:"Identify two important limitations that should be considered when interpreting evidence in this area.",answer:"Interpretation depends on organism and strain, experimental conditions, sampling design, method validity and measurement uncertainty. Association alone does not establish causation, and results from one model or matrix may not generalise to another."},
    {type:"application",question:`Propose a research or professional application related to ${title.toLowerCase()}.`,answer:`A suitable application would define a focused question, select a validated method and representative material, include positive and negative controls, specify measurable outcomes and report limitations. ${topic.focus}`}
  ];
  return createLesson({
    id:`${topic.courseCode.toLowerCase()}-b3-${String(topic.serial).padStart(3,"0")}`,
    courseCode:topic.courseCode,courseTitle:topic.courseTitle,discipline:"Microbiology",title,
    academicLevel:topic.academicLevel,duration:"75–90 minutes",
    learningObjectives:[
      `Explain the scientific principles underlying ${title.toLowerCase()}.`,
      "Analyse the molecular, cellular, population or process mechanisms relevant to the topic.",
      "Interpret quantitative or experimental evidence and identify important limitations.",
      "Compare competing explanations or methods using appropriate scientific criteria.",
      "Apply the knowledge to advanced research or professional microbiological practice."
    ],
    keyConcepts:[title,"Mechanistic basis and biological context","Experimental design and controls","Quantitative interpretation","Research and professional application"],
    detailedExplanation:explanation,scientificMechanisms:mechanisms,
    equationsAndFormulas:[{name:"Course-relevant quantitative relationship",expression:p.formula,meaning:"Define all variables and units before calculation. State the assumptions and method used; the relationship is a framework for interpretation, not a substitute for experimental validation."}],
    scientificExamples:[`Case analysis: ${topic.focus} Use a defined organism or system, record relevant conditions and compare the measured outcome with an appropriate control.`,`Research interpretation: ${p.context} Evaluate whether the evidence supports the proposed mechanism, whether another explanation remains plausible and whether the finding generalises beyond the tested conditions.`],
    realWorldApplications:[`Advanced research and professional application: ${topic.focus}`,`Translation into practice requires validated procedures, quality controls, appropriate biosafety or clinical governance and transparent reporting. ${p.context}`],
    diagramsAndIllustrations:[{type:"scientific",title:`${title} — scientific mechanism illustration`,diagramId:p.diagram}],
    commonMisconceptions:["A single assay or observation proves the complete biological mechanism; independent evidence and controls are usually required.","A result obtained in one organism, strain, food matrix, host or reactor can be generalised without validation.","A statistically associated variable must be the direct cause of the observed outcome."],
    revisionQuestions:questions,
    lessonSummary:`${title}: ${topic.focus} The central learning outcome is to connect mechanism, context, evidence and application while recognising methodological limitations and avoiding conclusions stronger than the data support.`,
    references:p.refs
  });
};

export const microbiologyBatch03Lessons = topics.map(buildLesson);
export default microbiologyBatch03Lessons;
