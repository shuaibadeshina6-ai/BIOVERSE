import React,{ useEffect, useMemo, useState } from "react";
import {
  Activity, Award, BookOpen, Brain, CheckCircle2,
  ChevronLeft, ChevronRight, Clock, FileText,
  GraduationCap, History, Loader2, Play, RefreshCw,
  Send, ShieldCheck, Sparkles, Target, Timer,
  Trophy, XCircle
} from "lucide-react";

import {
  ASSESSMENT_LEVELS,
  ASSESSMENT_TYPES,
  ASSESSMENT_DISCIPLINES,
  ASSESSMENT_CATEGORIES,
  getAssessmentQuestions,
  getAssessmentStatistics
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
  updateAssessmentResult,
  abandonAssessment
} from "../data/assessmentEngine.js";

import {
  generateAssessmentQuestions,
  markAssessment,
  requestAcademicAdvice,
  requestCertification
} from "../services/assessmentAI.js";
import AIResponseRenderer from "./AIResponseRenderer.jsx";

const C = {
  green: "#087f68",
  dark: "#123b32",
  text: "#34574e",
  muted: "#71847e",
  border: "#e0ebe6",
  pale: "#eff8f4",
  white: "#ffffff",
  red: "#bd4d4d",
  orange: "#b17a17"
};

const card = {
  background: C.white,
  border: `1px solid ${C.border}`,
  borderRadius: 16,
  padding: 18,
  minWidth: 0,
  boxShadow: "0 4px 16px rgba(18,59,50,.035)"
};

const button = {
  border: "none",
  borderRadius: 10,
  padding: "12px 16px",
  background: C.green,
  color: "#fff",
  fontWeight: 700,
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  fontSize: 13
};

const secondary = {
  ...button,
  background: "#fff",
  color: C.text,
  border: `1px solid ${C.border}`
};

const input = {
  width: "100%",
  boxSizing: "border-box",
  padding: 12,
  borderRadius: 10,
  border: `1px solid ${C.border}`,
  background: "#fbfdfc",
  color: C.dark,
  fontSize: 14,
  outlineColor: C.green
};

const label = {
  display: "block",
  fontSize: 12,
  fontWeight: 700,
  color: C.text,
  marginBottom: 7
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))",
  gap: 14
};

function Panel({ title, subtitle, children, action }) {
  return (
    <section style={{ ...card, marginBottom: 17 }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 12,
        flexWrap: "wrap",
        marginBottom: 17
      }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 18, color: C.dark }}>
            {title}
          </h2>
          {subtitle && (
            <p style={{
              margin: "6px 0 0",
              color: C.muted,
              fontSize: 13,
              lineHeight: 1.6
            }}>
              {subtitle}
            </p>
          )}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function Stat({ icon: Icon, title, value, note }) {
  return (
    <div style={card}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <span style={{ fontSize: 12, color: C.muted }}>{title}</span>
        <Icon size={19} color={C.green} />
      </div>
      <div style={{
        fontSize: 27,
        fontWeight: 800,
        color: C.dark,
        margin: "10px 0 4px"
      }}>
        {value}
      </div>
      <div style={{ fontSize: 11, color: C.muted }}>{note}</div>
    </div>
  );
}

function Field({ title, children }) {
  return (
    <div style={{ minWidth: 0 }}>
      <label style={label}>{title}</label>
      {children}
    </div>
  );
}

function formatTime(seconds) {
  const safe = Math.max(0, Number(seconds) || 0);
  const minutes = Math.floor(safe / 60);
  const remaining = safe % 60;

  return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
}

function AssessmentCentre() {
  const [tab, setTab] = useState("dashboard");

  const [settings, setSettings] = useState({
    discipline: "Microbiology",
    level: "100L",
    type: "practice",
    category: "",
    difficulty: "",
    questionCount: 10,
    duration: 30,
    topic: "",
    questionTypes: ["mcq", "true_false", "short_answer"]
  });

  const [session, setSession] = useState(getActiveAssessment);
  const [current, setCurrent] = useState(0);
  const [remaining, setRemaining] = useState(getAssessmentTimeRemaining);
  const [progress, setProgress] = useState(getAssessmentProgress);

  const [result, setResult] = useState(null);
  const [history, setHistory] = useState(getAssessmentHistory);
  const [selectedResult, setSelectedResult] = useState(null);

  const [generatedQuestions, setGeneratedQuestions] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [marking, setMarking] = useState(false);
  const [advising, setAdvising] = useState(false);
  const [certifying, setCertifying] = useState(false);

  const [advice, setAdvice] = useState(null);
  const [certificate, setCertificate] = useState(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  const statistics = getAssessmentStatistics();

  const localQuestions = useMemo(() => {
    return getAssessmentQuestions({
      discipline: settings.discipline || undefined,
      level: settings.level || undefined,
      category: settings.category || undefined,
      difficulty: settings.difficulty || undefined,
      topic: settings.topic || undefined
    });
  }, [settings]);

  const updateSetting = (key, value) => {
    setSettings(previous => ({
      ...previous,
      [key]: value
    }));
  };

  const notify = (text) => {
    setMessage(text);
    setError("");
  };

  const fail = (text) => {
    setError(text);
    setMessage("");
  };

  const clearNotice = () => {
    setMessage("");
    setError("");
  };

  useEffect(() => {
    if (!session || session.status !== "in_progress") return;

    const timer = setInterval(() => {
      const latest = getActiveAssessment();

      if (!latest) {
        setSession(null);
        return;
      }

      setSession(latest);
      setRemaining(getAssessmentTimeRemaining());
      setProgress(getAssessmentProgress());
    }, 1000);

    return () => clearInterval(timer);
  }, [session?.id]);

  useEffect(() => {
    if (
      session?.status === "in_progress" &&
      remaining <= 0 &&
      !busy
    ) {
      finishAssessment(true);
    }
  }, [remaining, session?.id]);

  const answeredCount = session
    ? Object.values(session.answers || {}).filter(
        value => value !== "" && value !== null && value !== undefined
      ).length
    : 0;

  const questions = session?.questions || [];
  const question = questions[current];

  const currentAnswer = question
    ? session?.answers?.[question.id] ?? ""
    : "";

  const isAnswered = id => {
    const value = session?.answers?.[id];
    return value !== "" && value !== null && value !== undefined;
  };

  const begin = (questionSet) => {
    if (!Array.isArray(questionSet) || !questionSet.length) {
      fail("No questions are available. Generate questions or change your filters.");
      return;
    }

    const response = startAssessment({
      title: `${settings.discipline} ${settings.type} assessment`,
      discipline: settings.discipline,
      level: settings.level,
      type: settings.type,
      topic: settings.topic,
      durationMinutes: settings.duration,
      questions: questionSet,
      passingPercentage: 50
    });

    if (!response.success) {
      fail(response.message);
      return;
    }

    setSession(response.session);
    setCurrent(0);
    setRemaining(getAssessmentTimeRemaining());
    setProgress(getAssessmentProgress());
    setResult(null);
    setConfirmSubmit(false);
    clearNotice();
    setTab("exam");
  };

  const beginLocalAssessment = () => {
    const selected = localQuestions.slice(
      0,
      Math.max(1, Number(settings.questionCount) || 1)
    );

    begin(selected);
  };

  const handleAnswer = (id, value) => {
    const response = saveAssessmentAnswer(id, value);

    if (!response.success) {
      fail(response.message);
      return;
    }

    setSession(response.session);
    setProgress(getAssessmentProgress());
    setMessage("");
    setError("");
  };

  const moveQuestion = direction => {
    setCurrent(previous =>
      Math.max(0, Math.min(questions.length - 1, previous + direction))
    );
  };

  const resume = () => {
    const latest = getActiveAssessment();

    if (!latest || latest.status !== "in_progress") {
      fail("No active assessment was found.");
      return;
    }

    setSession(latest);
    setCurrent(0);
    setRemaining(getAssessmentTimeRemaining());
    setProgress(getAssessmentProgress());
    setTab("exam");
    clearNotice();
  };

  const abandon = () => {
    const response = abandonAssessment();

    if (!response.success) {
      fail(response.message);
      return;
    }

    setSession(null);
    setConfirmSubmit(false);
    notify("Assessment session abandoned.");
    setTab("dashboard");
  };
  const generateQuestions = async () => {
    setGenerating(true);
    clearNotice();

    try {
      const response = await generateAssessmentQuestions({
        discipline: settings.discipline,
        level: settings.level,
        type: settings.type,
        topic: settings.topic,
        category: settings.category,
        difficulty: settings.difficulty,
        questionCount: Number(settings.questionCount),
        questionTypes: settings.questionTypes
      });

      const questions = Array.isArray(response)
        ? response
        : response?.questions;

      if (!Array.isArray(questions) || !questions.length) {
        throw new Error("The AI did not return usable assessment questions.");
      }

      const prepared = questions.map((item, index) => ({
        ...item,
        id: item.id || `AI-${Date.now()}-${index}`,
        discipline: item.discipline || settings.discipline,
        level: item.level || settings.level,
        marks: Number(item.marks) || 1,
        options: Array.isArray(item.options) ? item.options : []
      }));

      setGeneratedQuestions(prepared);
      notify(`${prepared.length} AI-generated questions are ready.`);
    } catch (err) {
      fail(err.message || "Question generation failed.");
    } finally {
      setGenerating(false);
    }
  };

  const finishAssessment = async (automatic = false) => {
    if (busy) return;

    setBusy(true);
    setConfirmSubmit(false);
    clearNotice();

    try {
      const submitted = submitAssessment();

      if (!submitted.success) {
        throw new Error(submitted.message || "Submission failed.");
      }

      let finalResult = submitted.result;

      setResult(finalResult);
      setSession(null);
      setHistory(getAssessmentHistory());
      setTab("result");

      if (finalResult.awaitingManualMarking > 0) {
        setMarking(true);
        notify("Your answers were submitted. BIOVERSE AI is marking your written and practical responses.");

        try {
          const marked = await markAssessment(finalResult);

          const updated = marked?.result || marked;

          if (updated && typeof updated === "object") {
            const merged = {
              ...finalResult,
              ...updated,
              aiFeedback: marked?.feedback || updated.aiFeedback,
              aiMarking: marked?.marking || updated.aiMarking
            };

            const saved = updateAssessmentResult(
              finalResult.id,
              merged
            );

            if (saved.success) {
              finalResult = saved.result;
            } else {
              finalResult = merged;
            }

            setResult(finalResult);
            notify("AI marking completed. Your result has been updated.");
          } else {
            notify("Your assessment was submitted. AI marking returned no final score.");
          }
        } catch (markError) {
          notify(
            `Assessment submitted successfully. AI marking could not finish: ${markError.message}`
          );
        } finally {
          setMarking(false);
        }
      } else {
        notify(
          automatic
            ? "Time expired. Your assessment was submitted."
            : "Assessment submitted successfully."
        );
      }

      setHistory(getAssessmentHistory());
    } catch (err) {
      fail(err.message || "Unable to submit assessment.");
    } finally {
      setBusy(false);
    }
  };

  const retryAIMarking = async () => {
    if (!result || marking) return;

    setMarking(true);
    clearNotice();

    try {
      const response = await markAssessment(result);      const updated = response?.result || response;

      if (!updated || typeof updated !== "object") {
        throw new Error("AI marking did not return a result.");
      }

      const merged = {
        ...result,
        ...updated,
        aiFeedback: response?.feedback || updated.aiFeedback,
        aiMarking: response?.marking || updated.aiMarking
      };

      const saved = updateAssessmentResult(result.id, merged);

      setResult(saved.result || merged);
      setHistory(getAssessmentHistory());
      notify("AI marking has been completed.");
    } catch (err) {
      fail(err.message || "AI marking failed.");
    } finally {
      setMarking(false);
    }
  };

  const openResult = id => {
    const found = getAssessmentResult(id);

    if (found) {
      setSelectedResult(found);
      setTab("history-result");
    }
  };

  const askAdvice = async () => {
    setAdvising(true);
    clearNotice();

    try {
      const records = getAssessmentHistory();

      if (!records.length) {
        throw new Error("Complete at least one assessment before requesting progress advice.");
      }

      const response = await requestAcademicAdvice({
        history: records,
        discipline: settings.discipline,
        level: settings.level
      });

      setAdvice(response?.advice || response);
      setTab("adviser");
    } catch (err) {
      fail(err.message || "Unable to generate academic advice.");
    } finally {
      setAdvising(false);
    }
  };

  const getCertification = async () => {
    setCertifying(true);
    clearNotice();

    try {
      const response = await requestCertification({
        discipline: settings.discipline,
        level: settings.level,
        history: getAssessmentHistory()
      });

      setCertificate(response?.certificate || response);
      notify("Certification request processed.");
    } catch (err) {
      fail(err.message || "Certification request failed.");
    } finally {
      setCertifying(false);
    }
  };

  const refreshHistory = () => {
    setHistory(getAssessmentHistory());
    notify("Assessment history refreshed.");
  };

  const navItems = [
    { id: "dashboard", name: "Dashboard", icon: Activity },
    { id: "generator", name: "AI Generator", icon: Sparkles },
    { id: "history", name: "History", icon: History },
    { id: "adviser", name: "AI Adviser", icon: Brain },
    { id: "progress", name: "Progress", icon: Target },
    { id: "certification", name: "Certification", icon: Award }
  ];

  const Header = ({ title, subtitle }) => (
    <div style={{ marginBottom: 20 }}>
      <h1 style={{
        margin: "0 0 7px",
        fontSize: 25,
        fontWeight: 800,
        color: C.dark
      }}>
        {title}
      </h1>
      <p style={{
        margin: 0,
        fontSize: 13,
        lineHeight: 1.7,
        color: C.muted
      }}>
        {subtitle}
      </p>
    </div>
  );

  const Notice = () => (
    <>
      {message && (
        <div style={{
          ...card,
          background: C.pale,
          borderColor: "#b8dfd0",
          color: C.green,
          marginBottom: 15,
          fontSize: 13
        }}>
          {message}
        </div>
      )}

      {error && (
        <div style={{
          ...card,
          background: "#fff3f2",
          borderColor: "#efc5c1",
          color: C.red,
          marginBottom: 15,
          fontSize: 13
        }}>
          {error}
        </div>
      )}
    </>
  );

  const Dashboard = () => (
    <>
      <Header
        title="Assessment & Examination Centre"
        subtitle="Test your knowledge, measure your academic progress and earn recognition for your scientific competence."
      />

      <Notice />

      <div style={{ ...grid, marginBottom: 18 }}>
        <Stat
          icon={BookOpen}
          title="Starter Questions"
          value={statistics.totalQuestions}
          note="Available catalogue questions"
        />
        <Stat
          icon={GraduationCap}
          title="Disciplines"
          value={ASSSMENT_DISCIPLINE_COUNT}
          note="Academic disciplines supported"
        />
        <Stat
          icon={CheckCircle2}
          title="Objective Questions"
          value={statistics.objectiveQuestions}
          note="Automatic marking supported"
        />
        <Stat
          icon={FileText}
          title="Written Questions"
          value={statistics.writtenQuestions}
          note="AI marking integration"
        />
      </div>

      {session?.status === "in_progress" && (
        <Panel
          title="Assessment in progress"
          subtitle={`${session.title} · ${answeredCount} of ${questions.length} answered`}
          action={
            <button style={button} onClick={resume}>
              Resume <ChevronRight size={16} />
            </button>
          }
        >
          <div style={{
            height: 8,
            borderRadius: 20,
            background: "#e9f1ed",
            overflow: "hidden"
          }}>
            <div style={{
              height: "100%",
              width: `${progress.percentage}%`,
              background: C.green
            }} />
          </div>
        </Panel>
      )}

      <Panel
        title="Create an Assessment"
        subtitle="Choose your discipline, academic level and assessment settings."
      >
        <div style={grid}>
          <Field title="Discipline">
            <select
              style={input}
              value={settings.discipline}
              onChange={e => updateSetting("discipline", e.target.value)}
            >
              {ASSET_DISCIPLINES.map(item => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </Field>

          <Field title="Academic Level">
            <select
              style={input}
              value={settings.level}
              onChange={e => updateSetting("level", e.target.value)}
            >
              {ASSESSMENT_LEVELS.map(item => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </Field>

          <Field title="Assessment Type">
            <select
              style={input}
              value={settings.type}
              onChange={e => updateSetting("type", e.target.value)}
            >
              {ASSESSMENT_TYPES.map(item => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </Field>

          <Field title="Question Category">
            <select
              style={input}
              value={settings.category}
              onChange={e => updateSetting("category", e.target.value)}
            >
              <option value="">All categories</option>
              {ASSESSMENT_CATEGORIES.map(item => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </Field>

          <Field title="Difficulty">
            <select
              style={input}
              value={settings.difficulty}
              onChange={e => updateSetting("difficulty", e.target.value)}
            >
              <option value="">All difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </Field>

          <Field title="Topic (optional)">
            <input
              style={input}
              value={settings.topic}
              onChange={e => updateSetting("topic", e.target.value)}
              placeholder="e.g. Bacterial growth"
            />
          </Field>

          <Field title="Number of Questions">
            <input
              style={input}
              type="number"
              min="1"
              max="200"
              value={settings.questionCount}
              onChange={e => updateSetting("questionCount", e.target.value)}
            />
          </Field>

          <Field title="Duration (minutes)">
            <input
              style={input}
              type="number"
              min="1"
              max="300"
              value={settings.duration}
              onChange={e => updateSetting("duration", e.target.value)}
            />
          </Field>
        </div>

        <div style={{
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
          marginTop: 20
        }}>
          <button
            style={button}
            onClick={beginLocalAssessment}
            disabled={busy || generating}
          >
            <Play size={16} /> Start Catalogue Assessment
          </button>

          <button
            style={secondary}
            onClick={() => setTab("generator")}
          >
            <Sparkles size={16} /> Generate with AI
          </button>
        </div>

        <p style={{
          color: C.muted,
          fontSize: 11,
          lineHeight: 1.6,
          marginTop: 12
        }}>
          Catalogue assessments use the existing BIOVERSE question bank.
          AI-generated assessments require the secure AI service to be configured.
        </p>
      </Panel>

      <div style={grid}>
        <button style={{
          ...card,
          textAlign: "left",
          cursor: "pointer"
        }} onClick={() => setTab("history")}>
          <History color={C.green} size={23} />
          <h3 style={{ color: C.dark }}>Assessment History</h3>
          <p style={{ color: C.muted, fontSize: 12 }}>
            Review previous attempts and results.
          </p>
        </button>

        <button style={{
          ...card,
          textAlign: "left",
          cursor: "pointer"
        }} onClick={() => setTab("progress")}>
          <Target color={C.green} size={23} />
          <h3 style={{ color: C.dark }}>Progress Intelligence</h3>
          <p style={{ color: C.muted, fontSize: 12 }}>
            Monitor your academic performance.
          </p>
        </button>

        <button style={{
          ...card,
          textAlign: "left",
          cursor: "pointer"
        }} onClick={() => setTab("certification")}>
          <Award color={C.green} size={23} />
          <h3 style={{ color: C.dark }}>Certification Centre</h3>
          <p style={{ color: C.muted, fontSize: 12 }}>
            Check certification eligibility.
          </p>
        </button>
      </div>
    </>
  );
  const Generator = () => (
    <>
      <Header
        title="AI Assessment Generator"
        subtitle="Generate original scientific questions according to your academic discipline and level."
      />

      <Notice />

      <Panel
        title="Question Generation Settings"
        subtitle="BIOVERSE AI will use these settings to prepare your assessment."
      >
        <div style={grid}>
          <Field title="Discipline">
            <select
              style={input}
              value={settings.discipline}
              onChange={e => updateSetting("discipline", e.target.value)}
            >
              {ASSET_DISCIPLINES.map(item => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </Field>

          <Field title="Academic Level">
            <select
              style={input}
              value={settings.level}
              onChange={e => updateSetting("level", e.target.value)}
            >
              {ASSESSMENT_LEVELS.map(item => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </Field>

          <Field title="Assessment Type">
            <select
              style={input}
              value={settings.type}
              onChange={e => updateSetting("type", e.target.value)}
            >
              {ASSESSMENT_TYPES.map(item => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </Field>

          <Field title="Topic">
            <input
              style={input}
              value={settings.topic}
              onChange={e => updateSetting("topic", e.target.value)}
              placeholder="Enter a specific topic"
            />
          </Field>

          <Field title="Number of Questions">
            <input
              style={input}
              type="number"
              min="1"
              max="100"
              value={settings.questionCount}
              onChange={e => updateSetting("questionCount", e.target.value)}
            />
          </Field>

          <Field title="Difficulty">
            <select
              style={input}
              value={settings.difficulty}
              onChange={e => updateSetting("difficulty", e.target.value)}
            >
              <option value="">Mixed difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </Field>
        </div>

        <div style={{ marginTop: 20 }}>
          <strong style={{ fontSize: 13, color: C.dark }}>
            Question Formats
          </strong>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))",
            gap: 9,
            marginTop: 12
          }}>
            {[
              ["mcq", "Multiple Choice"],
              ["true_false", "True or False"],
              ["fill_blank", "Fill in the Blank"],
              ["short_answer", "Short Answer"],
              ["essay", "Essay"],
              ["practical", "Practical"]
            ].map(([id, name]) => {
              const selected = settings.questionTypes.includes(id);

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    const next = selected
                      ? settings.questionTypes.filter(x => x !== id)
                      : [...settings.questionTypes, id];

                    updateSetting("questionTypes", next);
                  }}
                  style={{
                    ...secondary,
                    background: selected ? C.pale : "#fff",
                    borderColor: selected ? C.green : C.border
                  }}
                >
                  {selected && <CheckCircle2 size={14} />}
                  {name}
                </button>
              );
            })}
          </div>
        </div>

        <button
          style={{ ...button, marginTop: 20 }}
          onClick={generateQuestions}
          disabled={generating}
        >
          {generating
            ? <><Loader2 size={16} /> Generating Questions...</>
            : <><Sparkles size={16} /> Generate Assessment Questions</>}
        </button>
      </Panel>

      {generatedQuestions.length > 0 && (
        <Panel
          title="Generated Questions"
          subtitle={`${generatedQuestions.length} questions generated. Review them before starting.`}
          action={
            <button
              style={button}
              onClick={() => begin(generatedQuestions)}
            >
              <Play size={15} /> Start Assessment
            </button>
          }
        >
          {generatedQuestions.map((item, index) => (
            <div key={item.id} style={{
              padding: "15px 0",
              borderBottom: `1px solid ${C.border}`
            }}>
              <div style={{
                display: "flex",
                gap: 8,
                flexWrap: "wrap",
                marginBottom: 8
              }}>
                <span style={{
                  background: C.pale,
                  color: C.green,
                  padding: "4px 8px",
                  borderRadius: 20,
                  fontSize: 11
                }}>
                  Question {index + 1}
                </span>
                <span style={{
                  color: C.muted,
                  fontSize: 11
                }}>
                  {item.type} · {item.marks} marks
                </span>
              </div>

              <p style={{
                fontWeight: 700,
                fontSize: 14,
                color: C.dark,
                lineHeight: 1.7,
                overflowWrap: "anywhere"
              }}>
                {item.question}
              </p>

              {item.options?.map((option, i) => (
                <p key={i} style={{
                  fontSize: 13,
                  color: C.text,
                  margin: "5px 0"
                }}>
                  {String.fromCharCode(65 + i)}. {option}
                </p>
              ))}
            </div>
          ))}
        </Panel>
      )}
    </>
  );

  const renderAnswerInput = () => {
    if (!question) return null;

    if (question.type === "mcq") {
      return (
        <div style={{ display: "grid", gap: 10 }}>
          {(question.options || []).map((option, index) => {
            const selected = currentAnswer === option;

            return (
              <button
                key={index}
                type="button"
                onClick={() => handleAnswer(question.id, option)}
                style={{
                  ...secondary,
                  width: "100%",
                  justifyContent: "flex-start",
                  textAlign: "left",
                  whiteSpace: "normal",
                  lineHeight: 1.6,
                  overflowWrap: "anywhere",
                  background: selected ? C.pale : "#fff",
                  borderColor: selected ? C.green : C.border
                }}
              >
                <strong>{String.fromCharCode(65 + index)}.</strong>
                {option}
              </button>
            );
          })}
        </div>
      );
    }

    if (question.type === "true_false") {
      return (
        <div style={{ display: "flex", gap: 10 }}>
          {[true, false].map(value => (
            <button
              key={String(value)}
              style={{
                ...secondary,
                flex: 1,
                background: String(currentAnswer) === String(value)
                  ? C.pale
                  : "#fff",
                borderColor: String(currentAnswer) === String(value)
                  ? C.green
                  : C.border
              }}
              onClick={() => handleAnswer(question.id, value)}
            >
              {value ? "True" : "False"}
            </button>
          ))}
        </div>
      );
    }

    if (question.type === "fill_blank") {
      return (
        <input
          style={input}
          value={currentAnswer}
          onChange={e => handleAnswer(question.id, e.target.value)}
          placeholder="Enter your answer"
        />
      );
    }

    return (
      <textarea
        style={{
          ...input,
          minHeight: 190,
          resize: "vertical",
          lineHeight: 1.7
        }}
        value={currentAnswer}
        onChange={e => handleAnswer(question.id, e.target.value)}
        placeholder="Write your answer here..."
      />
    );
  };

  const Examination = () => {
    if (!question) {
      return (
        <Panel title="Assessment unavailable">
          <p>No active question was found.</p>
          <button style={button} onClick={() => setTab("dashboard")}>
            Return to Dashboard
          </button>
        </Panel>
      );
    }

    return (
      <>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 17
        }}>
          <div>
            <h2 style={{ color: C.dark, margin: "0 0 5px" }}>
              Examination Workspace
            </h2>
            <p style={{ color: C.muted, fontSize: 12, margin: 0 }}>
              {session.title}
            </p>
          </div>

          <div style={{
            ...card,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 15px",
            color: remaining < 60 ? C.red : C.green
          }}>
            <Timer size={19} />
            <strong style={{ fontSize: 21 }}>
              {formatTime(remaining)}
            </strong>
          </div>
        </div>

        <Notice />

        <Panel
          title="Your Progress"
          subtitle={`${answeredCount} answered · ${questions.length - answeredCount} unanswered`}
        >
          <div style={{
            height: 9,
            borderRadius: 20,
            background: "#e9f1ed",
            overflow: "hidden"
          }}>
            <div style={{
              height: "100%",
              width: `${progress.percentage}%`,
              background: C.green,
              transition: "width .2s"
            }} />
          </div>
        </Panel>

        <div style={{
          display: "grid",
          gridTemplateColumns: "minmax(0,1fr)",
          gap: 15
        }}>
          <section style={card}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 10,
              flexWrap: "wrap",
              marginBottom: 18
            }}>
              <span style={{
                background: C.pale,
                color: C.green,
                borderRadius: 20,
                padding: "6px 10px",
                fontSize: 12,
                fontWeight: 700
              }}>
                Question {current + 1} of {questions.length}
              </span>

              <span style={{
                color: C.muted,
                fontSize: 12
              }}>
                {question.type} · {question.marks || 1} marks
              </span>
            </div>

            <p style={{
              color: C.muted,
              fontSize: 12
            }}>
              {question.discipline} / {question.topic}
            </p>

            <h3 style={{
              color: C.dark,
              fontSize: 18,
              lineHeight: 1.8,
              overflowWrap: "anywhere",
              whiteSpace: "normal",
              margin: "12px 0 22px"
            }}>
              {question.question}
            </h3>

            {renderAnswerInput()}

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 10,
              marginTop: 25
            }}>
              <button
                style={secondary}
                disabled={current === 0}
                onClick={() => moveQuestion(-1)}
              >
                <ChevronLeft size={16} /> Previous
              </button>

              {current < questions.length - 1 ? (
                <button style={button} onClick={() => moveQuestion(1)}>
                  Next Question <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  style={button}
                  onClick={() => setConfirmSubmit(true)}
                >
                  <Send size={15} /> Submit Assessment
                </button>
              )}
            </div>
          </section>

          <section style={card}>
            <h3 style={{ margin: "0 0 7px", color: C.dark }}>
              Question Navigator
            </h3>
            <p style={{ color: C.muted, fontSize: 12 }}>
              Select a question to move directly to it.
            </p>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill,minmax(42px,1fr))",
              gap: 8,
              marginTop: 14
            }}>
              {questions.map((item, index) => {
                const answered = isAnswered(item.id);
                const active = index === current;

                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrent(index)}
                    style={{
                      height: 42,
                      borderRadius: 9,
                      border: active
                        ? `2px solid ${C.green}`
                        : `1px solid ${C.border}`,
                      background: answered ? C.green : "#fff",
                      color: answered ? "#fff" : C.text,
                      fontWeight: 700,
                      cursor: "pointer"
                    }}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>

            <div style={{
              display: "flex",
              gap: 14,
              flexWrap: "wrap",
              fontSize: 11,
              color: C.muted,
              marginTop: 17
            }}>
              <span>🟢 Answered</span>
              <span>⚪ Unanswered</span>
            </div>

            <button
              style={{ ...button, width: "100%", marginTop: 20 }}
              onClick={() => setConfirmSubmit(true)}
            >
              <Send size={15} /> Submit Assessment
            </button>

            <button
              style={{
                ...secondary,
                width: "100%",
                marginTop: 9,
                color: C.red
              }}
              onClick={abandon}
            >
              Abandon Assessment
            </button>
          </section>
        </div>

        {confirmSubmit && (
          <div style={{
            ...card,
            marginTop: 16,
            background: "#fff9eb",
            borderColor: "#ecd9ad"
          }}>
            <h3 style={{ margin: "0 0 8px", color: C.dark }}>
              Confirm submission
            </h3>
            <p style={{
              color: C.text,
              fontSize: 13,
              lineHeight: 1.7
            }}>
              You have answered {answeredCount} of {questions.length} questions.
              Unanswered questions will receive zero marks. Written and practical
              answers will be sent for AI marking when the AI service is available.
            </p>

            <div style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10
            }}>
              <button
                style={button}
                disabled={busy}
                onClick={() => finishAssessment(false)}
              >
                {busy
                  ? <><Loader2 size={15} /> Submitting...</>
                  : "Confirm Submission"}
              </button>

              <button
                style={secondary}
                onClick={() => setConfirmSubmit(false)}
              >
                Continue Assessment
              </button>
            </div>
          </div>
        )}
      </>
    );
  };
  const ResultView = ({ data }) => {
    if (!data) return null;

    const pending = Number(data.awaitingManualMarking || 0);

    return (
      <>
        <Header
          title="Assessment Results"
          subtitle={data.title}
        />

        <Notice />

        <section style={{
          ...card,
          textAlign: "center",
          padding: 30,
          background: C.pale,
          marginBottom: 16
        }}>
          <Trophy size={40} color={C.green} />

          <h1 style={{
            fontSize: 48,
            color: C.green,
            margin: "10px 0"
          }}>
            {Number(data.percentage || 0).toFixed(1)}%
          </h1>

          <h2 style={{ color: C.dark, margin: 0 }}>
            {pending > 0
              ? "Provisional Result"
              : data.passed
                ? "Assessment Passed"
                : "Assessment Completed"}
          </h2>

          <p style={{ color: C.muted, fontSize: 13 }}>
            {data.awardedMarks} / {data.maximumMarks} marks
          </p>

          {pending > 0 && (
            <p style={{ color: C.orange, fontSize: 12 }}>
              {pending} written or practical responses await marking.
            </p>
          )}
        </section>

        <div style={{ ...grid, marginBottom: 17 }}>
          <Stat
            icon={CheckCircle2}
            title="Correct Answers"
            value={data.correctAnswers || 0}
            note="Objective questions"
          />
          <Stat
            icon={BookOpen}
            title="Total Questions"
            value={data.questions?.length || 0}
            note="Assessment questions"
          />
          <Stat
            icon={Clock}
            title="Unanswered"
            value={data.unansweredQuestions || 0}
            note="Not attempted"
          />
          <Stat
            icon={FileText}
            title="Awaiting Marking"
            value={pending}
            note="Written and practical"
          />
        </div>

        {data.aiFeedback && (
          <Panel
            title="BIOVERSE AI Feedback"
            subtitle="Feedback generated from your submitted responses."
          >
            <div style={{
              color: C.text,
              fontSize: 13,
              lineHeight: 1.8,
              overflowWrap: "anywhere"
            }}>
              <AIResponseRenderer content={data.aiFeedback} />
            </div>
          </Panel>
        )}
          </Panel>
        )}

        {pending > 0 && (
          <Panel
            title="AI Marking"
            subtitle="Your written and practical responses need AI marking."
          >
            <button
              style={button}
              disabled={marking}
              onClick={retryAIMarking}
            >
              {marking
                ? <><Loader2 size={15} /> AI is marking...</>
                : <><Brain size={15} /> Mark with BIOVERSE AI</>}
            </button>
          </Panel>
        )}

        <Panel
          title="Answer Review"
          subtitle="Review your questions, responses and available explanations."
        >
          {(data.questions || []).map((item, index) => {
            const response = data.breakdown?.find(
              entry => entry.questionId === item.id
            );

            const answer = data.answers?.[item.id];

            const objective = [
              "mcq",
              "true_false",
              "fill_blank"
            ].includes(item.type);

            return (
              <div key={item.id} style={{
                padding: "16px 0",
                borderBottom: `1px solid ${C.border}`
              }}>
                <strong style={{ color: C.dark, fontSize: 13 }}>
                  Question {index + 1}
                </strong>

                <p style={{
                  fontSize: 14,
                  fontWeight: 700,
                  lineHeight: 1.8,
                  color: C.dark,
                  overflowWrap: "anywhere"
                }}>
                  {item.question}
                </p>

                <div style={{
                  ...card,
                  background: "#f8fbf9",
                  fontSize: 13,
                  overflowWrap: "anywhere"
                }}>
                  <strong>Your answer:</strong>{" "}
                  {answer === "" || answer === undefined
                    ? "Not answered"
                    : String(answer)}
                </div>

                {objective && (
                  <p style={{ fontSize: 13, color: C.text }}>
                    <strong>Correct answer:</strong>{" "}
                    {String(item.correctAnswer)}
                  </p>
                )}

                {item.explanation && (
                  <div style={{
                    fontSize: 12,
                    color: C.muted,
                    lineHeight: 1.7
                  }}>
                    <strong>Explanation:</strong>
                    <AIResponseRenderer content={item.explanation} />
                  </div>
                )}

                {response && (
                  <div style={{ fontSize: 12, color: C.green }}>
                    <p style={{ margin: "0 0 6px" }}>
                      <strong>Score:</strong> {response.awardedMarks}/{response.maximumMarks}
                    </p>
                    {response.feedback && (
                      <AIResponseRenderer content={response.feedback} />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </Panel>

        <button
          style={button}
          onClick={() => {
            setResult(null);
            setTab("dashboard");
            clearNotice();
          }}
        >
          Return to Assessment Centre
        </button>
      </>
    );
  };

  const HistoryView = () => (
    <>
      <Header
        title="Assessment History"
        subtitle="Your completed assessments and academic records."
      />

      <Notice />

      <Panel
        title="Previous Attempts"
        action={
          <button style={secondary} onClick={refreshHistory}>
            <RefreshCw size={14} /> Refresh
          </button>
        }
      >
        {!history.length ? (
          <div style={{ textAlign: "center", padding: 25 }}>
            <History size={35} color={C.muted} />
            <h3 style={{ color: C.dark }}>No assessment records yet</h3>
            <p style={{ color: C.muted, fontSize: 13 }}>
              Your completed assessments will appear here.
            </p>
          </div>
        ) : (
          history.map(item => (
            <div key={item.id} style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
              padding: "15px 0",
              borderBottom: `1px solid ${C.border}`
            }}>
              <div>
                <strong style={{ color: C.dark, fontSize: 14 }}>
                  {item.title}
                </strong>
                <p style={{ color: C.muted, fontSize: 12 }}>
                  {item.discipline} · {item.level} · {item.questions?.length || 0} questions
                </p>
                <span style={{
                  color: C.green,
                  fontSize: 11,
                  fontWeight: 700
                }}>
                  {item.status}
                </span>
              </div>

              <div style={{ textAlign: "right" }}>
                <strong style={{ color: C.green, fontSize: 20 }}>
                  {Number(item.percentage || 0).toFixed(1)}%
                </strong>
                <div>
                  <button
                    style={{ ...secondary, marginTop: 7 }}
                    onClick={() => openResult(item.id)}
                  >
                    Review Result <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </Panel>
    </>
  );

  const AdviserView = () => (
    <>
      <Header
        title="BIOVERSE AI Academic Adviser"
        subtitle="Receive academic guidance based on your assessment history and performance."
      />

      <Notice />

      <Panel
        title="Your Academic Adviser"
        subtitle="Ask BIOVERSE AI to analyse your performance and recommend areas for improvement."
      >
        <div style={{
          padding: 20,
          background: C.pale,
          borderRadius: 13,
          marginBottom: 17
        }}>
          <Brain size={30} color={C.green} />
          <h3 style={{ color: C.dark }}>Personal Academic Analysis</h3>
          <p style={{
            color: C.text,
            fontSize: 13,
            lineHeight: 1.8
          }}>
            The AI adviser analyses your assessment results, identifies
            strengths and weaknesses, highlights recurring mistakes and
            recommends a focused revision strategy.
          </p>
        </div>

        <button
          style={button}
          disabled={advising}
          onClick={askAdvice}
        >
          {advising
            ? <><Loader2 size={15} /> Analysing Progress...</>
            : <><Sparkles size={15} /> Generate My Academic Advice</>}
        </button>
      </Panel>

      {advice && (
        <Panel title="Your AI Academic Advice">
          <div style={{
            fontSize: 13,
            lineHeight: 1.9,
            color: C.text,
            overflowWrap: "anywhere"
          }}>
            <AIResponseRenderer content={advice} />
          </div>
        </Panel>
      )}
    </>
  );

  const ProgressView = () => {
    const total = history.length;

    const average = total
      ? history.reduce(
          (sum, item) => sum + Number(item.percentage || 0),
          0
        ) / total
      : 0;

    const passed = history.filter(item => item.passed === true).length;

    const best = total
      ? Math.max(...history.map(item => Number(item.percentage || 0)))
      : 0;

    return (
      <>
        <Header
          title="Progress Intelligence"
          subtitle="Track your performance and academic development over time."
        />

        <div style={{ ...grid, marginBottom: 18 }}>
          <Stat
            icon={Activity}
            title="Assessments Completed"
            value={total}
            note="Recorded attempts"
          />
          <Stat
            icon={Target}
            title="Average Performance"
            value={`${average.toFixed(1)}%`}
            note="Across completed assessments"
          />
          <Stat
            icon={Trophy}
            title="Assessments Passed"
            value={passed}
            note="Passing threshold achieved"
          />
          <Stat
            icon={Award}
            title="Best Performance"
            value={`${best.toFixed(1)}%`}
            note="Highest recorded score"
          />
        </div>

        <Panel
          title="Performance Overview"
          subtitle="Your assessment scores in chronological order."
        >
          {!total ? (
            <p style={{ color: C.muted, fontSize: 13 }}>
              Complete assessments to begin building your progress profile.
            </p>
          ) : (
            history.slice(0, 12).map(item => (
              <div key={item.id} style={{ marginBottom: 17 }}>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 10,
                  fontSize: 12,
                  marginBottom: 7
                }}>
                  <strong style={{ color: C.dark }}>
                    {item.discipline || item.title}
                  </strong>
                  <strong style={{ color: C.green }}>
                    {Number(item.percentage || 0).toFixed(1)}%
                  </strong>
                </div>

                <div style={{
                  height: 9,
                  background: "#eaf1ed",
                  borderRadius: 20,
                  overflow: "hidden"
                }}>
                  <div style={{
                    width: `${Math.min(100, Math.max(0, Number(item.percentage || 0)))}%`,
                    height: "100%",
                    background: C.green
                  }} />
                </div>
              </div>
            ))
          )}
        </Panel>

        <Panel
          title="Get Improvement Recommendations"
          subtitle="Let BIOVERSE AI identify your knowledge gaps and suggest a revision plan."
        >
          <button style={button} onClick={askAdvice} disabled={advising}>
            <Brain size={15} /> Generate AI Progress Report
          </button>
        </Panel>
      </>
    );
  };

  const CertificationView = () => (
    <>
      <Header
        title="BIOVERSE Certification Centre"
        subtitle="Academic recognition based on demonstrated assessment performance."
      />

      <Notice />

      <Panel
        title="Certification Eligibility"
        subtitle="Request an AI-assisted review of your assessment achievements."
      >
        <div style={{
          background: C.pale,
          padding: 18,
          borderRadius: 12,
          marginBottom: 17
        }}>
          <ShieldCheck size={32} color={C.green} />
          <h3 style={{ color: C.dark }}>Academic Competence Recognition</h3>
          <p style={{
            fontSize: 13,
            color: C.text,
            lineHeight: 1.8
          }}>
            BIOVERSE can evaluate your assessment record against the
            certification requirements configured for your discipline.
            Certification must be based on verified assessment records,
            not simply on requesting a certificate.
          </p>
        </div>

        <div style={grid}>
          <Stat
            icon={BookOpen}
            title="Completed Assessments"
            value={history.length}
            note="Available assessment records"
          />
          <Stat
            icon={Trophy}
            title="Passing Results"
            value={history.filter(item => item.passed === true).length}
            note="Successful attempts"
          />
        </div>

        <button
          style={{ ...button, marginTop: 18 }}
          onClick={getCertification}
          disabled={certifying}
        >
          {certifying
            ? <><Loader2 size={15} /> Checking Eligibility...</>
            : <><Award size={15} /> Check Certification Eligibility</>}
        </button>
      </Panel>

      {certificate && (
        <Panel title="Certification Review">
          <div style={{
            background: C.pale,
            borderRadius: 12,
            padding: 18,
            color: C.dark
          }}>
            <Award size={35} color={C.green} />
            <h3>
              {certificate.eligible
                ? "Certification Eligible"
                : "Certification Not Yet Available"}
            </h3>
            <div style={{
              fontSize: 13,
              lineHeight: 1.8,
              overflowWrap: "anywhere"
            }}>
              <AIResponseRenderer
                content={
                  certificate.message ||
                  certificate.reason ||
                  "Your certification review has been processed."
                }
              />
            </div>

            {certificate.certificateId && (
              <p style={{ fontSize: 12 }}>
                <strong>Certificate ID:</strong>{" "}
                {certificate.certificateId}
              </p>
            )}
          </div>
        </Panel>
      )}
    </>
  );

  return (
    <div style={{
      width: "100%",
      maxWidth: 1400,
      margin: "0 auto",
      padding: 16,
      boxSizing: "border-box",
      color: C.dark
    }}>
      {tab !== "exam" && tab !== "result" && tab !== "history-result" && (
        <nav style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 20
        }}>
          {navItems.map(item => {
            const Icon = item.icon;
            const active = tab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setTab(item.id);
                  clearNotice();

                  if (item.id === "history") {
                    setHistory(getAssessmentHistory());
                  }
                }}
                style={{
                  ...secondary,
                  background: active ? C.pale : "#fff",
                  borderColor: active ? C.green : C.border,
                  color: active ? C.green : C.text
                }}
              >
                <Icon size={15} />
                {item.name}
              </button>
            );
          })}
        </nav>
      )}

      {tab === "dashboard" && <Dashboard />}
      {tab === "generator" && <Generator />}
      {tab === "exam" && Examination()}
      {tab === "result" && <ResultView data={result} />}
      {tab === "history" && <HistoryView />}
      {tab === "history-result" && (
        <ResultView
          data={
            selectedResult
              ? getAssessmentResult(selectedResult.id) || selectedResult
              : null
          }
        />
      )}
      {tab === "adviser" && <AdviserView />}
      {tab === "progress" && <ProgressView />}
      {tab === "certification" && <CertificationView />}
    </div>
  );
}

const ASSET_DISCIPLINES = ASSESSMENT_DISCIPLINES;
const ASSSMENT_DISCIPLINE_COUNT = ASSESSMENT_DISCIPLINES.length;

export default AssessmentCentre;