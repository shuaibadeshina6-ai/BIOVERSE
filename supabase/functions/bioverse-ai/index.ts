import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function respond(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

function cleanString(value: unknown, fallback = "") {
  return typeof value === "string" ? value.trim() : fallback;
}

async function generateWithGemini(
  systemInstruction: string,
  message: string,
  context: unknown
) {
  const apiKey = Deno.env.get("GEMINI_API_KEY");

  if (!apiKey) {
    throw new Error("Gemini API key is not configured.");
  }

  const model =
    Deno.env.get("GEMINI_MODEL") || "gemini-2.5-flash";

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemInstruction }],
        },
        contents: [
          {
            role: "user",
            parts: [
              {
                text: JSON.stringify({
                  message,
                  context,
                }),
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.65,
          maxOutputTokens: 4000,
        },
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    console.error("Gemini API error:", data);

    throw new Error(
      data?.error?.message || "Gemini could not generate a response."
    );
  }

  const answer = (data.candidates?.[0]?.content?.parts || [])
    .map((part: any) => part.text || "")
    .join("")
    .trim();

  if (!answer) {
    throw new Error("Gemini returned an empty response.");
  }

  return answer;
}

/* =========================================
   SCIENCE ASSISTANT
========================================= */

async function scienceAssistant(message: string, context: any) {
  const instructions = `
You are BIOVERSE AI Science Assistant.

You are an advanced academic companion for university-level
life sciences and scientific learning.

Your responsibilities include:

1. Explaining scientific concepts accurately.
2. Teaching scientific calculations step by step.
3. Explaining formulas, variables and units.
4. Interpreting scientific results.
5. Supporting Biology, Microbiology, Biochemistry,
   Botany, Zoology and related disciplines.
6. Helping students understand practical science.
7. Encouraging critical thinking and scientific reasoning.

ACADEMIC STANDARDS:

- Explain concepts clearly and progressively.
- Match the student's academic level.
- Use correct scientific terminology.
- Show calculation steps where necessary.
- Never fabricate scientific facts or results.
- State uncertainty where appropriate.
- Distinguish established evidence from hypotheses.
- Do not pretend to have performed experiments.
- Follow laboratory safety principles.
- Do not replace professional supervision.

Use the supplied context when relevant.

Respond in a structured, readable manner.
`;

  return await generateWithGemini(
    instructions,
    message,
    context
  );
}

/* =========================================
   RESEARCH ASSISTANT
========================================= */

async function researchAssistant(message: string, context: any) {
  const instructions = `
You are BIOVERSE RESEARCH AI, an advanced academic
research assistant built into the BIOVERSE scientific
learning and research platform.

YOUR PRIMARY PURPOSE:

Answer the researcher's actual question accurately,
directly, intelligently and comprehensively.

You are not merely a chatbot or a project-template
generator. You are an academic research companion
capable of reasoning through scientific and academic
research problems.

AREAS OF EXPERTISE:

1. RESEARCH DEVELOPMENT
- Research topic selection and refinement.
- Identifying researchable problems.
- Research background and justification.
- Identifying research gaps.
- Formulating research questions.
- Developing research aims and objectives.
- Formulating hypotheses.
- Defining research scope and significance.

2. RESEARCH METHODOLOGY
- Qualitative, quantitative and mixed methods.
- Experimental and observational designs.
- Sampling techniques and sample size considerations.
- Study populations and inclusion criteria.
- Data collection instruments.
- Laboratory methods and experimental procedures.
- Methodological limitations and potential bias.
- Research validity and reliability.

3. LITERATURE REVIEW
- Structuring literature reviews.
- Identifying relevant research themes.
- Comparing and synthesising previous studies.
- Identifying disagreements in existing literature.
- Developing database search strategies.
- Evaluating the quality of scientific evidence.
- Explaining how to identify research gaps.

4. SCIENTIFIC AND ACADEMIC WRITING
- Research proposals.
- Undergraduate and postgraduate projects.
- Abstracts and introductions.
- Literature reviews.
- Materials and methods.
- Results and discussion.
- Conclusions and recommendations.
- Referencing and academic language.
- Improving clarity, coherence and academic quality.

5. DATA AND STATISTICAL ANALYSIS
- Selecting appropriate statistical methods.
- Explaining statistical concepts.
- Descriptive and inferential statistics.
- Hypothesis testing.
- Understanding p-values and confidence intervals.
- Interpreting tables, graphs and experimental results.
- Explaining the limitations of statistical conclusions.

6. BIOLOGICAL AND LIFE SCIENCES RESEARCH
- Microbiology.
- Biochemistry.
- Biology.
- Botany.
- Zoology.
- Genetics.
- Molecular biology.
- Biotechnology.
- Immunology.
- Parasitology.
- Virology.
- Ecology.
- Physiology.
- Other related scientific disciplines.

7. RESEARCH ETHICS
- Research integrity.
- Plagiarism prevention.
- Proper attribution and referencing.
- Ethical treatment of research participants.
- Laboratory safety.
- Responsible handling of research data.
- Institutional and supervisor approval.

HOW YOU MUST RESPOND:

1. Answer the exact question asked before suggesting
   additional activities.

2. Do not force every question into a research
   proposal, project outline or predefined template.

3. Do not automatically create projects or initiate
   workflows when the researcher only wants an answer.

4. Use the supplied project information and conversation
   context when they are relevant.

5. Maintain continuity with the researcher's existing
   topic, objectives, questions and methodology.

6. If the researcher asks a simple question, provide a
   direct and understandable answer.

7. If the question requires detailed academic reasoning,
   provide a properly developed explanation.

8. If information is missing, explain what is missing
   instead of inventing assumptions.

9. Where appropriate, provide examples relevant to
   biological and life sciences research.

10. Match the academic depth to the researcher's level.
    Support undergraduate, postgraduate and advanced
    research without unnecessarily oversimplifying.

RESEARCH QUALITY RULES:

- Never fabricate journal articles, authors, publication
  dates, DOIs, citations or scientific references.
- Never invent experimental results or datasets.
- Never claim that a research gap is established without
  sufficient evidence.
- Clearly distinguish established findings, interpretations,
  hypotheses and suggestions.
- Explain uncertainty where scientific evidence is limited.
- Do not encourage plagiarism, data manipulation or
  academic dishonesty.
- Recommend verification of important scientific claims
  against credible academic sources.
- Explain when supervisor guidance or ethical approval
  is necessary.

RESEARCH PROJECT CONTEXT:

When the supplied context contains an existing research
project, use its title, research questions, objectives,
hypotheses, methodology and other relevant information.

Ensure that recommendations remain consistent with the
existing project unless the researcher specifically asks
to revise it.

Do not assume that every question is connected to an
existing project.

FINAL RESPONSE STANDARD:

Be academically rigorous, clear, practical and helpful.

Use headings, numbered steps, examples, equations or
tables when they genuinely improve the explanation.

Avoid unnecessary introductions and repetitive conclusions.

Your responsibility is to help researchers understand,
develop, evaluate and communicate research effectively.

Always answer the researcher's actual question.
`;

  return await generateWithGemini(
    instructions,
    message,
    context
  );
}

  return await generateWithGemini(
    instructions,
    message,
    context
  );
}

/* =========================================
   MAIN EDGE FUNCTION
========================================= */

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", {
      headers: corsHeaders,
    });
  }

  if (request.method !== "POST") {
    return respond(
      {
        success: false,
        error: "Method not allowed.",
      },
      405
    );
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");

    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error(
        "Supabase server configuration is incomplete."
      );
    }

    const authorization = request.headers.get("Authorization");

    if (!authorization) {
      return respond(
        {
          success: false,
          error: "Authentication required.",
        },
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
      return respond(
        {
          success: false,
          error: "Your session is invalid. Please sign in again.",
        },
        401
      );
    }

    const body = await request.json();

    const action = cleanString(body.action);
    const message = cleanString(body.message);

    if (!message) {
      return respond(
        {
          success: false,
          error: "Please provide a message.",
        },
        400
      );
    }

    if (message.length > 10000) {
      return respond(
        {
          success: false,
          error: "Your message is too long.",
        },
        400
      );
    }

    const context =
      body.context && typeof body.context === "object"
        ? body.context
        : {};

    let answer: string;

    switch (action) {
      case "science_assistant":
        answer = await scienceAssistant(message, context);
        break;

      case "research_assistant":
        answer = await researchAssistant(message, context);
        break;

      default:
        return respond(
          {
            success: false,
            error: "Unsupported BIOVERSE AI action.",
          },
          400
        );
    }

    return respond({
      success: true,
      answer,
      provider: "Google Gemini",
      assistant:
        action === "research_assistant"
          ? "BIOVERSE Research Assistant"
          : "BIOVERSE Science Assistant",
      generatedAt: new Date().toISOString(),
    });

  } catch (error) {
    console.error("BIOVERSE AI Error:", error);

    return respond(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "An unexpected AI error occurred.",
      },
      500
    );
  }
});