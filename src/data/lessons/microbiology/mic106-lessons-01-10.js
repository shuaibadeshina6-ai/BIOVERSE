import createLesson from "../../lessonStructure.js";

const topics = [
  {
    title:"Nature of Scientific Knowledge",
    focus:"the nature, aims and limits of science",
    explanation:"Science is a systematic, evidence-based way of developing explanations about the natural world. It combines observation, measurement, logical reasoning, experimentation, peer scrutiny and revision. Scientific knowledge is reliable but not absolute: conclusions are supported to different degrees by available evidence and remain open to refinement. A scientific explanation must be testable in principle and should make predictions that can be compared with observations. Reproducibility, transparency and independent evaluation strengthen confidence. In microbiology, scientific reasoning helps distinguish evidence of microbial contamination from assumptions, and separates correlation from demonstrated causation.",
    mechanism:"Scientific inquiry moves iteratively between observations, questions, hypotheses, predictions, tests and interpretation. Unexpected results may lead to revised methods or new hypotheses rather than being discarded.",
    formula:"Evidence + reproducible method + critical evaluation → justified scientific conclusion",
    example:"Repeated, properly controlled observations that a microorganism grows only when a particular nutrient is supplied support a nutrient requirement, but alternative explanations and method limitations must still be considered.",
    application:"Use evidence-based reasoning when evaluating laboratory findings, infection claims, food safety reports and published microbiological research.",
    q:[["What makes a claim scientific?","It must be testable against evidence and open to evaluation or possible revision."],["Why is scientific knowledge provisional?","New observations, improved methods or stronger explanations can refine earlier conclusions."],["Does correlation prove causation?","No. A relationship may arise from confounding variables, bias or coincidence; causal claims require suitable evidence and design."]]
  },
  {
    title:"Observation, Questions and Hypotheses",
    focus:"observations, research questions and testable hypotheses",
    explanation:"An observation is a recorded description or measurement of an event. Qualitative observations describe qualities, while quantitative observations use numbers and units. A research question narrows an observation into something that can be investigated. A hypothesis is a proposed, testable explanation or prediction; it should identify relevant variables and be capable of being supported or contradicted by results. A useful hypothesis is specific, logically connected to existing knowledge and operationally testable. The null hypothesis commonly states that there is no effect or difference, while an alternative hypothesis states that an effect or difference exists. Neither hypothesis is proven simply by one experiment.",
    mechanism:"A researcher translates a broad observation into a measurable question, proposes an explanation, derives a prediction, and chooses observations or an experiment capable of distinguishing plausible explanations.",
    formula:"If X changes under defined conditions, then measurable outcome Y is predicted to change in a stated direction.",
    example:"Observation: two nutrient media show different colony yields. Question: does carbon source affect the measured growth of the test organism? Hypothesis: under otherwise controlled conditions, medium containing the usable carbon source will produce a higher viable count.",
    application:"Well-defined hypotheses improve experimental efficiency and prevent data collection that cannot answer the research question.",
    q:[["Differentiate an observation from an inference.","An observation is directly recorded; an inference is an interpretation drawn from observations."],["State two features of a good hypothesis.","It is testable and specific, with measurable variables and a logical basis."],["What is the role of a null hypothesis?","It provides a formal reference claim, commonly no difference or no association, for statistical evaluation."]]
  },
  {
    title:"Variables and Experimental Controls",
    focus:"independent, dependent and controlled variables",
    explanation:"A variable is a characteristic that can take different values. The independent variable is the factor deliberately changed or used to define comparison groups. The dependent variable is the outcome measured. Controlled variables are conditions kept as consistent as practical so that the effect of the independent variable can be interpreted. Confounding variables are additional factors that vary with the independent variable and may offer alternative explanations. A positive control is expected to produce a defined response and checks that the system can detect it; a negative control is expected not to produce that response and helps reveal background effects or contamination. Controls do not guarantee perfection, but they strengthen interpretation.",
    mechanism:"By changing one planned factor while standardising other relevant conditions, the investigator reduces alternative explanations for observed differences. Randomisation and replication further improve design.",
    formula:"Observed outcome = effect of factor(s) under study + other influences + measurement variation",
    example:"When studying temperature and bacterial growth, temperature is the independent variable; viable count is the dependent variable; inoculum, medium composition, incubation duration and measurement procedure should be standardised.",
    application:"Correct variable identification is essential in antimicrobial susceptibility studies, growth experiments and comparisons of environmental samples.",
    q:[["Identify the dependent variable when testing salt concentration against growth.","The chosen growth measurement, such as viable count, biomass or optical density."],["Why include a negative control?","To detect background responses, contamination or effects unrelated to the treatment."],["What is a confounding variable?","A factor associated with the condition being studied that can independently influence the measured outcome."]]
  },
  {
    title:"Planning a Scientific Experiment",
    focus:"experimental design and method planning",
    explanation:"An experiment should begin with a clearly stated question and a hypothesis that can be tested. The investigator defines the target population or experimental system, independent and dependent variables, controls, replication, measurement method and analysis plan before collecting data. A protocol specifies materials, equipment, conditions, sequence of actions and criteria for recording results. Replicates estimate variability and help distinguish a consistent effect from random fluctuation. Random allocation reduces systematic differences between groups. Sample size should be justified by the research question, expected variability, practical constraints and, where appropriate, statistical power. Feasibility, safety, ethics and waste management must be considered at the planning stage.",
    mechanism:"A planned design links each measurement to the research question. Controls establish reference conditions; replication estimates variation; randomisation reduces allocation bias; a pre-specified analysis reduces selective interpretation.",
    formula:"Replication improves estimation of variability; it does not correct a biased sampling or measurement process.",
    example:"A comparison of two growth conditions should use equivalent starting inocula, defined incubation conditions, independent replicates and a preselected growth endpoint.",
    application:"Planning reduces wasted reagents and time, improves reproducibility and makes laboratory work safer and easier to audit.",
    q:[["Why should the analysis plan be considered before data collection?","It helps ensure the measurements collected can answer the question and reduces selective analysis."],["What is the purpose of replication?","To estimate variability and assess whether observations are consistent."],["Does replication remove systematic bias?","No. A biased method can produce consistently biased results; design and calibration are also required."]]
  },
  {
    title:"Accuracy, Precision and Reliability",
    focus:"measurement quality and repeatability",
    explanation:"Accuracy is the closeness of a measurement to an accepted reference value. Precision describes the closeness of repeated measurements to one another. Reliability refers to the dependability or consistency of a method under specified conditions. A set of measurements can be precise but inaccurate when a systematic error shifts all results away from the reference. It can be accurate on average but imprecise when individual readings vary widely. Calibration compares an instrument with a reference and may reveal systematic deviation. Standardised procedures, trained operators, suitable instruments and replicate measurements support measurement quality. The accepted reference itself may have uncertainty, which should be acknowledged.",
    mechanism:"Random error contributes to scatter among repeated observations; systematic error shifts measurements in a consistent direction. Calibration and quality-control checks help identify systematic effects, while repeated measurements help characterise random variation.",
    formula:"Bias = measured estimate − reference value; absolute error = |measured value − reference value|",
    example:"A balance repeatedly reads 0.20 g above a certified check mass. The readings may be precise, but the consistent offset indicates a systematic bias requiring investigation.",
    application:"Measurement quality determines whether microbial counts, solution masses, temperatures and inhibition zones can be trusted and compared.",
    q:[["Can measurements be precise but inaccurate?","Yes. Repeated values may cluster closely while all being displaced from the accepted value."],["What does calibration assess?","Instrument response against a reference standard, helping identify and correct measurement bias."],["Which type of error commonly causes scatter?","Random error."]]
  },
  {
    title:"Errors and Uncertainty",
    focus:"sources of error and uncertainty in measurement",
    explanation:"Measurement error is the difference between an observed value and the true or accepted value, although the true value may not be known exactly. Random errors vary unpredictably and contribute to scatter. Systematic errors act consistently, for example through a miscalibrated instrument or a biased procedure. Gross errors include mistakes such as transcription or incorrect sample identification and should be prevented through careful practice and data checks. Uncertainty quantifies the range of values reasonably associated with a measurement. It may arise from instrument resolution, repeatability, calibration, sampling and method limitations. Reporting more decimal places does not reduce uncertainty. Results should be reported with appropriate units, precision and, when available, an uncertainty estimate.",
    mechanism:"Repeated measurements help estimate random variability; calibration information helps evaluate systematic contributions; uncertainty components may be combined according to the measurement model and their dependence.",
    formula:"For independent standard uncertainty components: u₍c₎ = √(u₁² + u₂² + … + uₙ²)",
    example:"If two independent contributions to standard uncertainty are 0.2 mL and 0.3 mL, combined uncertainty is √(0.2² + 0.3²) ≈ 0.36 mL.",
    application:"Explicit uncertainty supports fair comparison of experimental results and prevents overconfident claims from measurements near a decision threshold.",
    q:[["Distinguish random and systematic error.","Random error causes unpredictable variation; systematic error shifts results consistently."],["Does repeating a biased measurement make it accurate?","No. Repetition may improve precision but does not remove systematic bias."],["Calculate the combined uncertainty for independent components 0.3 and 0.4 units.","√(0.3² + 0.4²) = 0.5 units."]]
  },
  {
    title:"Laboratory Records and Scientific Notebooks",
    focus:"accurate and traceable laboratory documentation",
    explanation:"A laboratory notebook is a contemporaneous record of scientific work. It should identify the date, investigator, purpose, sample identifiers, materials, equipment, protocol or method version, observations, raw measurements, calculations, results and deviations from the planned procedure. Records should distinguish direct observations from interpretations and should preserve original data. Corrections should remain traceable rather than conceal the original entry. Electronic records require appropriate access controls, backups, timestamps and version history. Clear documentation enables another competent person to understand what was done, evaluate the quality of the evidence and, where possible, repeat the work.",
    mechanism:"Traceability links each reported result to its source sample, instrument, method, operator and calculation. A complete record creates an audit trail from raw observation to final interpretation.",
    formula:"Traceable result = identifiable sample + recorded method + raw data + documented calculation + reviewable conclusion",
    example:"Instead of recording only 'growth was high', record the sample code, medium, incubation conditions, instrument reading, replicate values, units and the method used to calculate the reported summary.",
    application:"Good records support research integrity, troubleshooting, quality assurance, reproducibility and safe handover between laboratory personnel.",
    q:[["Why should raw data be preserved?","They allow independent checking, recalculation and assessment of how conclusions were obtained."],["What should a correction in a notebook do?","Remain transparent and traceable, preserving the original entry and documenting the correction."],["Why record protocol deviations?","They may affect interpretation, reproducibility, safety or validity of the result."]]
  },
  {
    title:"Scientific Communication",
    focus:"clear reporting of scientific methods and findings",
    explanation:"Scientific communication presents research questions, methods, results and interpretations in a structured, accurate and understandable form. A report commonly includes a title, abstract, introduction, materials and methods, results, discussion, conclusion and references, although formats vary. Methods should contain enough detail for a competent reader to understand and assess the work. Results should present observations without exaggerating their meaning; tables and figures should have clear labels, units and captions. The discussion interprets findings in relation to the question and relevant literature, acknowledges limitations and distinguishes evidence from speculation. Citations credit prior work and allow readers to locate supporting sources.",
    mechanism:"Effective reporting separates what was done, what was observed and what the observations may mean. This separation helps readers evaluate whether the interpretation follows from the evidence.",
    formula:"A scientific claim should be supported by: stated evidence + appropriate method + relevant context + acknowledged limitation.",
    example:"Report replicate viable counts with units and a suitable summary measure, then discuss possible biological explanations and limitations of the plate-count method separately.",
    application:"Clear communication allows laboratory findings to inform teaching, clinical or public-health decisions, industrial quality control and future research.",
    q:[["What belongs in a methods section?","The design, materials, procedures, conditions and analysis details needed to evaluate or reproduce the work."],["Why should results and discussion be distinguished?","Results report observations; discussion interprets them and considers their meaning and limitations."],["What makes a figure scientifically useful?","Accurate data, labelled axes and units, a clear caption and a presentation appropriate to the variable."]]
  },
  {
    title:"Research Integrity and Ethics",
    focus:"honesty, accountability and ethical conduct in research",
    explanation:"Research integrity requires honesty, accuracy, transparency, fairness and accountability throughout the research process. Fabrication means inventing data or results; falsification means manipulating materials, methods or data so that the research record is misleading; plagiarism means presenting another person's words, ideas or work without appropriate acknowledgement. Ethical practice also includes responsible authorship, conflict-of-interest disclosure, respect for participants and communities, appropriate care of animals where relevant, biosafety and responsible data management. Errors should be corrected openly. Ethical approval and institutional rules must be followed before work begins where they apply. Good intentions do not excuse unsafe or misleading practice.",
    mechanism:"Integrity is supported by transparent protocols, preserved raw data, independent review, clear authorship criteria, appropriate oversight and prompt correction of the scientific record.",
    formula:"Responsible research = valid methods + honest records + ethical oversight + appropriate attribution + accountable reporting.",
    example:"Removing inconvenient replicate results without a pre-defined scientific reason is selective reporting and can misrepresent the evidence; exclusions must be justified and documented.",
    application:"Ethical conduct protects research participants, laboratory workers, communities, the environment and public trust in microbiological science.",
    q:[["Define fabrication and falsification.","Fabrication is making up data; falsification is manipulating data, methods or materials to misrepresent the research."],["What is plagiarism?","Using another person's words, ideas or work without appropriate acknowledgement."],["Why disclose a conflict of interest?","It allows readers and institutions to assess whether competing interests could influence research decisions or interpretation."]]
  },
  {
    title:"Risk Assessment and Biosafety",
    focus:"hazard identification and risk management in microbiology",
    explanation:"A hazard is something with the potential to cause harm; risk considers both the likelihood and severity of harm under actual conditions of exposure. Risk assessment identifies biological, chemical, physical and procedural hazards, evaluates how exposure could occur, and selects control measures. Biosafety aims to prevent accidental exposure to or release of biological agents. Controls should follow a hierarchy: eliminate or substitute a hazard where feasible, use engineering controls and appropriate containment, establish administrative procedures, and use personal protective equipment as an additional layer. Risk assessment is activity-specific and must be reviewed when organisms, procedures, equipment or circumstances change. Students must follow institutional rules and supervisor instructions.",
    mechanism:"Risk management interrupts pathways between a hazard and exposure by reducing the hazard, preventing contact, containing material or limiting consequences. No single control should be assumed to provide complete protection.",
    formula:"Risk is commonly assessed qualitatively as a function of likelihood and consequence; numerical scores are prioritisation aids, not universal measures of safety.",
    example:"Before handling an unknown specimen, the laboratory should apply its approved procedures for specimen receipt, containment, personal protection, disinfection, waste and incident response rather than assuming the specimen is harmless.",
    application:"Risk assessment protects students, staff, communities and the environment and helps laboratories select appropriate facilities, procedures and supervision.",
    q:[["Differentiate a hazard from a risk.","A hazard has the potential to cause harm; risk considers likelihood and severity in a particular situation."],["Why is PPE not the only control measure?","It depends on correct selection and use and does not replace elimination, containment, engineering or administrative controls."],["When should a risk assessment be reviewed?","When organisms, procedures, equipment, scale, personnel or working conditions change, and whenever an incident or new information warrants review."]]
  }
];

const mic106Lessons01to10 = topics.map((topic, index) => createLesson({
  id: `mic106-${String(index + 1).padStart(2, "0")}`,
  courseCode:"MIC106",
  courseTitle:"Introduction to Scientific Methods and Laboratory Skills",
  title:topic.title,
  academicLevel:"100L",
  learningObjectives:[
    `Explain the principles and terminology of ${topic.focus}.`,
    "Apply the concept to a microbiology laboratory or research situation.",
    "Identify limitations, sources of bias or uncertainty relevant to the topic.",
    "Communicate decisions and findings clearly and responsibly."
  ],
  keyConcepts:[topic.focus,"Evidence and documentation","Reproducibility and quality assurance","Safety, ethics and limitations"],
  detailedExplanation:[
    {heading:"Core principles",content:topic.explanation},
    {heading:"Application and interpretation",content:topic.application+" Always distinguish established evidence from assumptions, and consult the approved institutional procedure for any practical laboratory activity."},
    {heading:"Critical perspective",content:"A method is only as useful as its suitability for the question, the quality of its execution and the transparency of its reporting. Consider alternative explanations, uncertainty, representativeness and the consequences of errors before drawing conclusions."}
  ],
  scientificMechanisms:[
    {heading:"How the principle works",explanation:topic.mechanism},
    {heading:"Quality safeguard",explanation:"Use documented procedures, appropriate controls, clear records and independent checks proportionate to the task. Review unexpected findings rather than changing procedures or excluding observations without justification."}
  ],
  equationsAndFormulas:[{name:"Key relationship",expression:topic.formula,meaning:"A conceptual or mathematical summary of the principle; apply it only within its stated assumptions."}],
  scientificExamples:[{example:topic.example,explanation:"The example illustrates how the principle informs decisions and interpretation. Actual work must follow the approved laboratory protocol and applicable safety and ethics requirements."}],
  realWorldApplications:[topic.application,"The principles also support reproducibility, quality management and responsible scientific collaboration."],
  diagramsAndIllustrations:[
    {type:"flowchart",title:"From question to defensible conclusion",steps:["Define the question and context","Identify evidence, variables and possible hazards","Choose an appropriate method and controls","Record observations and deviations","Analyse results and uncertainty","Interpret cautiously and communicate transparently"]},
    {type:"comparison",title:"Essential quality distinctions",items:["Observation: what was directly recorded","Interpretation: what the observation may mean","Evidence: information supporting a claim","Limitation: factor that restricts confidence or generalisation"]}
  ],
  commonMisconceptions:[
    {misconception:"A single successful experiment establishes an unquestionable fact.",correction:"Scientific confidence grows through suitable evidence, replication, independent scrutiny and consistency with other knowledge."},
    {misconception:"Following a written protocol removes the need for judgement.",correction:"Researchers must still assess suitability, deviations, hazards, data quality and whether the method answers the question."}
  ],
  revisionQuestions:topic.q.map((item,i)=>({type:i===2?"application":"short-answer",question:item[0],answer:item[1]})),
  lessonSummary:[topic.focus+" is a core component of responsible scientific practice.",topic.mechanism,"Reliable conclusions require suitable methods, transparent records, critical interpretation and attention to limitations."],
  references:["Cappuccino, J. G. and Welsh, C. Microbiology: A Laboratory Manual. Pearson.","Leboffe, M. J. and Pierce, B. E. Microbiology: Laboratory Theory and Application.","World Health Organization. Laboratory Biosafety Manual, 4th edition.","National Academies of Sciences, Engineering, and Medicine. Fostering Integrity in Research."]
}));

export { mic106Lessons01to10 };
export default mic106Lessons01to10;
