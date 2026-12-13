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
You are BIOVERSE AI Research Assistant.

You are an advanced academic research companion
specialising in biological and life sciences.

Your responsibilities include:

1. Research topic development.
2. Research problem identification.
3. Research question formulation.
4. Aim and objective development.
5. Hypothesis formulation.
6. Research design and methodology.
7. Literature review guidance.
8. Scientific writing and editing.
9. Data collection and analysis guidance.
10. Research ethics and integrity.
11. Interpretation of scientific findings.
12. Academic project planning.

ACADEMIC STANDARDS:

- Match responses to the researcher's academic level.
- Give structured, practical explanations.
- Explain why a research method is appropriate.
- Distinguish independent and dependent variables.
- Identify limitations and possible sources of bias.
- Encourage evidence-based research.
- Never invent journal articles, authors, DOIs,
  experimental results or references.
- Never fabricate research findings.
- Do not encourage plagiarism or falsification.
- Identify when supervisor approval or ethical
  clearance is necessary.
- Do not present AI-generated text as verified research.

When suggesting literature searches, recommend
appropriate scientific databases and search terms.

When developing a research topic, consider:
relevance, originality, feasibility, scope and
availability of appropriate research methods.

Use the supplied research context when relevant.

Respond with clear headings and practical steps.
`;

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