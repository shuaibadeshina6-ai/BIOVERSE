import React, { useMemo, useState } from "react";
import {
  Activity,
  Atom,
  BookOpen,
  Microscope,
  Dna,
  Globe,
  FlaskConical,
  Leaf,
  Search,
  ArrowRight,
  Clock,
  GraduationCap,
  Sparkles,
  LockKeyhole,
  ChevronRight,
  X,
} from "lucide-react";

import {
  scienceHubModules,
  scienceHubCategories,
} from "../data/scienceHubModules";

const iconMap = {
  Dna,
  Globe,
  Leaf,
  BookOpen,
  Activity,
  FlaskConical,
  Microscope,
  Atom,
};

const getIcon = (iconName) => iconMap[iconName] || Atom;

export default function InteractiveScienceHub({ onOpenModule }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedModule, setSelectedModule] = useState(null);

  const filteredModules = useMemo(() => {
    return scienceHubModules.filter((module) => {
      const query = searchQuery.toLowerCase();

      const matchesSearch =
        module.name.toLowerCase().includes(query) ||
        module.description.toLowerCase().includes(query) ||
        module.features.some((feature) =>
          feature.toLowerCase().includes(query)
        );

      const matchesCategory =
        activeCategory === "All" ||
        module.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const availableCount = scienceHubModules.filter(
    (module) => module.status === "Available"
  ).length;

  const openModule = (module) => {
    if (module.status !== "Available") return;

    if (onOpenModule) {
      onOpenModule(module);
    }
  };

  const styles = {
    page: {
      width: "100%",
      color: "var(--text-primary, #173b32)",
    },
    hero: {
      padding: "28px",
      borderRadius: "18px",
      background:
        "linear-gradient(135deg, #e8f7ef 0%, #eff8fa 100%)",
      border: "1px solid #d6ebe0",
      marginBottom: "24px",
    },
    eyebrow: {
      display: "inline-flex",
      alignItems: "center",
      gap: "7px",
      fontSize: "12px",
      fontWeight: 700,
      color: "#16845d",
      textTransform: "uppercase",
      letterSpacing: "1px",
      marginBottom: "12px",
    },
    title: {
      fontSize: "clamp(25px, 4vw, 36px)",
      fontWeight: 800,
      lineHeight: 1.2,
      margin: "0 0 12px",
      color: "#123d31",
    },
    description: {
      fontSize: "14px",
      lineHeight: 1.7,
      color: "#527066",
      maxWidth: "680px",
      margin: 0,
    },
    stats: {
      display: "flex",
      flexWrap: "wrap",
      gap: "12px",
      marginTop: "22px",
    },
    stat: {
      background: "rgba(255,255,255,0.8)",
      border: "1px solid #d9ebe1",
      borderRadius: "12px",
      padding: "12px 16px",
      minWidth: "115px",
    },
    statNumber: {
      fontSize: "22px",
      fontWeight: 800,
      color: "#167653",
    },
    statLabel: {
      fontSize: "11px",
      color: "#648176",
      marginTop: "3px",
    },
    toolbar: {
      display: "flex",
      flexWrap: "wrap",
      gap: "12px",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "18px",
    },
    search: {
      display: "flex",
      alignItems: "center",
      gap: "9px",
      background: "var(--surface, #fff)",
      border: "1px solid var(--border, #dce8e2)",
      borderRadius: "11px",
      padding: "11px 13px",
      flex: "1 1 220px",
      minWidth: 0,
    },
    input: {
      border: "none",
      outline: "none",
      background: "transparent",
      width: "100%",
      color: "inherit",
      fontSize: "13px",
    },
    filters: {
      display: "flex",
      flexWrap: "wrap",
      gap: "7px",
      marginBottom: "22px",
    },
    filter: {
      border: "1px solid var(--border, #dce8e2)",
      background: "var(--surface, #fff)",
      color: "var(--text-secondary, #587267)",
      borderRadius: "30px",
      padding: "8px 13px",
      fontSize: "12px",
      fontWeight: 600,
      cursor: "pointer",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
      gap: "16px",
    },
    card: {
      background: "var(--surface, #fff)",
      border: "1px solid var(--border, #e0eae4)",
      borderRadius: "15px",
      padding: "19px",
      display: "flex",
      flexDirection: "column",
      minWidth: 0,
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
    },
    iconBox: {
      width: "46px",
      height: "46px",
      borderRadius: "12px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: "15px",
    },
    moduleTitle: {
      fontSize: "16px",
      fontWeight: 750,
      margin: "0 0 8px",
      color: "var(--text-primary, #173b32)",
    },
    moduleDescription: {
      fontSize: "12px",
      lineHeight: 1.7,
      color: "var(--text-secondary, #668075)",
      margin: "0 0 15px",
      flex: 1,
    },
    badge: {
      display: "inline-flex",
      alignItems: "center",
      gap: "5px",
      borderRadius: "20px",
      padding: "5px 9px",
      fontSize: "10px",
      fontWeight: 700,
      width: "fit-content",
      marginBottom: "13px",
    },
    features: {
      display: "flex",
      flexWrap: "wrap",
      gap: "6px",
      marginBottom: "17px",
    },
    feature: {
      background: "var(--surface-secondary, #f1f7f3)",
      color: "var(--text-secondary, #557267)",
      borderRadius: "6px",
      padding: "5px 7px",
      fontSize: "10px",
    },
    button: {
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "8px",
      padding: "11px 12px",
      border: "none",
      borderRadius: "9px",
      background: "#16845d",
      color: "#fff",
      fontWeight: 700,
      fontSize: "12px",
      cursor: "pointer",
    },
    disabledButton: {
      background: "var(--surface-secondary, #edf2ef)",
      color: "var(--text-secondary, #81958c)",
      cursor: "not-allowed",
    },
    empty: {
      textAlign: "center",
      padding: "45px 20px",
      background: "var(--surface, #fff)",
      border: "1px dashed var(--border, #dce8e2)",
      borderRadius: "14px",
    },
    sectionTitle: {
      fontSize: "18px",
      fontWeight: 750,
      margin: "0 0 15px",
      color: "var(--text-primary, #173b32)",
    },
    modalOverlay: {
      position: "fixed",
      inset: 0,
      zIndex: 1000,
      background: "rgba(8, 24, 19, 0.65)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "16px",
    },
    modal: {
      width: "100%",
      maxWidth: "520px",
      maxHeight: "85vh",
      overflowY: "auto",
      background: "var(--surface, #fff)",
      borderRadius: "17px",
      padding: "24px",
      boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
    },
    modalHeading: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "12px",
      marginBottom: "15px",
    },
    close: {
      border: "none",
      background: "var(--surface-secondary, #edf4ef)",
      borderRadius: "8px",
      padding: "7px",
      cursor: "pointer",
      display: "flex",
    },
    listItem: {
      display: "flex",
      alignItems: "flex-start",
      gap: "9px",
      fontSize: "13px",
      lineHeight: 1.6,
      marginBottom: "10px",
      color: "var(--text-secondary, #587267)",
    },
  };

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div style={styles.eyebrow}>
          <Sparkles size={15} />
          BIOVERSE Interactive Learning
        </div>

        <h1 style={styles.title}>
          Interactive Science Hub
        </h1>

        <p style={styles.description}>
          Explore life sciences beyond textbooks. Investigate biological
          systems, experiment with scientific models, analyse real-world
          cases and develop practical scientific understanding through
          interactive learning experiences.
        </p>

        <div style={styles.stats}>
          <div style={styles.stat}>
            <div style={styles.statNumber}>
              {scienceHubModules.length}
            </div>
            <div style={styles.statLabel}>Learning experiences</div>
          </div>

          <div style={styles.stat}>
            <div style={styles.statNumber}>
              {availableCount}
            </div>
            <div style={styles.statLabel}>Currently available</div>
          </div>

          <div style={styles.stat}>
            <div style={styles.statNumber}>
              {scienceHubCategories.length}
            </div>
            <div style={styles.statLabel}>Learning categories</div>
          </div>
        </div>
      </section>

      <div style={styles.toolbar}>
        <h2 style={styles.sectionTitle}>
          Explore the experiences
        </h2>

        <div style={styles.search}>
          <Search size={17} color="#7b9589" />

          <input
            style={styles.input}
            type="text"
            placeholder="Search science experiences..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />

          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              style={{ border: "none", background: "transparent", cursor: "pointer" }}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      <div style={styles.filters}>
        {["All", ...scienceHubCategories].map((category) => {
          const active = activeCategory === category;

          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              style={{
                ...styles.filter,
                background: active ? "#16845d" : "var(--surface, #fff)",
                color: active ? "#fff" : "var(--text-secondary, #587267)",
                borderColor: active ? "#16845d" : "var(--border, #dce8e2)",
              }}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div style={styles.grid}>
        {filteredModules.map((module) => {
          const Icon = getIcon(module.icon);
          const isAvailable = module.status === "Available";

          return (
            <article
              key={module.id}
              style={styles.card}
              onMouseEnter={(event) => {
                event.currentTarget.style.transform = "translateY(-3px)";
                event.currentTarget.style.boxShadow =
                  "0 10px 28px rgba(24, 75, 54, 0.09)";
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.transform = "translateY(0)";
                event.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  ...styles.iconBox,
                  background: `${module.color}16`,
                  color: module.color,
                }}
              >
                <Icon size={24} />
              </div>

              <span
                style={{
                  ...styles.badge,
                  background: isAvailable ? "#e5f6ec" : "#f0f2f1",
                  color: isAvailable ? "#16845d" : "#75847c",
                }}
              >
                {isAvailable ? (
                  <Sparkles size={12} />
                ) : (
                  <Clock size={12} />
                )}
                {module.status}
              </span>

              <h3 style={styles.moduleTitle}>
                {module.name}
              </h3>

              <p style={styles.moduleDescription}>
                {module.description}
              </p>

              <div style={styles.features}>
                {module.features.slice(0, 3).map((feature, index) => (
                  <span key={index} style={styles.feature}>
                    {feature}
                  </span>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  color: "var(--text-secondary, #668075)",
                  fontSize: "11px",
                  marginBottom: "14px",
                }}
              >
                <GraduationCap size={14} />
                {module.level}
              </div>

              <button
                type="button"
                style={{
                  ...styles.button,
                  ...(isAvailable ? {} : styles.disabledButton),
                }}
                disabled={!isAvailable}
                onClick={() => openModule(module)}
              >
                {isAvailable ? (
                  <>
                    Explore experience
                    <ArrowRight size={15} />
                  </>
                ) : (
                  <>
                    Coming soon
                    <LockKeyhole size={14} />
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSelectedModule(module)}
                style={{
                  marginTop: "10px",
                  padding: "8px",
                  width: "100%",
                  border: "none",
                  background: "transparent",
                  color: "#16845d",
                  fontSize: "11px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                View learning objectives
                <ChevronRight
                  size={13}
                  style={{ verticalAlign: "middle", marginLeft: "3px" }}
                />
              </button>
            </article>
          );
        })}
      </div>

      {filteredModules.length === 0 && (
        <div style={styles.empty}>
          <Search
            size={30}
            color="#8ba398"
            style={{ marginBottom: "12px" }}
          />

          <h3 style={{ margin: "0 0 7px" }}>
            No experiences found
          </h3>

          <p style={{ fontSize: "13px", color: "#789087" }}>
            Try another search term or select a different category.
          </p>

          <button
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("All");
            }}
            style={{
              border: "none",
              background: "#16845d",
              color: "#fff",
              borderRadius: "8px",
              padding: "9px 14px",
              cursor: "pointer",
            }}
          >
            Reset filters
          </button>
        </div>
      )}

      {selectedModule && (
        <div
          style={styles.modalOverlay}
          onClick={() => setSelectedModule(null)}
        >
          <div
            style={styles.modal}
            onClick={(event) => event.stopPropagation()}
          >
            <div style={styles.modalHeading}>
              <div>
                <span style={styles.eyebrow}>
                  Learning objectives
                </span>

                <h2 style={{ margin: 0, fontSize: "21px" }}>
                  {selectedModule.name}
                </h2>
              </div>

              <button
                style={styles.close}
                onClick={() => setSelectedModule(null)}
                aria-label="Close objectives"
              >
                <X size={18} />
              </button>
            </div>

            <p
              style={{
                fontSize: "13px",
                lineHeight: 1.7,
                color: "var(--text-secondary, #668075)",
              }}
            >
              {selectedModule.description}
            </p>

            <h3 style={{ fontSize: "14px", marginTop: "22px" }}>
              What you will learn
            </h3>

            {selectedModule.learningObjectives.map((objective, index) => (
              <div key={index} style={styles.listItem}>
                <ChevronRight
                  size={15}
                  color="#16845d"
                  style={{ flexShrink: 0, marginTop: "2px" }}
                />
                {objective}
              </div>
            ))}

            <h3 style={{ fontSize: "14px", marginTop: "22px" }}>
              Experience features
            </h3>

            {selectedModule.features.map((feature, index) => (
              <div key={index} style={styles.listItem}>
                <Activity
                  size={14}
                  color="#16845d"
                  style={{ flexShrink: 0, marginTop: "3px" }}
                />
                {feature}
              </div>
            ))}

            <button
              type="button"
              disabled={selectedModule.status !== "Available"}
              onClick={() => {
                const module = selectedModule;
                setSelectedModule(null);
                openModule(module);
              }}
              style={{
                ...styles.button,
                marginTop: "20px",
                ...(selectedModule.status !== "Available"
                  ? styles.disabledButton
                  : {}),
              }}
            >
              {selectedModule.status === "Available"
                ? "Launch experience"
                : "Coming soon"}
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}