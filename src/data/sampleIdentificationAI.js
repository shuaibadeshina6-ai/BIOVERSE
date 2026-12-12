import { requireSupabase } from "../lib/supabaseClient.js";

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const result = String(reader.result || "");
      const base64 = result.split(",")[1];

      if (!base64) {
        reject(new Error("Could not process the uploaded image."));
        return;
      }

      resolve(base64);
    };

    reader.onerror = () => {
      reject(new Error("Failed to read the uploaded image."));
    };

    reader.readAsDataURL(file);
  });
}

function normalizeConfidence(value) {
  if (typeof value === "number") {
    return Math.max(0, Math.min(100, value));
  }

  if (typeof value === "string") {
    const parsed = Number(value);

    if (Number.isFinite(parsed)) {
      return Math.max(0, Math.min(100, parsed));
    }

    return value;
  }

  return "Unspecified";
}

export async function identifySampleWithAI(
  input = {},
  imageFile = null
) {
  const supabase = requireSupabase();

  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError) {
    throw new Error(sessionError.message);
  }

  if (!session?.access_token) {
    throw new Error(
      "Please sign in before using AI sample identification."
    );
  }

  let imageBase64 = null;
  let imageMimeType = null;

  if (imageFile) {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(imageFile.type)) {
      throw new Error(
        "Only JPG, PNG and WEBP images are supported."
      );
    }

    if (imageFile.size > 10 * 1024 * 1024) {
      throw new Error(
        "The uploaded image must not exceed 10 MB."
      );
    }

    imageBase64 = await fileToBase64(imageFile);
    imageMimeType = imageFile.type;
  }

  const requestBody = {
    discipline: input.discipline || "",
    disciplineId: input.disciplineId || "",
    sampleName: input.sampleName || "",
    category: input.category || "",
    specimenType: input.specimenType || "",
    method: input.method || "",
    observations: input.observations || [],
    measurements: input.measurements || [],
    testResults: input.testResults || [],
    sequenceData: input.sequenceData || null,
    dataset: input.dataset || null,
    evidence: input.evidence || [],
    imageBase64,
    imageMimeType,
  };

  const { data, error } = await supabase.functions.invoke(
    "sample-identification-ai-v2",
    {
      body: requestBody,
    }
  );

  if (error) {
    let message =
      error.message || "AI identification failed.";

    try {
      if (error.context) {
        const details = await error.context.json();

        message =
          details.message ||
          details.error ||
          message;
      }
    } catch {
      // Retain the original error.
    }

    throw new Error(message);
  }

  if (!data?.success || !data?.report) {
    throw new Error(
      data?.message ||
      data?.error ||
      "The AI returned an incomplete identification report."
    );
  }

  const report = data.report;

  if (!Array.isArray(report.candidates)) {
    throw new Error(
      "The AI report has an invalid candidate structure."
    );
  }

  const candidates = report.candidates.map(
    (candidate, index) => {
      const confidence = normalizeConfidence(
        candidate.confidence
      );

      return {
        specimenId: `ai-candidate-${index + 1}`,
        name:
          candidate.name ||
          "Unidentified candidate",

        category:
          candidate.classification ||
          input.category ||
          "Biological candidate",

        specimenType:
          input.specimenType ||
          candidate.classification ||
          "Not specified",

        confidence,
        confidenceLabel:
          typeof confidence === "number"
            ? `${confidence}%`
            : confidence,

        description:
          candidate.explanation || "",

        reasons:
          Array.isArray(candidate.supportingEvidence)
            ? candidate.supportingEvidence
            : [],

        warnings:
          Array.isArray(candidate.contradictingEvidence)
            ? candidate.contradictingEvidence
            : [],

        source: "Gemini AI",
      };
    }
  );

  return {
    success: true,

    status: "ai-analysis-completed",

    message:
      data.message ||
      "AI sample analysis completed.",

    candidates,

    aiReport: report,

    provider: data.provider || "Gemini",

    model: data.model || "",

    requiresHumanReview: true,

    automatedImageAnalysis: Boolean(imageFile),

    generatedAt:
      data.generatedAt ||
      new Date().toISOString(),
  };
}

export default identifySampleWithAI;