import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  BarChart3,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardList,
  Database,
  FlaskConical,
  Plus,
  Search,
  Trash2,
  X,
  Save,
  Microscope,
  Lightbulb,
  Users,
  ChevronRight,
  GraduationCap,
  Download,
} from "lucide-react";

import {
  getResearchMethodRecords,
  addResearchMethodRecord,
  deleteResearchMethodRecord,
  calculateSlovinSampleSize,
} from "../../../services/researchMethodsService";

import { RESEARCH_DISCIPLINES } from "../../../data/researchConfig";

import "./research-methods-analysis.css";

const TABS = [
  { id: "overview", label: "Overview", icon: Activity },
  { id: "design", label: "Research Design", icon: FlaskConical },
  { id: "sampling", label: "Sampling", icon: Users },
  { id: "analysis", label: "Data Analysis", icon: BarChart3 },
  { id: "workspace", label: "My Workspace", icon: ClipboardList },
];

const APPROACHES = [
  {
    title: "Quantitative Research",
    type: "Quantitative",
    description:
      "Uses numerical measurements and statistical procedures to examine patterns, relationships and differences.",
    methods: [
      "Structured questionnaires",
      "Laboratory measurements",
      "Controlled experiments",
      "Statistical analysis",
    ],
    example:
      "Investigating the relationship between bacterial concentration and antibiotic inhibition zones.",
  },
  {
    title: "Qualitative Research",
    type: "Qualitative",
    description:
      "Explores experiences, perceptions, behaviours and meanings through non-numerical evidence.",
    methods: [
      "Interviews",
      "Focus group discussions",
      "Observations",
      "Thematic analysis",
    ],
    example:
      "Exploring students' perceptions of antimicrobial resistance awareness.",
  },
  {
    title: "Mixed-Methods Research",
    type: "Mixed Methods",
    description:
      "Combines quantitative and qualitative approaches to develop a broader understanding of a research problem.",
    methods: [
      "Surveys and interviews",
      "Laboratory data and observations",
      "Statistical and thematic analysis",
    ],
    example:
      "Measuring infection-prevention knowledge and exploring the reasons behind observed practices.",
  },
];

const DESIGNS = [
  {
    name: "Experimental Design",
    category: "Experimental",
    description:
      "Investigates cause-and-effect relationships by manipulating one or more independent variables under controlled conditions.",
    example:
      "Testing the effect of different incubation temperatures on microbial growth.",
    suitable:
      "Intervention studies, laboratory experiments and controlled investigations.",
  },
  {
    name: "Quasi-Experimental Design",
    category: "Experimental",
    description:
      "Evaluates an intervention without complete random assignment of participants or experimental units.",
    example:
      "Comparing microbial contamination before and after an intervention in a facility.",
    suitable:
      "Applied studies where random assignment is impractical.",
  },
  {
    name: "Cross-Sectional Design",
    category: "Observational",
    description:
      "Collects information from a population or sample at a particular point in time.",
    example:
      "Assessing the prevalence of intestinal parasites among a defined population.",
    suitable:
      "Prevalence studies and population surveys.",
  },
  {
    name: "Cohort Design",
    category: "Observational",
    description:
      "Follows a defined group over time to investigate outcomes associated with particular exposures.",
    example:
      "Following an exposed and an unexposed group to compare subsequent health outcomes.",
    suitable:
      "Incidence studies and investigation of exposure-outcome relationships.",
  },
  {
    name: "Case-Control Design",
    category: "Observational",
    description:
      "Compares individuals with a particular outcome against individuals without that outcome to investigate previous exposures.",
    example:
      "Comparing previous exposures among people with and without a particular infection.",
    suitable:
      "Investigating uncommon diseases or outcomes.",
  },
  {
    name: "Descriptive Design",
    category: "Descriptive",
    description:
      "Describes the characteristics, distribution or frequency of a phenomenon without necessarily testing causal relationships.",
    example:
      "Identifying bacterial species isolated from selected environmental samples.",
    suitable:
      "Surveys, baseline investigations and prevalence descriptions.",
  },
  {
    name: "Comparative Design",
    category: "Analytical",
    description:
      "Examines similarities and differences between two or more groups, conditions or treatments.",
    example:
      "Comparing the antimicrobial activity of two plant extracts.",
    suitable:
      "Group comparisons and treatment evaluations.",
  },
  {
    name: "Case Study Design",
    category: "Descriptive",
    description:
      "Provides an in-depth examination of a particular case, organisation, event or defined situation.",
    example:
      "An in-depth investigation of a documented disease outbreak in a community.",
    suitable:
      "Complex situations requiring detailed contextual understanding.",
  },
];

const SAMPLING_METHODS = [
  {
    name: "Simple Random Sampling",
    category: "Probability",
    description:
      "Every eligible member of the population has an equal chance of selection.",
    example: "Randomly selecting 100 students from a complete student register.",
  },
  {
    name: "Systematic Sampling",
    category: "Probability",
    description:
      "Selects members at regular intervals after choosing a random starting point.",
    example: "Selecting every tenth eligible record after a random start.",
  },
  {
    name: "Stratified Sampling",
    category: "Probability",
    description:
      "Divides a population into meaningful subgroups and samples from each subgroup.",
    example: "Sampling students from different academic levels.",
  },
  {
    name: "Cluster Sampling",
    category: "Probability",
    description:
      "Selects naturally occurring groups or clusters rather than individual members initially.",
    example: "Randomly selecting schools and studying eligible students within them.",
  },
  {
    name: "Convenience Sampling",
    category: "Non-Probability",
    description:
      "Selects participants based on accessibility and availability.",
    example: "Recruiting eligible volunteers who are readily accessible.",
  },
  {
    name: "Purposive Sampling",
    category: "Non-Probability",
    description:
      "Selects participants because they possess characteristics relevant to the study.",
    example: "Selecting laboratory professionals with specific experience.",
  },
  {
    name: "Snowball Sampling",
    category: "Non-Probability",
    description:
      "Existing participants help identify additional eligible participants.",
    example: "Recruiting members of a hard-to-reach population through referrals.",
  },
];

const ANALYSIS_GUIDES = [
  {
    name: "Descriptive Statistics",
    type: "Quantitative",
    description:
      "Summarises numerical data using measures such as mean, median, mode, frequency, percentages and standard deviation.",
    use:
      "Describing sample characteristics, laboratory measurements and survey responses.",
  },
  {
    name: "Independent Samples t-test",
    type: "Quantitative",
    description:
      "Compares the means of two independent groups under appropriate statistical assumptions.",
    use:
      "Comparing mean measurements between two independent treatment groups.",
  },
  {
    name: "Paired Samples t-test",
    type: "Quantitative",
    description:
      "Compares measurements taken from the same participants or matched units under two conditions.",
    use:
      "Comparing measurements before and after an intervention.",
  },
  {
    name: "Analysis of Variance (ANOVA)",
    type: "Quantitative",
    description:
      "Compares means across multiple groups using a statistical model.",
    use:
      "Comparing average microbial growth across several treatment conditions.",
  },
  {
    name: "Chi-Square Test",
    type: "Quantitative",
    description:
      "Examines associations between categorical variables using frequency data.",
    use:
      "Investigating the association between infection status and a categorical exposure.",
  },
  {
    name: "Correlation Analysis",
    type: "Quantitative",
    description:
      "Measures the strength and direction of association between variables.",
    use:
      "Examining the relationship between two measured variables.",
  },
  {
    name: "Regression Analysis",
    type: "Quantitative",
    description:
      "Models relationships between an outcome variable and one or more explanatory variables.",
    use:
      "Investigating predictors of a measured research outcome.",
  },
  {
    name: "Thematic Analysis",
    type: "Qualitative",
    description:
      "Identifies, organises and interprets recurring patterns or themes in qualitative data.",
    use:
      "Analysing interview transcripts and open-ended responses.",
  },
  {
    name: "Content Analysis",
    type: "Qualitative",
    description:
      "Systematically categorises and interprets the content of communication or documents.",
    use:
      "Examining recurring topics in reports, documents or interviews.",
  },
];

const EMPTY_RECORD = {
  title: "",
  discipline: "Microbiology",
  approach: "Quantitative",
  design: "",
  population: "",
  sampling: "",
  sampleSize: "",
  dataCollection: "",
  analysis: "",
  notes: "",
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="rma-section-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function InfoCard({ icon: Icon, title, description, details }) {
  return (
    <article className="rma-info-card">
      <div className="rma-info-icon">
        <Icon size={21} />
      </div>

      <h3>{title}</h3>
      <p>{description}</p>

      {details && (
        <div className="rma-card-details">
          <strong>Common applications</strong>
          <span>{details}</span>
        </div>
      )}
    </article>
  );
}

function ResearchMethodsAnalysis() {
  const [activeTab, setActiveTab] = useState("overview");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_RECORD);
  const [notification, setNotification] = useState("");
  const [population, setPopulation] = useState("");
  const [margin, setMargin] = useState("5");
  const [sampleResult, setSampleResult] = useState(null);
  const [sampleError, setSampleError] = useState("");
  const [designSearch, setDesignSearch] = useState("");
  const [analysisSearch, setAnalysisSearch] = useState("");

  useEffect(() => {
    try {
      setRecords(getResearchMethodRecords());
    } catch (error) {
      setNotification(error.message || "Unable to load research records.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!notification) return undefined;

    const timer = window.setTimeout(
      () => setNotification(""),
      3500
    );

    return () => window.clearTimeout(timer);
  }, [notification]);

  const filteredRecords = useMemo(() => {
    const term = search.toLowerCase().trim();

    if (!term) return records;

    return records.filter((record) =>
      [
        record.title,
        record.discipline,
        record.approach,
        record.design,
        record.analysis,
      ]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [records, search]);

  const filteredDesigns = useMemo(() => {
    const term = designSearch.toLowerCase().trim();

    return DESIGNS.filter((item) =>
      [item.name, item.category, item.description, item.example]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [designSearch]);

  const filteredAnalysis = useMemo(() => {
    const term = analysisSearch.toLowerCase().trim();

    return ANALYSIS_GUIDES.filter((item) =>
      [item.name, item.type, item.description, item.use]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [analysisSearch]);

  function updateForm(field, value) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function saveRecord(event) {
    event.preventDefault();

    if (!form.title.trim()) {
      setNotification("Give your research record a title.");
      return;
    }

    try {
      const created = addResearchMethodRecord(form);
      setRecords((previous) => [created, ...previous]);
      setForm(EMPTY_RECORD);
      setShowForm(false);
      setNotification("Research record saved successfully.");
    } catch (error) {
      setNotification(error.message || "Unable to save this record.");
    }
  }

  function removeRecord(id) {
    if (!window.confirm("Delete this research record?")) return;

    try {
      const removed = deleteResearchMethodRecord(id);

      if (removed) {
        setRecords((previous) =>
          previous.filter((item) => item.id !== id)
        );
        setNotification("Research record deleted.");
      }
    } catch (error) {
      setNotification(error.message || "Unable to delete this record.");
    }
  }

  function calculateSample() {
    try {
      const result = calculateSlovinSampleSize(population, margin);
      setSampleResult(result);
      setSampleError("");
    } catch (error) {
      setSampleResult(null);
      setSampleError(error.message);
    }
  }

  function exportRecords() {
    if (!records.length) {
      setNotification("There are no records to export yet.");
      return;
    }

    const content = records
      .map((record, index) => {
        return [
          `RESEARCH RECORD ${index + 1}`,
          `Title: ${record.title}`,
          `Discipline: ${record.discipline}`,
          `Approach: ${record.approach}`,
          `Design: ${record.design}`,
          `Population: ${record.population}`,
          `Sampling: ${record.sampling}`,
          `Sample size: ${record.sampleSize}`,
          `Data collection: ${record.dataCollection}`,
          `Analysis: ${record.analysis}`,
          `Notes: ${record.notes}`,
        ].join("\n");
      })
      .join("\n\n-----------------------------\n\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "BIOVERSE-Research-Methods.txt";
    link.click();

    URL.revokeObjectURL(url);
    setNotification("Your research records have been exported.");
  }

  return (
    <main className="rma-page">
      {notification && (
        <div className="rma-notification">
          <CheckCircle2 size={18} />
          <span>{notification}</span>
          <button onClick={() => setNotification("")} aria-label="Dismiss">
            <X size={17} />
          </button>
        </div>
      )}

      <header className="rma-hero">
        <div className="rma-hero-content">
          <span className="rma-eyebrow">BIOVERSE RESEARCH CENTRE</span>

          <h1>Research Methods & Analysis</h1>

          <p>
            Plan scientific investigations, select appropriate research
            designs, understand sampling and make sense of your data.
          </p>

          <button
            className="rma-primary-button"
            onClick={() => {
              setActiveTab("workspace");
              setShowForm(true);
            }}
          >
            <Plus size={18} />
            Create Research Record
          </button>
        </div>

        <div className="rma-hero-art">
          <Microscope size={65} strokeWidth={1.4} />
          <span>Research with purpose.</span>
        </div>
      </header>

      <section className="rma-stats">
        <div className="rma-stat">
          <span>Research designs</span>
          <strong>{DESIGNS.length}</strong>
          <FlaskConical size={21} />
        </div>

        <div className="rma-stat">
          <span>Sampling methods</span>
          <strong>{SAMPLING_METHODS.length}</strong>
          <Users size={21} />
        </div>

        <div className="rma-stat">
          <span>Analysis guides</span>
          <strong>{ANALYSIS_GUIDES.length}</strong>
          <BarChart3 size={21} />
        </div>

        <div className="rma-stat">
          <span>My records</span>
          <strong>{records.length}</strong>
          <Database size={21} />
        </div>
      </section>

      <nav className="rma-tabs" aria-label="Research methods sections">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={activeTab === id ? "active" : ""}
            onClick={() => setActiveTab(id)}
          >
            <Icon size={17} />
            {label}
          </button>
        ))}
      </nav>

      {activeTab === "overview" && (
        <section className="rma-content">
          <SectionHeading
            eyebrow="START HERE"
            title="The research process"
            description="A good investigation begins with a clear question and a method that can answer it."
          />

          <div className="rma-process-grid">
            {[
              ["01", "Define the problem", "Identify what you want to investigate."],
              ["02", "Set your objectives", "Establish what the study intends to achieve."],
              ["03", "Choose your design", "Select an appropriate research approach and design."],
              ["04", "Plan your sampling", "Define the population and selection procedure."],
              ["05", "Collect your data", "Use suitable instruments and procedures."],
              ["06", "Analyse and interpret", "Examine your findings and relate them to your question."],
            ].map(([number, title, description]) => (
              <article className="rma-process-card" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>

          <SectionHeading
            eyebrow="RESEARCH APPROACHES"
            title="Choose your approach"
            description="The approach should follow the research question, not the other way around."
          />

          <div className="rma-card-grid">
            {APPROACHES.map((item) => (
              <article className="rma-approach-card" key={item.title}>
                <span className="rma-tag">{item.type}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <strong>Common methods</strong>
                <ul>
                  {item.methods.map((method) => (
                    <li key={method}>{method}</li>
                  ))}
                </ul>

                <div className="rma-example">
                  <Lightbulb size={16} />
                  <span>{item.example}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="rma-guidance-banner">
            <GraduationCap size={25} />
            <div>
              <strong>Important research principle</strong>
              <p>
                Your methodology must be justified by your research
                objectives, available resources, ethical requirements and
                the nature of the evidence you need.
              </p>
            </div>
          </div>
        </section>
      )}

      {activeTab === "design" && (
        <section className="rma-content">
          <SectionHeading
            eyebrow="INVESTIGATION PLANNING"
            title="Research design library"
            description="Explore common research designs and understand when they may be appropriate."
          />

          <label className="rma-search">
            <Search size={18} />
            <input
              value={designSearch}
              onChange={(event) => setDesignSearch(event.target.value)}
              placeholder="Search research designs..."
            />
          </label>

          <div className="rma-design-grid">
            {filteredDesigns.map((item) => (
              <article className="rma-design-card" key={item.name}>
                <span className="rma-tag">{item.category}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <div>
                  <strong>Example</strong>
                  <span>{item.example}</span>
                </div>

                <div>
                  <strong>Suitable for</strong>
                  <span>{item.suitable}</span>
                </div>
              </article>
            ))}

            {!filteredDesigns.length && (
              <p className="rma-empty">
                No matching research designs found.
              </p>
            )}
          </div>
        </section>
      )}

      {activeTab === "sampling" && (
        <section className="rma-content">
          <SectionHeading
            eyebrow="POPULATION & SAMPLE"
            title="Sampling methods"
            description="Understand how to select a sample that appropriately represents or serves your study population."
          />

          <div className="rma-sampling-grid">
            {SAMPLING_METHODS.map((item) => (
              <article className="rma-sampling-card" key={item.name}>
                <span className="rma-tag">{item.category}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <div className="rma-example">
                  <Lightbulb size={16} />
                  <span>{item.example}</span>
                </div>
              </article>
            ))}
          </div>

          <section className="rma-calculator">
            <div className="rma-calculator-heading">
              <div className="rma-info-icon">
                <Calculator size={22} />
              </div>

              <div>
                <h3>Slovin's sample-size calculator</h3>
                <p>
                  An approximate sample-size formula sometimes used
                  for simple survey planning.
                </p>
              </div>
            </div>

            <div className="rma-form-grid">
              <label>
                Population size (N)
                <input
                  type="number"
                  min="1"
                  value={population}
                  onChange={(event) =>
                    setPopulation(event.target.value)
                  }
                  placeholder="e.g. 1000"
                />
              </label>

              <label>
                Margin of error (%)
                <select
                  value={margin}
                  onChange={(event) =>
                    setMargin(event.target.value)
                  }
                >
                  <option value="1">1%</option>
                  <option value="3">3%</option>
                  <option value="5">5%</option>
                  <option value="7">7%</option>
                  <option value="10">10%</option>
                </select>
              </label>
            </div>

            <div className="rma-formula">
              n = N / (1 + N × e²)
            </div>

            <button
              className="rma-primary-button"
              onClick={calculateSample}
            >
              <Calculator size={17} />
              Calculate Sample Size
            </button>

            {sampleError && (
              <p className="rma-error">{sampleError}</p>
            )}

            {sampleResult !== null && (
              <div className="rma-result">
                <span>Estimated sample size</span>
                <strong>{sampleResult.toLocaleString()}</strong>
                <p>
                  This is a mathematical estimate, not a universal
                  recommendation. Consider your study design,
                  expected effect, statistical power, population
                  characteristics and potential non-response.
                </p>
              </div>
            )}

            <p className="rma-disclaimer">
              Slovin's formula has important limitations and should
              not replace a design-specific sample-size calculation.
              It is not appropriate for every scientific or
              experimental study.
            </p>
          </section>
        </section>
      )}

      {activeTab === "analysis" && (
        <section className="rma-content">
          <SectionHeading
            eyebrow="MAKING SENSE OF EVIDENCE"
            title="Data analysis guide"
            description="Explore common techniques and the types of research questions they can help address."
          />

          <label className="rma-search">
            <Search size={18} />
            <input
              value={analysisSearch}
              onChange={(event) =>
                setAnalysisSearch(event.target.value)
              }
              placeholder="Search analysis techniques..."
            />
          </label>

          <div className="rma-analysis-grid">
            {filteredAnalysis.map((item) => (
              <article className="rma-analysis-card" key={item.name}>
                <div className="rma-analysis-icon">
                  <BarChart3 size={21} />
                </div>

                <span className="rma-tag">{item.type}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <div>
                  <strong>When it may be useful</strong>
                  <span>{item.use}</span>
                </div>
              </article>
            ))}

            {!filteredAnalysis.length && (
              <p className="rma-empty">
                No matching analysis techniques found.
              </p>
            )}
          </div>

          <div className="rma-guidance-banner">
            <BookOpen size={24} />

            <div>
              <strong>Choosing an analysis technique</strong>
              <p>
                Consider the research question, variable types,
                study design, distributional assumptions, sample
                structure and statistical requirements. Consult a
                qualified statistician where necessary.
              </p>
            </div>
          </div>
        </section>
      )}

      {activeTab === "workspace" && (
        <section className="rma-content">
          <div className="rma-workspace-heading">
            <SectionHeading
              eyebrow="YOUR RESEARCH"
              title="Research methods workspace"
              description="Keep your research design decisions and analysis plans organised."
            />

            <div className="rma-workspace-actions">
              <button
                className="rma-secondary-button"
                onClick={exportRecords}
              >
                <Download size={17} />
                Export
              </button>

              <button
                className="rma-primary-button"
                onClick={() => setShowForm(true)}
              >
                <Plus size={17} />
                New Record
              </button>
            </div>
          </div>

          <label className="rma-search">
            <Search size={18} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your research records..."
            />
          </label>

          {showForm && (
            <form className="rma-record-form" onSubmit={saveRecord}>
              <div className="rma-form-heading">
                <div>
                  <span>NEW ENTRY</span>
                  <h3>Create research record</h3>
                </div>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  aria-label="Close form"
                >
                  <X size={19} />
                </button>
              </div>

              <label>
                Research title *
                <input
                  required
                  value={form.title}
                  onChange={(event) =>
                    updateForm("title", event.target.value)
                  }
                  placeholder="Enter your research title"
                />
              </label>

              <div className="rma-form-grid">
                <label>
                  Discipline
                  <select
                    value={form.discipline}
                    onChange={(event) =>
                      updateForm("discipline", event.target.value)
                    }
                  >
                    {RESEARCH_DISCIPLINES.map((discipline) => (
                      <option key={discipline} value={discipline}>
                        {discipline}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Research approach
                  <select
                    value={form.approach}
                    onChange={(event) =>
                      updateForm("approach", event.target.value)
                    }
                  >
                    <option>Quantitative</option>
                    <option>Qualitative</option>
                    <option>Mixed Methods</option>
                  </select>
                </label>

                <label>
                  Research design
                  <select
                    value={form.design}
                    onChange={(event) =>
                      updateForm("design", event.target.value)
                    }
                  >
                    <option value="">Select a design</option>
                    {DESIGNS.map((design) => (
                      <option key={design.name}>
                        {design.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Population
                  <input
                    value={form.population}
                    onChange={(event) =>
                      updateForm("population", event.target.value)
                    }
                    placeholder="Define the study population"
                  />
                </label>

                <label>
                  Sampling method
                  <select
                    value={form.sampling}
                    onChange={(event) =>
                      updateForm("sampling", event.target.value)
                    }
                  >
                    <option value="">Select sampling method</option>
                    {SAMPLING_METHODS.map((method) => (
                      <option key={method.name}>
                        {method.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Sample size
                  <input
                    value={form.sampleSize}
                    onChange={(event) =>
                      updateForm("sampleSize", event.target.value)
                    }
                    placeholder="e.g. 120"
                  />
                </label>

                <label>
                  Data collection
                  <input
                    value={form.dataCollection}
                    onChange={(event) =>
                      updateForm("dataCollection", event.target.value)
                    }
                    placeholder="e.g. Laboratory tests"
                  />
                </label>

                <label>
                  Planned analysis
                  <select
                    value={form.analysis}
                    onChange={(event) =>
                      updateForm("analysis", event.target.value)
                    }
                  >
                    <option value="">
                      Select analysis technique
                    </option>
                    {ANALYSIS_GUIDES.map((method) => (
                      <option key={method.name}>
                        {method.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label>
                Research notes
                <textarea
                  rows="4"
                  value={form.notes}
                  onChange={(event) =>
                    updateForm("notes", event.target.value)
                  }
                  placeholder="Record your reasoning, decisions and additional notes..."
                />
              </label>

              <div className="rma-form-actions">
                <button
                  type="button"
                  className="rma-secondary-button"
                  onClick={() => {
                    setShowForm(false);
                    setForm(EMPTY_RECORD);
                  }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rma-primary-button"
                >
                  <Save size={17} />
                  Save Record
                </button>
              </div>
            </form>
          )}

          {loading ? (
            <div className="rma-empty">
              Loading your research records...
            </div>
          ) : filteredRecords.length === 0 ? (
            <div className="rma-empty-state">
              <Database size={35} />
              <h3>No research records found</h3>
              <p>
                Create your first record to document your research
                methodology and analysis decisions.
              </p>

              <button
                className="rma-primary-button"
                onClick={() => setShowForm(true)}
              >
                <Plus size={17} />
                Create First Record
              </button>
            </div>
          ) : (
            <div className="rma-record-grid">
              {filteredRecords.map((record) => (
                <article
                  className="rma-record-card"
                  key={record.id}
                >
                  <div className="rma-record-top">
                    <span className="rma-tag">
                      {record.approach}
                    </span>

                    <button
                      onClick={() => removeRecord(record.id)}
                      aria-label="Delete research record"
                      className="rma-delete-button"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  <h3>{record.title}</h3>
                  <p>{record.discipline}</p>

                  <div className="rma-record-details">
                    {record.design && (
                      <span>
                        <strong>Design:</strong> {record.design}
                      </span>
                    )}

                    {record.sampling && (
                      <span>
                        <strong>Sampling:</strong> {record.sampling}
                      </span>
                    )}

                    {record.sampleSize && (
                      <span>
                        <strong>Sample size:</strong>{" "}
                        {record.sampleSize}
                      </span>
                    )}

                    {record.analysis && (
                      <span>
                        <strong>Analysis:</strong> {record.analysis}
                      </span>
                    )}
                  </div>

                  {record.notes && (
                    <p className="rma-record-notes">
                      {record.notes}
                    </p>
                  )}

                  <small>
                    Saved{" "}
                    {new Date(record.createdAt).toLocaleDateString()}
                  </small>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      <footer className="rma-footer">
        <Microscope size={18} />
        <span>
          BIOVERSE Research Centre · Plan carefully. Investigate
          ethically. Interpret responsibly.
        </span>
      </footer>
    </main>
  );
}

export default ResearchMethodsAnalysis;