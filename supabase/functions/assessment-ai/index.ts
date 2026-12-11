import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

function getOutputText(response: any): string {
  if (typeof response.output_text === "string") {
    return response.output_text;
  }

  const parts: string[] = [];

  for (const item of response.output || []) {
    for (const content of item.content || []) {
      if (content.type === "output_text" && content.text) {
        parts.push(content.text);
      }
    }
  }

  return parts.join("\n");
}

function parseAIJson(response: any) {
  const text = getOutputText(response);

  if (!text) {
    throw new Error("The AI returned an empty response.");
  }

  try {
    return JSON.parse(text);
  } catch {
    throw new Error("The AI returned invalid JSON.");
  }
}

async function askAI(
  instructions: string,
  input: unknown,
  maxTokens = 5000
) {
  const apiKey = Deno.env.get("OPENAI_API_KEY");

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  const model =
    Deno.env.get("OPENAI_MODEL") || "gpt-4.1-mini";

  const response = await fetch(
    "https://api.openai.com/v1/responses",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        instructions,
        input: JSON.stringify(input),
        max_output_tokens: maxTokens,
        text: {
          format: {
            type: "json_object",
          },
        },
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data?.error?.message ||
      `AI provider returned status ${response.status}.`
    );
  }

  if (data.status === "incomplete") {
    throw new Error(
      "The AI response was incomplete. Please try again."
    );
  }

  return parseAIJson(data);
}

function cleanString(value: unknown, fallback = "") {
  return typeof value === "string"
    ? value.trim()
    : fallback;
}

/* =========================================
   1. AI QUESTION GENERATION
========================================= */

async function generateQuestions(settings: any) {
  const count = Math.max(
    1,
    Math.min(100, Number(settings.questionCount) || 10)
  );

  const discipline = cleanString(
    settings.discipline,
    "Biology"
  );

  const level = cleanString(settings.level, "100L");

  const questionTypes = Array.isArray(settings.questionTypes)
    ? settings.questionTypes
    : ["mcq", "true_false", "short_answer"];

  const result = await askAI(
    `
You are BIOVERSE Academic Assessment Generator.

Create rigorous, scientifically accurate university-level
life-sciences assessment questions.

The questions must match the specified discipline,
academic level, topic, difficulty and assessment type.

Return JSON only, using this structure:

{
  "questions": [
    {
      "id": "AI-001",
      "discipline": "Microbiology",
      "level": "100L",
      "topic": "Microbial Structure",
      "category": "foundations",
      "type": "mcq",
      "difficulty": "Medium",
      "marks": 2,
      "question": "Complete question text",
      "options": [
        "Option A",
        "Option B",
        "Option C",
        "Option D"
      ],
      "correctAnswer": "Option B",
      "acceptableAnswers": [],
      "markingGuide": [],
      "explanation": "Scientific explanation"
    }
  ]
}

Rules:
- Generate exactly the requested number of questions.
- Never truncate a question.
- Questions must be complete and understandable.
- Avoid duplicate questions.
- MCQs must have four plausible options.
- MCQ correctAnswer must exactly match one option.
- True/false correctAnswer must be a boolean.
- Fill-in-the-blank questions must have a clear correctAnswer.
- Short-answer, essay and practical questions must include
  a detailed markingGuide.
- Every question must have a positive marks value.
- Use scientifically correct terminology.
- Do not invent scientific facts or references.
- Questions must test understanding, application and reasoning.
- Do not make every question unnecessarily easy.
- Return JSON only.
    `,
    {
      discipline,
      level,
      assessmentType: settings.type || "practice",
      topic: settings.topic || "General",
      category: settings.category || "All",
      difficulty: settings.difficulty || "Mixed",
      questionCount: count,
      allowedQuestionTypes: questionTypes,
    },
    10000
  );

  if (!Array.isArray(result.questions)) {
    throw new Error("The AI did not generate a valid question list.");
  }

  const questions = result.questions
    .slice(0, count)
    .map((item: any, index: number) => ({
      ...item,
      id: `BIOVERSE-AI-${crypto.randomUUID()}-${index + 1}`,
      discipline,
      level,
      marks: Math.max(1, Number(item.marks) || 1),
      options: Array.isArray(item.options) ? item.options : [],
      markingGuide: Array.isArray(item.markingGuide)
        ? item.markingGuide
        : [],
    }));

  if (questions.length !== count) {
    throw new Error(
      `The AI generated ${questions.length} of ${count} requested questions. Please generate again.`
    );
  }

  return {
    success: true,
    questions,
    generatedBy: "BIOVERSE AI",
    discipline,
    level,
  };
}
/* =========================================
   2. AI ASSESSMENT MARKING
========================================= */

async function markAssessment(result: any) {
  if (
    !result ||
    !Array.isArray(result.questions) ||
    !result.questions.length
  ) {
    throw new Error("Invalid assessment submitted for marking.");
  }

  const questions = result.questions;

  const answers = result.answers || {};

  const writtenQuestions = questions.filter(
    (question: any) =>
      !["mcq", "true_false", "fill_blank"].includes(question.type)
  );

  if (!writtenQuestions.length) {
    return {
      success: true,
      result: {
        ...result,
        awaitingManualMarking: 0,
        fullyMarked: true,
        status: "marked",
      },
      feedback: "All objective questions have been marked.",
    };
  }

  const marking = await askAI(
    `
You are BIOVERSE AI Academic Examiner.

Evaluate student answers fairly, consistently and academically.

Assess each written, essay and practical response using:
- The actual question.
- The student's submitted answer.
- The supplied marking guide.
- The maximum marks available.

Rules:
- Never award marks for an answer that was not submitted.
- Do not award full marks merely because an answer contains keywords.
- Reward scientifically correct explanations.
- Recognise valid alternative scientific wording.
- Identify misconceptions and factual errors.
- Do not invent information.
- Award marks between zero and the question's maximum.
- Explain why marks were awarded or deducted.
- Give constructive improvement feedback.

Return JSON only:

{
  "marks": [
    {
      "questionId": "question-id",
      "awardedMarks": 4,
      "maximumMarks": 5,
      "feedback": "Specific explanation of the awarded mark."
    }
  ],
  "overallFeedback": "General academic feedback.",
  "strengths": ["Strength one"],
  "improvements": ["Improvement one"]
}
    `,
    {
      questions: writtenQuestions.map((question: any) => ({
        id: question.id,
        question: question.question,
        type: question.type,
        marks: Number(question.marks) || 1,
        markingGuide: question.markingGuide || [],
        answer: answers[question.id] ?? "",
      })),
    },
    7000
  );

  if (!Array.isArray(marking.marks)) {
    throw new Error("AI marking returned an invalid marking breakdown.");
  }

  const marksById = new Map(
    marking.marks.map((item: any) => [
      item.questionId,
      item,
    ])
  );

  const breakdown = (result.breakdown || []).map(
    (entry: any) => {
      const aiMark = marksById.get(entry.questionId) as any;

      if (!aiMark) return entry;

      const question = questions.find(
        (item: any) => item.id === entry.questionId
      );

      if (!question) return entry;

      const maximum = Math.max(
        1,
        Number(question.marks) || 1
      );

      const awarded = Math.max(
        0,
        Math.min(
          maximum,
          Number(aiMark.awardedMarks) || 0
        )
      );

      return {
        ...entry,
        awardedMarks: awarded,
        maximumMarks: maximum,
        marked: true,
        correct: null,
        feedback: cleanString(
          aiMark.feedback,
          "AI marking completed."
        ),
      };
    }
  );

  const awardedMarks = breakdown.reduce(
    (sum: number, item: any) =>
      sum + (Number(item.awardedMarks) || 0),
    0
  );

  const maximumMarks = breakdown.reduce(
    (sum: number, item: any) =>
      sum + (Number(item.maximumMarks) || 0),
    0
  );

  const pending = breakdown.filter(
    (item: any) => item.marked === false
  ).length;

  const percentage = maximumMarks
    ? Number(
        ((awardedMarks / maximumMarks) * 100).toFixed(2)
      )
    : 0;

  const fullyMarked = pending === 0;

  const finalResult = {
    ...result,
    breakdown,
    awardedMarks,
    maximumMarks,
    percentage,
    awaitingManualMarking: pending,
    fullyMarked,
    status: fullyMarked ? "marked" : "awaiting_ai_marking",
    passed: fullyMarked
      ? percentage >= Number(result.passingPercentage || 50)
      : null,
    aiFeedback: {
      overall: cleanString(marking.overallFeedback),
      strengths: Array.isArray(marking.strengths)
        ? marking.strengths
        : [],
      improvements: Array.isArray(marking.improvements)
        ? marking.improvements
        : [],
    },
    aiMarkedAt: new Date().toISOString(),
  };

  return {
    success: true,
    result: finalResult,
    feedback: finalResult.aiFeedback,
    marking: {
      completed: fullyMarked,
      pending,
      markedQuestions: marking.marks.length,
    },
  };
}

/* =========================================
   3. AI ACADEMIC ADVISER
========================================= */

async function academicAdvice(payload: any) {
  const history = Array.isArray(payload.history)
    ? payload.history.slice(0, 50)
    : [];

  if (!history.length) {
    throw new Error("No assessment history was supplied.");
  }

  const advice = await askAI(
    `
You are BIOVERSE AI Academic Adviser.

Analyse the student's assessment history.

Identify:
1. Academic strengths.
2. Weak topics and recurring knowledge gaps.
3. Performance trends.
4. Possible causes of poor performance.
5. Specific revision recommendations.
6. A realistic study improvement plan.
7. Recommended next assessment difficulty.

Be encouraging but honest.
Do not exaggerate performance.
Do not invent assessment results.
Distinguish evidence from possible explanations.

Return JSON only:

{
  "summary": "Overall academic analysis",
  "strengths": [],
  "weaknesses": [],
  "knowledgeGaps": [],
  "performanceTrend": "Analysis of progress",
  "recommendations": [],
  "studyPlan": [
    {
      "day": "Day 1",
      "focus": "Revision focus",
      "activity": "Specific activity"
    }
  ],
  "nextSteps": [],
  "encouragement": "Constructive closing message"
}
    `,
    {
      discipline: payload.discipline || "All disciplines",
      level: payload.level || "All levels",
      assessmentHistory: history.map((item: any) => ({
        title: item.title,
        discipline: item.discipline,
        level: item.level,
        percentage: item.percentage,
        passed: item.passed,
        date: item.submittedAt,
        questions: item.questions?.length || 0,
        status: item.status,
        aiFeedback: item.aiFeedback || null,
      })),
    },
    7000
  );

  return {
    success: true,
    advice,
    generatedAt: new Date().toISOString(),
  };
}

/* =========================================
   4. CERTIFICATION REVIEW
========================================= */

async function certificationReview(payload: any) {
  const history = Array.isArray(payload.history)
    ? payload.history
    : [];

  const discipline = cleanString(
    payload.discipline,
    "Biology"
  );

  const level = cleanString(payload.level, "100L");

  const relevant = history.filter(
    (item: any) =>
      item.discipline === discipline &&
      item.level === level &&
      item.status === "marked" &&
      item.fullyMarked === true &&
      item.passed === true
  );

  const average = relevant.length
    ? relevant.reduce(
        (sum: number, item: any) =>
          sum + Number(item.percentage || 0),
        0
      ) / relevant.length
    : 0;

  const review = await askAI(
    `
You are BIOVERSE Academic Certification Adviser.

Review the supplied assessment summary.

The certification requirements are:
- At least three completed and passed assessments.
- Average score of at least 70%.
- At least one practical or mixed assessment.
- All assessments must be fully marked.

Do not invent assessment records.
Do not claim that unverified records are independently authenticated.
Do not issue a real certificate or invent a certificate ID.

Return JSON only:

{
  "eligible": false,
  "message": "Clear eligibility explanation",
  "requirements": [
    {
      "name": "Three passed assessments",
      "met": false,
      "detail": "Explanation"
    }
  ],
  "recommendations": []
}
    `,
    {
      discipline,
      level,
      assessmentCount: relevant.length,
      averagePercentage: Number(average.toFixed(2)),
      hasPracticalOrMixed: relevant.some(
        (item: any) =>
          ["practical", "mixed"].includes(item.type)
      ),
      records: relevant.map((item: any) => ({
        title: item.title,
        type: item.type,
        percentage: item.percentage,
        passed: item.passed,
        fullyMarked: item.fullyMarked,
      })),
    },
    4000
  );

  const eligible =
    relevant.length >= 3 &&
    average >= 70 &&
    relevant.some(
      (item: any) =>
        ["practical", "mixed"].includes(item.type)
    );

  return {
    success: true,
    certificate: {
      eligible,
      verified: false,
      status: eligible
        ? "provisional_eligibility"
        : "not_yet_eligible",
      message: eligible
        ? "You meet the provisional assessment requirements. Your records still require server-side verification before a certificate can be issued."
        : review.message ||
          "You have not yet met all certification requirements.",
      averagePercentage: Number(average.toFixed(2)),
      completedAssessments: relevant.length,
      requirements: review.requirements || [],
      recommendations: review.recommendations || [],
      certificateId: null,
    },
  };
}

/* =========================================
   MAIN EDGE FUNCTION
========================================= */

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (request.method !== "POST") {
    return jsonResponse(
      { success: false, error: "Method not allowed." },
      405
    );
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");

    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error("Supabase server configuration is incomplete.");
    }

    const authorization = request.headers.get("Authorization");

    if (!authorization) {
      return jsonResponse(
        { success: false, error: "Authentication required." },
        401
      );
    }

    const supabase = createClient(
      supabaseUrl,
      supabaseAnonKey,
      {
        global: {
          headers: {
            Authorization: authorization,
          },
        },
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return jsonResponse(
        { success: false, error: "Your session is invalid. Please sign in again." },
        401
      );
    }

    const body = await request.json();

    const action = cleanString(body.action);

    let output: any;

    switch (action) {
      case "generate":
        output = await generateQuestions(body.settings || {});
        break;

      case "mark":
        output = await markAssessment(body.result || {});
        break;

      case "advise":
        output = await academicAdvice(body);
        break;

      case "certify":
        output = await certificationReview(body);
        break;

      default:
        return jsonResponse(
          {
            success: false,
            error: "Unsupported Assessment AI action.",
          },
          400
        );
    }

    return jsonResponse(output);
  } catch (error) {
    console.error("BIOVERSE Assessment AI:", error);

    return jsonResponse(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "An unexpected Assessment AI error occurred.",
      },
      500
    );
  }
});