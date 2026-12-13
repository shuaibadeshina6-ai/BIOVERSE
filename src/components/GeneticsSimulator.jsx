import React, { useMemo, useState } from "react";
import {
  Dna,
  ArrowLeft,
  RefreshCw,
  Microscope,
  GraduationCap,
  Info,
  CheckCircle2,
  ChartColumn,
  Grid2X2,
} from "lucide-react";

import {
  TRAITS,
  GENOTYPES,
  getAlleles,
  normaliseGenotype,
  calculateCross,
} from "../lib/geneticsEngine";

const styles = {
  page: {
    width: "100%",
    color: "var(--text-primary, #173b32)",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
    marginBottom: "22px",
    flexWrap: "wrap",
  },
  backButton: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    border: "1px solid var(--border, #dce8e2)",
    background: "var(--surface, #fff)",
    padding: "9px 12px",
    borderRadius: "9px",
    color: "var(--text-secondary, #587267)",
    cursor: "pointer",
    fontSize: "12px",
  },
  title: {
    fontSize: "25px",
    fontWeight: 800,
    margin: "0 0 6px",
  },
  subtitle: {
    fontSize: "13px",
    color: "var(--text-secondary, #668075)",
    margin: 0,
    lineHeight: 1.6,
  },
  hero: {
    background: "linear-gradient(135deg, #e6f7ed, #edf7f8)",
    border: "1px solid #d5eae0",
    borderRadius: "15px",
    padding: "20px",
    marginBottom: "20px",
  },
  heroLabel: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    fontSize: "11px",
    fontWeight: 800,
    color: "#16845d",
    textTransform: "uppercase",
    letterSpacing: "0.8px",
    marginBottom: "10px",
  },
  heroText: {
    fontSize: "13px",
    lineHeight: 1.8,
    color: "#527066",
    margin: 0,
  },
  panel: {
    background: "var(--surface, #fff)",
    border: "1px solid var(--border, #e0eae4)",
    borderRadius: "14px",
    padding: "19px",
    marginBottom: "18px",
  },
  sectionTitle: {
    fontSize: "16px",
    fontWeight: 750,
    margin: "0 0 15px",
  },
  label: {
    display: "block",
    fontSize: "12px",
    fontWeight: 700,
    marginBottom: "7px",
    color: "var(--text-secondary, #587267)",
  },
  select: {
    width: "100%",
    padding: "11px",
    borderRadius: "9px",
    border: "1px solid var(--border, #dce8e2)",
    background: "var(--surface, #fff)",
    color: "var(--text-primary, #173b32)",
    fontSize: "13px",
    outline: "none",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 210px), 1fr))",
    gap: "14px",
  },
  parentBox: {
    padding: "15px",
    borderRadius: "11px",
    background: "var(--surface-secondary, #f3f8f5)",
    border: "1px solid var(--border, #e0eae4)",
  },
  parentName: {
    fontSize: "12px",
    fontWeight: 750,
    marginBottom: "12px",
  },
  alleleDisplay: {
    fontSize: "28px",
    fontWeight: 800,
    letterSpacing: "5px",
    color: "#16845d",
    margin: "12px 0",
  },
  button: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "8px",
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "9px",
    background: "#16845d",
    color: "#fff",
    fontSize: "13px",
    fontWeight: 750,
    cursor: "pointer",
  },
  secondaryButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    padding: "9px 12px",
    borderRadius: "8px",
    border: "1px solid var(--border, #dce8e2)",
    background: "var(--surface, #fff)",
    color: "var(--text-secondary, #587267)",
    fontSize: "12px",
    fontWeight: 650,
    cursor: "pointer",
  },
  punnettGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "7px",
    maxWidth: "390px",
    margin: "15px auto",
  },
  square: {
    minHeight: "68px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "9px",
    border: "1px solid var(--border, #dce8e2)",
    background: "var(--surface-secondary, #f3f8f5)",
    fontSize: "20px",
    fontWeight: 800,
    color: "#16845d",
  },
  squareLabel: {
    fontSize: "10px",
    color: "var(--text-secondary, #668075)",
    fontWeight: 600,
    marginBottom: "4px",
  },
  resultGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))",
    gap: "10px",
  },
  resultCard: {
    padding: "14px",
    background: "var(--surface-secondary, #f3f8f5)",
    border: "1px solid var(--border, #e0eae4)",
    borderRadius: "10px",
  },
  resultName: {
    fontSize: "12px",
    fontWeight: 700,
    marginBottom: "7px",
  },
  resultPercentage: {
    fontSize: "23px",
    fontWeight: 800,
    color: "#16845d",
  },
  resultCount: {
    fontSize: "11px",
    color: "var(--text-secondary, #668075)",
    marginTop: "4px",
  },
  progressTrack: {
    width: "100%",
    height: "8px",
    borderRadius: "20px",
    background: "#e7eee9",
    overflow: "hidden",
    marginTop: "10px",
  },
  progressFill: {
    height: "100%",
    borderRadius: "20px",
    background: "#16845d",
  },
  note: {
    display: "flex",
    gap: "9px",
    padding: "13px",
    borderRadius: "9px",
    background: "#edf7f2",
    color: "#426b58",
    fontSize: "12px",
    lineHeight: 1.7,
    marginTop: "14px",
  },
};

export default function GeneticsSimulator({ onBack }) {
  const [selectedTraitId, setSelectedTraitId] =
    useState("pea-height");

  const [parentOne, setParentOne] = useState("Aa");
  const [parentTwo, setParentTwo] = useState("Aa");
  const [hasRun, setHasRun] = useState(true);

  const selectedTrait = TRAITS.find(
    (trait) => trait.id === selectedTraitId
  );

  const cross = useMemo(() => {
    if (!hasRun) return null;

    return calculateCross(
      normaliseGenotype(parentOne, selectedTrait),
      normaliseGenotype(parentTwo, selectedTrait),
      selectedTrait
    );
  }, [parentOne, parentTwo, selectedTrait, hasRun]);

  const reset = () => {
    setSelectedTraitId("pea-height");
    setParentOne("Aa");
    setParentTwo("Aa");
    setHasRun(true);
  };

  const runSimulation = () => setHasRun(true);

  const getInterpretation = () => {
    if (!cross) return "";

    const dominantResult = cross.phenotypeResults.find(
      (result) => result.phenotype === selectedTrait.dominant
    );

    const recessiveResult = cross.phenotypeResults.find(
      (result) => result.phenotype === selectedTrait.recessive
    );

    return (
      `This cross predicts ${dominantResult?.percentage || 0}% dominant ` +
      `phenotype (${selectedTrait.dominant}) and ` +
      `${recessiveResult?.percentage || 0}% recessive phenotype ` +
      `(${selectedTrait.recessive}) among the possible offspring.`
    );
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        {onBack && (
          <button
            type="button"
            style={styles.backButton}
            onClick={onBack}
          >
            <ArrowLeft size={15} />
            Back to Science Hub
          </button>
        )}

        <div>
          <h1 style={styles.title}>Genetics Simulator</h1>
          <p style={styles.subtitle}>
            Explore inheritance patterns through interactive
            genetic crosses.
          </p>
        </div>
      </div>

      <section style={styles.hero}>
        <div style={styles.heroLabel}>
          <Dna size={16} />
          Mendelian Genetics Laboratory
        </div>

        <p style={styles.heroText}>
          Investigate how alleles are transmitted from parents
          to offspring. Select a model trait, choose the
          parental genotypes and calculate the possible
          inheritance outcomes using a Punnett square.
        </p>
      </section>

      <section style={styles.panel}>
        <h2 style={styles.sectionTitle}>
          1. Select an inheritance model
        </h2>

        <label style={styles.label}>Biological trait</label>

        <select
          style={styles.select}
          value={selectedTraitId}
          onChange={(event) => {
            setSelectedTraitId(event.target.value);
            setHasRun(true);
          }}
        >
          {TRAITS.map((trait) => (
            <option key={trait.id} value={trait.id}>
              {trait.name}
            </option>
          ))}
        </select>

        <p style={{ ...styles.subtitle, marginTop: "10px" }}>
          {selectedTrait.description}
        </p>

        <div style={styles.note}>
          <Info size={16} style={{ flexShrink: 0 }} />
          <div>
            <strong>Allele key:</strong>{" "}
            {selectedTrait.dominantAllele} ={" "}
            {selectedTrait.dominant} (dominant);{" "}
            {selectedTrait.recessiveAllele} ={" "}
            {selectedTrait.recessive} (recessive).
          </div>
        </div>
      </section>

      <section style={styles.panel}>
        <h2 style={styles.sectionTitle}>
          2. Configure parental genotypes
        </h2>

        <div style={styles.grid}>
          {[
            {
              name: "Parent 1",
              value: parentOne,
              setter: setParentOne,
            },
            {
              name: "Parent 2",
              value: parentTwo,
              setter: setParentTwo,
            },
          ].map((parent) => (
            <div key={parent.name} style={styles.parentBox}>
              <div style={styles.parentName}>
                {parent.name}
              </div>

              <label style={styles.label}>
                Select genotype
              </label>

              <select
                style={styles.select}
                value={parent.value}
                onChange={(event) => {
                  parent.setter(event.target.value);
                  setHasRun(false);
                }}
              >
                {GENOTYPES.map((genotype) => (
                  <option key={genotype} value={genotype}>
                    {normaliseGenotype(genotype, selectedTrait)}
                  </option>
                ))}
              </select>

              <div style={styles.alleleDisplay}>
                {normaliseGenotype(parent.value, selectedTrait)}
              </div>

              <div style={{ fontSize: "11px", color: "#668075" }}>
                {parent.value === "AA"
                  ? "Homozygous dominant"
                  : parent.value === "Aa"
                    ? "Heterozygous"
                    : "Homozygous recessive"}
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          style={{ ...styles.button, marginTop: "18px" }}
          onClick={runSimulation}
        >
          <Microscope size={17} />
          Run genetic simulation
        </button>
      </section>

      {cross && (
        <>
          <section style={styles.panel}>
            <h2 style={styles.sectionTitle}>
              <Grid2X2
                size={17}
                style={{ verticalAlign: "middle", marginRight: "7px" }}
              />
              3. Punnett square
            </h2>

            <p style={styles.subtitle}>
              Each cell represents one possible fertilisation
              outcome from the parental gametes.
            </p>

            <div style={styles.punnettGrid}>
              <div
                style={{
                  ...styles.square,
                  background: "transparent",
                  border: "none",
                }}
              >
                <span style={styles.squareLabel}>Gametes</span>
                ×
              </div>

              {getAlleles(
                normaliseGenotype(parentTwo, selectedTrait)
              ).map((allele, index) => (
                <div
                  key={`top-${index}`}
                  style={{
                    ...styles.square,
                    background: "#e8f5ed",
                  }}
                >
                  {allele}
                </div>
              ))}

              {getAlleles(
                normaliseGenotype(parentOne, selectedTrait)
              ).map((alleleOne, rowIndex) => (
                <React.Fragment key={`row-${rowIndex}`}>
                  <div
                    style={{
                      ...styles.square,
                      background: "#e8f5ed",
                    }}
                  >
                    {alleleOne}
                  </div>

                  {cross.offspring
                    .slice(rowIndex * 2, rowIndex * 2 + 2)
                    .map((child, columnIndex) => (
                      <div
                        key={`${rowIndex}-${columnIndex}`}
                        style={{
                          ...styles.square,
                          background: "#f0f8f3",
                          borderColor: "#b9deca",
                        }}
                      >
                        {child.genotype}
                      </div>
                    ))}
                </React.Fragment>
              ))}
            </div>

            <div style={styles.note}>
              <Info size={16} style={{ flexShrink: 0 }} />
              <span>
                The square displays four equally likely
                fertilisation combinations under this
                simplified Mendelian model.
              </span>
            </div>
          </section>

          <section style={styles.panel}>
            <h2 style={styles.sectionTitle}>
              <ChartColumn
                size={17}
                style={{ verticalAlign: "middle", marginRight: "7px" }}
              />
              4. Genotype distribution
            </h2>

            <div style={styles.resultGrid}>
              {cross.genotypeResults.map((result) => (
                <div key={result.genotype} style={styles.resultCard}>
                  <div style={styles.resultName}>
                    {result.genotype}
                  </div>

                  <div style={styles.resultPercentage}>
                    {result.percentage}%
                  </div>

                  <div style={styles.resultCount}>
                    {result.classification}
                  </div>

                  <div style={styles.progressTrack}>
                    <div
                      style={{
                        ...styles.progressFill,
                        width: `${result.percentage}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section style={styles.panel}>
            <h2 style={styles.sectionTitle}>
              5. Predicted phenotype distribution
            </h2>

            <div style={styles.resultGrid}>
              {cross.phenotypeResults.map((result) => (
                <div key={result.phenotype} style={styles.resultCard}>
                  <div style={styles.resultName}>
                    {result.phenotype}
                  </div>

                  <div style={styles.resultPercentage}>
                    {result.percentage}%
                  </div>

                  <div style={styles.resultCount}>
                    {result.count} out of 4 possible outcomes
                  </div>

                  <div style={styles.progressTrack}>
                    <div
                      style={{
                        ...styles.progressFill,
                        width: `${result.percentage}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.note}>
              <CheckCircle2 size={17} style={{ flexShrink: 0 }} />
              <span>{getInterpretation()}</span>
            </div>
          </section>
        </>
      )}

      {!hasRun && (
        <section style={styles.panel}>
          <p style={styles.subtitle}>
            Parental genotypes have changed. Run the simulation
            to calculate the updated inheritance outcomes.
          </p>
        </section>
      )}

      <section style={styles.panel}>
        <h2 style={styles.sectionTitle}>
          <GraduationCap
            size={18}
            style={{ verticalAlign: "middle", marginRight: "7px" }}
          />
          Scientific interpretation
        </h2>

        <p style={styles.heroText}>
          A genotype describes the allele combination carried
          by an organism. A phenotype describes the observable
          characteristic produced by the genotype and its
          biological context.
        </p>

        <div style={styles.note}>
          <Info size={16} style={{ flexShrink: 0 }} />
          <span>
            <strong>Important scientific limitation:</strong>{" "}
            This simulator demonstrates simplified single-gene
            Mendelian inheritance. Real biological traits may
            involve multiple genes, environmental influences,
            incomplete dominance, codominance and other
            inheritance mechanisms. Predicted probabilities
            describe possible outcomes, not guaranteed family
            results.
          </span>
        </div>

        <button
          type="button"
          style={{
            ...styles.secondaryButton,
            width: "100%",
            marginTop: "17px",
          }}
          onClick={reset}
        >
          <RefreshCw size={14} />
          Reset experiment
        </button>
      </section>
    </div>
  );
}