import React, { useMemo, useState } from "react";
import {
  Activity,
  Atom,
  Beaker,
  Bird,
  BookOpen,
  Bug,
  Brain,
  CheckCircle2,
  ChevronRight,
  Dna,
  FlaskConical,
  Leaf,
  Microscope,
  Search,
  ShieldCheck,
  Sprout,
  Waves,
  X,
} from "lucide-react";

const disciplines = [
  {
    name: "Anatomy",
    category: "Human & Organismal Biology",
    icon: Activity,
    description: "The study of the structure and organisation of living organisms and their body parts.",
    topics: ["Human anatomy", "Organ systems", "Histology", "Comparative anatomy"],
  },
  {
    name: "Biochemistry",
    category: "Molecular & Cellular Sciences",
    icon: FlaskConical,
    description: "The study of chemical processes and molecules that sustain life.",
    topics: ["Proteins", "Enzymes", "Metabolism", "Carbohydrates", "Lipids"],
  },
  {
    name: "Microbiology",
    category: "Microbial & Health Sciences",
    icon: Microscope,
    description: "The study of microorganisms, including bacteria, viruses, fungi and protozoa.",
    topics: ["Bacteriology", "Virology", "Mycology", "Microbial genetics"],
  },
  {
    name: "Botany",
    category: "Plant & Environmental Sciences",
    icon: Sprout,
    description: "The scientific study of plants, their structure, growth, classification and ecology.",
    topics: ["Plant physiology", "Plant anatomy", "Plant taxonomy", "Plant ecology"],
  },
  {
    name: "Zoology",
    category: "Human & Organismal Biology",
    icon: Bird,
    description: "The scientific study of animals, their structure, behaviour and evolution.",
    topics: ["Animal physiology", "Animal behaviour", "Taxonomy", "Comparative zoology"],
  },
  {
    name: "Genetics",
    category: "Molecular & Cellular Sciences",
    icon: Dna,
    description: "The study of genes, heredity, variation and how traits pass between generations.",
    topics: ["Mendelian genetics", "Molecular genetics", "Inheritance", "Genomics"],
  },
  {
    name: "Cell Biology",
    category: "Molecular & Cellular Sciences",
    icon: Atom,
    description: "The study of cells, their structures, functions and interactions.",
    topics: ["Cell structure", "Cell division", "Cell signalling", "Cell membranes"],
  },
  {
    name: "Molecular Biology",
    category: "Molecular & Cellular Sciences",
    icon: Dna,
    description: "The study of biological processes at the molecular level.",
    topics: ["DNA replication", "Transcription", "Translation", "Gene expression"],
  },
  {
    name: "Ecology",
    category: "Plant & Environmental Sciences",
    icon: Leaf,
    description: "The study of interactions between organisms and their environments.",
    topics: ["Ecosystems", "Populations", "Food webs", "Conservation"],
  },
  {
    name: "Evolutionary Biology",
    category: "Human & Organismal Biology",
    icon: Activity,
    description: "The study of how organisms change and diversify over generations.",
    topics: ["Natural selection", "Adaptation", "Speciation", "Evolutionary genetics"],
  },
  {
    name: "Physiology",
    category: "Human & Organismal Biology",
    icon: Activity,
    description: "The study of how living organisms and their organs function.",
    topics: ["Human physiology", "Plant physiology", "Homeostasis", "Neurophysiology"],
  },
  {
    name: "Immunology",
    category: "Microbial & Health Sciences",
    icon: ShieldCheck,
    description: "The study of the immune system and how organisms defend against disease.",
    topics: ["Innate immunity", "Adaptive immunity", "Antibodies", "Vaccines"],
  },
  {
    name: "Parasitology",
    category: "Microbial & Health Sciences",
    icon: Bug,
    description: "The study of parasites, their hosts and the diseases they cause.",
    topics: ["Protozoan parasites", "Helminths", "Host-parasite relationships", "Diagnosis"],
  },
  {
    name: "Mycology",
    category: "Microbial & Health Sciences",
    icon: Sprout,
    description: "The scientific study of fungi, including their biology and importance.",
    topics: ["Fungal classification", "Medical mycology", "Fungal ecology", "Mycotoxins"],
  },
  {
    name: "Virology",
    category: "Microbial & Health Sciences",
    icon: Microscope,
    description: "The study of viruses, their structures, replication and interactions with hosts.",
    topics: ["Viral structure", "Replication", "Viral genetics", "Viral diseases"],
  },
  {
    name: "Biotechnology",
    category: "Applied & Emerging Sciences",
    icon: Beaker,
    description: "The application of biological systems to develop useful products and technologies.",
    topics: ["Genetic engineering", "Fermentation", "Bioprocessing", "Tissue culture"],
  },
  {
    name: "Bioinformatics",
    category: "Applied & Emerging Sciences",
    icon: Brain,
    description: "The use of computational tools to analyse biological data.",
    topics: ["Sequence analysis", "Genomics", "Biological databases", "Data modelling"],
  },
  {
    name: "Neuroscience",
    category: "Human & Organismal Biology",
    icon: Brain,
    description: "The study of the nervous system, brain function and neural behaviour.",
    topics: ["Neuroanatomy", "Neurophysiology", "Cognition", "Neural disorders"],
  },
  {
    name: "Marine Biology",
    category: "Plant & Environmental Sciences",
    icon: Waves,
    description: "The study of organisms and ecosystems in marine environments.",
    topics: ["Marine ecosystems", "Ocean biodiversity", "Marine conservation", "Aquatic life"],
  },
  {
    name: "Environmental Biology",
    category: "Plant & Environmental Sciences",
    icon: Leaf,
    description: "The study of biological processes and organisms within the environment.",
    topics: ["Environmental impact", "Biodiversity", "Pollution", "Conservation biology"],
  },
  {
    name: "Entomology",
    category: "Human & Organismal Biology",
    icon: Bug,
    description: "The scientific study of insects and their relationships with other organisms.",
    topics: ["Insect anatomy", "Insect ecology", "Classification", "Medical entomology"],
  },
  {
    name: "Pathology",
    category: "Microbial & Health Sciences",
    icon: Microscope,
    description: "The study of disease, its causes, development and effects on living tissues.",
    topics: ["Cellular pathology", "Histopathology", "Disease mechanisms", "Diagnostic pathology"],
  },
  {
    name: "Developmental Biology",
    category: "Molecular & Cellular Sciences",
    icon: Activity,
    description: "The study of how organisms grow and develop from early stages to maturity.",
    topics: ["Embryology", "Cell differentiation", "Organ development", "Morphogenesis"],
  },
];

const categories = [
  "All Disciplines",
  "Molecular & Cellular Sciences",
  "Microbial & Health Sciences",
  "Human & Organismal Biology",
  "Plant & Environmental Sciences",
  "Applied & Emerging Sciences",
];

export default function DisciplinesCentre() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Disciplines");
  const [selected, setSelected] = useState(null);

  const filteredDisciplines = useMemo(() => {
    return disciplines.filter((discipline) => {
      const matchesCategory =
        category === "All Disciplines" ||
        discipline.category === category;

      const searchText = query.toLowerCase();

      const matchesSearch =
        discipline.name.toLowerCase().includes(searchText) ||
        discipline.description.toLowerCase().includes(searchText) ||
        discipline.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [query, category]);

  return (
    <section className="disciplines-centre">
      <style>{`
        .disciplines-centre {
          width: 100%;
          color: #173b32;
          padding-bottom: 40px;
        }

        .dc-hero {
          padding: 34px;
          border-radius: 20px;
          background: linear-gradient(120deg, #e5f5ec, #f3faf6);
          border: 1px solid #d8eee1;
          margin-bottom: 28px;
        }

        .dc-eyebrow {
          color: #16835d;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .dc-hero h1 {
          font-size: clamp(27px, 4vw, 38px);
          margin: 12px 0;
          color: #123d30;
        }

        .dc-hero p {
          max-width: 650px;
          color: #587268;
          line-height: 1.7;
          margin: 0;
        }

        .dc-stat {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 20px;
          color: #16835d;
          font-weight: 700;
          font-size: 13px;
        }

        .dc-controls {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 18px;
        }

        .dc-search {
          flex: 1;
          min-width: 220px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 15px;
          border: 1px solid #dce8e1;
          border-radius: 12px;
          background: white;
        }

        .dc-search input {
          border: none;
          outline: none;
          width: 100%;
          font: inherit;
          color: #173b32;
          background: transparent;
        }

        .dc-filters {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 12px;
          margin-bottom: 18px;
        }

        .dc-filter {
          white-space: nowrap;
          border: 1px solid #dce8e1;
          border-radius: 30px;
          padding: 9px 14px;
          background: white;
          color: #567166;
          font-size: 12px;
          cursor: pointer;
        }

        .dc-filter.active {
          background: #147d59;
          color: white;
          border-color: #147d59;
        }

        .dc-results {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 18px 0;
          color: #6b8178;
          font-size: 13px;
        }

        .dc-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(225px, 1fr));
          gap: 16px;
        }

        .dc-card {
          background: white;
          border: 1px solid #e1ebe5;
          border-radius: 16px;
          padding: 20px;
          text-align: left;
          cursor: pointer;
          transition: transform .2s, box-shadow .2s, border-color .2s;
          color: inherit;
        }

        .dc-card:hover {
          transform: translateY(-4px);
          border-color: #8bc9aa;
          box-shadow: 0 12px 28px rgba(20, 90, 60, .08);
        }

        .dc-card-icon {
          width: 43px;
          height: 43px;
          border-radius: 12px;
          background: #e8f5ed;
          color: #16835d;
          display: grid;
          place-items: center;
          margin-bottom: 17px;
        }

        .dc-card h3 {
          font-size: 16px;
          margin: 0 0 9px;
        }

        .dc-card p {
          color: #71847b;
          font-size: 12px;
          line-height: 1.6;
          min-height: 58px;
          margin: 0 0 16px;
        }

        .dc-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #16835d;
          font-size: 12px;
          font-weight: 700;
        }

        .dc-empty {
          text-align: center;
          padding: 50px 20px;
          color: #71847b;
          border: 1px dashed #cbded2;
          border-radius: 16px;
        }

        .dc-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(10, 30, 22, .55);
          z-index: 1000;
          display: grid;
          place-items: center;
          padding: 18px;
        }

        .dc-modal {
          background: white;
          width: min(100%, 520px);
          max-height: 85vh;
          overflow-y: auto;
          border-radius: 20px;
          padding: 26px;
          position: relative;
        }

        .dc-modal-close {
          position: absolute;
          right: 18px;
          top: 18px;
          border: 0;
          background: #edf5ef;
          border-radius: 50%;
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .dc-modal h2 {
          margin: 16px 0 10px;
          color: #173b32;
        }

        .dc-modal p {
          color: #687e73;
          line-height: 1.7;
          font-size: 14px;
        }

        .dc-modal h4 {
          margin-top: 24px;
        }

        .dc-topic {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 10px 0;
          border-bottom: 1px solid #edf2ee;
          font-size: 13px;
          color: #48665a;
        }

        @media (max-width: 600px) {
          .dc-hero { padding: 23px; }
          .dc-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="dc-hero">
        <span className="dc-eyebrow">THE SCIENCE DIRECTORY</span>

        <h1>Explore Life Sciences</h1>

        <p>
          Discover the disciplines that explain life, from
          microscopic organisms and molecular processes to
          ecosystems, human biology and emerging technologies.
        </p>

        <div className="dc-stat">
          <Atom size={17} />
          23 scientific disciplines
        </div>
      </div>

      <div className="dc-controls">
        <div className="dc-search">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search disciplines..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      <div className="dc-filters">
        {categories.map((item) => (
          <button
            key={item}
            className={`dc-filter ${
              category === item ? "active" : ""
            }`}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="dc-results">
        <strong>Discover the disciplines</strong>
        <span>{filteredDisciplines.length} results</span>
      </div>

      {filteredDisciplines.length > 0 ? (
        <div className="dc-grid">
          {filteredDisciplines.map((discipline) => {
            const Icon = discipline.icon;

            return (
              <button
                className="dc-card"
                key={discipline.name}
                onClick={() => setSelected(discipline)}
              >
                <div className="dc-card-icon">
                  <Icon size={22} />
                </div>

                <h3>{discipline.name}</h3>

                <p>{discipline.description}</p>

                <div className="dc-card-footer">
                  <span>Explore discipline</span>
                  <ChevronRight size={17} />
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="dc-empty">
          <Search size={30} />
          <h3>No disciplines found</h3>
          <p>Try another search term or category.</p>
        </div>
      )}

      {selected && (
        <div
          className="dc-modal-backdrop"
          onClick={() => setSelected(null)}
        >
          <div
            className="dc-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="dc-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close details"
            >
              <X size={19} />
            </button>

            <div className="dc-card-icon">
              {React.createElement(selected.icon, { size: 23 })}
            </div>

            <span className="dc-eyebrow">
              {selected.category}
            </span>

            <h2>{selected.name}</h2>

            <p>{selected.description}</p>

            <h4>Key areas of study</h4>

            {selected.topics.map((topic) => (
              <div className="dc-topic" key={topic}>
                <CheckCircle2 size={16} />
                {topic}
              </div>
            ))}

            <p>
              Structured learning materials and advanced resources
              for this discipline will be added as BIOVERSE develops.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}