import React, { useMemo, useState } from "react";
import {
  Search,
  Microscope,
  FlaskConical,
  ShieldCheck,
  BookOpen,
  Clock,
  ChevronRight,
  ChevronLeft,
  X,
  CheckCircle2,
  AlertTriangle,
  TestTube,
  ClipboardList,
  Beaker,
  Activity,
} from "lucide-react";

const laboratorySections = [
  {
    id: "equipment",
    title: "Laboratory Equipment",
    description:
      "Understand common laboratory instruments, their functions and correct applications.",
    category: "Equipment",
    icon: Microscope,
    items: [
      {
        name: "Compound Light Microscope",
        level: "Beginner",
        duration: "20 minutes",
        purpose:
          "Used to magnify and examine small specimens that cannot be observed clearly with the unaided eye.",
        principles: [
          "Uses visible light to illuminate specimens.",
          "Uses objective and eyepiece lenses for magnification.",
          "Resolution determines the ability to distinguish nearby structures.",
        ],
        procedure: [
          "Place the microscope on a stable laboratory surface.",
          "Connect and switch on the illumination system where applicable.",
          "Position the prepared slide on the stage.",
          "Begin focusing with the lowest-power objective.",
          "Use the coarse adjustment carefully, then refine with the fine adjustment.",
          "Move to higher magnification when necessary.",
          "Clean the lenses with appropriate lens tissue after use.",
        ],
        safety: [
          "Carry the microscope with two hands.",
          "Avoid touching optical surfaces with your fingers.",
          "Do not force adjustment knobs.",
          "Handle glass slides carefully.",
        ],
      },
      {
        name: "Centrifuge",
        level: "Intermediate",
        duration: "25 minutes",
        purpose:
          "Separates components of a mixture based on differences in sedimentation behaviour under centrifugal force.",
        principles: [
          "Rotation generates centrifugal acceleration.",
          "Particles sediment at different rates.",
          "Separation depends on factors such as particle size, density and rotor conditions.",
        ],
        procedure: [
          "Inspect the centrifuge and rotor for visible damage.",
          "Use suitable, compatible centrifuge tubes.",
          "Balance opposing tubes according to the instrument instructions.",
          "Secure the rotor and close the lid.",
          "Use only an approved protocol and manufacturer settings.",
          "Allow the rotor to stop completely before opening.",
          "Remove samples using appropriate protective equipment.",
        ],
        safety: [
          "Never operate an unbalanced centrifuge.",
          "Do not open the lid while the rotor is moving.",
          "Use sealed safety cups when handling potentially infectious samples.",
          "Follow the manufacturer's operating instructions.",
        ],
      },
      {
        name: "Autoclave",
        level: "Intermediate",
        duration: "30 minutes",
        purpose:
          "Uses saturated steam under pressure to sterilise suitable laboratory materials.",
        principles: [
          "Moist heat causes irreversible damage to microbial proteins.",
          "Effective sterilisation depends on validated time and temperature conditions.",
          "Steam must contact the surfaces being sterilised.",
        ],
        procedure: [
          "Inspect the autoclave and confirm that it is approved for use.",
          "Select materials compatible with steam sterilisation.",
          "Arrange loads to allow steam circulation.",
          "Use an approved, validated cycle for the load.",
          "Allow the cycle to finish completely.",
          "Wait for pressure to return to a safe level.",
          "Allow materials to cool before removal.",
          "Check and document the cycle indicators according to laboratory policy.",
        ],
        safety: [
          "Never attempt to open an autoclave under pressure.",
          "Use heat-resistant gloves and suitable protective clothing.",
          "Do not seal containers unless specifically designed for autoclaving.",
          "Receive appropriate training before operating the equipment.",
        ],
      },
      {
        name: "Analytical Balance",
        level: "Beginner",
        duration: "15 minutes",
        purpose:
          "Measures the mass of substances with high precision for laboratory experiments.",
        principles: [
          "Mass is determined using a calibrated weighing mechanism.",
          "Environmental conditions can influence measurement accuracy.",
          "Taring removes the mass of the weighing container from the displayed reading.",
        ],
        procedure: [
          "Ensure the balance is clean and level.",
          "Check that the instrument is ready for use.",
          "Place a suitable weighing container on the pan.",
          "Tare the balance.",
          "Carefully add the substance.",
          "Allow the reading to stabilise.",
          "Record the mass with the displayed precision.",
          "Clean the balance after use.",
        ],
        safety: [
          "Do not exceed the instrument's maximum capacity.",
          "Avoid spilling chemicals into the balance.",
          "Use appropriate weighing containers.",
          "Keep the balance away from unnecessary vibration and drafts.",
        ],
      },
    ],
  },
  {
    id: "techniques",
    title: "Laboratory Techniques",
    description:
      "Learn foundational scientific techniques used in biological and chemical laboratories.",
    category: "Techniques",
    icon: TestTube,
    items: [
      {
        name: "Aseptic Technique",
        level: "Beginner",
        duration: "25 minutes",
        purpose:
          "Prevents unwanted microbial contamination during laboratory procedures.",
        principles: [
          "Microorganisms can be transferred through hands, surfaces and equipment.",
          "Appropriate sterile materials reduce contamination risk.",
          "Good laboratory practice protects samples and personnel.",
        ],
        procedure: [
          "Wear the required personal protective equipment.",
          "Clean the work surface using an approved disinfectant.",
          "Prepare only the materials required for the procedure.",
          "Use sterile tools and containers where required.",
          "Minimise unnecessary exposure of sterile materials.",
          "Dispose of contaminated materials using approved procedures.",
          "Disinfect the work area after completion.",
        ],
        safety: [
          "Follow the institution's biosafety rules.",
          "Never eat or drink in the laboratory.",
          "Do not handle unknown cultures without authorisation.",
          "Report spills and accidental exposures immediately.",
        ],
      },
      {
        name: "Microscopy and Slide Preparation",
        level: "Beginner",
        duration: "30 minutes",
        purpose:
          "Prepares biological specimens for observation under a microscope.",
        principles: [
          "Thin specimens allow light to pass through more effectively.",
          "Staining can improve contrast between cellular structures.",
          "Correct focusing improves image clarity.",
        ],
        procedure: [
          "Obtain an appropriately prepared specimen.",
          "Place the specimen on a clean microscope slide.",
          "Add the appropriate mounting medium if required.",
          "Lower a coverslip carefully to reduce trapped air.",
          "Place the slide on the microscope stage.",
          "Focus using the appropriate objective lens.",
          "Record relevant observations.",
        ],
        safety: [
          "Handle glass slides and coverslips carefully.",
          "Use approved stains and mounting materials.",
          "Dispose of broken glass in designated sharps containers.",
        ],
      },
      {
        name: "Measurement and Solution Preparation",
        level: "Intermediate",
        duration: "35 minutes",
        purpose:
          "Develops accuracy in measuring substances and preparing laboratory solutions.",
        principles: [
          "Concentration describes the amount of solute in a defined quantity of solution.",
          "Accurate measurement is essential for reproducible results.",
          "Appropriate glassware supports measurement precision.",
        ],
        procedure: [
          "Read the experimental protocol carefully.",
          "Identify the required chemicals and glassware.",
          "Calculate the required quantities before preparation.",
          "Measure materials using suitable equipment.",
          "Prepare the solution according to the approved protocol.",
          "Label the solution with its identity and relevant information.",
          "Record the preparation details.",
        ],
        safety: [
          "Consult chemical safety information before use.",
          "Wear appropriate protective equipment.",
          "Follow chemical compatibility requirements.",
          "Never use an unlabelled solution.",
        ],
      },
    ],
  },
  {
    id: "safety",
    title: "Laboratory Safety",
    description:
      "Understand responsible laboratory behaviour, hazard awareness and emergency procedures.",
    category: "Safety",
    icon: ShieldCheck,
    items: [
      {
        name: "Personal Protective Equipment",
        level: "Beginner",
        duration: "15 minutes",
        purpose:
          "Reduces exposure to laboratory hazards through appropriate protective clothing and equipment.",
        principles: [
          "Different hazards require different protective measures.",
          "Protective equipment must be appropriate and correctly fitted.",
          "PPE complements, rather than replaces, other safety controls.",
        ],
        procedure: [
          "Identify the hazards associated with the planned activity.",
          "Review the laboratory's PPE requirements.",
          "Wear the required laboratory coat and suitable footwear.",
          "Use appropriate gloves and eye protection.",
          "Inspect PPE for damage before use.",
          "Remove and dispose of contaminated PPE correctly.",
          "Wash hands after completing laboratory work.",
        ],
        safety: [
          "Do not wear contaminated laboratory coats outside designated areas.",
          "Replace damaged protective equipment.",
          "Never assume gloves provide protection against every chemical.",
        ],
      },
      {
        name: "Biological Waste Management",
        level: "Intermediate",
        duration: "20 minutes",
        purpose:
          "Ensures biological waste is segregated, contained and disposed of safely.",
        principles: [
          "Waste must be classified according to its hazards.",
          "Appropriate containment reduces exposure and environmental contamination.",
          "Disposal must follow institutional and regulatory requirements.",
        ],
        procedure: [
          "Identify the type of waste generated.",
          "Separate waste using designated containers.",
          "Place sharps in approved sharps containers.",
          "Label and secure waste where required.",
          "Follow the institution's approved treatment and disposal procedures.",
          "Report damaged containers or spills.",
        ],
        safety: [
          "Never place loose sharps in ordinary waste bins.",
          "Do not manually sort contaminated waste.",
          "Avoid overfilling waste containers.",
          "Follow local biosafety and environmental regulations.",
        ],
      },
    ],
  },
];

const categories = [
  "All Categories",
  "Equipment",
  "Techniques",
  "Safety",
];

export default function LaboratoryCentre() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [selectedItem, setSelectedItem] = useState(null);
  const [activeTab, setActiveTab] = useState("principles");
  const [completedItems, setCompletedItems] = useState([]);

  const allItems = laboratorySections.flatMap((section) =>
    section.items.map((item) => ({
      ...item,
      sectionId: section.id,
      sectionTitle: section.title,
    }))
  );

  const filteredSections = useMemo(() => {
    const term = search.trim().toLowerCase();

    return laboratorySections
      .filter(
        (section) =>
          category === "All Categories" ||
          section.category === category
      )
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => {
          return (
            !term ||
            item.name.toLowerCase().includes(term) ||
            item.purpose.toLowerCase().includes(term) ||
            section.title.toLowerCase().includes(term)
          );
        }),
      }))
      .filter((section) => section.items.length > 0);
  }, [search, category]);

  const toggleComplete = (item) => {
    setCompletedItems((previous) =>
      previous.includes(item.name)
        ? previous.filter((name) => name !== item.name)
        : [...previous, item.name]
    );
  };

  const openItem = (item) => {
    setSelectedItem(item);
    setActiveTab("principles");
  };
  return (
    <section className="laboratory-centre">
      <style>{`
        .lab-centre {
          color: #173b32;
        }

        .lab-hero {
          padding: 30px;
          border-radius: 20px;
          background: linear-gradient(120deg, #e7f5ec, #f5faf6);
          border: 1px solid #d9ecdf;
          margin-bottom: 25px;
        }

        .lab-eyebrow {
          color: #16835d;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .lab-hero h1 {
          font-size: clamp(27px, 4vw, 37px);
          margin: 12px 0;
        }

        .lab-hero p {
          color: #647b6e;
          line-height: 1.7;
          max-width: 650px;
          margin: 0;
        }

        .lab-stats {
          display: flex;
          gap: 22px;
          flex-wrap: wrap;
          margin-top: 22px;
        }

        .lab-stat {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #16835d;
          font-size: 12px;
          font-weight: 700;
        }

        .lab-toolbar {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 25px;
        }

        .lab-search {
          flex: 1;
          min-width: 220px;
          display: flex;
          align-items: center;
          gap: 10px;
          background: white;
          border: 1px solid #dce8e1;
          border-radius: 12px;
          padding: 12px 15px;
        }

        .lab-search input {
          width: 100%;
          border: none;
          outline: none;
          background: transparent;
          color: #173b32;
          font: inherit;
        }

        .lab-filter {
          border: 1px solid #dce8e1;
          border-radius: 12px;
          padding: 12px;
          background: white;
          color: #48665a;
          min-width: 170px;
        }

        .lab-section {
          margin: 30px 0;
        }

        .lab-section-heading {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 15px;
        }

        .lab-section-icon {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border-radius: 11px;
          background: #e9f5ed;
          color: #16835d;
        }

        .lab-section-heading h2 {
          font-size: 17px;
          margin: 0 0 4px;
        }

        .lab-section-heading p {
          font-size: 11px;
          color: #82948a;
          margin: 0;
        }

        .lab-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(235px, 1fr));
          gap: 15px;
        }

        .lab-card {
          background: white;
          border: 1px solid #e1ebe5;
          border-radius: 16px;
          padding: 19px;
          transition: .2s ease;
        }

        .lab-card:hover {
          transform: translateY(-3px);
          border-color: #9bcdb0;
          box-shadow: 0 12px 25px rgba(20, 90, 60, .07);
        }

        .lab-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .lab-card-icon {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          background: #e9f5ed;
          color: #16835d;
          border-radius: 11px;
        }

        .lab-completed {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #16835d;
          font-size: 10px;
          font-weight: 800;
        }

        .lab-card h3 {
          font-size: 15px;
          margin: 17px 0 8px;
        }

        .lab-card p {
          font-size: 12px;
          color: #74877d;
          line-height: 1.7;
          min-height: 62px;
        }

        .lab-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin: 13px 0;
        }

        .lab-tag {
          padding: 6px 9px;
          background: #f0f6f2;
          color: #557467;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 700;
        }

        .lab-card-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid #edf2ee;
          padding-top: 13px;
          margin-top: 13px;
        }

        .lab-duration {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #82948a;
          font-size: 10px;
        }

        .lab-view {
          display: flex;
          align-items: center;
          gap: 5px;
          border: none;
          background: transparent;
          color: #16835d;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
        }

        .lab-empty {
          padding: 45px 20px;
          text-align: center;
          border: 1px dashed #d2e1d7;
          border-radius: 16px;
          color: #82948a;
        }

        .lab-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(10, 30, 22, .58);
          display: grid;
          place-items: center;
          padding: 15px;
        }

        .lab-modal {
          width: min(100%, 700px);
          max-height: 90vh;
          overflow-y: auto;
          background: white;
          border-radius: 20px;
          padding: 26px;
          position: relative;
        }

        .lab-close {
          position: absolute;
          top: 18px;
          right: 18px;
          border: none;
          background: #edf5ef;
          width: 35px;
          height: 35px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          cursor: pointer;
        }

        .lab-modal h2 {
          font-size: 23px;
          margin: 12px 40px 8px 0;
        }

        .lab-modal-intro {
          color: #74877d;
          font-size: 13px;
          line-height: 1.7;
        }

        .lab-tabs {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          margin: 22px 0;
          padding-bottom: 5px;
        }

        .lab-tab {
          border: 1px solid #dce8e1;
          background: white;
          color: #60786c;
          border-radius: 9px;
          padding: 10px 13px;
          font-size: 11px;
          font-weight: 700;
          white-space: nowrap;
          cursor: pointer;
        }

        .lab-tab.active {
          background: #16835d;
          border-color: #16835d;
          color: white;
        }

        .lab-detail-heading {
          font-size: 15px;
          margin: 20px 0 13px;
        }

        .lab-detail-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 12px 0;
          border-bottom: 1px solid #edf2ee;
          color: #557064;
          font-size: 12px;
          line-height: 1.7;
        }

        .lab-detail-item svg {
          flex-shrink: 0;
          color: #16835d;
          margin-top: 2px;
        }

        .lab-safety-note {
          display: flex;
          gap: 10px;
          padding: 14px;
          background: #fff8e9;
          border: 1px solid #f3e5c4;
          border-radius: 11px;
          color: #80632b;
          font-size: 11px;
          line-height: 1.7;
          margin-top: 20px;
        }

        .lab-safety-note svg {
          flex-shrink: 0;
        }

        .lab-complete-button {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          width: 100%;
          padding: 13px;
          border: none;
          border-radius: 10px;
          background: #16835d;
          color: white;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          margin-top: 20px;
        }

        .lab-complete-button.done {
          background: #e8f5ed;
          color: #16835d;
        }

        @media (max-width: 600px) {
          .lab-hero {
            padding: 23px;
          }

          .lab-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="lab-hero">
        <div className="lab-eyebrow">BIOVERSE PRACTICAL SCIENCES</div>
        <h1>Laboratory Centre</h1>
        <p>
          Explore laboratory equipment, scientific techniques
          and practical safety principles. Develop the knowledge
          needed to understand responsible laboratory practice.
        </p>

        <div className="lab-stats">
          <span className="lab-stat">
            <Microscope size={16} />
            {allItems.length} Learning Resources
          </span>
          <span className="lab-stat">
            <ShieldCheck size={16} />
            Safety-Focused Learning
          </span>
          <span className="lab-stat">
            <CheckCircle2 size={16} />
            {completedItems.length} Completed
          </span>
        </div>
      </div>

      <div className="lab-toolbar">
        <div className="lab-search">
          <Search size={18} color="#82968a" />
          <input
            type="search"
            placeholder="Search equipment, techniques or procedures..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          className="lab-filter"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-label="Filter laboratory category"
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {filteredSections.length > 0 ? (
        filteredSections.map((section) => {
          const Icon = section.icon;

          return (
            <div className="lab-section" key={section.id}>
              <div className="lab-section-heading">
                <div className="lab-section-icon">
                  <Icon size={21} />
                </div>

                <div>
                  <h2>{section.title}</h2>
                  <p>{section.description}</p>
                </div>
              </div>

              <div className="lab-grid">
                {section.items.map((item) => {
                  const completed = completedItems.includes(item.name);

                  return (
                    <article className="lab-card" key={item.name}>
                      <div className="lab-card-top">
                        <div className="lab-card-icon">
                          {section.id === "equipment" ? (
                            <Microscope size={20} />
                          ) : section.id === "techniques" ? (
                            <TestTube size={20} />
                          ) : (
                            <ShieldCheck size={20} />
                          )}
                        </div>

                        {completed && (
                          <span className="lab-completed">
                            <CheckCircle2 size={13} />
                            Completed
                          </span>
                        )}
                      </div>

                      <h3>{item.name}</h3>
                      <p>{item.purpose}</p>

                      <div className="lab-tags">
                        <span className="lab-tag">{item.level}</span>
                        <span className="lab-tag">{section.category}</span>
                      </div>

                      <div className="lab-card-bottom">
                        <span className="lab-duration">
                          <Clock size={13} />
                          {item.duration}
                        </span>

                        <button
                          type="button"
                          className="lab-view"
                          onClick={() =>
                            openItem({
                              ...item,
                              sectionTitle: section.title,
                            })
                          }
                        >
                          Explore
                          <ChevronRight size={15} />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          );
        })
      ) : (
        <div className="lab-empty">
          <Search size={30} />
          <h3>No laboratory resources found</h3>
          <p>Try another search term or category.</p>
        </div>
      )}

      {selectedItem && (
        <div
          className="lab-overlay"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="lab-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lab-item-title"
          >
            <button
              type="button"
              className="lab-close"
              onClick={() => setSelectedItem(null)}
              aria-label="Close resource"
            >
              <X size={19} />
            </button>

            <div className="lab-eyebrow">
              {selectedItem.sectionTitle}
            </div>

            <h2 id="lab-item-title">{selectedItem.name}</h2>

            <p className="lab-modal-intro">
              {selectedItem.purpose}
            </p>

            <div className="lab-tabs">
              <button
                type="button"
                className={`lab-tab ${
                  activeTab === "principles" ? "active" : ""
                }`}
                onClick={() => setActiveTab("principles")}
              >
                Principles
              </button>

              <button
                type="button"
                className={`lab-tab ${
                  activeTab === "procedure" ? "active" : ""
                }`}
                onClick={() => setActiveTab("procedure")}
              >
                Procedure
              </button>

              <button
                type="button"
                className={`lab-tab ${
                  activeTab === "safety" ? "active" : ""
                }`}
                onClick={() => setActiveTab("safety")}
              >
                Safety
              </button>
            </div>

            {activeTab === "principles" && (
              <>
                <h3 className="lab-detail-heading">
                  Scientific Principles
                </h3>

                {selectedItem.principles.map((point, index) => (
                  <div className="lab-detail-item" key={index}>
                    <CheckCircle2 size={16} />
                    <span>{point}</span>
                  </div>
                ))}
              </>
            )}

            {activeTab === "procedure" && (
              <>
                <h3 className="lab-detail-heading">
                  Learning Procedure
                </h3>

                {selectedItem.procedure.map((step, index) => (
                  <div className="lab-detail-item" key={index}>
                    <ClipboardList size={16} />
                    <span>
                      <strong>Step {index + 1}:</strong> {step}
                    </span>
                  </div>
                ))}
              </>
            )}

            {activeTab === "safety" && (
              <>
                <h3 className="lab-detail-heading">
                  Safety Requirements
                </h3>

                {selectedItem.safety.map((point, index) => (
                  <div className="lab-detail-item" key={index}>
                    <ShieldCheck size={16} />
                    <span>{point}</span>
                  </div>
                ))}
              </>
            )}

            <div className="lab-safety-note">
              <AlertTriangle size={17} />
              <span>
                Educational material only. These resources do not
                replace institutional laboratory training,
                supervision, approved standard operating procedures
                or risk assessments. Do not perform laboratory
                procedures without appropriate authorisation.
              </span>
            </div>

            <button
              type="button"
              className={`lab-complete-button ${
                completedItems.includes(selectedItem.name) ? "done" : ""
              }`}
              onClick={() => toggleComplete(selectedItem)}
            >
              <CheckCircle2 size={17} />
              {completedItems.includes(selectedItem.name)
                ? "Mark as incomplete"
                : "Mark as completed"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}