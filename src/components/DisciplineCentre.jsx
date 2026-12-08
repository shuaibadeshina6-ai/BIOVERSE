import React, { useMemo, useState } from "react";
import {
  Activity, Atom, Beaker, Bird, BookOpen, Bug, Brain,
  CheckCircle2, ChevronRight, Dna, FlaskConical, Leaf,
  Microscope, Search, ShieldCheck, Sprout, Waves, X
} from "lucide-react";

const disciplines = [
  ["Anatomy","Human & Organismal Biology",Activity,"Study the structure of the human body and other organisms.",["Gross anatomy","Histology","Neuroanatomy","Comparative anatomy"]],
  ["Biochemistry","Molecular & Cellular Sciences",Beaker,"Explore the chemical processes that sustain life.",["Biomolecules","Enzymology","Metabolism","Clinical biochemistry"]],
  ["Microbiology","Microbial & Health Sciences",Microscope,"Study microorganisms, their diversity, physiology and effects on life.",["Bacteriology","Virology","Mycology","Microbial physiology"]],
  ["Botany","Plant & Environmental Sciences",Sprout,"Investigate plant diversity, structure, reproduction and function.",["Plant anatomy","Plant physiology","Taxonomy","Plant ecology"]],
  ["Zoology","Human & Organismal Biology",Bird,"Explore animal diversity, structure, behaviour and evolution.",["Animal diversity","Animal physiology","Behaviour","Taxonomy"]],
  ["Genetics","Molecular & Cellular Sciences",Dna,"Understand heredity, variation and the transmission of biological information.",["Mendelian genetics","Molecular genetics","Population genetics","Genomics"]],
  ["Cell Biology","Molecular & Cellular Sciences",Atom,"Examine cells, their structures, processes and communication.",["Cell structure","Membrane transport","Cell signalling","Cell cycle"]],
  ["Molecular Biology","Molecular & Cellular Sciences",Dna,"Study DNA, RNA, proteins and the molecular basis of life.",["DNA replication","Transcription","Translation","Gene regulation"]],
  ["Ecology","Plant & Environmental Sciences",Leaf,"Understand interactions between organisms and their environments.",["Population ecology","Community ecology","Ecosystems","Conservation"]],
  ["Evolutionary Biology","Plant & Environmental Sciences",Sprout,"Investigate the processes that produce biological diversity.",["Natural selection","Speciation","Phylogenetics","Evolutionary genetics"]],
  ["Physiology","Human & Organismal Biology",Activity,"Understand how living systems function from cells to organ systems.",["Homeostasis","Nervous system","Endocrinology","Organ physiology"]],
  ["Immunology","Microbial & Health Sciences",ShieldCheck,"Study immune defence, immune disorders and vaccination.",["Innate immunity","Adaptive immunity","Antibodies","Immunopathology"]],
  ["Parasitology","Microbial & Health Sciences",Bug,"Explore parasites, their life cycles and host relationships.",["Protozoology","Helminthology","Host-parasite interaction","Diagnosis and control"]],
  ["Mycology","Microbial & Health Sciences",Sprout,"Study fungi, their biology, classification and applications.",["Fungal structure","Fungal taxonomy","Medical mycology","Applied mycology"]],
  ["Virology","Microbial & Health Sciences",Atom,"Investigate viruses, replication, evolution and host interactions.",["Viral structure","Replication","Viral genetics","Antiviral strategies"]],
  ["Biotechnology","Applied & Emerging Sciences",FlaskConical,"Apply biological systems to develop useful technologies and products.",["Genetic engineering","Fermentation","Tissue culture","Bioprocessing"]],
  ["Bioinformatics","Applied & Emerging Sciences",Brain,"Use computational methods to analyse biological information.",["Biological databases","Sequence analysis","Genomics","Phylogenetics"]],
  ["Neuroscience","Human & Organismal Biology",Brain,"Explore the nervous system, behaviour and cognition.",["Neuroanatomy","Neurophysiology","Sensory systems","Cognition"]],
  ["Marine Biology","Plant & Environmental Sciences",Waves,"Study marine organisms, ocean ecosystems and biodiversity.",["Marine ecosystems","Ocean biodiversity","Marine conservation","Aquatic physiology"]],
  ["Environmental Biology","Plant & Environmental Sciences",Leaf,"Examine biological processes and human impacts on the environment.",["Environmental monitoring","Pollution biology","Biodiversity","Restoration ecology"]],
  ["Entomology","Human & Organismal Biology",Bug,"Study insects, their diversity, development and ecological importance.",["Insect morphology","Insect taxonomy","Development","Applied entomology"]],
  ["Pathology","Microbial & Health Sciences",Activity,"Study the causes and mechanisms of disease.",["Cell injury","Inflammation","Neoplasia","Diagnostic pathology"]],
  ["Developmental Biology","Molecular & Cellular Sciences",Sprout,"Investigate how organisms develop from a single cell into complex systems.",["Embryogenesis","Cell differentiation","Morphogenesis","Developmental genetics"]]
];

const groups = [
  "All disciplines",
  "Molecular & Cellular Sciences",
  "Microbial & Health Sciences",
  "Human & Organismal Biology",
  "Plant & Environmental Sciences",
  "Applied & Emerging Sciences"
];

export default function DisciplinesCentre() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All disciplines");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => disciplines.filter(item => {
    const matchesGroup = group === "All disciplines" || item[1] === group;
    const searchText = [item[0], item[1], item[3], ...item[4]]
      .join(" ").toLowerCase();
    return matchesGroup && searchText.includes(query.toLowerCase().trim());
  }), [query, group]);

  const SelectedIcon = selected?.[2];

  return (
    <div className="disciplines-centre">
      <style>{`
        .disciplines-centre{animation:discFade .35s ease}
        @keyframes discFade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        .disc-hero{padding:32px;background:linear-gradient(120deg,#e8f5ed,#f4faf6);border:1px solid #dceee2;border-radius:20px;display:flex;justify-content:space-between;align-items:center;gap:20px}
        .disc-hero h1{font-size:clamp(28px,4vw,40px);margin-bottom:10px}
        .disc-hero h1 span{color:#16845b}
        .disc-hero p{max-width:620px;line-height:1.8}
        .disc-eyebrow{display:block;color:#16845b;font-size:10px;font-weight:800;letter-spacing:1.3px;margin-bottom:12px}
        .disc-stats{display:flex;gap:30px;margin-top:24px;flex-wrap:wrap}
        .disc-stats strong{display:block;font-size:21px;color:#16845b}
        .disc-stats span{font-size:11px;color:#718078}
        .disc-art{color:#16845b;padding:25px;text-align:center}
        .disc-art span{display:block;font-size:9px;font-weight:800;letter-spacing:1px;margin-top:10px}
        .disc-search{display:flex;align-items:center;gap:10px;padding:0 15px;background:white;border:1px solid #e5ede8;border-radius:10px;max-width:500px;flex:1}
        .disc-search input{border:0;box-shadow:none!important;padding:14px 0}
        .disc-toolbar{display:flex;align-items:center;justify-content:space-between;gap:15px;margin:26px 0 16px}
        .disc-count{font-size:11px;color:#718078;font-weight:700}
        .disc-filters{display:flex;gap:8px;overflow-x:auto;padding-bottom:14px}
        .disc-filters button{white-space:nowrap;padding:9px 13px;border:1px solid #e5ede8;border-radius:30px;background:white;color:#718078;font-size:11px;font-weight:700}
        .disc-filters button.selected{background:#16845b;color:white;border-color:#16845b}
        .disc-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}
        .disc-card{display:flex;flex-direction:column;align-items:flex-start;text-align:left;background:white;border:1px solid #e5ede8;border-radius:15px;padding:19px;min-height:220px;transition:.2s}
        .disc-card:hover{border-color:#a9d5bb;box-shadow:0 8px 22px #19412d12;transform:translateY(-2px)}
        .disc-card-top{display:flex;justify-content:space-between;gap:8px;width:100%;align-items:center}
        .disc-number{font-size:10px;font-weight:800;color:#16845b}
        .disc-cluster{font-size:9px;color:#8a9990;text-align:right}
        .disc-icon{display:grid;place-items:center;width:43px;height:43px;border-radius:12px;background:#e8f5ee;color:#16845b;margin:17px 0 12px}
        .disc-card h3{font-size:16px;margin-bottom:7px}
        .disc-card p{font-size:11px;line-height:1.65}
        .disc-card-bottom{display:flex;justify-content:space-between;align-items:center;width:100%;margin-top:auto;padding-top:15px;color:#16845b;font-size:10px;font-weight:800}
        .disc-empty{grid-column:1/-1;text-align:center;padding:45px;background:white;border:1px solid #e5ede8;border-radius:15px}
        .disc-empty button{margin-top:15px;background:#16845b;color:white;padding:10px 15px;border-radius:8px}
        .disc-overlay{position:fixed;inset:0;background:#10251dcc;z-index:300;display:grid;place-items:center;padding:16px}
        .disc-detail{position:relative;background:white;border-radius:20px;padding:30px;width:min(560px,100%);max-height:90vh;overflow:auto}
        .disc-close{position:absolute;right:17px;top:17px;background:#f0f6f2;border-radius:50%;padding:8px;color:#52675b}
        .disc-detail-icon{width:55px;height:55px;display:grid;place-items:center;border-radius:15px;background:#e8f5ee;color:#16845b;margin-bottom:20px}
        .disc-detail h2{font-size:27px;margin-bottom:10px}
        .disc-detail-description{line-height:1.8;margin-bottom:24px}
        .disc-detail h3{font-size:15px;margin-bottom:12px}
        .disc-topics{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:24px}
        .disc-topics span{display:flex;gap:8px;align-items:center;font-size:11px;color:#52675b}
        .disc-topics svg{color:#16845b;flex-shrink:0}
        .disc-pathway{padding:17px;background:#f0f7f2;border-radius:12px}
        .disc-pathway strong{font-size:9px;letter-spacing:1px;color:#16845b}
        .disc-pathway p{font-size:12px;line-height:1.7;margin-top:7px}
        .disc-note{display:flex;gap:10px;align-items:flex-start;margin-top:18px;font-size:10px;color:#718078;line-height:1.6}
        .disc-note svg{color:#16845b;flex-shrink:0}
        @media(max-width:1050px){.disc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:650px){.disc-grid{grid-template-columns:1fr}.disc-hero{padding:23px}.disc-art{display:none}.disc-toolbar{align-items:flex-start;flex-direction:column}.disc-search{max-width:none;width:100%}.disc-detail{padding:24px 19px}.disc-topics{grid-template-columns:1fr}}
      `}</style>

      <section className="disc-hero">
        <div>
          <span className="disc-eyebrow">THE BIOVERSE KNOWLEDGE MAP</span>
          <h1>Explore the <span>life sciences.</span></h1>
          <p>Discover interconnected scientific disciplines, understand what each field studies and map your next learning direction.</p>
          <div className="disc-stats">
            <div><strong>23</strong><span>Disciplines</span></div>
            <div><strong>05</strong><span>Knowledge clusters</span></div>
            <div><strong>100L–PhD</strong><span>Learning horizon</span></div>
          </div>
        </div>
        <div className="disc-art"><Dna size={75}/><span>SCIENCE IS CONNECTED</span></div>
      </section>

      <div className="disc-toolbar">
        <div className="disc-search">
          <Search size={18} color="#8a9990"/>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search disciplines or topics..."/>
        </div>
        <span className="disc-count">{filtered.length} of 23 disciplines</span>
      </div>

      <div className="disc-filters">
        {groups.map(item => (
          <button key={item} className={group === item ? "selected" : ""} onClick={() => setGroup(item)}>{item}</button>
        ))}
      </div>

      <div className="disc-grid">
        {filtered.map((item,index) => {
          const Icon = item[2];
          return (
            <button className="disc-card" key={item[0]} onClick={() => setSelected(item)}>
              <div className="disc-card-top">
                <span className="disc-number">{String(index+1).padStart(2,"0")}</span>
                <span className="disc-cluster">{item[1]}</span>
              </div>
              <div className="disc-icon"><Icon size={23}/></div>
              <h3>{item[0]}</h3>
              <p>{item[3]}</p>
              <div className="disc-card-bottom"><span>Explore field</span><ChevronRight size={16}/></div>
            </button>
          );
        })}
        {filtered.length === 0 && (
          <div className="disc-empty">
            <Search size={25}/>
            <h3>No matching disciplines</h3>
            <p>Try another search or clear your filters.</p>
            <button onClick={() => {setQuery("");setGroup("All disciplines");}}>Clear filters</button>
          </div>
        )}
      </div>

      {selected && (
        <div className="disc-overlay" onClick={() => setSelected(null)}>
          <section className="disc-detail" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
            <button className="disc-close" onClick={() => setSelected(null)}><X size={19}/></button>
            <div className="disc-detail-icon"><SelectedIcon size={28}/></div>
            <span className="disc-eyebrow">{selected[1]}</span>
            <h2>{selected[0]}</h2>
            <p className="disc-detail-description">{selected[3]}</p>
            <h3>Core areas of study</h3>
            <div className="disc-topics">
              {selected[4].map(topic => <span key={topic}><CheckCircle2 size={15}/>{topic}</span>)}
            </div>
            <div className="disc-pathway">
              <strong>LEARNING DIRECTION</strong>
              <p>Begin with foundational concepts in {selected[0]}, progress through its core areas, then advance into specialised applications and research.</p>
            </div>
            <div className="disc-note"><BookOpen size={17}/><span>Structured courses from 100L to PhD will connect to this discipline as the Learning Centre is developed.</span></div>
          </section>
        </div>
      )}
    </div>
  );
}