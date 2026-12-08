import React, { useMemo, useState } from "react";
import {
  BookOpen,
  Search,
  GraduationCap,
  Clock,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Circle,
  PlayCircle,
  Layers,
  Target,
  BookMarked,
  X,
} from "lucide-react";

const learningPaths = [
  {
    id: "microbiology",
    title: "Microbiology Foundations",
    discipline: "Microbiology",
    level: "100L",
    duration: "6 weeks",
    description:
      "Build a strong foundation in microorganisms, microbial structures, classification and their importance.",
    lessons: [
      {
        title: "Introduction to Microbiology",
        duration: "25 min",
        objectives: [
          "Define microbiology and its scope.",
          "Identify the major branches of microbiology.",
          "Explain the importance of microorganisms.",
        ],
        content: [
          {
            heading: "What is Microbiology?",
            text: "Microbiology is the scientific study of microorganisms. These are organisms and biological agents that are generally too small to be observed clearly without magnification.",
          },
          {
            heading: "Major Groups of Microorganisms",
            text: "The major groups studied in microbiology include bacteria, archaea, fungi, protozoa, microscopic algae and viruses.",
          },
          {
            heading: "Importance of Microbiology",
            text: "Microbiology contributes to medicine, agriculture, food production, biotechnology, environmental management and scientific research.",
          },
        ],
      },
      {
        title: "History of Microbiology",
        duration: "30 min",
        objectives: [
          "Describe early observations of microorganisms.",
          "Explain the contributions of major microbiologists.",
          "Discuss the development of germ theory.",
        ],
        content: [
          {
            heading: "Early Development",
            text: "The development of microscopy made it possible for scientists to observe microscopic life and investigate previously invisible biological structures.",
          },
          {
            heading: "Scientific Contributions",
            text: "Researchers such as Antonie van Leeuwenhoek, Louis Pasteur and Robert Koch made important contributions to the development of microbiology.",
          },
          {
            heading: "Germ Theory",
            text: "Germ theory established that specific microorganisms can cause particular infectious diseases, transforming medical science.",
          },
        ],
      },
      {
        title: "Classification of Microorganisms",
        duration: "35 min",
        objectives: [
          "Identify major microbial groups.",
          "Distinguish cellular and acellular agents.",
          "Explain basic classification principles.",
        ],
        content: [
          {
            heading: "Cellular Microorganisms",
            text: "Bacteria, archaea, fungi, protozoa and microscopic algae are cellular organisms with different structural and biological characteristics.",
          },
          {
            heading: "Acellular Agents",
            text: "Viruses are acellular infectious agents. They depend on host cells for replication.",
          },
          {
            heading: "Classification",
            text: "Microorganisms can be classified using characteristics such as cell structure, genetic information, metabolism and evolutionary relationships.",
          },
        ],
      },
    ],
  },
  {
    id: "biochemistry",
    title: "Biochemistry Essentials",
    discipline: "Biochemistry",
    level: "100L",
    duration: "5 weeks",
    description:
      "Understand the molecules, chemical reactions and processes that make life possible.",
    lessons: [
      {
        title: "Introduction to Biochemistry",
        duration: "25 min",
        objectives: [
          "Define biochemistry.",
          "Explain the relationship between chemistry and biology.",
          "Identify major biochemical areas.",
        ],
        content: [
          {
            heading: "Meaning of Biochemistry",
            text: "Biochemistry is the study of the chemical substances and reactions occurring in living organisms.",
          },
          {
            heading: "Biochemistry and Life",
            text: "Biochemical processes explain how cells obtain energy, build structures, communicate and maintain biological functions.",
          },
          {
            heading: "Major Areas",
            text: "Important areas include structural biochemistry, enzymology, metabolism and molecular biology.",
          },
        ],
      },
      {
        title: "Water and Biological Systems",
        duration: "30 min",
        objectives: [
          "Explain the structure of water.",
          "Describe hydrogen bonding.",
          "Discuss water's biological importance.",
        ],
        content: [
          {
            heading: "Water Structure",
            text: "Water is a polar molecule consisting of two hydrogen atoms covalently bonded to one oxygen atom.",
          },
          {
            heading: "Hydrogen Bonding",
            text: "Hydrogen bonds between water molecules contribute to its unusual physical and chemical properties.",
          },
          {
            heading: "Biological Importance",
            text: "Water acts as a solvent, supports transport, participates in biochemical reactions and helps regulate temperature.",
          },
        ],
      },
    ],
  },
  {
    id: "cell-biology",
    title: "Cell Biology Fundamentals",
    discipline: "Cell Biology",
    level: "200L",
    duration: "4 weeks",
    description:
      "Explore cellular organisation, membranes, organelles and the processes that sustain cells.",
    lessons: [
      {
        title: "Cell Theory and Organisation",
        duration: "30 min",
        objectives: [
          "Explain the principles of cell theory.",
          "Compare prokaryotic and eukaryotic cells.",
          "Describe cellular organisation.",
        ],
        content: [
          {
            heading: "Cell Theory",
            text: "Cell theory states that all living organisms are composed of cells, the cell is the basic unit of life, and new cells arise from existing cells.",
          },
          {
            heading: "Prokaryotic Cells",
            text: "Prokaryotic cells lack a membrane-bound nucleus. Their genetic material is located in a nucleoid region.",
          },
          {
            heading: "Eukaryotic Cells",
            text: "Eukaryotic cells possess a membrane-bound nucleus and specialised organelles.",
          },
        ],
      },
      {
        title: "Cell Membranes",
        duration: "35 min",
        objectives: [
          "Describe membrane structure.",
          "Explain the fluid mosaic model.",
          "Discuss membrane transport.",
        ],
        content: [
          {
            heading: "Membrane Structure",
            text: "Cell membranes consist primarily of a phospholipid bilayer containing proteins and other molecules.",
          },
          {
            heading: "Fluid Mosaic Model",
            text: "The fluid mosaic model describes the membrane as a dynamic structure in which proteins are embedded within or associated with the lipid bilayer.",
          },
          {
            heading: "Membrane Transport",
            text: "Materials cross membranes through processes including diffusion, osmosis, facilitated diffusion and active transport.",
          },
        ],
      },
    ],
  },
];

export default function LearningCentre() {
  const [search, setSearch] = useState("");
  const [selectedDiscipline, setSelectedDiscipline] =
    useState("All Disciplines");
  const [activePath, setActivePath] = useState(null);
  const [activeLesson, setActiveLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [showLesson, setShowLesson] = useState(false);

  const disciplines = [
    "All Disciplines",
    ...new Set(learningPaths.map((path) => path.discipline)),
  ];

  const filteredPaths = useMemo(() => {
    const term = search.trim().toLowerCase();

    return learningPaths.filter((path) => {
      const matchesDiscipline =
        selectedDiscipline === "All Disciplines" ||
        path.discipline === selectedDiscipline;

      const matchesSearch =
        !term ||
        path.title.toLowerCase().includes(term) ||
        path.discipline.toLowerCase().includes(term) ||
        path.description.toLowerCase().includes(term);

      return matchesDiscipline && matchesSearch;
    });
  }, [search, selectedDiscipline]);

  const getProgress = (path) => {
    const completed = path.lessons.filter((lesson) =>
      completedLessons.includes(`${path.id}-${lesson.title}`)
    ).length;

    return Math.round((completed / path.lessons.length) * 100);
  };

  const toggleComplete = (path, lesson) => {
    const key = `${path.id}-${lesson.title}`;

    setCompletedLessons((previous) =>
      previous.includes(key)
        ? previous.filter((item) => item !== key)
        : [...previous, key]
    );
  };

  const openPath = (path) => {
    setActivePath(path);
    setActiveLesson(0);
    setShowLesson(false);
  };

  const closePath = () => {
    setActivePath(null);
    setShowLesson(false);
  };
  return (
    <section className="learning-centre">
      <style>{`
        .learning-centre {
          color: #173b32;
          padding-bottom: 40px;
        }

        .lc-hero {
          padding: 30px;
          border-radius: 20px;
          background: linear-gradient(120deg, #e7f5ec, #f5faf6);
          border: 1px solid #d9ecdf;
          margin-bottom: 25px;
        }

        .lc-eyebrow {
          color: #16835d;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .lc-hero h1 {
          font-size: clamp(27px, 4vw, 37px);
          margin: 12px 0;
        }

        .lc-hero p {
          color: #647b6e;
          line-height: 1.7;
          max-width: 650px;
          margin: 0;
        }

        .lc-stats {
          display: flex;
          gap: 22px;
          flex-wrap: wrap;
          margin-top: 22px;
        }

        .lc-stat {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #16835d;
          font-size: 12px;
          font-weight: 700;
        }

        .lc-toolbar {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 25px;
        }

        .lc-search {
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

        .lc-search input {
          width: 100%;
          border: none;
          outline: none;
          background: transparent;
          color: #173b32;
          font: inherit;
        }

        .lc-select {
          min-width: 170px;
          max-width: 100%;
          border: 1px solid #dce8e1;
          border-radius: 12px;
          padding: 12px;
          background: white;
          color: #48665a;
        }

        .lc-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin: 25px 0 16px;
        }

        .lc-heading h2 {
          font-size: 18px;
          margin: 0;
        }

        .lc-heading span {
          font-size: 12px;
          color: #82948a;
        }

        .lc-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(245px, 1fr));
          gap: 17px;
        }

        .lc-card {
          background: white;
          border: 1px solid #e1ebe5;
          border-radius: 17px;
          padding: 21px;
          transition: .2s ease;
        }

        .lc-card:hover {
          transform: translateY(-3px);
          border-color: #9bcdb0;
          box-shadow: 0 12px 25px rgba(20, 90, 60, .07);
        }

        .lc-card-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: #e9f5ed;
          color: #16835d;
        }

        .lc-card h3 {
          font-size: 16px;
          margin: 17px 0 8px;
        }

        .lc-card p {
          color: #74877d;
          font-size: 12px;
          line-height: 1.7;
          min-height: 60px;
        }

        .lc-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin: 15px 0;
        }

        .lc-tag {
          padding: 6px 9px;
          background: #f0f6f2;
          color: #557467;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 700;
        }

        .lc-progress-track {
          height: 6px;
          background: #edf3ef;
          border-radius: 10px;
          overflow: hidden;
          margin: 12px 0 7px;
        }

        .lc-progress-fill {
          height: 100%;
          background: #1b9668;
          border-radius: 10px;
          transition: width .3s ease;
        }

        .lc-progress-label {
          display: flex;
          justify-content: space-between;
          color: #82948a;
          font-size: 10px;
        }

        .lc-open {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 7px;
          border: none;
          border-radius: 10px;
          background: #16835d;
          color: white;
          padding: 12px;
          margin-top: 17px;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
        }

        .lc-open:hover {
          background: #116c4c;
        }

        .lc-empty {
          padding: 45px 20px;
          text-align: center;
          border: 1px dashed #d2e1d7;
          border-radius: 16px;
          color: #82948a;
        }

        .lc-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(10, 30, 22, .58);
          display: grid;
          place-items: center;
          padding: 15px;
        }

        .lc-panel {
          width: min(100%, 760px);
          max-height: 90vh;
          overflow-y: auto;
          background: white;
          border-radius: 20px;
          padding: 25px;
          position: relative;
        }

        .lc-close {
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

        .lc-panel h2 {
          font-size: 23px;
          margin: 12px 45px 8px 0;
        }

        .lc-panel-intro {
          color: #74877d;
          font-size: 12px;
          line-height: 1.7;
        }

        .lc-lesson-layout {
          display: grid;
          grid-template-columns: 220px minmax(0, 1fr);
          gap: 20px;
          margin-top: 25px;
        }

        .lc-lesson-list {
          border-right: 1px solid #edf2ee;
          padding-right: 12px;
        }

        .lc-lesson-item {
          display: flex;
          gap: 8px;
          align-items: flex-start;
          width: 100%;
          text-align: left;
          padding: 12px 9px;
          border: none;
          background: transparent;
          border-radius: 9px;
          color: #60786c;
          font-size: 11px;
          line-height: 1.5;
          cursor: pointer;
        }

        .lc-lesson-item.active {
          background: #eaf5ed;
          color: #16835d;
          font-weight: 800;
        }

        .lc-lesson-item svg {
          flex-shrink: 0;
          margin-top: 1px;
        }

        .lc-lesson-content h3 {
          font-size: 18px;
          margin: 0 0 15px;
        }

        .lc-content-block {
          margin-bottom: 19px;
        }

        .lc-content-block h4 {
          font-size: 13px;
          margin: 0 0 7px;
          color: #16835d;
        }

        .lc-content-block p {
          color: #60786c;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        .lc-objectives {
          background: #f2f8f4;
          border-radius: 12px;
          padding: 15px;
          margin: 20px 0;
        }

        .lc-objectives h4 {
          margin: 0 0 12px;
          font-size: 13px;
        }

        .lc-objective {
          display: flex;
          gap: 8px;
          margin: 9px 0;
          color: #557064;
          font-size: 11px;
          line-height: 1.5;
        }

        .lc-objective svg {
          color: #16835d;
          flex-shrink: 0;
        }

        .lc-lesson-actions {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 25px;
          padding-top: 18px;
          border-top: 1px solid #edf2ee;
        }

        .lc-action {
          display: flex;
          align-items: center;
          gap: 7px;
          border: 1px solid #dce8e1;
          border-radius: 9px;
          padding: 10px 13px;
          background: white;
          color: #557064;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
        }

        .lc-action.primary {
          background: #16835d;
          color: white;
          border-color: #16835d;
        }

        .lc-action:disabled {
          opacity: .4;
          cursor: not-allowed;
        }

        @media (max-width: 650px) {
          .lc-hero {
            padding: 23px;
          }

          .lc-grid {
            grid-template-columns: 1fr;
          }

          .lc-lesson-layout {
            grid-template-columns: 1fr;
          }

          .lc-lesson-list {
            border-right: none;
            border-bottom: 1px solid #edf2ee;
            padding: 0 0 12px;
            display: flex;
            overflow-x: auto;
            gap: 5px;
          }

          .lc-lesson-item {
            min-width: 150px;
          }
        }
      `}</style>

      <div className="lc-hero">
        <div className="lc-eyebrow">BIOVERSE LEARNING SYSTEM</div>
        <h1>Learning Centre</h1>
        <p>
          Learn science systematically through structured
          pathways, guided lessons and clear learning objectives.
          Build understanding one lesson at a time.
        </p>

        <div className="lc-stats">
          <span className="lc-stat">
            <BookOpen size={16} />
            {learningPaths.length} Learning Paths
          </span>
          <span className="lc-stat">
            <GraduationCap size={16} />
            Multiple Academic Levels
          </span>
          <span className="lc-stat">
            <Target size={16} />
            {completedLessons.length} Lessons Completed
          </span>
        </div>
      </div>

      <div className="lc-toolbar">
        <div className="lc-search">
          <Search size={18} color="#82968a" />
          <input
            type="search"
            placeholder="Search learning pathways..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          className="lc-select"
          value={selectedDiscipline}
          onChange={(event) => setSelectedDiscipline(event.target.value)}
          aria-label="Filter by discipline"
        >
          {disciplines.map((discipline) => (
            <option key={discipline} value={discipline}>
              {discipline}
            </option>
          ))}
        </select>
      </div>

      <div className="lc-heading">
        <h2>Learning Pathways</h2>
        <span>{filteredPaths.length} available</span>
      </div>

      {filteredPaths.length > 0 ? (
        <div className="lc-grid">
          {filteredPaths.map((path) => {
            const progress = getProgress(path);

            return (
              <article className="lc-card" key={path.id}>
                <div className="lc-card-icon">
                  <BookMarked size={22} />
                </div>

                <div className="lc-tags">
                  <span className="lc-tag">{path.level}</span>
                  <span className="lc-tag">{path.discipline}</span>
                </div>

                <h3>{path.title}</h3>
                <p>{path.description}</p>

                <div className="lc-progress-track">
                  <div
                    className="lc-progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="lc-progress-label">
                  <span>{progress}% completed</span>
                  <span>
                    {path.lessons.length} lessons
                  </span>
                </div>

                <button
                  type="button"
                  className="lc-open"
                  onClick={() => openPath(path)}
                >
                  <PlayCircle size={16} />
                  Open Learning Path
                  <ChevronRight size={15} />
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="lc-empty">
          <Search size={30} />
          <h3>No learning pathways found</h3>
          <p>Try changing your search or discipline filter.</p>
        </div>
      )}

      {activePath && (
        <div className="lc-overlay" onClick={closePath}>
          <div
            className="lc-panel"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lc-path-title"
          >
            <button
              type="button"
              className="lc-close"
              onClick={closePath}
              aria-label="Close learning path"
            >
              <X size={19} />
            </button>

            <div className="lc-eyebrow">
              {activePath.discipline} · {activePath.level}
            </div>

            <h2 id="lc-path-title">{activePath.title}</h2>

            <p className="lc-panel-intro">
              {activePath.description}
            </p>

            <div className="lc-lesson-layout">
              <aside className="lc-lesson-list">
                {activePath.lessons.map((lesson, index) => {
                  const key = `${activePath.id}-${lesson.title}`;
                  const completed = completedLessons.includes(key);

                  return (
                    <button
                      type="button"
                      key={key}
                      className={`lc-lesson-item ${
                        activeLesson === index ? "active" : ""
                      }`}
                      onClick={() => {
                        setActiveLesson(index);
                        setShowLesson(true);
                      }}
                    >
                      {completed ? (
                        <CheckCircle2 size={15} />
                      ) : (
                        <Circle size={15} />
                      )}
                      <span>
                        {index + 1}. {lesson.title}
                      </span>
                    </button>
                  );
                })}
              </aside>

              <div className="lc-lesson-content">
                {(() => {
                  const lesson = activePath.lessons[activeLesson];
                  const key = `${activePath.id}-${lesson.title}`;
                  const completed = completedLessons.includes(key);

                  return (
                    <>
                      <div className="lc-eyebrow">
                        LESSON {activeLesson + 1} OF{" "}
                        {activePath.lessons.length}
                      </div>

                      <h3>{lesson.title}</h3>

                      <div className="lc-stat">
                        <Clock size={14} />
                        {lesson.duration}
                      </div>

                      <div className="lc-objectives">
                        <h4>Learning Objectives</h4>

                        {lesson.objectives.map((objective, index) => (
                          <div className="lc-objective" key={index}>
                            <CheckCircle2 size={15} />
                            <span>{objective}</span>
                          </div>
                        ))}
                      </div>

                      {lesson.content.map((block, index) => (
                        <div className="lc-content-block" key={index}>
                          <h4>{block.heading}</h4>
                          <p>{block.text}</p>
                        </div>
                      ))}

                      <div className="lc-lesson-actions">
                        <button
                          type="button"
                          className="lc-action"
                          disabled={activeLesson === 0}
                          onClick={() =>
                            setActiveLesson((current) => current - 1)
                          }
                        >
                          <ChevronLeft size={15} />
                          Previous
                        </button>

                        <button
                          type="button"
                          className="lc-action primary"
                          onClick={() =>
                            toggleComplete(activePath, lesson)
                          }
                        >
                          <CheckCircle2 size={15} />
                          {completed
                            ? "Mark as incomplete"
                            : "Mark as completed"}
                        </button>

                        <button
                          type="button"
                          className="lc-action"
                          disabled={
                            activeLesson === activePath.lessons.length - 1
                          }
                          onClick={() =>
                            setActiveLesson((current) => current + 1)
                          }
                        >
                          Next
                          <ChevronRight size={15} />
                        </button>
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}