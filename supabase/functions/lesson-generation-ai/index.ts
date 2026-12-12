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

const visualTypes = [
  "image",
  "labelled",
  "diagram",
  "flowchart",
  "cycle",
  "comparison",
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

function validateVisuals(visuals: unknown) {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!Array.isArray(visuals)) {
    return {
      valid: false,
      count: 0,
      errors: ["Scientific visuals must be an array."],
      warnings,
    };
  }

  visuals.forEach((visual: any, index: number) => {
    const label = `Visual ${index + 1}`;

    if (!visual || typeof visual !== "object") {
      errors.push(`${label} is invalid.`);
      return;
    }

    if (!visualTypes.includes(visual.type)) {
      errors.push(`${label} has an unsupported type.`);
      return;
    }

    if (!clean(visual.title)) {
      errors.push(`${label} is missing its title.`);
    }

    if (visual.type === "image") {
      if (!clean(visual.imageUrl)) {
        errors.push(`${label} is missing its image URL.`);
      }

      if (!clean(visual.alt)) {
        errors.push(`${label} is missing alternative text.`);
      }
    }

    if (
      visual.type === "labelled" ||
      visual.type === "diagram"
    ) {
      if (!Array.isArray(visual.parts) || !visual.parts.length) {
        errors.push(`${label} requires labelled parts.`);
      }
    }

    if (
      visual.type === "flowchart" ||
      visual.type === "cycle"
    ) {
      if (!Array.isArray(visual.steps) || visual.steps.length < 2) {
        errors.push(`${label} requires at least two steps.`);
      }
    }

    if (visual.type === "comparison") {
      if (!Array.isArray(visual.items) || visual.items.length < 2) {
        errors.push(`${label} requires at least two comparison items.`);
      }
    }
  });

  if (visuals.length < 2) {
    warnings.push(
      "The lesson should contain at least two scientific visuals."
    );
  }

  return {
    valid: errors.length === 0,
    count: visuals.length,
    errors,
    warnings,
  };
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
        errors.push(`Doctoral lesson requires ${section}.`);
      }
    }
  }

  if (
    Array.isArray(content.learningObjectives) &&
    content.learningObjectives.length < 3
  ) {
    warnings.push("At least three learning objectives are recommended.");
  }

  if (
    Array.isArray(content.revisionQuestions) &&
    content.revisionQuestions.length < 5
  ) {
    warnings.push("At least five revision questions are recommended.");
  }

  const visualReport = validateVisuals(
    content.diagramsAndIllustrations
  );

  errors.push(...visualReport.errors);
  warnings.push(...visualReport.warnings);

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    visualReport,
    checkedAt: new Date().toISOString(),
  };
}

/* =========================================
   OPTIMISED GEMINI LESSON GENERATION
========================================= */

function getGenerationProfile(level: string) {
  const normalized = normalizeLevel(level);

  if (normalized === "PHD") {
    return {
      outputTokens: 16000,
      depth: "doctoral research depth",
      detail: "Extensive critical analysis, research methodology and original scientific argument.",
    };
  }

  if (
    normalized.includes("500") ||
    normalized.includes("600") ||
    normalized.includes("POSTGRADUATE")
  ) {
    return {
      outputTokens: 14500,
      depth: "advanced postgraduate depth",
      detail: "Specialist knowledge, advanced methods and critical evaluation.",
    };
  }

  if (normalized.includes("400")) {
    return {
      outputTokens: 12500,
      depth: "specialised undergraduate depth",
      detail: "Detailed mechanisms, integration and scientific analysis.",
    };
  }

  if (normalized.includes("300")) {
    return {
      outputTokens: 11500,
      depth: "advanced undergraduate depth",
      detail: "Mechanisms, interpretation and practical applications.",
    };
  }

  if (normalized.includes("200")) {
    return {
      outputTokens: 10500,
      depth: "intermediate undergraduate depth",
      detail: "Detailed concepts, relationships and biological processes.",
    };
  }

  return {
    outputTokens: 9500,
    depth: "foundational undergraduate depth",
    detail: "Clear definitions, basic principles and introductory explanations.",
  };
}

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

  const level = clean(blueprint.academicLevel, "100L");
  const profile = getGenerationProfile(level);

  const doctoralInstruction =
    normalizeLevel(level) === "PHD"
      ? `
Include all six additional doctoral sections:
advancedResearchMethods, criticalLiteratureAnalysis,
researchDesign, scientificArgumentation,
researchEthics, originalResearchDevelopment.
Each must contain substantial relevant academic content.
`
      : "";

  const instructions = `
You are BIOVERSE, an expert university-level scientific educator.

Generate a complete, accurate and academically rigorous lesson.

CURRICULUM
Course: ${clean(blueprint.courseCode)} - ${clean(blueprint.courseTitle)}
Discipline: ${clean(blueprint.discipline)}
Level: ${level}
Module: ${clean(blueprint.moduleTitle)}
Topic: ${clean(blueprint.title)}

Topic description:
${clean(blueprint.description, "No additional description supplied.")}

Required academic depth: ${profile.depth}
Teaching approach: ${profile.detail}

Course description:
${clean(blueprint.courseDescription, "Not supplied.")}

Course learning outcomes:
${JSON.stringify(blueprint.courseLearningOutcomes || [])}

ACADEMIC RULES
- Teach the exact curriculum topic.
- Explain unfamiliar terminology.
- Build explanations progressively.
- Explain relevant biological and scientific mechanisms.
- Include equations, symbols and units where applicable.
- Include worked calculations where appropriate.
- Provide meaningful scientific examples.
- Explain practical and real-world applications.
- Identify and correct common misconceptions.
- Provide revision questions with answers and explanations.
- Include a useful lesson summary.
- Use credible, verifiable scientific references.
- Never invent publications, authors or experimental findings.
- Avoid unrelated topics.
- Match the specified academic level.
- Maintain scientific accuracy and sufficient teaching depth.

CONTENT EFFICIENCY
Avoid repeating the same explanation in multiple sections.
Use concise but complete paragraphs.
Use structured objects for complex explanations.
Do not add unnecessary introductions or decorative text.
Prioritise useful teaching content over repetition.

SCIENTIFIC VISUALS
Generate at least TWO meaningful visuals in diagramsAndIllustrations.

Supported formats:

IMAGE:
{
  "type":"image",
  "title":"Title",
  "description":"Description",
  "imageUrl":"Verified URL",
  "alt":"Accessible description",
  "caption":"Caption",
  "explanation":"Scientific explanation"
}

LABELLED OR DIAGRAM:
{
  "type":"labelled",
  "title":"Title",
  "description":"Description",
  "parts":[
    {"label":"Structure","description":"Function"}
  ],
  "explanation":"Scientific explanation"
}

FLOWCHART OR CYCLE:
{
  "type":"flowchart",
  "title":"Title",
  "description":"Description",
  "steps":[
    {"title":"Stage one","description":"Explanation"},
    {"title":"Stage two","description":"Explanation"}
  ],
  "explanation":"Scientific explanation"
}

COMPARISON:
{
  "type":"comparison",
  "title":"Title",
  "description":"Description",
  "items":[
    {"title":"First subject","features":["Feature one","Feature two"]},
    {"title":"Second subject","features":["Feature one","Feature two"]}
  ],
  "explanation":"Scientific explanation"
}

VISUAL RULES
- Visuals must teach relevant scientific concepts.
- Explain every visual.
- Use accurate terminology and structures.
- Never invent image URLs.
- If a verified image is unavailable, create a labelled diagram,
  flowchart, cycle or comparison instead.
- Do not use meaningless decorative visuals.

${doctoralInstruction}
`;
  const outputFormat = `
Return valid JSON only.

Required arrays:
${requiredSections.join(", ")}

For doctoral lessons, also include:
${doctoralSections.join(", ")}

Use informative structured objects where appropriate.
Every section must contain useful academic content.
Do not return Markdown fences or commentary.
`;

  const startedAt = Date.now();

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
                  `${outputFormat}\n\nGenerate the complete lesson for this curriculum topic.`,
              },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.35,
          maxOutputTokens: profile.outputTokens,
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
      "The lesson reached its generation limit. Please retry."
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
    generationTimeMs: Date.now() - startedAt,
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
    (field) => !clean(blueprint[field])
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
        generation_time_ms: generated.generationTimeMs,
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
      generationTimeMs: generated.generationTimeMs,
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