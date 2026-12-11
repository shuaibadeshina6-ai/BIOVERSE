import { ASSESSMENT_RULES } from "./assessmentCatalogue.js";

const ACTIVE_SESSION_KEY = "bioverse_active_assessment";
const HISTORY_KEY = "bioverse_assessment_history";
const RESULTS_KEY = "bioverse_assessment_results";

function readStorage(key, fallback) {
  try {
    if (typeof window === "undefined") return fallback;

    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    if (typeof window === "undefined") {
      return {
        success: false,
        message: "Storage is unavailable.",
      };
    }

    window.localStorage.setItem(key, JSON.stringify(value));

    return { success: true };
  } catch {
    return {
      success: false,
      message: "Unable to save assessment data on this device.",
    };
  }
}

function createId(prefix = "ASSESSMENT") {
  const random =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  return `${prefix}-${random}`;
}

function normaliseAnswer(answer) {
  if (answer === null || answer === undefined) return "";

  if (typeof answer === "boolean") {
    return String(answer).toLowerCase();
  }

  return String(answer).trim().toLowerCase();
}

function getQuestionMarks(question) {
  const marks = Number(question?.marks);

  return Number.isFinite(marks) && marks > 0
    ? marks
    : 1;
}

function isAutomaticallyMarked(question) {
  return ["mcq", "true_false", "fill_blank"].includes(
    question?.type
  );
}

function markObjectiveQuestion(question, answer) {
  const submitted = normaliseAnswer(answer);

  if (!submitted) {
    return {
      awardedMarks: 0,
      maximumMarks: getQuestionMarks(question),
      correct: false,
      marked: true,
      feedback: "No answer submitted.",
    };
  }

  const acceptedAnswers = [
    question.correctAnswer,
    ...(Array.isArray(question.acceptableAnswers)
      ? question.acceptableAnswers
      : []),
  ]
    .filter((item) => item !== undefined && item !== null)
    .map(normaliseAnswer);

  const correct = acceptedAnswers.includes(submitted);

  return {
    awardedMarks: correct ? getQuestionMarks(question) : 0,
    maximumMarks: getQuestionMarks(question),
    correct,
    marked: true,
    feedback: correct
      ? "Correct answer."
      : "Incorrect answer.",
  };
}

function calculateTotals(questions, answers, manualMarks = {}) {
  let awardedMarks = 0;
  let maximumMarks = 0;
  let automaticallyMarked = 0;
  let awaitingManualMarking = 0;
  let correctAnswers = 0;
  let unansweredQuestions = 0;

  const breakdown = questions.map((question) => {
    const answer = answers[question.id] ?? "";
    const maximum = getQuestionMarks(question);

    maximumMarks += maximum;

    if (!normaliseAnswer(answer)) {
      unansweredQuestions += 1;
    }

    if (isAutomaticallyMarked(question)) {
      const result = markObjectiveQuestion(question, answer);

      awardedMarks += result.awardedMarks;
      automaticallyMarked += 1;

      if (result.correct) correctAnswers += 1;

      return {
        questionId: question.id,
        answer,
        ...result,
      };
    }

    const manualMark = manualMarks[question.id];

    if (
      manualMark !== undefined &&
      Number.isFinite(Number(manualMark))
    ) {
      const awarded = Math.max(
        0,
        Math.min(maximum, Number(manualMark))
      );

      awardedMarks += awarded;

      return {
        questionId: question.id,
        answer,
        awardedMarks: awarded,
        maximumMarks: maximum,
        correct: null,
        marked: true,
        feedback: "Marked successfully.",
      };
    }

    awaitingManualMarking += 1;

    return {
      questionId: question.id,
      answer,
      awardedMarks: 0,
      maximumMarks: maximum,
      correct: null,
      marked: false,
      feedback: "Awaiting AI or authorised marking.",
    };
  });

  const percentage =
    maximumMarks > 0
      ? Number(((awardedMarks / maximumMarks) * 100).toFixed(2))
      : 0;

  return {
    awardedMarks,
    maximumMarks,
    percentage,
    correctAnswers,
    unansweredQuestions,
    automaticallyMarked,
    awaitingManualMarking,
    fullyMarked: awaitingManualMarking === 0,
    breakdown,
  };
}

export function startAssessment(configuration = {}) {
  const questions = Array.isArray(configuration.questions)
    ? configuration.questions
    : [];

  if (
    questions.length < ASSESSMENT_RULES.minimumQuestions ||
    questions.length > ASSESSMENT_RULES.maximumQuestions
  ) {
    return {
      success: false,
      message: "The number of questions is outside the permitted range.",
    };
  }

  if (
    questions.some(
      (question) => !question.id || !question.question
    )
  ) {
    return {
      success: false,
      message: "One or more questions are missing required information.",
    };
  }

  const existing = getActiveAssessment();

  if (existing && existing.status === "in_progress") {
    return {
      success: false,
      message: "You already have an active assessment. Resume or submit it first.",
      session: existing,
    };
  }

  const requestedDuration = Number(
    configuration.durationMinutes ||
      ASSESSMENT_RULES.defaultDurationMinutes
  );

  const durationMinutes = Math.max(
    ASSESSMENT_RULES.minimumDurationMinutes,
    Math.min(
      ASSESSMENT_RULES.maximumDurationMinutes,
      requestedDuration
    )
  );

  const now = Date.now();

  const session = {
    id: createId("SESSION"),
    title: configuration.title || "BIOVERSE Assessment",
    type: configuration.type || "practice",
    discipline: configuration.discipline || "",
    level: configuration.level || "",
    topic: configuration.topic || "",
    durationMinutes,
    startedAt: now,
    expiresAt: now + durationMinutes * 60 * 1000,
    submittedAt: null,
    status: "in_progress",
    questions: questions.map((question) => ({ ...question })),
    answers: {},
    manualMarks: {},
    metadata: {
      instructions: configuration.instructions || "",
      passingPercentage: Number(
        configuration.passingPercentage ?? 50
      ),
      shuffleQuestions: Boolean(configuration.shuffleQuestions),
    },
  };

  const saved = writeStorage(ACTIVE_SESSION_KEY, session);

  if (!saved.success) {
    return {
      success: false,
      message: saved.message,
    };
  }

  return {
    success: true,
    message: "Assessment started successfully.",
    session,
  };
}

export function getActiveAssessment() {
  return readStorage(ACTIVE_SESSION_KEY, null);
}

export function saveAssessmentAnswer(questionId, answer) {
  const session = getActiveAssessment();

  if (!session || session.status !== "in_progress") {
    return {
      success: false,
      message: "There is no active assessment.",
    };
  }

  if (Date.now() >= session.expiresAt) {
    return {
      success: false,
      message: "Assessment time has expired. Submit your assessment.",
    };
  }

  const exists = session.questions.some(
    (question) => question.id === questionId
  );

  if (!exists) {
    return {
      success: false,
      message: "Question not found in this assessment.",
    };
  }

  session.answers[questionId] = answer;

  const saved = writeStorage(ACTIVE_SESSION_KEY, session);

  return {
    success: saved.success,
    message: saved.success ? "Answer saved." : saved.message,
    session,
  };
}

export function getAssessmentAnswer(questionId) {
  const session = getActiveAssessment();

  return session?.answers?.[questionId] ?? "";
}

export function getAssessmentTimeRemaining() {
  const session = getActiveAssessment();

  if (!session || session.status !== "in_progress") {
    return 0;
  }

  return Math.max(
    0,
    Math.ceil((session.expiresAt - Date.now()) / 1000)
  );
}

export function getAssessmentProgress() {
  const session = getActiveAssessment();

  if (!session) {
    return {
      total: 0,
      answered: 0,
      unanswered: 0,
      percentage: 0,
    };
  }

  const total = session.questions.length;

  const answered = session.questions.filter(
    (question) =>
      normaliseAnswer(session.answers[question.id])
  ).length;

  return {
    total,
    answered,
    unanswered: total - answered,
    percentage: total
      ? Math.round((answered / total) * 100)
      : 0,
  };
}

export function submitAssessment() {
  try {
    const session = getActiveAssessment();

    if (!session || session.status !== "in_progress") {
      return {
        success: false,
        message: "No active assessment is available for submission.",
      };
    }

    const now = Date.now();
    const expired = now >= session.expiresAt;

    const totals = calculateTotals(
      session.questions,
      session.answers,
      session.manualMarks
    );

    const result = {
      id: createId("RESULT"),
      sessionId: session.id,
      title: session.title,
      type: session.type,
      discipline: session.discipline,
      level: session.level,
      topic: session.topic,
      startedAt: session.startedAt,
      submittedAt: now,
      durationUsedSeconds: Math.max(
        0,
        Math.floor((now - session.startedAt) / 1000)
      ),
      expired,
      status: totals.fullyMarked
        ? "marked"
        : "awaiting_ai_marking",
      ...totals,
      passingPercentage: session.metadata.passingPercentage,
      passed: totals.fullyMarked
        ? totals.percentage >= session.metadata.passingPercentage
        : null,
      answers: { ...session.answers },
      questions: session.questions,
      manualMarks: { ...session.manualMarks },
    };

    const history = readStorage(HISTORY_KEY, []);
    const results = readStorage(RESULTS_KEY, []);

    const historySaved = writeStorage(
      HISTORY_KEY,
      [result, ...history]
    );

    const resultsSaved = writeStorage(
      RESULTS_KEY,
      [result, ...results]
    );

    if (!historySaved.success || !resultsSaved.success) {
      return {
        success: false,
        message: "Unable to save your assessment result. Please try again.",
      };
    }

    const cleared = writeStorage(ACTIVE_SESSION_KEY, null);

    if (!cleared.success) {
      return {
        success: false,
        message: "Your result was saved, but the active session could not be cleared.",
        result,
      };
    }

    return {
      success: true,
      message: expired
        ? "Time expired. Your answers have been submitted."
        : "Assessment submitted successfully.",
      result,
    };
  } catch (error) {
    return {
      success: false,
      message: error?.message || "An unexpected submission error occurred.",
    };
  }
}

export function updateAssessmentResult(resultId, updates = {}) {
  const history = readStorage(HISTORY_KEY, []);
  const results = readStorage(RESULTS_KEY, []);

  const existing =
    results.find((item) => item.id === resultId) ||
    history.find((item) => item.id === resultId);

  if (!existing) {
    return {
      success: false,
      message: "Assessment result not found.",
    };
  }

  const updatedResult = {
    ...existing,
    ...updates,
    id: existing.id,
    sessionId: existing.sessionId,
  };

  if (
    updatedResult.fullyMarked &&
    Number.isFinite(Number(updatedResult.percentage))
  ) {
    updatedResult.status = "marked";
    updatedResult.passed =
      Number(updatedResult.percentage) >=
      Number(updatedResult.passingPercentage ?? 50);
  }

  const updatedResults = results.some(
    (item) => item.id === resultId
  )
    ? results.map((item) =>
        item.id === resultId ? updatedResult : item
      )
    : [updatedResult, ...results];

  const updatedHistory = history.some(
    (item) => item.id === resultId
  )
    ? history.map((item) =>
        item.id === resultId ? updatedResult : item
      )
    : [updatedResult, ...history];

  const first = writeStorage(RESULTS_KEY, updatedResults);
  const second = writeStorage(HISTORY_KEY, updatedHistory);

  return {
    success: first.success && second.success,
    message:
      first.success && second.success
        ? "Assessment result updated successfully."
        : "Unable to update assessment result.",
    result: updatedResult,
  };
}

export function getAssessmentHistory(filters = {}) {
  const history = readStorage(HISTORY_KEY, []);

  return history.filter((result) => {
    if (
      filters.discipline &&
      result.discipline !== filters.discipline
    ) return false;

    if (
      filters.type &&
      result.type !== filters.type
    ) return false;

    if (
      filters.status &&
      result.status !== filters.status
    ) return false;

    return true;
  });
}

export function getAssessmentResult(resultId) {
  const results = readStorage(RESULTS_KEY, []);

  return results.find((result) => result.id === resultId) || null;
}

export function deleteAssessmentResult(resultId) {
  const history = readStorage(HISTORY_KEY, []);
  const results = readStorage(RESULTS_KEY, []);

  const updatedHistory = history.filter(
    (result) => result.id !== resultId
  );

  const updatedResults = results.filter(
    (result) => result.id !== resultId
  );

  const first = writeStorage(HISTORY_KEY, updatedHistory);
  const second = writeStorage(RESULTS_KEY, updatedResults);

  return {
    success: first.success && second.success,
    message:
      first.success && second.success
        ? "Assessment record deleted."
        : "Unable to delete assessment record.",
  };
}

export function clearAssessmentHistory() {
  const first = writeStorage(HISTORY_KEY, []);
  const second = writeStorage(RESULTS_KEY, []);

  return {
    success: first.success && second.success,
    message:
      first.success && second.success
        ? "Assessment history cleared."
        : "Unable to clear assessment history.",
  };
}

export function abandonAssessment() {
  const session = getActiveAssessment();

  if (!session) {
    return {
      success: false,
      message: "There is no active assessment to abandon.",
    };
  }

  const saved = writeStorage(ACTIVE_SESSION_KEY, null);

  return {
    success: saved.success,
    message: saved.success
      ? "Assessment session abandoned."
      : saved.message,
  };
}

export function markWrittenAnswer(
  resultId,
  questionId,
  awardedMarks,
  feedback = ""
) {
  const results = readStorage(RESULTS_KEY, []);
  const history = readStorage(HISTORY_KEY, []);

  const result = results.find((item) => item.id === resultId);

  if (!result) {
    return {
      success: false,
      message: "Assessment result not found.",
    };
  }

  const question = result.questions.find(
    (item) => item.id === questionId
  );

  if (!question || isAutomaticallyMarked(question)) {
    return {
      success: false,
      message: "This question cannot receive manual marking.",
    };
  }

  const maximum = getQuestionMarks(question);
  const marks = Number(awardedMarks);

  if (
    !Number.isFinite(marks) ||
    marks < 0 ||
    marks > maximum
  ) {
    return {
      success: false,
      message: `Enter a mark between 0 and ${maximum}.`,
    };
  }

  result.manualMarks = result.manualMarks || {};
  result.manualMarks[questionId] = marks;

  result.manualFeedback = result.manualFeedback || {};
  result.manualFeedback[questionId] = feedback;

  const totals = calculateTotals(
    result.questions,
    result.answers,
    result.manualMarks
  );

  Object.assign(result, totals);

  result.status = totals.fullyMarked
    ? "marked"
    : "awaiting_ai_marking";

  result.passed = totals.fullyMarked
    ? totals.percentage >= result.passingPercentage
    : null;

  const updatedResults = results.map((item) =>
    item.id === resultId ? result : item
  );

  const updatedHistory = history.map((item) =>
    item.id === resultId ? result : item
  );

  const first = writeStorage(RESULTS_KEY, updatedResults);
  const second = writeStorage(HISTORY_KEY, updatedHistory);

  return {
    success: first.success && second.success,
    message:
      first.success && second.success
        ? "Mark saved successfully."
        : "Unable to save mark.",
    result,
  };
}

export function getAssessmentEngineInfo() {
  return {
    name: "BIOVERSE Assessment Engine",
    version: "2.0.0",
    storage: "Browser local storage",
    features: [
      "Assessment session management",
      "Countdown timer",
      "Answer saving",
      "Automatic objective marking",
      "Written assessment support",
      "Practical assessment support",
      "Score and percentage calculation",
      "AI marking integration support",
      "Assessment history",
      "Result review",
      "Result updating",
    ],
    limitations: [
      "Records are stored locally until cloud synchronisation is configured.",
      "AI marking requires the BIOVERSE Assessment AI service.",
      "Secure examination controls require server-side enforcement.",
    ],
  };
}