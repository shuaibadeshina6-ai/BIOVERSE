import React, { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  History,
  ListChecks,
  Play,
  RefreshCw,
  Search,
  Send,
  Target,
  Timer,
  Trophy,
  XCircle,
  ChevronRight,
} from "lucide-react";

import {
  ASSESSMENT_LEVELS,
  ASSESSMENT_TYPES,
  ASSESSMENT_DISCIPLINES,
  ASSESSMENT_CATEGORIES,
  getAssessmentQuestions,
  getAssessmentStatistics,
} from "../data/assessmentCatalogue.js";

import {
  startAssessment,
  getActiveAssessment,
  saveAssessmentAnswer,
  getAssessmentTimeRemaining,
  getAssessmentProgress,
  submitAssessment,
  getAssessmentHistory,
  getAssessmentResult,
  abandonAssessment,
} from "../data/assessmentEngine.js";

const styles = {
  page: {
    width: "100%",
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "20px",
    color: "#173b35",
    boxSizing: "border-box",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    flexWrap: "wrap",
    marginBottom: "24px",
  },
  title: {
    fontSize: "27px",
    fontWeight: 800,
    margin: "0 0 7px",
    color: "#123b32",
  },
  subtitle: {
    fontSize: "14px",
    color: "#71847e",
    margin: 0,
    lineHeight: 1.6,
  },
  button: {
    border: "none",
    borderRadius: "11px",
    padding: "12px 17px",
    background: "#087f68",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontSize: "13px",
  },
  secondaryButton: {
    border: "1px solid #dce9e4",
    borderRadius: "11px",
    padding: "11px 15px",
    background: "#fff",
    color: "#28574d",
    fontWeight: 700,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontSize: "13px",
  },
  card: {
    background: "#fff",
    border: "1px solid #e3eee9",
    borderRadius: "16px",
    padding: "19px",
    boxShadow: "0 4px 16px rgba(18,59,50,0.035)",
    minWidth: 0,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: "15px",
    marginBottom: "22px",
  },
  label: {
    display: "block",
    fontSize: "12px",
    fontWeight: 700,
    color: "#58736a",
    marginBottom: "7px",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    border: "1px solid #dce9e4",
    background: "#fbfdfc",
    borderRadius: "10px",
    padding: "12px",
    fontSize: "13px",
    color: "#173b35",
    outlineColor: "#087f68",
  },
  statNumber: {
    fontSize: "27px",
    fontWeight: 800,
    margin: "9px 0 3px",
    color: "#123b32",
  },
  muted: {
    color: "#7b8e87",
    fontSize: "12px",
  },
  badge: {
    display: "inline-block",
    background: "#e8f6f1",
    color: "#087f68",
    padding: "5px 9px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: 700,
  },
  questionButton: {
    width: "39px",
    height: "39px",
    borderRadius: "9px",
    border: "1px solid #dce9e4",
    background: "#fff",
    color: "#527066",
    fontWeight: 700,
    cursor: "pointer",
  },
  option: {
    width: "100%",
    padding: "14px",
    borderRadius: "11px",
    border: "1px solid #dce9e4",
    background: "#fff",
    color: "#34574e",
    textAlign: "left",
    cursor: "pointer",
    fontSize: "14px",
    marginBottom: "10px",
    lineHeight: 1.5,
  },
};

function StatCard({ icon: Icon, title, value, note }) {
  return (
    <div style={styles.card}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={styles.muted}>{title}</span>
        <Icon size={20} color="#087f68" />
      </div>
      <div style={styles.statNumber}>{value}</div>
      <div style={styles.muted}>{note}</div>
    </div>
  );
}

function SectionHeading({ title, description }) {
  return (
    <div style={{ marginBottom: "17px" }}>
      <h2
        style={{
          fontSize: "19px",
          fontWeight: 800,
          margin: "0 0 6px",
          color: "#173b35",
        }}
      >
        {title}
      </h2>
      {description && (
        <p style={styles.subtitle}>{description}</p>
      )}
    </div>
  );
}

function formatTime(seconds) {
  const safe = Math.max(0, seconds);
  const minutes = Math.floor(safe / 60);
  const remaining = safe % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remaining
  ).padStart(2, "0")}`;
}

function getDifficultyColor(difficulty) {
  if (difficulty === "Easy") return "#16845f";
  if (difficulty === "Medium") return "#b17a17";
  if (difficulty === "Hard") return "#bd4d4d";
  return "#087f68";
}

function AssessmentCentre() {
  const [activeTab, setActiveTab] = useState("overview");

  const [filters, setFilters] = useState({
    discipline: "",
    level: "",
    type: "",
    difficulty: "",
    category: "",
    search: "",
  });

  const [duration, setDuration] = useState(30);
  const [questionLimit, setQuestionLimit] = useState(10);

  const [session, setSession] = useState(() =>
    getActiveAssessment()
  );

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(() =>
    getAssessmentTimeRemaining()
  );

  const [progress, setProgress] = useState(() =>
    getAssessmentProgress()
  );

  const [result, setResult] = useState(null);
  const [selectedResult, setSelectedResult] = useState(null);

  const [history, setHistory] = useState(() =>
    getAssessmentHistory()
  );

  const [message, setMessage] = useState("");
  const [showSubmitConfirm, setShowSubmitConfirm] =
    useState(false);

  const [showExplanation, setShowExplanation] =
    useState(false);

  const statistics = getAssessmentStatistics();

  const filteredQuestions = useMemo(
    () => getAssessmentQuestions(filters),
    [filters]
  );

  const availableQuestions = useMemo(() => {
    return filteredQuestions.slice(0, Number(questionLimit));
  }, [filteredQuestions, questionLimit]);

  useEffect(() => {
    if (!session || session.status !== "in_progress") return;

    const update = () => {
      const latest = getActiveAssessment();

      if (!latest) {
        setSession(null);
        return;
      }

      setSession(latest);
      setTimeRemaining(getAssessmentTimeRemaining());
      setProgress(getAssessmentProgress());
    };

    update();

    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, [session?.id]);

  useEffect(() => {
    if (
      session &&
      session.status === "in_progress" &&
      timeRemaining <= 0
    ) {
      const response = submitAssessment();

      if (response.success) {
        setResult(response.result);
        setSession(null);
        setHistory(getAssessmentHistory());
        setActiveTab("result");
        setMessage(
          "Your time has expired. Your answers were submitted."
        );
      }
    }
  }, [timeRemaining, session]);

  const updateFilter = (name, value) => {
    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      discipline: "",
      level: "",
      type: "",
      difficulty: "",
      category: "",
      search: "",
    });
  };

  const beginAssessment = () => {
    if (!availableQuestions.length) {
      setMessage(
        "No questions are available for your selected filters."
      );
      return;
    }

    const response = startAssessment({
      title: filters.discipline
        ? `${filters.discipline} Assessment`
        : "BIOVERSE General Assessment",
      discipline: filters.discipline,
      level: filters.level,
      type: filters.type || "practice",
      topic: "",
      durationMinutes: duration,
      questions: availableQuestions,
      passingPercentage: 50,
    });

    if (!response.success) {
      setMessage(response.message);
      return;
    }

    setSession(response.session);
    setCurrentQuestion(0);
    setTimeRemaining(getAssessmentTimeRemaining());
    setProgress(getAssessmentProgress());
    setResult(null);
    setShowExplanation(false);
    setMessage("");
    setActiveTab("exam");
  };

  const handleAnswer = (questionId, answer) => {
    const response = saveAssessmentAnswer(questionId, answer);

    if (!response.success) {
      setMessage(response.message);
      return;
    }

    setSession(response.session);
    setProgress(getAssessmentProgress());
  };

  const moveQuestion = (direction) => {
    if (!session) return;

    const next = currentQuestion + direction;

    if (next >= 0 && next < session.questions.length) {
      setCurrentQuestion(next);
      setShowExplanation(false);
    }
  };

  const submitNow = () => {
    const response = submitAssessment();

    if (!response.success) {
      setMessage(response.message);
      return;
    }

    setResult(response.result);
    setSession(null);
    setHistory(getAssessmentHistory());
    setShowSubmitConfirm(false);
    setActiveTab("result");
    setMessage("");
  };

  const resumeAssessment = () => {
    const latest = getActiveAssessment();

    if (!latest || latest.status !== "in_progress") {
      setMessage("No active assessment was found.");
      return;
    }

    setSession(latest);
    setTimeRemaining(getAssessmentTimeRemaining());
    setProgress(getAssessmentProgress());
    setCurrentQuestion(0);
    setActiveTab("exam");
  };

  const cancelAssessment = () => {
    const response = abandonAssessment();

    if (response.success) {
      setSession(null);
      setMessage("Assessment session abandoned.");
      setActiveTab("overview");
    } else {
      setMessage(response.message);
    }
  };

  const openHistoryResult = (id) => {
    const found = getAssessmentResult(id);

    if (found) {
      setSelectedResult(found);
      setActiveTab("history-result");
    }
  };

  const refreshHistory = () => {
    setHistory(getAssessmentHistory());
  };

  const question = session?.questions?.[currentQuestion];

  const currentAnswer = question
    ? session?.answers?.[question.id] ?? ""
    : "";

  const totalQuestions = session?.questions?.length || 0;

  const answeredCount = session
    ? Object.values(session.answers || {}).filter(
        (answer) =>
          answer !== "" &&
          answer !== null &&
          answer !== undefined
      ).length
    : 0;

  const isAnswered = (questionId) => {
    const answer = session?.answers?.[questionId];

    return (
      answer !== undefined &&
      answer !== null &&
      answer !== ""
    );
  };

  const renderOption = (option, index) => {
    const selected = currentAnswer === option;

    return (
      <button
        key={`${question.id}-option-${index}`}
        type="button"
        onClick={() => handleAnswer(question.id, option)}
        style={{
          ...styles.option,
          borderColor: selected ? "#087f68" : "#dce9e4",
          background: selected ? "#eaf7f2" : "#fff",
          color: selected ? "#087f68" : "#34574e",
          fontWeight: selected ? 700 : 500,
        }}
      >
        <span
          style={{
            display: "inline-flex",
            width: "27px",
            height: "27px",
            borderRadius: "50%",
            alignItems: "center",
            justifyContent: "center",
            background: selected ? "#087f68" : "#edf4f1",
            color: selected ? "#fff" : "#55756a",
            marginRight: "10px",
            fontSize: "12px",
            fontWeight: 800,
          }}
        >
          {String.fromCharCode(65 + index)}
        </span>
        {option}
      </button>
    );
  };

  const renderQuestionAnswer = () => {
    if (!question) return null;

    if (question.type === "mcq") {
      return (
        <div>
          {(question.options || []).map(renderOption)}
        </div>
      );
    }

    if (question.type === "true_false") {
      return (
        <div style={{ display: "grid", gap: "12px" }}>
          {[
            { label: "True", value: true },
            { label: "False", value: false },
          ].map((option) => {
            const selected =
              String(currentAnswer) === String(option.value);

            return (
              <button
                key={option.label}
                type="button"
                onClick={() =>
                  handleAnswer(question.id, option.value)
                }
                style={{
                  ...styles.option,
                  borderColor: selected ? "#087f68" : "#dce9e4",
                  background: selected ? "#eaf7f2" : "#fff",
                  fontWeight: selected ? 700 : 500,
                }}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      );
    }

    if (question.type === "fill_blank") {
      return (
        <input
          style={styles.input}
          value={currentAnswer}
          onChange={(event) =>
            handleAnswer(question.id, event.target.value)
          }
          placeholder="Enter your answer..."
        />
      );
    }

    return (
      <textarea
        style={{
          ...styles.input,
          minHeight: "170px",
          resize: "vertical",
          lineHeight: 1.7,
        }}
        value={currentAnswer}
        onChange={(event) =>
          handleAnswer(question.id, event.target.value)
        }
        placeholder="Write your answer here..."
      />
    );
  };
  const renderOverview = () => (
    <>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>
            Assessment & Examination Centre
          </h1>
          <p style={styles.subtitle}>
            Test your understanding, measure your progress and strengthen
            your scientific knowledge.
          </p>
        </div>

        <div style={styles.badge}>
          BIOVERSE ACADEMIC SYSTEM
        </div>
      </div>

      {message && (
        <div
          style={{
            ...styles.card,
            marginBottom: "18px",
            background: "#fff8e8",
            color: "#8b671d",
          }}
        >
          {message}
        </div>
      )}

      <div style={styles.grid}>
        <StatCard
          icon={ListChecks}
          title="Question Bank"
          value={statistics.totalQuestions}
          note="Available starter questions"
        />

        <StatCard
          icon={Activity}
          title="Disciplines"
          value={statistics.totalDisciplines}
          note="Represented in the question bank"
        />

        <StatCard
          icon={Target}
          title="Objective Questions"
          value={statistics.objectiveQuestions}
          note="Supported automatic marking"
        />

        <StatCard
          icon={FileText}
          title="Written & Practical"
          value={statistics.writtenQuestions}
          note="Requires manual assessment"
        />
      </div>

      {session?.status === "in_progress" && (
        <div
          style={{
            ...styles.card,
            marginBottom: "20px",
            border: "1px solid #a9d9c8",
            background: "#f0faf6",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "15px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <h3 style={{ margin: "0 0 6px" }}>
                You have an assessment in progress
              </h3>

              <p style={styles.subtitle}>
                {session.title} · {answeredCount} of {totalQuestions} answered
              </p>
            </div>

            <button
              style={styles.button}
              onClick={resumeAssessment}
            >
              Resume Assessment <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      <div style={{ ...styles.card, marginBottom: "20px" }}>
        <SectionHeading
          title="Create an Assessment"
          description="Choose your academic discipline and assessment preferences."
        />

        <div style={styles.grid}>
          <div>
            <label style={styles.label}>Discipline</label>
            <select
              style={styles.input}
              value={filters.discipline}
              onChange={(e) =>
                updateFilter("discipline", e.target.value)
              }
            >
              <option value="">All disciplines</option>

              {ASSESSMENT_DISCIPLINES.map((discipline) => (
                <option key={discipline} value={discipline}>
                  {discipline}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={styles.label}>Academic Level</label>
            <select
              style={styles.input}
              value={filters.level}
              onChange={(e) =>
                updateFilter("level", e.target.value)
              }
            >
              <option value="">All levels</option>

              {ASSESSMENT_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={styles.label}>Assessment Type</label>
            <select
              style={styles.input}
              value={filters.type}
              onChange={(e) =>
                updateFilter("type", e.target.value)
              }
            >
              <option value="">All types</option>

              {ASSESSMENT_TYPES.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={styles.label}>Difficulty</label>
            <select
              style={styles.input}
              value={filters.difficulty}
              onChange={(e) =>
                updateFilter("difficulty", e.target.value)
              }
            >
              <option value="">All difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div>
            <label style={styles.label}>Category</label>
            <select
              style={styles.input}
              value={filters.category}
              onChange={(e) =>
                updateFilter("category", e.target.value)
              }
            >
              <option value="">All categories</option>

              {ASSESSMENT_CATEGORIES.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={styles.label}>Search Questions</label>

            <div style={{ position: "relative" }}>
              <Search
                size={16}
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "13px",
                  color: "#81968d",
                }}
              />

              <input
                style={{
                  ...styles.input,
                  paddingLeft: "36px",
                }}
                placeholder="Search topics..."
                value={filters.search}
                onChange={(e) =>
                  updateFilter("search", e.target.value)
                }
              />
            </div>
          </div>

          <div>
            <label style={styles.label}>Number of Questions</label>

            <select
              style={styles.input}
              value={questionLimit}
              onChange={(e) =>
                setQuestionLimit(Number(e.target.value))
              }
            >
              {[5, 10, 15, 20, 30, 50, 100, 200].map((number) => (
                <option key={number} value={number}>
                  {number} questions
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={styles.label}>Duration</label>

            <select
              style={styles.input}
              value={duration}
              onChange={(e) =>
                setDuration(Number(e.target.value))
              }
            >
              {[5, 10, 15, 20, 30, 45, 60, 90, 120, 180].map(
                (minutes) => (
                  <option key={minutes} value={minutes}>
                    {minutes} minutes
                  </option>
                )
              )}
            </select>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
            borderTop: "1px solid #edf2ef",
            paddingTop: "17px",
          }}
        >
          <div>
            <strong>{filteredQuestions.length}</strong>{" "}
            <span style={styles.muted}>
              matching questions available
            </span>
          </div>

          <div
            style={{
              display: "flex",
              gap: "9px",
              flexWrap: "wrap",
            }}
          >
            <button
              style={styles.secondaryButton}
              onClick={clearFilters}
            >
              <RefreshCw size={15} /> Reset Filters
            </button>

            <button
              style={styles.button}
              onClick={beginAssessment}
              disabled={!filteredQuestions.length}
            >
              <Play size={16} /> Start Assessment
            </button>
          </div>
        </div>
      </div>

      <div style={styles.card}>
        <SectionHeading
          title="Assessment Guidelines"
          description="Understand how the examination system works."
        />

        <div style={styles.grid}>
          {[
            {
              title: "Objective Questions",
              text: "Multiple choice, true/false and supported fill-in-the-blank questions are automatically marked.",
            },
            {
              title: "Written Questions",
              text: "Short answers, essays and practical responses require manual marking.",
            },
            {
              title: "Timed Sessions",
              text: "Your assessment has a countdown timer and your answers are saved in your browser.",
            },
            {
              title: "Results & Review",
              text: "Review your score, explanations, correct answers and assessment history after submission.",
            },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                background: "#f7faf8",
                padding: "15px",
                borderRadius: "12px",
              }}
            >
              <h4 style={{ margin: "0 0 7px", fontSize: "14px" }}>
                {item.title}
              </h4>

              <p style={{ ...styles.subtitle, fontSize: "12px" }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );

  const renderExam = () => {
    if (!session || !question) return null;

    const answered = isAnswered(question.id);

    return (
      <div>
        <div style={styles.header}>
          <div>
            <button
              style={styles.secondaryButton}
              onClick={() => setActiveTab("overview")}
            >
              <ArrowLeft size={15} /> Dashboard
            </button>

            <h1
              style={{
                ...styles.title,
                marginTop: "15px",
              }}
            >
              {session.title}
            </h1>

            <p style={styles.subtitle}>
              {session.discipline || "General Science"} ·{" "}
              {session.level || "All Levels"}
            </p>
          </div>

          <div
            style={{
              ...styles.card,
              padding: "13px 18px",
              minWidth: "115px",
              textAlign: "center",
              borderColor:
                timeRemaining < 60 ? "#e5aaaa" : "#dce9e4",
            }}
          >
            <Timer
              size={19}
              color={timeRemaining < 60 ? "#c23d3d" : "#087f68"}
            />

            <div
              style={{
                fontSize: "23px",
                fontWeight: 800,
                marginTop: "5px",
                color:
                  timeRemaining < 60 ? "#c23d3d" : "#173b35",
              }}
            >
              {formatTime(timeRemaining)}
            </div>

            <span style={styles.muted}>Time remaining</span>
          </div>
        </div>

        <div style={styles.card}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "12px",
              flexWrap: "wrap",
              marginBottom: "12px",
            }}
          >
            <strong>Assessment Progress</strong>

            <span style={styles.muted}>
              {answeredCount}/{totalQuestions} answered
            </span>
          </div>

          <div
            style={{
              height: "9px",
              borderRadius: "20px",
              background: "#e9f1ed",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress.percentage}%`,
                height: "100%",
                background: "#087f68",
                transition: "width .2s",
              }}
            />
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "minmax(0, 1fr) minmax(220px, 280px)",
            gap: "18px",
            marginTop: "18px",
            alignItems: "start",
          }}
        >
          <div style={styles.card}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "10px",
                flexWrap: "wrap",
                marginBottom: "17px",
              }}
            >
              <span style={styles.badge}>
                Question {currentQuestion + 1} of {totalQuestions}
              </span>

              <span
                style={{
                  ...styles.badge,
                  background: "#fff4e4",
                  color: getDifficultyColor(question.difficulty),
                }}
              >
                {question.difficulty || "Standard"} ·{" "}
                {question.marks || 1} marks
              </span>
            </div>

            <p style={{ ...styles.muted, marginBottom: "8px" }}>
              {question.discipline} / {question.topic}
            </p>

            <h2
              style={{
                fontSize: "19px",
                lineHeight: 1.7,
                margin: "0 0 24px",
                color: "#173b35",
              }}
            >
              {question.question}
            </h2>

            {renderQuestionAnswer()}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "10px",
                marginTop: "25px",
                flexWrap: "wrap",
              }}
            >
              <button
                style={styles.secondaryButton}
                onClick={() => moveQuestion(-1)}
                disabled={currentQuestion === 0}
              >
                <ArrowLeft size={15} /> Previous
              </button>

              {currentQuestion < totalQuestions - 1 ? (
                <button
                  style={styles.button}
                  onClick={() => moveQuestion(1)}
                >
                  Next Question <ArrowRight size={15} />
                </button>
              ) : (
                <button
                  style={styles.button}
                  onClick={() => setShowSubmitConfirm(true)}
                >
                  <Send size={15} /> Submit Assessment
                </button>
              )}
            </div>

            {showSubmitConfirm && (
              <div
                style={{
                  marginTop: "20px",
                  padding: "17px",
                  background: "#fff8e9",
                  border: "1px solid #f0dfb6",
                  borderRadius: "12px",
                }}
              >
                <h3 style={{ margin: "0 0 8px" }}>
                  Submit your assessment?
                </h3>

                <p style={styles.subtitle}>
                  You have answered {answeredCount} of {totalQuestions}{" "}
                  questions. Unanswered questions will receive no marks.
                  Written answers may require manual marking.
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: "9px",
                    marginTop: "15px",
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    style={styles.button}
                    onClick={submitNow}
                  >
                    Confirm Submission
                  </button>

                  <button
                    style={styles.secondaryButton}
                    onClick={() => setShowSubmitConfirm(false)}
                  >
                    Continue Assessment
                  </button>
                </div>
              </div>
            )}
          </div>

          <div style={styles.card}>
            <h3 style={{ margin: "0 0 7px", fontSize: "16px" }}>
              Question Navigator
            </h3>

            <p style={styles.muted}>
              Green indicates answered questions.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "8px",
                marginTop: "17px",
              }}
            >
              {session.questions.map((item, index) => {
                const answeredItem = isAnswered(item.id);
                const active = currentQuestion === index;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentQuestion(index);
                      setShowExplanation(false);
                    }}
                    style={{
                      ...styles.questionButton,
                      background: answeredItem
                        ? "#087f68"
                        : active
                          ? "#e7f4ef"
                          : "#fff",
                      color: answeredItem ? "#fff" : "#527066",
                      border: active
                        ? "2px solid #087f68"
                        : "1px solid #dce9e4",
                    }}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>

            <div style={{ marginTop: "20px" }}>
              <div style={styles.muted}>
                Answered: <strong>{answeredCount}</strong>
              </div>

              <div style={{ ...styles.muted, marginTop: "7px" }}>
                Unanswered:{" "}
                <strong>{totalQuestions - answeredCount}</strong>
              </div>
            </div>

            <button
              style={{
                ...styles.button,
                width: "100%",
                marginTop: "20px",
              }}
              onClick={() => setShowSubmitConfirm(true)}
            >
              Submit Assessment
            </button>

            <button
              style={{
                ...styles.secondaryButton,
                width: "100%",
                marginTop: "9px",
                color: "#a74646",
              }}
              onClick={cancelAssessment}
            >
              Abandon Assessment
            </button>
          </div>
        </div>
      </div>
    );
  };
  const renderResult = (data) => {
    if (!data) return null;

    const pending = data.awaitingManualMarking || 0;

    return (
      <div>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Assessment Results</h1>
            <p style={styles.subtitle}>{data.title}</p>
          </div>

          <button
            style={styles.secondaryButton}
            onClick={() => {
              setActiveTab("overview");
              setResult(null);
              setSelectedResult(null);
            }}
          >
            <ArrowLeft size={15} /> Return to Centre
          </button>
        </div>

        <div
          style={{
            ...styles.card,
            textAlign: "center",
            padding: "30px 18px",
            marginBottom: "18px",
            background: "#f2faf6",
          }}
        >
          <Trophy size={38} color="#087f68" />

          <h2
            style={{
              fontSize: "44px",
              margin: "12px 0 4px",
              color: "#087f68",
            }}
          >
            {data.percentage}%
          </h2>

          <h3 style={{ margin: "0 0 7px" }}>
            {pending > 0
              ? "Provisional Result"
              : data.passed
                ? "Assessment Passed"
                : "Assessment Completed"}
          </h3>

          <p style={styles.subtitle}>
            {data.awardedMarks} out of {data.maximumMarks} marks
          </p>

          {pending > 0 && (
            <p style={{ ...styles.subtitle, marginTop: "10px" }}>
              {pending} written or practical question(s) await manual marking.
              Your score may change after marking.
            </p>
          )}
        </div>

        <div style={styles.grid}>
          <StatCard
            icon={CheckCircle2}
            title="Correct Objective Answers"
            value={data.correctAnswers}
            note="Automatically marked"
          />

          <StatCard
            icon={ListChecks}
            title="Questions"
            value={data.questions.length}
            note="Total assessment questions"
          />

          <StatCard
            icon={FileText}
            title="Awaiting Marking"
            value={pending}
            note="Written and practical responses"
          />

          <StatCard
            icon={Clock}
            title="Unanswered"
            value={data.unansweredQuestions}
            note="Questions without responses"
          />
        </div>

        <div style={styles.card}>
          <SectionHeading
            title="Answer Review"
            description="Review your submitted responses and available explanations."
          />

          {data.questions.map((item, index) => {
            const answer = data.answers?.[item.id] ?? "";

            const objective = [
              "mcq",
              "true_false",
              "fill_blank",
            ].includes(item.type);

            let correct = false;

            if (objective) {
              const submitted = String(answer)
                .trim()
                .toLowerCase();

              const accepted = [
                item.correctAnswer,
                ...(Array.isArray(item.acceptableAnswers)
                  ? item.acceptableAnswers
                  : []),
              ]
                .filter(
                  (value) =>
                    value !== undefined && value !== null
                )
                .map((value) =>
                  String(value).trim().toLowerCase()
                );

              correct =
                submitted !== "" && accepted.includes(submitted);
            }

            return (
              <div
                key={item.id}
                style={{
                  padding: "17px 0",
                  borderBottom: "1px solid #edf2ef",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "10px",
                    flexWrap: "wrap",
                  }}
                >
                  <strong style={{ fontSize: "13px" }}>
                    Question {index + 1}
                  </strong>

                  {objective ? (
                    correct ? (
                      <span
                        style={{
                          color: "#16845f",
                          fontSize: "12px",
                        }}
                      >
                        <CheckCircle2
                          size={14}
                          style={{ verticalAlign: "middle" }}
                        />{" "}
                        Correct
                      </span>
                    ) : (
                      <span
                        style={{
                          color: "#bd4d4d",
                          fontSize: "12px",
                        }}
                      >
                        <XCircle
                          size={14}
                          style={{ verticalAlign: "middle" }}
                        />{" "}
                        Incorrect
                      </span>
                    )
                  ) : (
                    <span style={styles.badge}>
                      Manual marking required
                    </span>
                  )}
                </div>

                <p
                  style={{
                    fontSize: "14px",
                    lineHeight: 1.7,
                    fontWeight: 600,
                  }}
                >
                  {item.question}
                </p>

                <div
                  style={{
                    padding: "11px",
                    borderRadius: "9px",
                    background: "#f7faf8",
                    fontSize: "13px",
                  }}
                >
                  <strong>Your answer:</strong>{" "}
                  {answer === ""
                    ? "Not answered"
                    : String(answer)}
                </div>

                {objective && (
                  <p style={{ fontSize: "13px", marginTop: "10px" }}>
                    <strong>Correct answer:</strong>{" "}
                    {String(item.correctAnswer)}
                  </p>
                )}

                {item.explanation && (
                  <p
                    style={{
                      ...styles.subtitle,
                      marginTop: "9px",
                      lineHeight: 1.7,
                    }}
                  >
                    <strong>Explanation:</strong> {item.explanation}
                  </p>
                )}

                <p style={styles.muted}>
                  Marks:{" "}
                  {data.breakdown?.[index]?.awardedMarks ?? 0}/
                  {item.marks || 1}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderHistory = () => (
    <div>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Assessment History</h1>
          <p style={styles.subtitle}>
            View your previous assessment attempts and results.
          </p>
        </div>

        <button
          style={styles.secondaryButton}
          onClick={refreshHistory}
        >
          <RefreshCw size={15} /> Refresh
        </button>
      </div>

      <div style={styles.card}>
        {history.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "35px 15px",
            }}
          >
            <History size={38} color="#8ca69a" />

            <h3>No assessment history yet</h3>

            <p style={styles.subtitle}>
              Your completed assessments will appear here.
            </p>

            <button
              style={styles.button}
              onClick={() => setActiveTab("overview")}
            >
              Start an Assessment
            </button>
          </div>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              style={{
                padding: "17px 0",
                borderBottom: "1px solid #edf2ef",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "15px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <strong style={{ fontSize: "14px" }}>
                  {item.title}
                </strong>

                <p style={{ ...styles.muted, margin: "6px 0" }}>
                  {item.discipline || "General"} ·{" "}
                  {item.questions.length} questions
                </p>

                <span style={styles.badge}>
                  {item.status === "marked"
                    ? "Marked"
                    : "Awaiting manual marking"}
                </span>
              </div>

              <div style={{ textAlign: "right" }}>
                <strong
                  style={{
                    fontSize: "19px",
                    color: "#087f68",
                  }}
                >
                  {item.percentage}%
                </strong>

                <p style={styles.muted}>
                  {new Date(item.submittedAt).toLocaleDateString()}
                </p>

                <button
                  style={styles.secondaryButton}
                  onClick={() => openHistoryResult(item.id)}
                >
                  Review Result <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  const renderHistoryResult = () => {
    const refreshed = selectedResult
      ? getAssessmentResult(selectedResult.id)
      : null;

    return renderResult(refreshed || selectedResult);
  };

  const tabs = [
    {
      id: "overview",
      label: "Overview",
      icon: BookOpen,
    },
    {
      id: "history",
      label: "History",
      icon: History,
    },
  ];

  return (
    <div style={styles.page}>
      {activeTab !== "exam" &&
        activeTab !== "result" &&
        activeTab !== "history-result" && (
          <div
            style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
              marginBottom: "20px",
            }}
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    ...styles.secondaryButton,
                    background:
                      activeTab === tab.id
                        ? "#e8f6f1"
                        : "#fff",
                    borderColor:
                      activeTab === tab.id
                        ? "#a7d8c7"
                        : "#dce9e4",
                    color:
                      activeTab === tab.id
                        ? "#087f68"
                        : "#527066",
                  }}
                >
                  <Icon size={15} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

      {activeTab === "overview" && renderOverview()}

      {activeTab === "exam" && renderExam()}

      {activeTab === "result" && renderResult(result)}

      {activeTab === "history" && renderHistory()}

      {activeTab === "history-result" && renderHistoryResult()}
    </div>
  );
}

export default AssessmentCentre;