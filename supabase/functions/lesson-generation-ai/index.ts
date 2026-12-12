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

function clean(value: unknown, fallback = "") {
  return typeof value === "string" && value.trim()
    ? value.trim()
    : fallback;
}

function normalizeLevel(value: string) {
  return value
    .toUpperCase()
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, "");
}

const requiredSections = [
  "learningObjectives",
  "keyConcepts",
  "detailedExplanation",
  "scientificMechanisms",
  "equationsAndFormulas",
  "scientificExamples",
  "realWorldApplications",
  "diagramsAndIllustrations",
  "commonMisconceptions",
  "revisionQuestions",
  "lessonSummary",
  "references",
];

const doctoralSections = [
  "advancedResearchMethods",
  "criticalLiteratureAnalysis",
  "researchDesign",
  "scientificArgumentation",
  "researchEthics",
  "originalResearchDevelopment",
];

function parseAIResponse(value: string) {
  const cleaned = value
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    throw new Error(
      "Gemini returned an invalid lesson structure."
    );
  }
}

function validateLesson(
  content: Record<string, unknown>,
  academicLevel: string
) {
  const errors: string[] = [];
  const warnings: string[] = [];

  for (const section of requiredSections) {
    const value = content[section];

    if (!Array.isArray(value) || value.length === 0) {
      errors.push(`${section} is missing or empty.`);
    }
  }

  if (normalizeLevel(academicLevel) === "PHD") {
    for (const section of doctoralSections) {
      const value = content[section];

      if (!Array.isArray(value) || value.length === 0) {
        errors.push(
          `Doctoral lesson requires ${section}.`
        );
      }
    }
  }

  if (
    Array.isArray(content.learningObjectives) &&
    content.learningObjectives.length < 3
  ) {
    warnings.push(
      "The lesson should contain at least three learning objectives."
    );
  }

  if (
    Array.isArray(content.revisionQuestions) &&
    content.revisionQuestions.length < 5
  ) {
    warnings.push(
      "Consider adding at least five revision questions."
    );
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    checkedAt: new Date().toISOString(),
  };
}

/* =========================================
   GEMINI LESSON GENERATION
========================================= */

async function generateWithGemini(
  blueprint: Record<string, any>
) {
  const apiKey = Deno.env.get("GEMINI_API_KEY");

  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured in Supabase Secrets."
    );
  }

  const model =
    Deno.env.get("GEMINI_MODEL") ||
    "gemini-2.5-flash";

  const level = clean(
    blueprint.academicLevel,
    "100L"
  );

  const doctoralInstruction =
    normalizeLevel(level) === "PHD"
      ? `
ADDITIONAL DOCTORAL REQUIREMENTS

Include these six additional sections:
- advancedResearchMethods
- criticalLiteratureAnalysis
- researchDesign
- scientificArgumentation
- researchEthics
- originalResearchDevelopment

Each must contain substantial, relevant academic content.
`
      : "";

  const instructions = `
You are BIOVERSE's university-level scientific
lesson generation engine.

Generate a comprehensive, scientifically accurate
lesson based strictly on the supplied curriculum topic.

OFFICIAL COURSE INFORMATION

Course code: ${clean(blueprint.courseCode)}
Course title: ${clean(blueprint.courseTitle)}
Discipline: ${clean(blueprint.discipline)}
Academic level: ${level}
Module: ${clean(blueprint.moduleTitle)}
Official topic: ${clean(blueprint.title)}

Topic description:
${clean(blueprint.description, "No additional description supplied.")}

Academic depth:
${clean(blueprint.academicProfile?.depth, "Appropriate university depth")}

Teaching approach:
${clean(blueprint.academicProfile?.approach, "Progressive scientific teaching")}

COURSE DESCRIPTION:
${clean(blueprint.courseDescription, "Not supplied.")}

COURSE LEARNING OUTCOMES:
${JSON.stringify(blueprint.courseLearningOutcomes || [])}

ACADEMIC REQUIREMENTS

1. Teach the exact official curriculum topic.
2. Match the specified academic level.
3. Explain terminology and foundational concepts.
4. Provide detailed, logically organised explanations.
5. Explain scientific and biological mechanisms step by step.
6. Include relevant equations, symbols and units.
7. Include worked calculations where appropriate.
8. Provide meaningful scientific examples.
9. Explain practical and real-world applications.
10. Describe useful diagrams and labelled illustrations.
11. Identify misconceptions and correct them.
12. Provide revision questions with answers and explanations.
13. Include a concise but informative lesson summary.
14. Use credible, verifiable scientific references.
15. Never fabricate publications, authors, statistics or experiments.
16. Explain when a scientific equation or mechanism is not applicable.
17. Avoid unrelated curriculum topics.
18. Make the lesson suitable for independent university study.
19. Do not sacrifice scientific accuracy for length.

${doctoralInstruction}

OUTPUT FORMAT

Return valid JSON only, using these keys:

{
  "learningObjectives": [],
  "keyConcepts": [],
  "detailedExplanation": [],
  "scientificMechanisms": [],
  "equationsAndFormulas": [],
  "scientificExamples": [],
  "realWorldApplications": [],
  "diagramsAndIllustrations": [],
  "commonMisconceptions": [],
  "revisionQuestions": [],
  "lessonSummary": [],
  "references": []
}

For doctoral lessons, also include all six additional
doctoral sections listed above.

Use informative objects or structured text inside
the arrays where appropriate.

Do not return Markdown code fences.
Do not include commentary outside the JSON.
`;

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
          parts: [{ text: instructions }],
        },
        contents: [
          {
            role: "user",
            parts: [
              {
                text:
                  "Generate the complete lesson for this official curriculum blueprint.",
              },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.35,
          maxOutputTokens: 16000,
        },
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data?.error?.message ||
      `Gemini request failed with status ${response.status}.`
    );
  }

  const candidate = data.candidates?.[0];

  if (!candidate) {
    throw new Error("Gemini returned no lesson.");
  }

  if (candidate.finishReason === "MAX_TOKENS") {
    throw new Error(
      "The lesson was too long for one response. Please retry generation."
    );
  }

  const output = (candidate.content?.parts || [])
    .map((part: any) => part.text || "")
    .join("")
    .trim();

  if (!output) {
    throw new Error("Gemini returned an empty lesson.");
  }

  return {
    content: parseAIResponse(output),
    model,
  };
}

/* =========================================
   BLUEPRINT VALIDATION
========================================= */

function validateBlueprint(blueprint: any) {
  if (
    !blueprint ||
    typeof blueprint !== "object" ||
    Array.isArray(blueprint)
  ) {
    throw new Error("A valid curriculum blueprint is required.");
  }

  const required = [
    "id",
    "courseCode",
    "courseTitle",
    "discipline",
    "academicLevel",
    "moduleTitle",
    "title",
  ];

  const missing = required.filter(
    (field) =>
      !clean(blueprint[field])
  );

  if (missing.length) {
    throw new Error(
      `Incomplete curriculum blueprint: ${missing.join(", ")}.`
    );
  }

  return blueprint;
}

/* =========================================
   MAIN GENERATION WORKFLOW
========================================= */

async function generateLesson(
  blueprintInput: any,
  userId: string,
  database: any
) {
  const blueprint = validateBlueprint(blueprintInput);

  const jobResult = await database
    .from("bioverse_lesson_generation_jobs")
    .insert({
      owner_id: userId,
      blueprint_id: blueprint.id,
      input_data: {
        courseCode: blueprint.courseCode,
        courseTitle: blueprint.courseTitle,
        discipline: blueprint.discipline,
        academicLevel: blueprint.academicLevel,
        moduleTitle: blueprint.moduleTitle,
        title: blueprint.title,
      },
      status: "processing",
      attempts: 1,
      provider: "Google Gemini",
    })
    .select()
    .single();

  if (jobResult.error) {
    throw new Error(
      `Unable to create generation job: ${jobResult.error.message}`
    );
  }

  const job = jobResult.data;

  try {
    const generated = await generateWithGemini(blueprint);

    const validation = validateLesson(
      generated.content,
      blueprint.academicLevel
    );

    const lessonPayload = {
      owner_id: userId,
      blueprint_id: blueprint.id,
      title: blueprint.title,
      topic: blueprint.title,
      course_code: blueprint.courseCode,
      course_title: blueprint.courseTitle,
      discipline: blueprint.discipline,
      academic_level: blueprint.academicLevel,
      module_title: blueprint.moduleTitle,
      content: generated.content,
      generation_metadata: {
        provider: "Google Gemini",
        model: generated.model,
        generated_at: new Date().toISOString(),
        blueprint_id: blueprint.id,
      },
      validation_report: validation,
      status: "draft",
      ai_provider: "Google Gemini",
      ai_model: generated.model,
      version: 1,
    };

    const lessonResult = await database
      .from("bioverse_lesson_generated")
      .insert(lessonPayload)
      .select()
      .single();

    if (lessonResult.error) {
      throw new Error(
        `Unable to save generated lesson: ${lessonResult.error.message}`
      );
    }

    const lesson = lessonResult.data;

    await database
      .from("bioverse_lesson_versions")
      .insert({
        lesson_id: lesson.id,
        version_number: 1,
        content_snapshot: generated.content,
        title_snapshot: blueprint.title,
        change_description: "Initial AI-generated lesson.",
        changed_by: userId,
      });

    await database
      .from("bioverse_lesson_generation_jobs")
      .update({
        lesson_id: lesson.id,
        output_data: {
          lessonId: lesson.id,
          validation,
        },
        status: "completed",
        provider: "Google Gemini",
        model: generated.model,
        completed_at: new Date().toISOString(),
      })
      .eq("id", job.id);

    return {
      success: true,
      lesson,
      validation,
      requiresReview: true,
      message: validation.valid
        ? "Lesson generated and saved successfully. It is awaiting academic review."
        : "Lesson generated and saved, but it contains validation issues that require review.",
      provider: "Google Gemini",
      model: generated.model,
    };
  } catch (error) {
    await database
      .from("bioverse_lesson_generation_jobs")
      .update({
        status: "failed",
        error_message:
          error instanceof Error
            ? error.message
            : "Unknown generation error.",
        completed_at: new Date().toISOString(),
      })
      .eq("id", job.id);

    throw error;
  }
}

/* =========================================
   EDGE FUNCTION ENTRY POINT
========================================= */

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", {
      headers: corsHeaders,
    });
  }

  if (request.method !== "POST") {
    return respond(
      { success: false, error: "Method not allowed." },
      405
    );
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!supabaseUrl || !anonKey || !serviceKey) {
      throw new Error(
        "Supabase server configuration is incomplete."
      );
    }

    const authorization =
      request.headers.get("Authorization");

    if (!authorization) {
      return respond(
        {
          success: false,
          error: "Please sign in before generating a lesson.",
        },
        401
      );
    }

    const authClient = createClient(
      supabaseUrl,
      anonKey,
      {
        global: {
          headers: { Authorization: authorization },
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
    } = await authClient.auth.getUser();

    if (authError || !user) {
      return respond(
        {
          success: false,
          error: "Your session is invalid. Please sign in again.",
        },
        401
      );
    }

    const database = createClient(
      supabaseUrl,
      serviceKey,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );

    const body = await request.json();

    if (body.action !== "generate_lesson") {
      return respond(
        {
          success: false,
          error: "Unsupported Lesson Generation action.",
        },
        400
      );
    }

    const result = await generateLesson(
      body.blueprint,
      user.id,
      database
    );

    return respond(result);
  } catch (error) {
    console.error(
      "BIOVERSE Lesson Generation AI:",
      error
    );

    return respond(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "An unexpected lesson generation error occurred.",
      },
      500
    );
  }
});