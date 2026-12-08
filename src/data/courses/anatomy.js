import { COURSE_REQUIREMENTS } from "../curriculumStructure.js";

const createCourse = (code, title, academicLevel, creditUnits, description, learningOutcomes, modules, references) => ({
  id: `ana-${code.toLowerCase().replace(/\s+/g, "-")}`,
  code,
  title,
  discipline: "Anatomy",
  disciplineId: "anatomy",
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

export const anatomyCourses = [
  createCourse(
    "ANA 101",
    "Introduction to Human Anatomy",
    "100L", 3,
    "An introduction to the structure, organisation, terminology and major anatomical systems of the human body.",
    [
      "Define anatomy and explain its major branches.",
      "Describe levels of structural organisation.",
      "Apply standard anatomical terminology.",
      "Identify major body regions and cavities.",
      "Explain the relationship between anatomy and physiology.",
      "Recognise the importance of anatomical knowledge in healthcare."
    ],
    [
      { title: "Foundations of Anatomy", topics: ["Definition and scope of anatomy", "History of anatomical science", "Branches of anatomy", "Gross and microscopic anatomy", "Applied and clinical anatomy"] },
      { title: "Structural Organisation", topics: ["Chemical level", "Cellular level", "Tissue level", "Organ level", "Organ-system level", "Human organism"] },
      { title: "Anatomical Terminology", topics: ["Anatomical position", "Directional terms", "Regional terminology", "Body planes", "Sections and anatomical orientation"] },
      { title: "Body Regions and Cavities", topics: ["Axial and appendicular regions", "Thoracic cavity", "Abdominal cavity", "Pelvic cavity", "Cranial and vertebral cavities", "Serous membranes"] },
      { title: "Introduction to Organ Systems", topics: ["Skeletal system", "Muscular system", "Nervous system", "Cardiovascular system", "Respiratory and digestive systems", "Urinary and reproductive systems"] },
      { title: "Anatomy in Medical Science", topics: ["Anatomy and clinical practice", "Anatomical variation", "Medical imaging introduction", "Surface anatomy", "Anatomical research ethics"] }
    ],
    ["Drake, Vogl and Mitchell — Gray's Anatomy for Students", "Moore, Dalley and Agur — Clinically Oriented Anatomy", "Marieb and Hoehn — Human Anatomy and Physiology"]
  ),

  createCourse(
    "ANA 102",
    "Basic Histology and Tissue Biology",
    "100L", 3,
    "An introduction to the microscopic structure, classification, development and functions of human tissues, including the relationship between cellular organisation and tissue architecture.",
    [
      "Define histology and explain its applications.",
      "Identify the four basic tissue types.",
      "Describe cellular organisation within tissues.",
      "Explain basic histological preparation techniques.",
      "Relate tissue structure to function.",
      "Recognise normal tissue architecture using microscopic images."
    ],
    [
      { title: "Foundations of Histology", topics: ["Definition and scope of histology", "Microscopic anatomy", "Cellular organisation", "Tissue classification", "Histology in medical diagnosis"] },
      { title: "Histological Techniques", topics: ["Tissue collection", "Fixation", "Dehydration and clearing", "Embedding and sectioning", "Staining principles", "Light microscopy"] },
      { title: "Epithelial Tissue", topics: ["Characteristics of epithelia", "Simple epithelia", "Stratified epithelia", "Glandular epithelia", "Basement membrane", "Epithelial specialisations"] },
      { title: "Connective Tissue", topics: ["Cells of connective tissue", "Extracellular matrix", "Collagen and elastic fibres", "Loose and dense connective tissue", "Adipose tissue", "Cartilage and bone introduction"] },
      { title: "Muscle and Nervous Tissue", topics: ["Skeletal muscle", "Cardiac muscle", "Smooth muscle", "Neurons", "Neuroglia", "Basic tissue organisation"] },
      { title: "Tissue Growth and Maintenance", topics: ["Cell renewal", "Stem cells", "Tissue repair", "Inflammation introduction", "Age-related tissue changes", "Histological identification"] }
    ],
    ["Ross and Pawlina — Histology: A Text and Atlas", "Junqueira's Basic Histology", "Mescher — Junqueira's Basic Histology: Text and Atlas"]
  ),

  createCourse(
    "ANA 103",
    "Human Osteology and Skeletal Anatomy",
    "100L", 3,
    "An introduction to the human skeleton, bone classification, skeletal landmarks, axial and appendicular divisions, joint organisation and the structural basis of movement.",
    [
      "Classify bones according to shape and structure.",
      "Describe the organisation of the human skeleton.",
      "Identify major skeletal bones and landmarks.",
      "Explain basic bone growth and remodelling.",
      "Classify joints and describe their structure.",
      "Relate skeletal anatomy to support and movement."
    ],
    [
      { title: "Foundations of Skeletal Anatomy", topics: ["Functions of the skeleton", "Axial and appendicular skeleton", "Bone classification", "Gross structure of bone", "Compact and spongy bone"] },
      { title: "Bone Development and Growth", topics: ["Ossification", "Intramembranous ossification", "Endochondral ossification", "Epiphyseal plates", "Bone remodelling", "Calcium homeostasis introduction"] },
      { title: "Axial Skeleton", topics: ["Skull organisation", "Cranial bones", "Facial bones", "Vertebral column", "Ribs and sternum", "Hyoid bone"] },
      { title: "Appendicular Skeleton", topics: ["Pectoral girdle", "Upper limb bones", "Pelvic girdle", "Lower limb bones", "Hand and foot skeleton", "Important anatomical landmarks"] },
      { title: "Joint Anatomy", topics: ["Fibrous joints", "Cartilaginous joints", "Synovial joints", "Joint capsules", "Articular cartilage", "Ligaments and joint stability"] },
      { title: "Applied Skeletal Anatomy", topics: ["Common skeletal variations", "Fracture patterns", "Bone density", "Postural abnormalities", "Radiographic identification", "Clinical skeletal assessment"] }
    ],
    ["Drake, Vogl and Mitchell — Gray's Anatomy for Students", "Moore, Dalley and Agur — Clinically Oriented Anatomy", "Standring — Gray's Anatomy"]
  ),

  createCourse(
    "ANA 104",
    "Basic Human Embryology and Developmental Anatomy",
    "100L", 3,
    "An introduction to human development from fertilisation through early embryogenesis, including germ-layer formation, organogenesis and the anatomical basis of congenital abnormalities.",
    [
      "Explain the stages of human prenatal development.",
      "Describe fertilisation and early embryonic development.",
      "Explain gastrulation and germ-layer formation.",
      "Outline the process of neurulation.",
      "Describe the foundations of organogenesis.",
      "Recognise the developmental basis of selected congenital abnormalities."
    ],
    [
      { title: "Foundations of Embryology", topics: ["Definition and scope of embryology", "Prenatal developmental periods", "Gametogenesis overview", "Reproductive cell organisation", "Clinical importance of embryology"] },
      { title: "Fertilisation and Early Development", topics: ["Ovulation and fertilisation", "Zygote formation", "Cleavage", "Morula formation", "Blastocyst development", "Implantation"] },
      { title: "Gastrulation and Germ Layers", topics: ["Bilaminar embryonic disc", "Primitive streak", "Gastrulation", "Ectoderm", "Mesoderm", "Endoderm"] },
      { title: "Neurulation and Body Formation", topics: ["Neural plate formation", "Neural tube development", "Neural crest cells", "Somite formation", "Embryonic folding", "Body axis establishment"] },
      { title: "Introduction to Organogenesis", topics: ["Early cardiovascular development", "Digestive system formation", "Respiratory system development", "Urogenital development", "Limb development", "Placental development"] },
      { title: "Developmental Abnormalities", topics: ["Congenital anomalies", "Genetic and environmental influences", "Neural tube defects", "Developmental timing", "Teratogens", "Prenatal diagnostic principles"] }
    ],
    ["Moore, Persaud and Torchia — The Developing Human", "Sadler — Langman's Medical Embryology", "Schoenwolf et al. — Larsen's Human Embryology"]
  ),

  createCourse(
    "ANA 105",
    "Introduction to Neuroanatomy",
    "100L", 3,
    "An introduction to the structural organisation of the nervous system, including the brain, spinal cord, peripheral nerves, meninges and basic neural pathways.",
    [
      "Describe the organisation of the nervous system.",
      "Identify major structures of the brain and spinal cord.",
      "Explain the basic organisation of neurons and neuroglia.",
      "Describe the meninges and cerebrospinal fluid system.",
      "Distinguish central and peripheral nervous structures.",
      "Relate basic neural anatomy to sensory and motor functions."
    ],
    [
      { title: "Foundations of Neuroanatomy", topics: ["Scope of neuroanatomy", "Central nervous system", "Peripheral nervous system", "Somatic and autonomic divisions", "Neural organisation"] },
      { title: "Neural Tissue Organisation", topics: ["Neuron structure", "Neuron classification", "Neuroglia", "Grey and white matter", "Nerve fibres", "Ganglia and nuclei"] },
      { title: "Gross Anatomy of the Brain", topics: ["Cerebral hemispheres", "Cerebral lobes", "Diencephalon", "Brainstem", "Cerebellum", "Major brain divisions"] },
      { title: "Spinal Cord and Peripheral Nerves", topics: ["Spinal cord organisation", "Spinal nerve roots", "Spinal nerves", "Dermatomes introduction", "Peripheral nerve organisation", "Reflex pathways"] },
      { title: "Protective Structures and Fluid Spaces", topics: ["Meninges", "Dural folds", "Ventricular system", "Cerebrospinal fluid", "Blood-brain barrier", "Cerebral circulation introduction"] },
      { title: "Functional Neuroanatomy", topics: ["Ascending pathways", "Descending pathways", "Sensory organisation", "Motor organisation", "Autonomic pathways", "Basic clinical neurological localisation"] }
    ],
    ["Haines — Neuroanatomy: An Atlas of Structures, Sections, and Systems", "Blumenfeld — Neuroanatomy Through Clinical Cases", "Snell — Clinical Neuroanatomy"]
  ),

  createCourse(
    "ANA 106",
    "Surface Anatomy and Anatomical Imaging",
    "100L", 3,
    "An introduction to external anatomical landmarks, body surface relationships, anatomical orientation and the basic interpretation of radiographs and cross-sectional medical images.",
    [
      "Identify important external anatomical landmarks.",
      "Use surface anatomy to locate underlying structures.",
      "Explain anatomical planes in medical imaging.",
      "Recognise basic structures on plain radiographs.",
      "Distinguish basic CT, MRI and ultrasound principles.",
      "Apply anatomical knowledge to introductory clinical assessment."
    ],
    [
      { title: "Principles of Surface Anatomy", topics: ["Definition and importance", "Anatomical landmarks", "Regional examination", "Palpation principles", "Surface projections", "Anatomical variation"] },
      { title: "Head, Neck and Trunk", topics: ["Cranial landmarks", "Facial regions", "Neck triangles", "Thoracic surface landmarks", "Abdominal regions and quadrants", "Back landmarks"] },
      { title: "Upper and Lower Limb Surface Anatomy", topics: ["Shoulder landmarks", "Upper limb bones and joints", "Major palpable vessels", "Pelvic landmarks", "Lower limb landmarks", "Peripheral nerve surface relationships"] },
      { title: "Foundations of Medical Imaging", topics: ["Radiographic principles", "Plain X-ray", "Computed tomography", "Magnetic resonance imaging", "Ultrasound", "Image orientation"] },
      { title: "Basic Anatomical Image Interpretation", topics: ["Axial sections", "Coronal sections", "Sagittal sections", "Normal skeletal appearances", "Thoracic and abdominal orientation", "Normal anatomical variation"] },
      { title: "Applied Surface and Imaging Anatomy", topics: ["Clinical examination landmarks", "Imaging safety principles", "Anatomical localisation", "Introductory case interpretation", "Documentation", "Professional and ethical practice"] }
    ],
    ["Drake, Vogl and Mitchell — Gray's Anatomy for Students", "Weir and Abrahams — Imaging Atlas of Human Anatomy", "Netter — Atlas of Human Anatomy"]
  ),
  createCourse(
    "ANA 201",
    "Regional Anatomy of the Upper Limb",
    "200L", 3,
    "A systematic study of the bones, joints, muscles, nerves, blood vessels and fascial compartments of the upper limb, with emphasis on anatomical relationships and clinical application.",
    [
      "Describe the regional organisation of the upper limb.",
      "Identify major bones, joints and muscular compartments.",
      "Explain the course and distribution of major nerves.",
      "Trace the arterial and venous supply.",
      "Relate anatomical structures to upper limb function.",
      "Interpret common upper limb anatomical injuries."
    ],
    [
      { title: "Pectoral Region and Axilla", topics: ["Clavicle and scapula", "Pectoral muscles", "Axillary walls and contents", "Axillary artery", "Brachial plexus", "Lymphatic drainage"] },
      { title: "Shoulder and Arm", topics: ["Shoulder joint", "Rotator cuff", "Arm compartments", "Brachial artery", "Musculocutaneous nerve", "Radial nerve"] },
      { title: "Elbow and Forearm", topics: ["Elbow joint", "Proximal and distal radioulnar joints", "Flexor compartment", "Extensor compartment", "Median and ulnar nerves", "Forearm vascular supply"] },
      { title: "Wrist and Hand", topics: ["Carpal bones", "Wrist joint", "Flexor and extensor retinacula", "Intrinsic hand muscles", "Palmar spaces", "Digital nerves and vessels"] },
      { title: "Vascular and Neural Organisation", topics: ["Brachial plexus organisation", "Peripheral nerve distribution", "Superficial and deep veins", "Arterial anastomoses", "Dermatomes", "Lymphatic pathways"] },
      { title: "Clinical and Applied Anatomy", topics: ["Brachial plexus injuries", "Shoulder dislocation", "Elbow injuries", "Carpal tunnel syndrome", "Hand deformities", "Upper limb imaging"] }
    ],
    ["Moore, Dalley and Agur — Clinically Oriented Anatomy", "Drake, Vogl and Mitchell — Gray's Anatomy for Students", "Netter — Atlas of Human Anatomy"]
  ),

  createCourse(
    "ANA 202",
    "Regional Anatomy of the Lower Limb",
    "200L", 3,
    "A detailed study of the skeletal, muscular, vascular, neural and fascial organisation of the lower limb, including the anatomical basis of locomotion, posture and common clinical conditions.",
    [
      "Describe the regional organisation of the lower limb.",
      "Identify major bones and articulations.",
      "Explain the organisation of lower limb muscular compartments.",
      "Trace major arterial, venous and neural pathways.",
      "Explain the anatomical basis of locomotion.",
      "Relate lower limb anatomy to common clinical conditions."
    ],
    [
      { title: "Gluteal Region and Hip", topics: ["Pelvic bones", "Gluteal muscles", "Hip joint", "Sciatic nerve", "Gluteal vessels", "Hip stability"] },
      { title: "Thigh and Femoral Triangle", topics: ["Anterior thigh compartment", "Medial thigh compartment", "Posterior thigh compartment", "Femoral triangle", "Femoral artery and vein", "Obturator and femoral nerves"] },
      { title: "Knee and Popliteal Fossa", topics: ["Knee joint", "Menisci", "Cruciate ligaments", "Collateral ligaments", "Popliteal fossa", "Knee vascular supply"] },
      { title: "Leg and Ankle", topics: ["Anterior leg compartment", "Lateral leg compartment", "Posterior leg compartment", "Tibial and fibular nerves", "Ankle joint", "Leg vascular supply"] },
      { title: "Foot and Locomotor Anatomy", topics: ["Tarsal and metatarsal bones", "Intrinsic foot muscles", "Plantar fascia", "Foot arches", "Gait cycle anatomy", "Weight transmission"] },
      { title: "Clinical and Applied Anatomy", topics: ["Hip fractures", "Knee ligament injuries", "Compartment syndrome", "Peripheral nerve injuries", "Varicose veins", "Lower limb imaging"] }
    ],
    ["Moore, Dalley and Agur — Clinically Oriented Anatomy", "Drake, Vogl and Mitchell — Gray's Anatomy for Students", "Netter — Atlas of Human Anatomy"]
  ),

  createCourse(
    "ANA 203",
    "Regional Anatomy of the Thorax",
    "200L", 3,
    "A systematic examination of the thoracic wall, pleura, lungs, mediastinum, heart, great vessels and thoracic neurovascular structures.",
    [
      "Describe the structure of the thoracic wall.",
      "Explain the organisation of the pleural cavities.",
      "Identify the lungs and bronchopulmonary segments.",
      "Describe the mediastinal compartments.",
      "Explain the anatomical organisation of the heart.",
      "Relate thoracic structures to clinical imaging and disease."
    ],
    [
      { title: "Thoracic Wall", topics: ["Thoracic vertebrae", "Sternum and ribs", "Intercostal spaces", "Intercostal muscles", "Thoracic nerves and vessels", "Diaphragm attachments"] },
      { title: "Pleura and Lungs", topics: ["Pleural layers", "Pleural recesses", "Lung surfaces and borders", "Lobes and fissures", "Bronchial tree", "Bronchopulmonary segments"] },
      { title: "Mediastinum", topics: ["Superior mediastinum", "Anterior mediastinum", "Middle mediastinum", "Posterior mediastinum", "Major mediastinal relationships", "Thoracic lymphatics"] },
      { title: "Heart Anatomy", topics: ["External features", "Cardiac chambers", "Valves", "Coronary circulation", "Cardiac conduction anatomy", "Pericardium"] },
      { title: "Great Vessels and Thoracic Nerves", topics: ["Aorta and branches", "Pulmonary vessels", "Superior vena cava", "Azygos system", "Vagus and phrenic nerves", "Sympathetic trunks"] },
      { title: "Clinical and Imaging Anatomy", topics: ["Pleural effusion", "Pneumothorax", "Coronary artery disease", "Cardiac tamponade", "Thoracic radiographs", "Cross-sectional thoracic imaging"] }
    ],
    ["Moore, Dalley and Agur — Clinically Oriented Anatomy", "Drake, Vogl and Mitchell — Gray's Anatomy for Students", "Netter — Atlas of Human Anatomy"]
  ),

  createCourse(
    "ANA 204",
    "Regional Anatomy of the Abdomen",
    "200L", 3,
    "A comprehensive study of the abdominal wall, peritoneal cavity, gastrointestinal organs, associated glands, blood vessels, nerves and retroperitoneal structures.",
    [
      "Describe the layers of the abdominal wall.",
      "Explain peritoneal organisation and relationships.",
      "Identify major abdominal organs and their anatomical positions.",
      "Trace the major abdominal vascular pathways.",
      "Describe the organisation of abdominal autonomic nerves.",
      "Apply abdominal anatomy to clinical examination and imaging."
    ],
    [
      { title: "Abdominal Wall", topics: ["Abdominal regions and quadrants", "Anterolateral abdominal muscles", "Rectus sheath", "Inguinal canal", "Abdominal fascia", "Abdominal wall neurovascular supply"] },
      { title: "Peritoneum and Peritoneal Spaces", topics: ["Parietal and visceral peritoneum", "Greater and lesser sacs", "Omenta", "Mesenteries", "Peritoneal ligaments", "Intraperitoneal and retroperitoneal organs"] },
      { title: "Gastrointestinal Anatomy", topics: ["Stomach", "Small intestine", "Large intestine", "Duodenum and pancreas relationships", "Appendix", "Rectum and anal canal"] },
      { title: "Accessory Digestive Organs", topics: ["Liver", "Gallbladder", "Extrahepatic biliary tree", "Pancreas", "Spleen", "Portal venous system"] },
      { title: "Vessels, Nerves and Retroperitoneum", topics: ["Abdominal aorta", "Coeliac trunk", "Superior mesenteric artery", "Inferior mesenteric artery", "Abdominal autonomic plexuses", "Kidneys and ureters"] },
      { title: "Clinical and Imaging Anatomy", topics: ["Inguinal and abdominal hernias", "Appendicitis", "Portal hypertension", "Abdominal trauma", "Abdominal radiology", "Cross-sectional anatomical interpretation"] }
    ],
    ["Moore, Dalley and Agur — Clinically Oriented Anatomy", "Drake, Vogl and Mitchell — Gray's Anatomy for Students", "Netter — Atlas of Human Anatomy"]
  ),

  createCourse(
    "ANA 205",
    "Regional Anatomy of the Head and Neck",
    "200L", 3,
    "A detailed examination of the skull, facial structures, cranial cavities, neck compartments, cranial nerves, vascular supply and anatomical relationships of the head and neck.",
    [
      "Identify major bones and foramina of the skull.",
      "Describe the organisation of facial and neck regions.",
      "Explain the anatomical pathways of cranial nerves.",
      "Trace the vascular supply of the head and neck.",
      "Describe the major endocrine and visceral structures of the neck.",
      "Apply regional anatomy to clinical cases and imaging."
    ],
    [
      { title: "Skull and Cranial Base", topics: ["Cranial vault", "Facial skeleton", "Anterior cranial fossa", "Middle cranial fossa", "Posterior cranial fossa", "Major foramina and transmitted structures"] },
      { title: "Face and Scalp", topics: ["Facial muscles", "Facial nerve distribution", "Facial vessels", "Scalp layers", "Parotid region", "Facial sensory innervation"] },
      { title: "Orbit and Ear", topics: ["Orbital walls", "Extraocular muscles", "Optic nerve", "Eyeball anatomy", "Middle and inner ear", "Auditory and vestibular pathways introduction"] },
      { title: "Oral and Pharyngeal Regions", topics: ["Oral cavity", "Tongue", "Salivary glands", "Pharynx", "Larynx", "Swallowing-related anatomy"] },
      { title: "Neck and Neurovascular Structures", topics: ["Neck triangles", "Cervical fascia", "Carotid sheath", "Cervical plexus", "Brachial plexus roots", "Thyroid and parathyroid glands"] },
      { title: "Clinical and Imaging Anatomy", topics: ["Cranial nerve lesions", "Facial trauma", "Cervical lymphadenopathy", "Airway anatomy", "Head and neck imaging", "Clinical anatomical localisation"] }
    ],
    ["Moore, Dalley and Agur — Clinically Oriented Anatomy", "Drake, Vogl and Mitchell — Gray's Anatomy for Students", "Netter — Atlas of Human Anatomy"]
  ),

  createCourse(
    "ANA 206",
    "Neuroanatomy and Functional Neural Pathways",
    "200L", 3,
    "An integrated study of the gross and functional anatomy of the central and peripheral nervous systems, including major sensory, motor, autonomic and cranial nerve pathways.",
    [
      "Describe the internal organisation of the brain and spinal cord.",
      "Trace major ascending and descending pathways.",
      "Explain cranial nerve nuclei and their functions.",
      "Describe the anatomical organisation of the autonomic nervous system.",
      "Relate neural lesions to neurological deficits.",
      "Interpret basic neuroanatomical sections and imaging."
    ],
    [
      { title: "Internal Organisation of the Central Nervous System", topics: ["Cerebral cortex", "Basal nuclei", "Thalamus and hypothalamus", "Brainstem organisation", "Cerebellar anatomy", "Spinal cord grey and white matter"] },
      { title: "Ascending Sensory Pathways", topics: ["Dorsal column-medial lemniscus", "Spinothalamic pathways", "Trigeminal sensory pathways", "Proprioceptive pathways", "Somatosensory cortex", "Sensory pathway lesions"] },
      { title: "Descending Motor Pathways", topics: ["Corticospinal tract", "Corticobulbar pathways", "Extrapyramidal systems", "Basal ganglia circuits", "Cerebellar connections", "Upper and lower motor neuron lesions"] },
      { title: "Cranial Nerve Anatomy", topics: ["Cranial nerve nuclei", "Olfactory and optic pathways", "Oculomotor pathways", "Trigeminal pathways", "Facial and vestibulocochlear pathways", "Lower cranial nerves"] },
      { title: "Autonomic Nervous System", topics: ["Sympathetic organisation", "Parasympathetic organisation", "Autonomic ganglia", "Visceral afferent pathways", "Hypothalamic regulation", "Autonomic reflexes"] },
      { title: "Clinical Neuroanatomy", topics: ["Vascular territories of the brain", "Spinal cord syndromes", "Brainstem lesions", "Cranial nerve disorders", "Neuroimaging orientation", "Neurological localisation"] }
    ],
    ["Blumenfeld — Neuroanatomy Through Clinical Cases", "Haines — Neuroanatomy: An Atlas of Structures, Sections, and Systems", "Snell — Clinical Neuroanatomy"]
  ),
  createCourse(
    "ANA 301",
    "Advanced Systemic Histology",
    "300L", 3,
    "An advanced examination of the microscopic organisation of human organ systems, emphasising tissue architecture, cellular specialisation and structure-function relationships.",
    [
      "Identify the microscopic organisation of major organ systems.",
      "Explain specialised cellular and tissue structures.",
      "Relate histological features to physiological functions.",
      "Interpret normal histological preparations.",
      "Distinguish normal tissue architecture from common pathological changes.",
      "Apply histological knowledge to clinical and research questions."
    ],
    [
      { title: "Cardiovascular Histology", topics: ["Heart wall organisation", "Cardiac muscle histology", "Arterial and venous walls", "Capillary types", "Microcirculation", "Lymphatic vessels"] },
      { title: "Respiratory Histology", topics: ["Conducting airways", "Bronchial epithelium", "Bronchioles", "Alveolar architecture", "Blood-air barrier", "Pulmonary macrophages"] },
      { title: "Digestive System Histology", topics: ["Oral mucosa", "Oesophagus and stomach", "Small intestinal villi", "Large intestinal mucosa", "Liver architecture", "Pancreatic tissue"] },
      { title: "Urinary and Reproductive Histology", topics: ["Renal corpuscles", "Nephron segments", "Urinary passages", "Testicular tissue", "Ovarian follicles", "Uterine endometrium"] },
      { title: "Endocrine and Immune Histology", topics: ["Pituitary gland", "Thyroid and parathyroid", "Adrenal gland", "Thymus", "Lymph nodes", "Spleen"] },
      { title: "Histological Analysis", topics: ["Tissue identification", "Microscopic interpretation", "Histomorphometry", "Immunohistochemistry introduction", "Artefacts and limitations", "Histology reporting"] }
    ],
    ["Ross and Pawlina — Histology: A Text and Atlas", "Mescher — Junqueira's Basic Histology", "Gartner and Hiatt — Color Atlas and Text of Histology"]
  ),

  createCourse(
    "ANA 302",
    "Advanced Human Embryology and Organogenesis",
    "300L", 3,
    "An advanced study of human embryonic development, tissue differentiation, organ formation and congenital developmental abnormalities.",
    [
      "Explain molecular and cellular mechanisms of embryonic development.",
      "Analyse the formation of major organ systems.",
      "Describe developmental signalling pathways.",
      "Explain the embryological basis of congenital anomalies.",
      "Interpret developmental anatomy using embryological evidence.",
      "Relate embryogenesis to clinical practice."
    ],
    [
      { title: "Molecular Foundations of Development", topics: ["Developmental gene regulation", "Morphogen gradients", "Cell differentiation", "Induction and competence", "Cell migration", "Programmed cell death"] },
      { title: "Development of the Nervous System", topics: ["Neural tube formation", "Brain vesicles", "Spinal cord development", "Neural crest derivatives", "Meningeal development", "Neural tube abnormalities"] },
      { title: "Cardiovascular Development", topics: ["Primitive heart tube", "Cardiac looping", "Septation", "Aortic arch development", "Fetal circulation", "Congenital heart defects"] },
      { title: "Digestive and Respiratory Development", topics: ["Foregut development", "Midgut rotation", "Hindgut development", "Liver and pancreas development", "Respiratory diverticulum", "Diaphragm formation"] },
      { title: "Urogenital and Musculoskeletal Development", topics: ["Kidney development", "Gonadal differentiation", "Genital duct development", "Limb bud formation", "Skeletal development", "Muscle differentiation"] },
      { title: "Placental Biology and Developmental Disorders", topics: ["Placental structure", "Placental circulation", "Fetal membranes", "Teratogenesis", "Developmental genetic disorders", "Prenatal diagnostic approaches"] }
    ],
    ["Moore, Persaud and Torchia — The Developing Human", "Sadler — Langman's Medical Embryology", "Schoenwolf et al. — Larsen's Human Embryology"]
  ),

  createCourse(
    "ANA 303",
    "Advanced Neuroanatomy and Neural Organisation",
    "300L", 3,
    "An advanced investigation of the structural organisation of the central nervous system, neural circuits, cortical systems, brainstem pathways and functional neuroanatomical relationships.",
    [
      "Analyse the internal architecture of the brain.",
      "Explain the organisation of complex neural circuits.",
      "Trace major functional pathways.",
      "Relate anatomical lesions to neurological dysfunction.",
      "Interpret advanced neuroanatomical sections and imaging.",
      "Evaluate current approaches to structural brain research."
    ],
    [
      { title: "Advanced Cerebral Anatomy", topics: ["Cortical cytoarchitecture", "Functional cortical areas", "Limbic system", "Basal ganglia", "Thalamic organisation", "Cerebral white matter"] },
      { title: "Brainstem and Cerebellar Organisation", topics: ["Midbrain anatomy", "Pons and medulla", "Reticular formation", "Cerebellar cortex", "Deep cerebellar nuclei", "Cerebellar connections"] },
      { title: "Advanced Sensory Pathways", topics: ["Somatosensory organisation", "Visual pathway anatomy", "Auditory pathway anatomy", "Vestibular pathways", "Olfactory pathways", "Gustatory pathways"] },
      { title: "Advanced Motor Systems", topics: ["Corticospinal organisation", "Motor cortex", "Basal ganglia circuits", "Cerebellar motor control", "Descending brainstem pathways", "Motor coordination"] },
      { title: "Limbic and Autonomic Systems", topics: ["Hippocampal formation", "Amygdala", "Hypothalamic nuclei", "Autonomic central pathways", "Neural basis of emotion", "Visceral regulation"] },
      { title: "Neuroanatomical Research and Clinical Correlation", topics: ["Brain lesion localisation", "Neurovascular anatomy", "Structural brain imaging", "Neural tract tracing", "Neuroanatomical variation", "Research methods in neuroanatomy"] }
    ],
    ["Haines — Neuroanatomy: An Atlas of Structures, Sections, and Systems", "Blumenfeld — Neuroanatomy Through Clinical Cases", "Standring — Gray's Anatomy"]
  ),

  createCourse(
    "ANA 304",
    "Advanced Regional Anatomy of the Pelvis and Perineum",
    "300L", 3,
    "A detailed study of pelvic walls, floor, viscera, neurovascular structures and perineal anatomy, including the anatomical relationships of the urinary, reproductive and gastrointestinal systems.",
    [
      "Describe the boundaries and contents of the pelvis.",
      "Explain the organisation of the pelvic floor.",
      "Identify pelvic organs and their anatomical relationships.",
      "Trace pelvic vascular and neural pathways.",
      "Compare male and female pelvic anatomy.",
      "Apply pelvic anatomy to clinical and surgical contexts."
    ],
    [
      { title: "Bony Pelvis and Pelvic Walls", topics: ["Pelvic girdle", "Pelvic inlet and outlet", "Greater and lesser pelvis", "Pelvic ligaments", "Pelvic wall muscles", "Pelvic anatomical measurements"] },
      { title: "Pelvic Floor and Perineum", topics: ["Pelvic diaphragm", "Levator ani", "Coccygeus", "Perineal membrane", "Ischioanal fossae", "Perineal pouches"] },
      { title: "Urinary and Gastrointestinal Pelvic Anatomy", topics: ["Urinary bladder", "Pelvic ureters", "Urethra", "Rectum", "Anal canal", "Pelvic fascial spaces"] },
      { title: "Female Reproductive Anatomy", topics: ["Ovaries", "Uterine tubes", "Uterus", "Vagina", "Broad ligament", "Female pelvic support"] },
      { title: "Male Reproductive Anatomy", topics: ["Prostate", "Seminal vesicles", "Ductus deferens", "Ejaculatory ducts", "Male urethra", "Spermatic cord relationships"] },
      { title: "Pelvic Neurovascular and Clinical Anatomy", topics: ["Internal iliac artery", "Pelvic venous plexuses", "Sacral plexus", "Autonomic pelvic nerves", "Pelvic organ support disorders", "Pelvic imaging and surgical anatomy"] }
    ],
    ["Moore, Dalley and Agur — Clinically Oriented Anatomy", "Drake, Vogl and Mitchell — Gray's Anatomy for Students", "Standring — Gray's Anatomy"]
  ),

  createCourse(
    "ANA 305",
    "Advanced Anatomical Techniques and Medical Imaging",
    "300L", 3,
    "An advanced practical and theoretical study of anatomical investigation, dissection, histological methods, radiological anatomy, three-dimensional visualisation and modern anatomical research techniques.",
    [
      "Evaluate anatomical investigation techniques.",
      "Interpret cross-sectional medical images.",
      "Apply advanced histological and microscopy principles.",
      "Explain the strengths and limitations of anatomical imaging.",
      "Analyse three-dimensional anatomical relationships.",
      "Apply ethical and safety principles in anatomical research."
    ],
    [
      { title: "Advanced Anatomical Investigation", topics: ["Cadaveric dissection", "Prosection techniques", "Specimen preservation", "Anatomical variation studies", "Digital anatomy resources", "Research documentation"] },
      { title: "Advanced Histological Methods", topics: ["Special staining methods", "Immunohistochemistry", "Immunofluorescence", "Electron microscopy", "Histomorphometry", "Tissue processing limitations"] },
      { title: "Radiological Anatomy", topics: ["Advanced radiographic interpretation", "CT anatomy", "MRI anatomy", "Ultrasound anatomy", "Angiographic anatomy", "Image reconstruction"] },
      { title: "Three-Dimensional Anatomical Visualisation", topics: ["3D reconstruction", "Segmentation", "Anatomical modelling", "Virtual dissection", "Digital atlases", "Anatomical simulation"] },
      { title: "Anatomical Research Methods", topics: ["Morphometric analysis", "Cadaveric research design", "Imaging-based measurement", "Sampling and measurement error", "Statistical analysis", "Research reproducibility"] },
      { title: "Ethics and Professional Practice", topics: ["Body donation ethics", "Consent and dignity", "Specimen handling", "Laboratory safety", "Research governance", "Scientific reporting"] }
    ],
    ["Standring — Gray's Anatomy", "Weir and Abrahams — Imaging Atlas of Human Anatomy", "Ross and Pawlina — Histology: A Text and Atlas"]
  ),

  createCourse(
    "ANA 306",
    "Clinical and Applied Human Anatomy",
    "300L", 3,
    "An integrated study of anatomical structures in clinical assessment, diagnostic imaging, disease processes and medical procedures, emphasising anatomical reasoning and clinical problem-solving.",
    [
      "Apply anatomical knowledge to clinical scenarios.",
      "Explain structural causes of selected clinical conditions.",
      "Interpret anatomical relationships in medical imaging.",
      "Relate anatomical lesions to functional deficits.",
      "Evaluate anatomical considerations in medical procedures.",
      "Demonstrate evidence-based anatomical reasoning."
    ],
    [
      { title: "Clinical Anatomical Reasoning", topics: ["Structure-function relationships", "Clinical localisation", "Anatomical variation", "Differential anatomical interpretation", "Clinical case analysis", "Evidence-based anatomy"] },
      { title: "Applied Musculoskeletal Anatomy", topics: ["Joint injuries", "Fracture anatomy", "Muscle and tendon injuries", "Peripheral nerve compression", "Spinal anatomical disorders", "Biomechanical relationships"] },
      { title: "Applied Thoracic and Abdominal Anatomy", topics: ["Thoracic trauma", "Pleural procedures anatomy", "Cardiac anatomical relationships", "Abdominal wall hernias", "Gastrointestinal surgical anatomy", "Retroperitoneal relationships"] },
      { title: "Applied Head, Neck and Neuroanatomy", topics: ["Cranial nerve lesions", "Cerebrovascular anatomy", "Airway anatomy", "Head and neck masses", "Spinal cord syndromes", "Neuroimaging localisation"] },
      { title: "Applied Pelvic and Reproductive Anatomy", topics: ["Pelvic floor disorders", "Obstetric anatomical relationships", "Urological anatomy", "Pelvic neurovascular structures", "Perineal injuries", "Pelvic surgical anatomy"] },
      { title: "Clinical Imaging and Procedural Anatomy", topics: ["Radiological case interpretation", "Ultrasound-guided anatomy", "Vascular access anatomy", "Surgical landmarks", "Procedural safety", "Clinical case presentations"] }
    ],
    ["Moore, Dalley and Agur — Clinically Oriented Anatomy", "Drake, Vogl and Mitchell — Gray's Anatomy for Students", "Standring — Gray's Anatomy"]
  ),
  createCourse(
    "ANA 401",
    "Advanced Clinical and Surgical Anatomy",
    "400L", 3,
    "An advanced study of anatomical relationships relevant to surgical approaches, clinical procedures, anatomical risk assessment and multidisciplinary healthcare practice.",
    [
      "Analyse complex surgical anatomical relationships.",
      "Identify structures at risk during clinical procedures.",
      "Evaluate anatomical variations affecting interventions.",
      "Interpret surgical and radiological anatomy.",
      "Apply anatomical evidence to procedural planning.",
      "Demonstrate advanced clinical anatomical reasoning."
    ],
    [
      { title: "Principles of Surgical Anatomy", topics: ["Surgical planes", "Fascial compartments", "Neurovascular relationships", "Anatomical landmarks", "Surgical exposure principles", "Anatomical variation and risk"] },
      { title: "Advanced Thoracic Surgical Anatomy", topics: ["Thoracic access anatomy", "Mediastinal relationships", "Pulmonary hilum", "Coronary anatomy", "Great vessel relationships", "Thoracic surgical complications"] },
      { title: "Advanced Abdominal Surgical Anatomy", topics: ["Hepatobiliary anatomy", "Pancreatic relationships", "Mesenteric vessels", "Retroperitoneal structures", "Abdominal vascular anatomy", "Surgical anatomical planes"] },
      { title: "Advanced Head and Neck Surgical Anatomy", topics: ["Cranial base relationships", "Neck fascial spaces", "Carotid sheath", "Thyroid surgical anatomy", "Facial nerve relationships", "Airway and laryngeal anatomy"] },
      { title: "Advanced Musculoskeletal and Pelvic Anatomy", topics: ["Joint replacement anatomy", "Spinal surgical anatomy", "Peripheral nerve pathways", "Pelvic surgical spaces", "Urogenital relationships", "Limb vascular anatomy"] },
      { title: "Clinical Decision-Making and Anatomical Safety", topics: ["Pre-procedural anatomical assessment", "Imaging correlation", "Anatomical risk mapping", "Complication analysis", "Clinical case conferences", "Professional responsibilities"] }
    ],
    ["Standring — Gray's Anatomy", "Moore, Dalley and Agur — Clinically Oriented Anatomy", "Skandalakis — Surgical Anatomy and Technique"]
  ),

  createCourse(
    "ANA 402",
    "Advanced Neurohistology and Neuropathological Anatomy",
    "400L", 3,
    "An advanced examination of nervous tissue architecture, neural connectivity, neurohistological techniques and structural changes associated with neurological disorders.",
    [
      "Analyse the microscopic organisation of nervous tissue.",
      "Explain neuronal and glial specialisation.",
      "Interpret advanced neurohistological preparations.",
      "Relate structural neural changes to neurological dysfunction.",
      "Evaluate neuropathological investigation methods.",
      "Critically assess anatomical evidence in neuroscience research."
    ],
    [
      { title: "Advanced Neural Tissue Architecture", topics: ["Neuronal morphology", "Synaptic organisation", "Axonal transport", "Myelin organisation", "Neuroglial diversity", "Neural extracellular matrix"] },
      { title: "Cerebral and Cerebellar Histology", topics: ["Cerebral cortical layers", "Hippocampal formation", "Basal ganglia histology", "Cerebellar cortex", "Brainstem nuclei", "Regional neural cytoarchitecture"] },
      { title: "Spinal Cord and Peripheral Nerve Histology", topics: ["Spinal cord lamination", "Peripheral nerve structure", "Dorsal root ganglia", "Autonomic ganglia", "Neuromuscular junction", "Nerve regeneration"] },
      { title: "Neurohistological Techniques", topics: ["Nissl staining", "Myelin staining", "Immunohistochemistry", "Immunofluorescence", "Electron microscopy", "Neural tissue morphometry"] },
      { title: "Neuropathological Structural Changes", topics: ["Neurodegenerative tissue changes", "Demyelination", "Neuroinflammation", "Cerebral ischaemic injury", "Neural tumours", "Traumatic neural injury"] },
      { title: "Research and Diagnostic Interpretation", topics: ["Neuropathological specimen analysis", "Normal versus abnormal architecture", "Histological limitations", "Molecular-pathological correlation", "Research ethics", "Scientific reporting"] }
    ],
    ["Ross and Pawlina — Histology: A Text and Atlas", "Haines — Neuroanatomy: An Atlas of Structures, Sections, and Systems", "Love and Perry — Neuropathology"]
  ),

  createCourse(
    "ANA 403",
    "Advanced Developmental and Comparative Anatomy",
    "400L", 3,
    "An advanced investigation of human developmental anatomy, comparative vertebrate structures, evolutionary modifications and the developmental origins of anatomical variation.",
    [
      "Compare anatomical organisation across vertebrate groups.",
      "Explain evolutionary modifications of organ systems.",
      "Analyse developmental mechanisms underlying anatomical structures.",
      "Evaluate congenital anatomical variations.",
      "Integrate comparative and embryological evidence.",
      "Develop research questions in developmental anatomy."
    ],
    [
      { title: "Comparative Anatomical Principles", topics: ["Homology and analogy", "Comparative vertebrate organisation", "Evolutionary anatomical patterns", "Structural adaptation", "Functional morphology", "Comparative anatomical methods"] },
      { title: "Comparative Skeletal and Muscular Systems", topics: ["Vertebrate skeletal evolution", "Axial skeleton comparisons", "Appendicular skeleton", "Muscle organisation", "Locomotor adaptations", "Evolution of posture"] },
      { title: "Comparative Organ Systems", topics: ["Cardiovascular variation", "Respiratory organisation", "Digestive system diversity", "Renal organisation", "Reproductive anatomy", "Nervous system evolution"] },
      { title: "Advanced Developmental Mechanisms", topics: ["Developmental patterning", "Hox genes", "Morphogen signalling", "Tissue interactions", "Organ development", "Developmental plasticity"] },
      { title: "Evolutionary Developmental Anatomy", topics: ["Evolution of body plans", "Developmental constraints", "Heterochrony", "Morphological innovation", "Genotype-phenotype relationships", "Evolutionary homology"] },
      { title: "Research in Developmental and Comparative Anatomy", topics: ["Comparative study design", "Morphometric approaches", "Developmental imaging", "Phylogenetic interpretation", "Research ethics", "Scientific communication"] }
    ],
    ["Kardong — Vertebrates: Comparative Anatomy, Function, Evolution", "Gilbert and Barresi — Developmental Biology", "Moore, Persaud and Torchia — The Developing Human"]
  ),

  createCourse(
    "ANA 404",
    "Advanced Human Anatomical Variation and Morphometry",
    "400L", 3,
    "An advanced study of human anatomical diversity, quantitative anatomical measurement, morphometric analysis, population variation and the clinical significance of structural differences.",
    [
      "Explain sources of human anatomical variation.",
      "Apply morphometric principles to anatomical investigations.",
      "Analyse quantitative anatomical datasets.",
      "Evaluate population differences without unsupported assumptions.",
      "Interpret anatomical variation in clinical contexts.",
      "Design rigorous anatomical measurement studies."
    ],
    [
      { title: "Foundations of Human Anatomical Variation", topics: ["Normal anatomical variation", "Developmental variation", "Genetic influences", "Environmental influences", "Age-related changes", "Sex-associated anatomical variation"] },
      { title: "Regional Anatomical Variation", topics: ["Craniofacial variation", "Spinal variation", "Vascular variation", "Peripheral nerve variation", "Visceral variation", "Musculoskeletal variation"] },
      { title: "Principles of Morphometry", topics: ["Linear measurements", "Angular measurements", "Volumetric measurements", "Surface measurements", "Landmark identification", "Measurement reliability"] },
      { title: "Quantitative Anatomical Analysis", topics: ["Descriptive statistics", "Comparative morphometry", "Multivariate analysis", "Geometric morphometrics", "Measurement error", "Data visualisation"] },
      { title: "Clinical and Forensic Applications", topics: ["Clinical anatomical variation", "Surgical planning", "Anthropometric assessment", "Forensic anatomical applications", "Imaging-based measurements", "Interpretation limitations"] },
      { title: "Anatomical Variation Research", topics: ["Research sampling", "Population study design", "Ethical research practice", "Statistical interpretation", "Scientific reproducibility", "Publication of anatomical findings"] }
    ],
    ["Standring — Gray's Anatomy", "Klingenberg — MorphoJ and Geometric Morphometrics literature", "Zar — Biostatistical Analysis"]
  ),

  createCourse(
    "ANA 405",
    "Advanced Anatomical Research Methods and Scientific Investigation",
    "400L", 3,
    "An advanced research course covering anatomical study design, cadaveric and imaging-based investigations, histomorphometry, research ethics, statistical interpretation and scientific communication.",
    [
      "Formulate original anatomical research questions.",
      "Design appropriate anatomical investigations.",
      "Select and evaluate anatomical research techniques.",
      "Apply quantitative methods to anatomical datasets.",
      "Demonstrate responsible anatomical research practice.",
      "Communicate research findings using scientific standards."
    ],
    [
      { title: "Research Philosophy and Literature Evaluation", topics: ["Scientific reasoning", "Research paradigms", "Critical literature appraisal", "Evidence synthesis", "Research gaps", "Hypothesis development"] },
      { title: "Anatomical Research Design", topics: ["Observational anatomical studies", "Comparative anatomical studies", "Cadaveric research design", "Imaging-based investigations", "Histological research", "Sampling strategies"] },
      { title: "Advanced Anatomical Data Collection", topics: ["Morphometric measurements", "Digital image acquisition", "Histological quantification", "Three-dimensional reconstruction", "Data quality assurance", "Measurement reliability"] },
      { title: "Biostatistics and Data Interpretation", topics: ["Descriptive and inferential statistics", "Hypothesis testing", "Confidence intervals", "Regression analysis", "Multivariate methods", "Statistical limitations"] },
      { title: "Ethics and Research Governance", topics: ["Human tissue ethics", "Consent and dignity", "Research approval", "Data confidentiality", "Responsible authorship", "Research integrity"] },
      { title: "Scientific Reporting and Research Presentation", topics: ["Research proposal writing", "Methods documentation", "Results interpretation", "Scientific figures and tables", "Manuscript preparation", "Research presentation and defence"] }
    ],
    ["Quinn and Keough — Experimental Design and Data Analysis for Biologists", "Zar — Biostatistical Analysis", "Day and Gastel — How to Write and Publish a Scientific Paper"]
  ),

  createCourse(
    "ANA 406",
    "Integrated Clinical Anatomy and Anatomical Case Studies",
    "400L", 3,
    "A culminating integrated course that applies anatomical knowledge across organ systems through advanced clinical cases, diagnostic imaging, structural interpretation and evidence-based problem-solving.",
    [
      "Integrate anatomical knowledge across multiple organ systems.",
      "Interpret complex anatomical clinical cases.",
      "Correlate structural findings with functional consequences.",
      "Evaluate diagnostic imaging using anatomical principles.",
      "Defend anatomical interpretations with scientific evidence.",
      "Demonstrate professional communication and clinical reasoning."
    ],
    [
      { title: "Integrated Musculoskeletal Cases", topics: ["Complex spinal disorders", "Joint instability", "Peripheral nerve injuries", "Vascular compromise", "Musculoskeletal imaging", "Functional anatomical assessment"] },
      { title: "Integrated Cardiothoracic Cases", topics: ["Cardiac structural abnormalities", "Coronary anatomical variation", "Thoracic trauma", "Pulmonary structural disorders", "Mediastinal masses", "Cardiothoracic imaging"] },
      { title: "Integrated Abdominal and Pelvic Cases", topics: ["Acute abdominal anatomy", "Hepatobiliary relationships", "Retroperitoneal pathology", "Pelvic organ relationships", "Urogenital structural disorders", "Abdominal and pelvic imaging"] },
      { title: "Integrated Head, Neck and Neurological Cases", topics: ["Cranial nerve localisation", "Cerebrovascular lesions", "Skull base disorders", "Head and neck anatomical spaces", "Spinal cord syndromes", "Advanced neuroimaging"] },
      { title: "Developmental and Histological Case Interpretation", topics: ["Congenital anatomical abnormalities", "Developmental timing", "Tissue architecture changes", "Histological evidence", "Molecular and structural correlation", "Diagnostic limitations"] },
      { title: "Integrated Anatomical Research and Communication", topics: ["Multidisciplinary case analysis", "Evidence-based anatomical argumentation", "Research case presentations", "Critical review", "Professional documentation", "Final integrative assessment"] }
    ],
    ["Moore, Dalley and Agur — Clinically Oriented Anatomy", "Standring — Gray's Anatomy", "Drake, Vogl and Mitchell — Gray's Anatomy for Students"]
  ),
  createCourse(
    "ANA 501",
    "Advanced Human Anatomical Research and Methodology",
    "500L-600L", 3,
    "An advanced postgraduate course covering research philosophy, anatomical investigation, experimental design, morphometric analysis, scientific reproducibility and independent research development.",
    [
      "Formulate advanced anatomical research questions.",
      "Design rigorous anatomical investigations.",
      "Evaluate anatomical research methodologies.",
      "Apply advanced quantitative analytical techniques.",
      "Demonstrate research ethics and integrity.",
      "Develop and defend postgraduate research proposals."
    ],
    [
      { title: "Advanced Research Philosophy", topics: ["Scientific epistemology", "Research paradigms", "Anatomical evidence", "Inductive and deductive reasoning", "Interdisciplinary investigation", "Scientific uncertainty"] },
      { title: "Advanced Anatomical Research Design", topics: ["Observational studies", "Experimental anatomical studies", "Comparative investigations", "Longitudinal research", "Imaging-based studies", "Mixed-method approaches"] },
      { title: "Advanced Anatomical Measurement", topics: ["Geometric morphometrics", "Three-dimensional measurements", "Histomorphometry", "Imaging measurements", "Measurement validity", "Reliability assessment"] },
      { title: "Advanced Data Analysis", topics: ["Multivariate statistics", "Regression modelling", "Mixed-effects models", "Bayesian approaches", "Statistical power", "Uncertainty analysis"] },
      { title: "Research Ethics and Governance", topics: ["Human tissue research ethics", "Informed consent", "Cadaveric research governance", "Data management", "Publication ethics", "Research reproducibility"] },
      { title: "Postgraduate Research Development", topics: ["Critical literature synthesis", "Research gap identification", "Proposal writing", "Research budgeting", "Scientific communication", "Thesis planning and defence"] }
    ],
    ["Quinn and Keough — Experimental Design and Data Analysis for Biologists", "Zar — Biostatistical Analysis", "Day and Gastel — How to Write and Publish a Scientific Paper", "Standring — Gray's Anatomy"]
  ),

  createCourse(
    "ANA 502",
    "Advanced Clinical Neuroanatomy and Brain Connectivity",
    "500L-600L", 3,
    "An advanced investigation of brain organisation, neural connectivity, functional networks, neurovascular anatomy and structural relationships underlying neurological function and disease.",
    [
      "Evaluate advanced structural organisation of the human brain.",
      "Analyse neural connectivity and anatomical networks.",
      "Interpret advanced neuroimaging evidence.",
      "Relate structural abnormalities to neurological dysfunction.",
      "Evaluate modern neuroanatomical research techniques.",
      "Develop independent research questions in clinical neuroanatomy."
    ],
    [
      { title: "Advanced Cerebral Architecture", topics: ["Cortical microarchitecture", "Cortical connectivity", "Association fibres", "Commissural pathways", "Projection fibres", "Cortical functional organisation"] },
      { title: "Advanced Subcortical Anatomy", topics: ["Basal ganglia circuits", "Thalamic nuclei", "Hypothalamic organisation", "Limbic connectivity", "Internal capsule", "Brainstem networks"] },
      { title: "Human Brain Connectivity", topics: ["Structural connectivity", "Functional connectivity concepts", "Connectomics", "White matter tractography", "Network organisation", "Connectivity limitations"] },
      { title: "Neurovascular Anatomy", topics: ["Cerebral arterial circulation", "Venous drainage", "Blood-brain barrier anatomy", "Cerebrovascular territories", "Collateral circulation", "Vascular anatomical variation"] },
      { title: "Advanced Neuroimaging", topics: ["Structural MRI", "Diffusion-weighted imaging", "Diffusion tensor imaging", "Functional MRI principles", "Image segmentation", "Multimodal imaging"] },
      { title: "Clinical Neuroanatomical Research", topics: ["Neurodegenerative anatomical changes", "Cerebrovascular lesions", "Neural network disorders", "Anatomical localisation", "Research interpretation", "Independent neuroanatomical investigation"] }
    ],
    ["Blumenfeld — Neuroanatomy Through Clinical Cases", "Haines — Neuroanatomy: An Atlas of Structures, Sections, and Systems", "Standring — Gray's Anatomy"]
  ),

  createCourse(
    "ANA 503",
    "Advanced Developmental Anatomy and Congenital Disorders",
    "500L-600L", 3,
    "A postgraduate examination of developmental mechanisms, organ formation, embryonic signalling, congenital abnormalities and the integration of molecular, cellular and anatomical evidence.",
    [
      "Analyse advanced mechanisms of human development.",
      "Evaluate molecular regulation of organogenesis.",
      "Explain the developmental basis of congenital abnormalities.",
      "Integrate embryological and clinical evidence.",
      "Assess modern approaches to developmental investigation.",
      "Develop research strategies in developmental anatomy."
    ],
    [
      { title: "Advanced Developmental Regulation", topics: ["Developmental gene networks", "Morphogen gradients", "Cellular induction", "Tissue interactions", "Cell migration", "Epigenetic regulation"] },
      { title: "Advanced Organogenesis", topics: ["Cardiovascular morphogenesis", "Neural development", "Craniofacial development", "Musculoskeletal development", "Urogenital development", "Gastrointestinal development"] },
      { title: "Congenital Structural Abnormalities", topics: ["Neural tube defects", "Congenital cardiac abnormalities", "Craniofacial malformations", "Limb development disorders", "Urogenital anomalies", "Developmental timing and severity"] },
      { title: "Molecular and Cellular Developmental Anatomy", topics: ["Stem cell differentiation", "Developmental signalling pathways", "Apoptosis and tissue remodelling", "Extracellular matrix", "Cellular polarity", "Organ patterning"] },
      { title: "Advanced Developmental Investigation", topics: ["Embryological imaging", "Developmental histology", "Molecular markers", "Experimental models", "Prenatal diagnostic methods", "Research limitations"] },
      { title: "Developmental Research and Clinical Translation", topics: ["Critical literature evaluation", "Research hypothesis development", "Congenital disorder research", "Developmental ethics", "Translational research", "Scientific communication"] }
    ],
    ["Moore, Persaud and Torchia — The Developing Human", "Sadler — Langman's Medical Embryology", "Gilbert and Barresi — Developmental Biology"]
  ),

  createCourse(
    "ANA 504",
    "Advanced Anatomical Imaging and Three-Dimensional Reconstruction",
    "500L-600L", 3,
    "An advanced study of medical imaging, anatomical segmentation, three-dimensional reconstruction, computational visualisation and quantitative image analysis for clinical and anatomical research.",
    [
      "Evaluate advanced anatomical imaging technologies.",
      "Interpret complex cross-sectional anatomical datasets.",
      "Apply principles of image segmentation and reconstruction.",
      "Analyse three-dimensional anatomical relationships.",
      "Evaluate imaging accuracy and limitations.",
      "Develop imaging-based anatomical research projects."
    ],
    [
      { title: "Advanced Medical Imaging Principles", topics: ["CT acquisition and reconstruction", "MRI sequences", "Ultrasound imaging", "Angiographic imaging", "Image resolution", "Imaging artefacts"] },
      { title: "Advanced Cross-Sectional Anatomy", topics: ["Head and neck sections", "Thoracic sections", "Abdominal sections", "Pelvic sections", "Musculoskeletal sections", "Neuroanatomical imaging"] },
      { title: "Image Processing and Segmentation", topics: ["Image enhancement", "Thresholding", "Region-based segmentation", "Manual and automated segmentation", "Image registration", "Segmentation validation"] },
      { title: "Three-Dimensional Reconstruction", topics: ["Surface reconstruction", "Volume rendering", "Mesh generation", "Anatomical modelling", "Virtual dissection", "Three-dimensional printing applications"] },
      { title: "Quantitative Imaging", topics: ["Volumetric analysis", "Shape analysis", "Image-based morphometry", "Measurement reliability", "Statistical image analysis", "Reproducible workflows"] },
      { title: "Research and Clinical Applications", topics: ["Surgical planning models", "Anatomical variation mapping", "Image-guided procedures", "Digital anatomy education", "Imaging research ethics", "Independent imaging research"] }
    ],
    ["Weir and Abrahams — Imaging Atlas of Human Anatomy", "Standring — Gray's Anatomy", "Relevant peer-reviewed radiological anatomy and medical imaging literature"]
  ),

  createCourse(
    "ANA 505",
    "Advanced Comparative Anatomy, Evolution and Human Variation",
    "500L-600L", 3,
    "An advanced interdisciplinary examination of comparative vertebrate anatomy, evolutionary morphology, human structural variation, functional adaptation and the developmental origins of anatomical diversity.",
    [
      "Critically compare vertebrate anatomical organisation.",
      "Analyse evolutionary patterns in anatomical structures.",
      "Evaluate developmental influences on morphology.",
      "Interpret human anatomical variation quantitatively.",
      "Integrate evolutionary, developmental and functional evidence.",
      "Develop original comparative anatomical research."
    ],
    [
      { title: "Advanced Comparative Morphology", topics: ["Comparative vertebrate organisation", "Structural homology", "Functional anatomy", "Evolutionary modifications", "Morphological convergence", "Comparative anatomical evidence"] },
      { title: "Evolution of Organ Systems", topics: ["Skeletal evolution", "Nervous system evolution", "Cardiovascular modifications", "Respiratory adaptations", "Digestive specialisation", "Reproductive anatomical evolution"] },
      { title: "Evolutionary Developmental Anatomy", topics: ["Developmental constraints", "Heterochrony", "Hox gene regulation", "Morphogenetic evolution", "Body plan organisation", "Developmental plasticity"] },
      { title: "Human Anatomical Diversity", topics: ["Population-level variation", "Craniofacial variation", "Skeletal variation", "Vascular variation", "Neural anatomical variation", "Environmental and developmental influences"] },
      { title: "Quantitative Morphological Research", topics: ["Geometric morphometrics", "Three-dimensional shape analysis", "Comparative datasets", "Phylogenetic comparative methods", "Statistical modelling", "Research uncertainty"] },
      { title: "Advanced Comparative Research", topics: ["Research question development", "Comparative study design", "Evolutionary interpretation", "Ethical considerations", "Critical scientific argumentation", "Publication and research presentation"] }
    ],
    ["Kardong — Vertebrates: Comparative Anatomy, Function, Evolution", "Gilbert and Barresi — Developmental Biology", "Futuyma and Kirkpatrick — Evolution", "Relevant peer-reviewed comparative anatomy literature"]
  ),

  createCourse(
    "ANA 506",
    "Advanced Anatomical Science, Innovation and Translational Research",
    "500L-600L", 3,
    "An integrative postgraduate course exploring emerging anatomical technologies, translational anatomical research, digital anatomy, clinical innovation and interdisciplinary scientific investigation.",
    [
      "Evaluate emerging directions in anatomical science.",
      "Integrate anatomical evidence with biomedical research.",
      "Assess innovative anatomical technologies.",
      "Develop interdisciplinary research proposals.",
      "Evaluate ethical and clinical implications of anatomical innovation.",
      "Communicate advanced anatomical research findings."
    ],
    [
      { title: "Emerging Anatomical Technologies", topics: ["Digital human anatomy", "Virtual and augmented reality", "Three-dimensional printing", "Advanced imaging", "Computational anatomy", "Artificial intelligence applications"] },
      { title: "Anatomy and Biomedical Innovation", topics: ["Anatomical modelling", "Tissue engineering relationships", "Regenerative medicine anatomy", "Image-guided intervention", "Anatomical biomaterials", "Translational research"] },
      { title: "Interdisciplinary Anatomical Science", topics: ["Anatomy and neuroscience", "Anatomy and genetics", "Anatomy and biomechanics", "Anatomy and pathology", "Anatomy and biomedical engineering", "Integrated research approaches"] },
      { title: "Advanced Scientific Evaluation", topics: ["Critical literature synthesis", "Evidence appraisal", "Research reproducibility", "Technology validation", "Clinical relevance", "Scientific uncertainty"] },
      { title: "Research Innovation and Ethics", topics: ["Novel research development", "Responsible technology use", "Human tissue governance", "Research data management", "Intellectual property principles", "Public and clinical responsibility"] },
      { title: "Postgraduate Research Communication", topics: ["Independent proposal development", "Scientific publication", "Research presentation", "Peer review", "Thesis preparation", "Research defence"] }
    ],
    ["Standring — Gray's Anatomy", "Moore, Dalley and Agur — Clinically Oriented Anatomy", "Day and Gastel — How to Write and Publish a Scientific Paper", "Relevant current peer-reviewed anatomical science literature"]
  ),
  createCourse(
    "ANA 601",
    "Advanced Theoretical Foundations and Frontiers in Anatomical Science",
    "PHD", 3,
    "A doctoral-level exploration of contemporary anatomical theory, structural organisation, anatomical variation, interdisciplinary research and unresolved questions in human anatomical science.",
    [
      "Critically evaluate contemporary anatomical theories.",
      "Analyse complex structural relationships across biological scales.",
      "Identify unresolved questions in anatomical science.",
      "Develop original anatomical hypotheses.",
      "Defend scientific interpretations using advanced evidence.",
      "Design independent doctoral investigations."
    ],
    [
      { title: "Contemporary Foundations of Anatomical Science", topics: ["Modern anatomical paradigms", "Structural organisation across biological scales", "Anatomy as an integrative science", "Structure-function relationships", "Anatomical evidence and uncertainty", "Unresolved questions in anatomy"] },
      { title: "Advanced Structural Organisation", topics: ["Complex tissue architecture", "Organ-system integration", "Neural and vascular networks", "Developmental structural relationships", "Anatomical adaptation", "Emergent structural properties"] },
      { title: "Frontiers in Anatomical Research", topics: ["Computational anatomy", "Spatial biological analysis", "Advanced imaging", "Digital anatomical modelling", "Comparative anatomical innovation", "Emerging investigative technologies"] },
      { title: "Critical Literature and Theory Evaluation", topics: ["Advanced literature synthesis", "Conflicting anatomical evidence", "Methodological critique", "Theoretical model evaluation", "Research gap identification", "Scientific argumentation"] },
      { title: "Original Hypothesis and Research Design", topics: ["Original research questions", "Hypothesis development", "Conceptual frameworks", "Advanced study design", "Method selection and validation", "Research feasibility"] },
      { title: "Doctoral Research Development", topics: ["Research ethics", "Independent research planning", "Reproducibility", "Scientific communication", "Publication strategy", "Doctoral defence preparation"] }
    ],
    ["Standring — Gray's Anatomy", "Moore, Dalley and Agur — Clinically Oriented Anatomy", "Relevant current peer-reviewed anatomical research literature"]
  ),

  createCourse(
    "ANA 602",
    "Doctoral Neuroanatomy, Human Connectomics and Neural Architecture",
    "PHD", 3,
    "A doctoral investigation of human neural architecture, structural connectivity, brain network organisation, advanced neuroimaging and the anatomical basis of neurological variation and disease.",
    [
      "Evaluate advanced models of human neural organisation.",
      "Analyse structural brain connectivity.",
      "Critically assess connectomic methodologies.",
      "Integrate anatomical and neuroimaging evidence.",
      "Identify limitations in current neural network models.",
      "Develop original doctoral neuroanatomical research."
    ],
    [
      { title: "Advanced Neural Architecture", topics: ["Cortical microstructure", "Subcortical organisation", "Neural circuit architecture", "White matter organisation", "Brainstem connectivity", "Individual anatomical variation"] },
      { title: "Human Connectomics", topics: ["Structural connectomes", "Diffusion tractography", "Network topology", "Brain network hubs", "Modular organisation", "Connectomic reproducibility"] },
      { title: "Advanced Neuroimaging Methodology", topics: ["High-resolution MRI", "Diffusion imaging", "Multimodal imaging", "Image registration", "Neural segmentation", "Imaging quality assurance"] },
      { title: "Neuroanatomical Variation and Disease", topics: ["Neurodevelopmental variation", "Neurodegenerative structural changes", "Cerebrovascular anatomy", "Neural plasticity", "Structural-functional relationships", "Disease-associated network changes"] },
      { title: "Critical Evaluation of Brain Network Models", topics: ["Network inference limitations", "Spatial resolution constraints", "Statistical network validation", "Causal interpretation", "Model generalisation", "Alternative explanations"] },
      { title: "Original Doctoral Neuroanatomical Research", topics: ["Research gap identification", "Novel neuroanatomical hypotheses", "Advanced research design", "Research ethics", "Independent data interpretation", "Scientific publication and defence"] }
    ],
    ["Haines — Neuroanatomy: An Atlas of Structures, Sections, and Systems", "Blumenfeld — Neuroanatomy Through Clinical Cases", "Relevant current peer-reviewed connectomics and neuroanatomy literature"]
  ),

  createCourse(
    "ANA 603",
    "Doctoral Developmental Anatomy, Morphogenesis and Human Congenital Variation",
    "PHD", 3,
    "A doctoral-level examination of morphogenesis, developmental regulation, tissue interactions, organ formation and the molecular and anatomical origins of human congenital variation.",
    [
      "Critically evaluate advanced theories of morphogenesis.",
      "Analyse molecular and cellular mechanisms of organ development.",
      "Integrate embryological, genetic and anatomical evidence.",
      "Evaluate experimental models of human development.",
      "Identify unresolved developmental anatomical questions.",
      "Develop original doctoral research in developmental anatomy."
    ],
    [
      { title: "Advanced Morphogenetic Theory", topics: ["Morphogenetic fields", "Tissue mechanics", "Cellular self-organisation", "Developmental patterning", "Mechanical signalling", "Emergent tissue architecture"] },
      { title: "Molecular Regulation of Organ Development", topics: ["Developmental gene regulatory networks", "Hox gene systems", "Signalling pathways", "Epigenetic regulation", "Cell fate specification", "Organ patterning"] },
      { title: "Advanced Organogenesis", topics: ["Neural morphogenesis", "Cardiac morphogenesis", "Craniofacial development", "Limb patterning", "Urogenital development", "Visceral organ formation"] },
      { title: "Congenital Variation and Developmental Disorders", topics: ["Developmental anomaly classification", "Genetic contributions", "Environmental influences", "Multifactorial developmental conditions", "Developmental timing", "Structural phenotyping"] },
      { title: "Advanced Developmental Research Methods", topics: ["Experimental developmental models", "Live imaging", "Molecular developmental analysis", "Three-dimensional reconstruction", "Model limitations", "Research ethics"] },
      { title: "Original Doctoral Research Development", topics: ["Critical literature synthesis", "Research hypothesis development", "Original experimental design", "Scientific argumentation", "Research reproducibility", "Thesis and publication development"] }
    ],
    ["Gilbert and Barresi — Developmental Biology", "Moore, Persaud and Torchia — The Developing Human", "Sadler — Langman's Medical Embryology", "Relevant current peer-reviewed developmental biology literature"]
  ),

  createCourse(
    "ANA 604",
    "Doctoral Anatomical Imaging, Computational Morphology and Digital Reconstruction",
    "PHD", 3,
    "A doctoral-level investigation of advanced anatomical imaging, computational reconstruction, quantitative morphology, artificial intelligence-assisted analysis and the development of reproducible digital anatomical methods.",
    [
      "Develop advanced imaging-based anatomical research designs.",
      "Evaluate computational anatomical reconstruction methods.",
      "Apply advanced quantitative morphological analysis.",
      "Assess machine learning approaches in anatomical investigation.",
      "Validate imaging and reconstruction workflows.",
      "Produce original digital anatomical research."
    ],
    [
      { title: "Frontiers in Anatomical Imaging", topics: ["Advanced MRI methodologies", "High-resolution CT", "Diffusion imaging", "Advanced ultrasound", "Multimodal image integration", "Emerging imaging technologies"] },
      { title: "Computational Anatomy", topics: ["Image registration", "Anatomical segmentation", "Statistical shape modelling", "Computational morphometry", "Spatial anatomical analysis", "Reconstruction uncertainty"] },
      { title: "Three-Dimensional and Digital Reconstruction", topics: ["Volumetric reconstruction", "Surface modelling", "Digital human models", "Virtual anatomical environments", "Three-dimensional printing", "Model validation"] },
      { title: "Artificial Intelligence in Anatomical Research", topics: ["Machine learning foundations", "Deep learning for segmentation", "Automated anatomical classification", "Training data quality", "Model bias", "Explainability and validation"] },
      { title: "Advanced Quantitative Morphology", topics: ["Geometric morphometrics", "Multivariate shape analysis", "Longitudinal anatomical change", "Population morphology", "Statistical uncertainty", "Reproducible computational workflows"] },
      { title: "Original Computational Anatomy Research", topics: ["Research innovation", "Novel algorithm evaluation", "Research ethics", "Open-source reproducibility", "Scientific publication", "Doctoral research defence"] }
    ],
    ["Weir and Abrahams — Imaging Atlas of Human Anatomy", "Relevant peer-reviewed computational anatomy literature", "Relevant peer-reviewed medical imaging and geometric morphometrics literature"]
  ),

  createCourse(
    "ANA 605",
    "Doctoral Comparative Anatomy, Evolutionary Morphology and Human Diversity",
    "PHD", 3,
    "A doctoral investigation of evolutionary anatomy, comparative morphology, developmental constraints, human anatomical diversity and the scientific interpretation of structural differences across populations and species.",
    [
      "Evaluate advanced evolutionary explanations of anatomical structures.",
      "Analyse comparative morphological datasets.",
      "Integrate phylogenetic and developmental evidence.",
      "Critically assess human anatomical diversity.",
      "Develop novel approaches to evolutionary morphological research.",
      "Defend original comparative anatomical interpretations."
    ],
    [
      { title: "Advanced Evolutionary Morphology", topics: ["Evolutionary origins of anatomical structures", "Structural homology", "Morphological convergence", "Functional adaptation", "Evolutionary developmental constraints", "Macroevolutionary morphology"] },
      { title: "Comparative Anatomical Systems", topics: ["Comparative skeletal architecture", "Nervous system evolution", "Cardiovascular evolution", "Respiratory adaptations", "Digestive specialisation", "Reproductive morphology"] },
      { title: "Phylogenetic and Developmental Integration", topics: ["Phylogenetic comparative methods", "Ancestral-state reconstruction", "Developmental homology", "Heterochrony", "Morphological diversification", "Evolutionary inference"] },
      { title: "Human Anatomical Diversity", topics: ["Anatomical variation", "Developmental influences", "Environmental adaptation", "Population sampling", "Quantitative anatomical diversity", "Ethical interpretation of population data"] },
      { title: "Advanced Morphological Research", topics: ["Geometric morphometrics", "Three-dimensional shape analysis", "Comparative modelling", "Phylogenetic statistics", "Measurement uncertainty", "Research reproducibility"] },
      { title: "Original Doctoral Comparative Research", topics: ["Original research questions", "Critical literature analysis", "Research design", "Scientific argumentation", "Research ethics", "Publication and thesis defence"] }
    ],
    ["Kardong — Vertebrates: Comparative Anatomy, Function, Evolution", "Futuyma and Kirkpatrick — Evolution", "Gilbert and Barresi — Developmental Biology", "Relevant current peer-reviewed evolutionary morphology literature"]
  ),

  createCourse(
    "ANA 606",
    "Independent Doctoral Research, Scientific Innovation and Dissertation in Anatomy",
    "PHD", 3,
    "A culminating doctoral research course requiring independent investigation, original scientific contribution, critical literature analysis, advanced research ethics, scholarly publication and defence of a doctoral dissertation in anatomical science.",
    [
      "Identify a significant unresolved problem in anatomical science.",
      "Develop an original and defensible research programme.",
      "Apply advanced and reproducible research methodologies.",
      "Critically evaluate and interpret original findings.",
      "Produce scholarly research outputs.",
      "Defend an independent contribution to anatomical knowledge."
    ],
    [
      { title: "Independent Research Problem Development", topics: ["Identification of major anatomical knowledge gaps", "Research significance", "Originality and novelty", "Research objectives", "Testable hypotheses", "Conceptual framework development"] },
      { title: "Advanced Doctoral Research Design", topics: ["Research methodology selection", "Experimental and observational approaches", "Imaging and morphometric investigation", "Sampling and statistical power", "Method validation", "Research risk management"] },
      { title: "Critical Literature and Scientific Argumentation", topics: ["Systematic literature evaluation", "Critical synthesis", "Conflicting evidence", "Alternative explanations", "Scientific uncertainty", "Defence of research arguments"] },
      { title: "Research Ethics and Scientific Responsibility", topics: ["Human tissue research governance", "Informed consent", "Responsible data management", "Research integrity", "Authorship and publication ethics", "Responsible innovation"] },
      { title: "Original Research Production", topics: ["Independent data generation", "Advanced analysis", "Interpretation of original findings", "Reproducible research outputs", "Scientific manuscript preparation", "Peer-review engagement"] },
      { title: "Doctoral Dissertation and Defence", topics: ["Dissertation structure", "Original contribution assessment", "Thesis examination standards", "Scientific presentation", "Viva voce preparation", "Research dissemination and future directions"] }
    ],
    ["Day and Gastel — How to Write and Publish a Scientific Paper", "National Academies — Fostering Integrity in Research", "Standring — Gray's Anatomy", "Relevant current peer-reviewed anatomical research literature"]
  ),
];

export default anatomyCourses;