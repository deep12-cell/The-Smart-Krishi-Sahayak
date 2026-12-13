import "dotenv/config";
import express from "express";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { WebSocketServer, WebSocket } from "ws";
import {
  GoogleGenAI,
  ImageTask,
  LiveServerMessage,
  Modality,
  ThinkingLevel,
  Type,
} from "@google/genai";
import {
  CROP_DISEASES,
  CropId,
  DiseaseClassInfo,
  getCropById,
  getDiseasesForCrop,
  SUPPORTED_CROPS,
} from "./src/data/cropKnowledge.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

// Shared standard Gemini client (v1 default in SDK 3.x)
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Dedicated v1beta client for Decisions API (gemini-decision-1)
const decisionsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Dedicated v1beta client for Live API (gemini-4-live-translate)
const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Dedicated v1beta client with extended timeout for Nano Banana 3 layered SVG
const imageBetaAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    apiVersion: "v1beta",
    timeout: 300_000,
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Helpers
function ensureApiKey(): string | null {
  if (!process.env.GEMINI_API_KEY) {
    return "GEMINI_API_KEY is not configured on the server. Please add it in Settings > Secrets.";
  }
  return null;
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const statusMatch = raw.match(/\b(400|401|403|404|429|500|503)\b/);
  const status = statusMatch ? Number(statusMatch[1]) : 500;

  if (status === 429 || raw.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      message:
        "Quota limit or paid-tier requirement reached for this model. You can attach a billing-enabled API key in Settings > Secrets or retry shortly.",
    };
  }
  if (status === 403 || raw.includes("PERMISSION_DENIED") || raw.includes("API_KEY_INVALID")) {
    return {
      status: 403,
      message:
        "API key permission denied or invalid. Please verify your Gemini API key in Settings > Secrets.",
    };
  }
  return { status, message: raw || "Unexpected Gemini API error." };
}

function stripDataUrl(input: string): { base64: string; mimeType: string } {
  const match = input.match(/^data:([^;]+);base64,(.+)$/);
  if (match) {
    return { mimeType: match[1], base64: match[2] };
  }
  return { mimeType: "image/jpeg", base64: input };
}

function cosineSimilarity(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

// In-memory cache of gemini-embedding-2 vectors for our 19 validated disease profiles
let catalogEmbeddingsCache: Map<string, number[]> | null = null;

async function getCatalogEmbeddings(): Promise<Map<string, number[]>> {
  if (catalogEmbeddingsCache && catalogEmbeddingsCache.size === CROP_DISEASES.length) {
    return catalogEmbeddingsCache;
  }

  const contents = CROP_DISEASES.map((d) => {
    const crop = getCropById(d.cropId);
    return [
      `Crop: ${crop?.name.en ?? d.cropId} (${crop?.name.hi ?? ""})`,
      `Class: ${d.name.en} / ${d.name.hi}`,
      `Type: ${d.pathogenType.en}`,
      `Visual Criteria: ${d.shortCriteria}`,
      `Symptoms EN: ${d.symptoms.en.join("; ")}`,
      `Symptoms HI: ${d.symptoms.hi.join("; ")}`,
      d.embeddingSummary,
    ].join("\n");
  });

  const result = await ai.models.embedContent({
    model: "gemini-embedding-2",
    contents,
  });

  const vectors = result.embeddings ?? [];
  if (vectors.length !== CROP_DISEASES.length) {
    throw new Error("Embedding service returned an unexpected number of catalog vectors.");
  }

  const map = new Map<string, number[]>();
  CROP_DISEASES.forEach((d, idx) => {
    const vals = vectors[idx]?.values;
    if (vals && vals.length > 0) {
      map.set(d.id, vals);
    }
  });
  catalogEmbeddingsCache = map;
  return map;
}

const app = express();
app.use(express.json({ limit: "20mb" }));

// 1. Metadata & Supported Crops Endpoint
app.get("/api/crops", (_req, res) => {
  res.json({
    crops: SUPPORTED_CROPS.map((crop) => ({
      ...crop,
      classes: getDiseasesForCrop(crop.id).map((d) => ({
        id: d.id,
        name: d.name,
        isHealthy: d.isHealthy,
      })),
    })),
  });
});

// 2. Real AI-Based Crop Disease Detection
// Uses Gemini Decisions API (gemini-decision-1) for calibrated leaf verification,
// clarity scoring, validated class classification, and severity scoring,
// followed by Gemini Vision/Text (gemini-4-hydrogen or gemini-4-carbon HIGH thinking)
// for leaf-specific observations & educational guidance.
app.post("/api/detect-disease", async (req, res) => {
  const keyErr = ensureApiKey();
  if (keyErr) return res.status(500).json({ error: keyErr });

  try {
    const { cropId, imageBase64, mimeType: rawMime, language = "en", deepAnalysis = false } =
      req.body ?? {};

    const crop = getCropById(String(cropId));
    if (!crop || !crop.supported) {
      return res.status(400).json({
        status: "unsupported_crop",
        error:
          language === "hi"
            ? "चयनित फसल के लिए प्रशिक्षित रोग पहचान मॉडल अभी उपलब्ध नहीं है।"
            : "Disease detection is not yet supported for the selected crop.",
      });
    }

    if (!imageBase64 || typeof imageBase64 !== "string") {
      return res.status(400).json({
        error:
          language === "hi"
            ? "कृपया विश्लेषण के लिए पत्ती की फोटो अपलोड करें।"
            : "Please upload a leaf photograph for analysis.",
      });
    }

    const parsed = stripDataUrl(imageBase64);
    const mimeType = rawMime || parsed.mimeType || "image/jpeg";
    const base64Data = parsed.base64;

    const validClasses = getDiseasesForCrop(crop.id as CropId);
    const classCriteria: Record<string, string> = {};
    for (const cls of validClasses) {
      classCriteria[cls.id] = `${cls.name.en}: ${cls.shortCriteria}`;
    }
    classCriteria["uncertain_other"] =
      "Leaf shows symptoms that do not clearly match any of the listed classes, is a different crop species, or is too ambiguous to classify reliably.";

    const clarityLevels = [
      "Unusable: very blurry, dark, overexposed, or leaf is tiny/obstructed.",
      "Fair: leaf is visible but focus, lighting, or framing limits fine symptom inspection.",
      "Clear: leaf blade and surface markings are clearly visible in decent lighting.",
      "Sharp diagnostic detail: well-lit, crisp focus showing veins, spots, or pustules clearly.",
    ];

    const severityLevels = [
      "None / Healthy: clean green foliage with no visible disease lesions.",
      "Mild early signs: isolated small spots covering less than 10% of the visible leaf.",
      "Moderate spread: clear lesions or blotches affecting roughly 10% to 35% of leaf area.",
      "Severe foliar damage: extensive coalescing blight, rust, or necrosis over 35% of the leaf.",
    ];

    // Stage 1: Calibrated zero-output-token Decisions API call (gemini-decision-1)
    const decisionResult = await decisionsAi.decisions.create({
      model: "gemini-decision-1",
      input: [
        {
          type: "text",
          text: `Selected crop by farmer: ${crop.name.en} (${crop.scientificName}). Evaluate this uploaded photograph strictly and honestly.\n`,
        },
        {
          type: "image",
          data: base64Data,
          mime_type: mimeType,
          resolution: "high",
        },
      ],
      questions: {
        is_crop_leaf: {
          type: "noul",
          instructions:
            "Does this photograph clearly show a real plant or crop leaf as the main subject?",
          criteria: {
            true_description:
              "A genuine photograph of plant foliage or a crop leaf (healthy or diseased).",
            false_description:
              "A person, animal, vehicle, text document, indoor furniture, blank wall, cartoon, or completely unrelated object.",
          },
        },
        matches_selected_crop: {
          type: "noul",
          instructions: `Is the visible plant leaf reasonably consistent with ${crop.name.en} (${crop.scientificName}) foliage?`,
          criteria: {
            true_description: `Leaf shape, venation, and structure are consistent with ${crop.name.en} or closely plausible field foliage.`,
            false_description: `Clearly a completely different plant type or non-plant object unrelated to ${crop.name.en}.`,
          },
        },
        image_clarity: {
          type: "score",
          instructions:
            "How clear and diagnostically suitable is the photograph for inspecting leaf surface symptoms?",
          criteria: clarityLevels,
        },
        disease_class: {
          type: "choice",
          instructions: `Classify this ${crop.name.en} leaf strictly into one of the validated disease/healthy classes, or choose uncertain_other if unclear or unmatched.`,
          criteria: classCriteria,
        },
        severity_level: {
          type: "score",
          instructions: "How severe are the visible foliar disease symptoms on the leaf?",
          criteria: severityLevels,
        },
      },
    });

    const answers = decisionResult.answers;
    if (!answers) {
      return res.status(400).json({
        error: "The image could not be evaluated due to content or safety constraints.",
      });
    }

    const isLeafAns = answers.is_crop_leaf;
    const cropMatchAns = answers.matches_selected_crop;
    const clarityAns = answers.image_clarity;
    const diseaseAns = answers.disease_class;
    const severityAns = answers.severity_level;

    const leafProbability = isLeafAns?.type === "noul" ? isLeafAns.noul : 0;
    const cropMatchProbability = cropMatchAns?.type === "noul" ? cropMatchAns.noul : 0.5;
    const clarityScore = clarityAns?.type === "score" ? clarityAns.score : 0;
    const clarityNormalized = clarityScore / (clarityLevels.length - 1);
    const severityScore = severityAns?.type === "score" ? severityAns.score : 0;
    const severityNormalized = severityScore / (severityLevels.length - 1);

    const topClarityIdx =
      clarityAns?.type === "score"
        ? Number(
            Object.entries(clarityAns.probabilities).sort(([, a], [, b]) => b - a)[0]?.[0] ?? 0
          )
        : 0;
    const topSeverityIdx =
      severityAns?.type === "score"
        ? Number(
            Object.entries(severityAns.probabilities).sort(([, a], [, b]) => b - a)[0]?.[0] ?? 0
          )
        : 0;

    // Gate 1: Reject non-leaf or extremely blurry images honestly
    if (leafProbability < 0.55 || clarityScore < 0.85) {
      return res.json({
        status: "invalid_image",
        cropId: crop.id,
        cropName: crop.name,
        leafProbability,
        clarityScore: clarityNormalized,
        clarityLabel: clarityLevels[topClarityIdx],
        reason:
          leafProbability < 0.55
            ? {
                en: "The uploaded photograph does not appear to clearly show a crop leaf. Please capture a close-up daylight photo of a single leaf.",
                hi: "अपलोड की गई फोटो में फसल की पत्ती स्पष्ट रूप से दिखाई नहीं दे रही है। कृपया दिन की रोशनी में एक पत्ती की नजदीकी फोटो लें।",
              }
            : {
                en: "The uploaded photograph is too blurry or poorly lit to inspect leaf symptoms reliably. Please retake the photo in bright natural daylight.",
                hi: "अपलोड की गई फोटो बहुत धुंधली या कम रोशनी वाली है, जिससे लक्षणों की सही जाँच संभव नहीं है। कृपया साफ प्राकृतिक रोशनी में दोबारा फोटो लें।",
              },
      });
    }

    const predictedChoice = diseaseAns?.type === "choice" ? diseaseAns.choice : "uncertain_other";
    const confidence = diseaseAns?.type === "choice" ? diseaseAns.confidence : 0;
    const probabilities =
      diseaseAns?.type === "choice" ? diseaseAns.probabilities : ({} as Record<string, number>);

    const rankedProbabilities = Object.entries(probabilities)
      .map(([classId, prob]) => {
        const info = validClasses.find((c) => c.id === classId);
        return {
          id: classId,
          name: info
            ? info.name
            : { en: "Uncertain / Other Class", hi: "अनिश्चित / अन्य वर्ग" },
          probability: prob,
          isHealthy: info?.isHealthy ?? false,
        };
      })
      .sort((a, b) => b.probability - a.probability);

    // Gate 2: Uncertain or mismatched crop
    if (
      predictedChoice === "uncertain_other" ||
      confidence < 0.45 ||
      cropMatchProbability < 0.35
    ) {
      return res.json({
        status: "uncertain",
        cropId: crop.id,
        cropName: crop.name,
        leafProbability,
        cropMatchProbability,
        clarityScore: clarityNormalized,
        confidence,
        probabilities: rankedProbabilities,
        reason:
          cropMatchProbability < 0.35
            ? {
                en: `This leaf does not clearly match ${crop.name.en} foliage, or the symptoms fall outside the validated classes for ${crop.name.en}. Please verify your selected crop or consult an agricultural expert.`,
                hi: `यह पत्ती ${crop.name.hi} की पत्तियों से स्पष्ट मेल नहीं खाती या इसके लक्षण ${crop.name.hi} के प्रमाणित वर्गों से बाहर हैं। कृपया चुनी गई फसल की जाँच करें या कृषि विशेषज्ञ से सलाह लें।`,
              }
            : {
                en: "The AI model is uncertain about the exact disease class from this single photograph. Please try a sharper photo showing both healthy and affected margins, and consult a local KVK expert.",
                hi: "इस एक फोटो से AI मॉडल सटीक रोग वर्ग को लेकर अनिश्चित है। कृपया स्वस्थ और प्रभावित दोनों हिस्सों को दिखाते हुए स्पष्ट फोटो अपलोड करें तथा स्थानीय KVK विशेषज्ञ से परामर्श लें।",
              },
      });
    }

    const matchedClass: DiseaseClassInfo | undefined = validClasses.find(
      (c) => c.id === predictedChoice
    );
    if (!matchedClass) {
      return res.json({
        status: "uncertain",
        cropId: crop.id,
        cropName: crop.name,
        leafProbability,
        clarityScore: clarityNormalized,
        confidence,
        probabilities: rankedProbabilities,
        reason: {
          en: "Predicted class could not be matched to a validated crop class. Please consult an agricultural specialist.",
          hi: "अनुमानित वर्ग किसी प्रमाणित फसल वर्ग से मेल नहीं खा सका। कृपया कृषि विशेषज्ञ से परामर्श लें।",
        },
      });
    }

    // Stage 2: Tailored Visual Observation & Optional High-Thinking Agronomy Report
    const langInstruction =
      language === "hi"
        ? "Write all text fields in clear, natural, respectful Hindi (Devanagari script) suitable for Indian farmers."
        : "Write all text fields in clear, plain, practical English suitable for farmers and agronomy students.";

    const visionPrompt = `You are Smart Krishi Sahayak, an agricultural plant pathology educator.
The farmer selected crop: ${crop.name.en} (${crop.scientificName}).
Our calibrated image classifier (gemini-decision-1) identified:
- Predicted Class: ${matchedClass.name.en} (${matchedClass.isHealthy ? "Healthy Leaf" : matchedClass.pathogenType.en})
- Calibrated Confidence: ${(confidence * 100).toFixed(1)}%
- Visual Severity Index: ${severityScore.toFixed(2)} / 3.00 (${severityLevels[topSeverityIdx]})

Carefully inspect the uploaded leaf image and respond with JSON containing:
1. visualObservation: 2-3 concrete sentences describing what is actually visible on THIS uploaded leaf image (colors, spots, edges, texture).
2. tailoredAdvice: 2-3 practical educational next steps (scouting, irrigation hygiene, canopy airflow, or when to show a sample to KVK). STRICT SAFETY RULE: Do NOT recommend specific chemical pesticide brand names or chemical dosages.
3. deepReasoning: ${
      deepAnalysis
        ? "A thorough structured differential agronomy analysis (4-6 sentences) covering: (a) why the visual traits align with this class vs. lookalike stress/nutrient issues, (b) environmental/weather triggers to check in the field, and (c) a practical 48-hour field verification checklist before visiting an agricultural officer."
        : "Leave as an empty string."
    }

${langInstruction}`;

    const analysisModel = deepAnalysis ? "gemini-4-carbon" : "gemini-4-hydrogen";
    let visualObservation = "";
    let tailoredAdvice: string[] = [];
    let deepReasoning = "";
    let deepThinkingNote: string | null = null;

    try {
      const visionResponse = await ai.models.generateContent({
        model: analysisModel,
        contents: {
          parts: [
            { inlineData: { mimeType, data: base64Data } },
            { text: visionPrompt },
          ],
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              visualObservation: { type: Type.STRING },
              tailoredAdvice: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              deepReasoning: { type: Type.STRING },
            },
            required: ["visualObservation", "tailoredAdvice", "deepReasoning"],
          },
          ...(deepAnalysis
            ? { thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH } }
            : {}),
        },
      });

      const parsedJson = JSON.parse((visionResponse.text ?? "{}").trim());
      visualObservation = parsedJson.visualObservation || "";
      tailoredAdvice = Array.isArray(parsedJson.tailoredAdvice)
        ? parsedJson.tailoredAdvice
        : [];
      deepReasoning = parsedJson.deepReasoning || "";
    } catch (visionErr) {
      const formatted = formatGeminiError(visionErr);
      if (deepAnalysis && (formatted.status === 429 || formatted.status === 403)) {
        deepThinkingNote =
          language === "hi"
            ? "गहन चिंतन मॉडल (gemini-4-carbon) के लिए बिलिंग-सक्षम API कुंजी आवश्यक है। कैलिब्रेटेड रोग पहचान परिणाम नीचे दिखाया गया है।"
            : "Deep Thinking mode (gemini-4-carbon) requires a billing-enabled API key in Settings > Secrets. Showing calibrated disease detection results below.";
      } else {
        throw visionErr;
      }
    }

    return res.json({
      status: "detected",
      cropId: crop.id,
      cropName: crop.name,
      disease: {
        id: matchedClass.id,
        isHealthy: matchedClass.isHealthy,
        name: matchedClass.name,
        pathogenType: matchedClass.pathogenType,
        symptoms: matchedClass.symptoms,
        educationalCare: matchedClass.educationalCare,
        prevention: matchedClass.prevention,
        favorableSeason: matchedClass.favorableSeason,
      },
      metrics: {
        confidence,
        leafProbability,
        cropMatchProbability,
        clarityScore: clarityNormalized,
        clarityLabel: clarityLevels[topClarityIdx],
        severityScore: severityNormalized,
        severityRaw: severityScore,
        severityLabel: severityLevels[topSeverityIdx],
      },
      probabilities: rankedProbabilities,
      visualObservation,
      tailoredAdvice,
      deepReasoning: deepAnalysis ? deepReasoning : "",
      deepThinkingUsed: deepAnalysis && !deepThinkingNote,
      deepThinkingNote,
    });
  } catch (err) {
    const formatted = formatGeminiError(err);
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

// 3. Dedicated Calibrated Field Risk & Triage Scorer (gemini-decision-1)
app.post("/api/triage-score", async (req, res) => {
  const keyErr = ensureApiKey();
  if (keyErr) return res.status(500).json({ error: keyErr });

  try {
    const { cropId, notes, weather, irrigation, imageBase64, mimeType } = req.body ?? {};
    const crop = getCropById(String(cropId));
    if (!crop) {
      return res.status(400).json({ error: "Please select a valid supported crop." });
    }
    if (!notes || typeof notes !== "string" || notes.trim().length < 5) {
      return res.status(400).json({ error: "Please enter brief field observations (at least 5 characters)." });
    }

    const contextPayload = {
      crop: crop.name.en,
      scientific_name: crop.scientificName,
      recent_weather: weather || "Unknown",
      irrigation_method: irrigation || "Unknown",
      farmer_observations: notes.trim(),
    };

    const inputBlocks: Array<
      | { type: "text"; text: string }
      | { type: "image"; data: string; mime_type: string; resolution: "medium" }
    > = [{ type: "text", text: JSON.stringify(contextPayload) + "\n" }];

    if (imageBase64 && typeof imageBase64 === "string") {
      const parsed = stripDataUrl(imageBase64);
      inputBlocks.push({
        type: "image",
        data: parsed.base64,
        mime_type: mimeType || parsed.mimeType || "image/jpeg",
        resolution: "medium",
      });
    }

    const urgencyRubric = [
      "Low / Routine Monitoring: normal crop growth or minimal cosmetic marks.",
      "Watch Closely: mild early stress; scout again in 3-5 days and verify moisture.",
      "Moderate Priority: active foliar symptoms likely spreading; review field hygiene and consult extension desk.",
      "High Urgency: rapid blight/rust risk conditions; consult Krishi Vigyan Kendra (KVK) promptly.",
    ];

    const result = await decisionsAi.decisions.create({
      model: "gemini-decision-1",
      input: inputBlocks,
      questions: {
        fungal_weather_risk: {
          type: "noul",
          instructions:
            "Do the reported weather, irrigation, and symptoms indicate elevated fungal or oomycete disease spread risk?",
          criteria: {
            true_description:
              "Humid, foggy, wet, or overhead-watered conditions paired with spotting, blight, mildew, or rust signs.",
            false_description: "Dry conditions or symptoms unrelated to fungal spread.",
          },
        },
        moisture_or_drainage_stress: {
          type: "noul",
          instructions:
            "Do the observations suggest waterlogging, poor drainage, or moisture-stress involvement?",
        },
        kvk_expert_visit_needed: {
          type: "noul",
          instructions:
            "Should the farmer prioritize consulting an agricultural officer or KVK soon to verify diagnosis?",
          criteria: {
            true_description: "Spreading lesions, fast-moving blight, rust stripes, or multi-plant decline.",
            false_description: "Healthy plants or isolated minor cosmetic marks.",
          },
        },
        primary_stress_category: {
          type: "choice",
          instructions:
            "What is the most likely primary stress category described by the field notes and optional image?",
          criteria: {
            fungal_or_blight: "Fungal rust, leaf blast, early/late blight, leaf mold, mildew, or septoria spots.",
            bacterial_disease: "Water-soaked wavy leaf margin stripes or bacterial ooze blight.",
            nutrient_or_soil: "Uniform chlorosis, interveinal yellowing, stunted growth from nutrient imbalance.",
            water_or_heat_stress: "Wilting, scorching, root suffocation from drought or waterlogging.",
            healthy_normal: "No significant disease or stress reported.",
          },
        },
        urgency_score: {
          type: "score",
          instructions: "Rate the overall field triage urgency on this ordered rubric.",
          criteria: urgencyRubric,
        },
      },
    });

    const answers = result.answers;
    if (!answers) {
      return res.status(400).json({ error: "Could not compute triage decision." });
    }

    const urgency = answers.urgency_score;
    const category = answers.primary_stress_category;
    const fungal = answers.fungal_weather_risk;
    const moisture = answers.moisture_or_drainage_stress;
    const kvk = answers.kvk_expert_visit_needed;

    const urgencyScore = urgency?.type === "score" ? urgency.score : 0;
    const topLevelIdx =
      urgency?.type === "score"
        ? Number(Object.entries(urgency.probabilities).sort(([, a], [, b]) => b - a)[0]?.[0] ?? 0)
        : 0;

    return res.json({
      cropName: crop.name,
      urgency: {
        rawScore: urgencyScore,
        maxScore: urgencyRubric.length - 1,
        normalized: urgencyScore / (urgencyRubric.length - 1),
        topLevelLabel: urgencyRubric[topLevelIdx],
        confidence: urgency?.type === "score" ? urgency.confidence : 0,
      },
      primaryCategory:
        category?.type === "choice"
          ? {
              id: category.choice,
              confidence: category.confidence,
              probabilities: category.probabilities,
            }
          : null,
      checks: [
        {
          id: "fungal_weather_risk",
          probability: fungal?.type === "noul" ? fungal.noul : 0,
          confidence: fungal?.type === "noul" ? fungal.confidence : 0,
        },
        {
          id: "moisture_or_drainage_stress",
          probability: moisture?.type === "noul" ? moisture.noul : 0,
          confidence: moisture?.type === "noul" ? moisture.confidence : 0,
        },
        {
          id: "kvk_expert_visit_needed",
          probability: kvk?.type === "noul" ? kvk.noul : 0,
          confidence: kvk?.type === "noul" ? kvk.confidence : 0,
        },
      ],
    });
  } catch (err) {
    const formatted = formatGeminiError(err);
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

// 4. Smart Semantic & Multimodal Disease Search (gemini-embedding-2)
app.post("/api/semantic-match", async (req, res) => {
  const keyErr = ensureApiKey();
  if (keyErr) return res.status(500).json({ error: keyErr });

  try {
    const { query = "", cropFilter = "all", imageBase64, mimeType } = req.body ?? {};
    const trimmedQuery = typeof query === "string" ? query.trim() : "";

    if (!trimmedQuery && !imageBase64) {
      return res
        .status(400)
        .json({ error: "Provide a symptom description or upload a leaf photo to search." });
    }

    const catalogVectors = await getCatalogEmbeddings();

    // Build multimodal embedding input for gemini-embedding-2
    const queryContents: Array<
      string | { inlineData: { data: string; mimeType: string } }
    > = [];
    if (trimmedQuery) {
      queryContents.push(trimmedQuery);
    }
    if (imageBase64 && typeof imageBase64 === "string") {
      const parsed = stripDataUrl(imageBase64);
      queryContents.push({
        inlineData: {
          data: parsed.base64,
          mimeType: mimeType || parsed.mimeType || "image/jpeg",
        },
      });
    }

    const embedRes = await ai.models.embedContent({
      model: "gemini-embedding-2",
      contents: queryContents,
    });

    const queryVectors = (embedRes.embeddings ?? [])
      .map((e) => e.values ?? [])
      .filter((v) => v.length > 0);

    if (queryVectors.length === 0) {
      return res.status(500).json({ error: "Failed to compute query embedding." });
    }

    // Average normalized vectors if both text and image were provided
    const dim = queryVectors[0].length;
    const combinedQuery = new Array<number>(dim).fill(0);
    for (const vec of queryVectors) {
      let norm = 0;
      for (let i = 0; i < dim; i++) norm += vec[i] * vec[i];
      const invNorm = norm > 0 ? 1 / Math.sqrt(norm) : 1;
      for (let i = 0; i < dim; i++) {
        combinedQuery[i] += vec[i] * invNorm;
      }
    }

    const candidates =
      cropFilter && cropFilter !== "all"
        ? CROP_DISEASES.filter((d) => d.cropId === cropFilter)
        : CROP_DISEASES;

    const ranked = candidates
      .map((disease) => {
        const vec = catalogVectors.get(disease.id);
        const similarity = vec ? cosineSimilarity(combinedQuery, vec) : 0;
        const crop = getCropById(disease.cropId);
        return {
          id: disease.id,
          cropId: disease.cropId,
          cropName: crop?.name ?? { en: disease.cropId, hi: disease.cropId },
          isHealthy: disease.isHealthy,
          name: disease.name,
          pathogenType: disease.pathogenType,
          symptoms: disease.symptoms,
          educationalCare: disease.educationalCare,
          favorableSeason: disease.favorableSeason,
          similarity,
        };
      })
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 6);

    return res.json({
      model: "gemini-embedding-2",
      matches: ranked,
    });
  } catch (err) {
    const formatted = formatGeminiError(err);
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

// 5. Multi-Turn Krishi Sahayak Agronomy Chatbot (gemini-4-hydrogen & gemini-4-carbon HIGH thinking)
app.post("/api/chat", async (req, res) => {
  const keyErr = ensureApiKey();
  if (keyErr) return res.status(500).json({ error: keyErr });

  try {
    const {
      messages = [],
      language = "en",
      cropContext = "",
      useDeepThinking = false,
    } = req.body ?? {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Message history is required." });
    }

    const latest = messages[messages.length - 1];
    if (!latest?.text || typeof latest.text !== "string") {
      return res.status(400).json({ error: "Latest user message text is required." });
    }

    const history = messages.slice(0, -1).map((m: { role: string; text: string }) => ({
      role: m.role === "model" ? "model" : "user",
      parts: [{ text: String(m.text || "") }],
    }));

    const selectedCrop = cropContext ? getCropById(String(cropContext)) : null;

    const systemInstruction = `You are Smart Krishi Sahayak — a respectful, practical, scientifically accurate farming assistant for Indian farmers and agricultural students.
- Supported primary crops: Wheat, Rice, Maize, Potato, and Tomato (you may also answer general sustainable agriculture questions).
${selectedCrop ? `- The farmer is currently viewing crop context: ${selectedCrop.name.en} (${selectedCrop.name.hi}, ${selectedCrop.season.en}).` : ""}
- Language preference: Reply in ${language === "hi" ? "clear, warm Hindi (Devanagari script)" : "clear, plain English"}, unless the user writes clearly in the other language, in which case match their language cleanly.
- Safety & Ethics Rule (MANDATORY): Provide practical educational crop-care, irrigation awareness, scouting tips, and cultural disease prevention (crop rotation, spacing, drainage, certified seeds, mulching). NEVER prescribe specific chemical pesticide dosages, brand names, or unverified chemical spray mixtures. Always encourage confirming suspected crop diseases and treatment plans with a qualified agricultural expert or local Krishi Vigyan Kendra (KVK).
- Keep responses well-structured, concise, and easy to read on mobile and desktop.`;

    const modelName = useDeepThinking ? "gemini-4-carbon" : "gemini-4-hydrogen";

    const chat = ai.chats.create({
      model: modelName,
      history,
      config: {
        systemInstruction,
        ...(useDeepThinking
          ? { thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH } }
          : {}),
      },
    });

    const response = await chat.sendMessage({
      message: latest.text,
    });

    return res.json({
      reply: response.text ?? "",
      modelUsed: modelName,
      deepThinking: Boolean(useDeepThinking),
    });
  } catch (err) {
    const formatted = formatGeminiError(err);
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

// 6. Editable Field Guide & Poster Layer Studio (gemini-nano-banana-3 on v1beta, ImageTask.SVG_LAYERING)
app.post("/api/editable-layers", async (req, res) => {
  const keyErr = ensureApiKey();
  if (keyErr) return res.status(500).json({ error: keyErr });

  try {
    const {
      cropId = "wheat",
      topic = "Leaf Disease Awareness Poster",
      customFocus = "",
      language = "en",
    } = req.body ?? {};

    const crop = getCropById(String(cropId));
    const cropLabel = crop ? `${crop.name.en} (${crop.scientificName})` : "Wheat";

    const prompt = `Create a clean, modern, flat vector educational agricultural poster in layered SVG format for "Smart Krishi Sahayak".
Subject: ${cropLabel} — ${String(topic)}.
${customFocus ? `Specific focus note: ${String(customFocus)}.` : ""}
Visual style: Crisp botanical editorial poster in fresh forest green (#166534), crisp white (#FFFFFF), soft sage (#E8F4EA), and warm harvest light-yellow (#FEF3C7).
Structure requirements:
- Organize the SVG into 4 to 6 clearly named semantic <g id="..."> layers (for example: background_frame, crop_illustration, symptom_callouts, care_icons, title_typography, advisory_footer).
- Include clear editable <text> elements with readable labels (${language === "hi" ? "use simple English or clean bilingual titles suitable for SVG text editing" : "clean English educational labels"}) showing the crop title, key visual sign to check, and an advisory note "Confirm with KVK Expert".
- Balanced 4:3 composition with crisp geometric shapes and botanical leaf vectors, no clutter.`;

    const response = await imageBetaAi.models.generateContent({
      model: "gemini-nano-banana-3",
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
        imageConfig: {
          task: ImageTask.SVG_LAYERING,
        },
      },
    });

    let svgMarkup = "";
    let previewUrl = "";

    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
      if (part.thought) continue;
      if (part.inlineData?.data) {
        const mime = part.inlineData.mimeType ?? "";
        if (mime === "image/svg+xml") {
          svgMarkup = Buffer.from(part.inlineData.data, "base64").toString("utf-8");
        } else if (mime.startsWith("image/")) {
          previewUrl = `data:${mime};base64,${part.inlineData.data}`;
        }
      }
    }

    if (!svgMarkup) {
      return res.status(502).json({
        error: "Layered SVG generation did not return an image/svg+xml layer payload.",
      });
    }

    return res.json({
      svg: svgMarkup,
      previewUrl,
      model: "gemini-nano-banana-3",
    });
  } catch (err) {
    const formatted = formatGeminiError(err);
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

// Create HTTP server & WebSocket bridge for Live Speech-to-Speech Translation (gemini-4-live-translate)
const server = http.createServer(app);
const translateWss = new WebSocketServer({ noServer: true });

server.on("upgrade", (request, socket, head) => {
  const url = new URL(request.url || "/", `http://${request.headers.host || "localhost"}`);
  if (url.pathname === "/ws/translate") {
    translateWss.handleUpgrade(request, socket, head, (ws) => {
      translateWss.emit("connection", ws, request);
    });
  }
});

translateWss.on("connection", async (clientWs: WebSocket, request: http.IncomingMessage) => {
  if (!process.env.GEMINI_API_KEY) {
    clientWs.send(
      JSON.stringify({
        error: "GEMINI_API_KEY is not configured on the server.",
      })
    );
    clientWs.close();
    return;
  }

  const url = new URL(request.url || "/", `http://${request.headers.host || "localhost"}`);
  const targetLang = url.searchParams.get("targetLang") === "hi" ? "hi" : "en";

  let liveSession: Awaited<ReturnType<typeof liveAi.live.connect>> | null = null;
  let closed = false;

  try {
    liveSession = await liveAi.live.connect({
      model: "gemini-4-live-translate",
      config: {
        responseModalities: [Modality.AUDIO],
        inputAudioTranscription: {},
        outputAudioTranscription: {},
        translationConfig: {
          targetLanguageCode: targetLang,
          echoTargetLanguage: false,
        },
        systemInstruction:
          "Translate agricultural and farming terms accurately, including crop names (wheat/गेहूँ, rice/धान, maize/मक्का, potato/आलू, tomato/टमाटर), rust/रतुआ, blight/झुलसा, irrigation/सिंचाई, and Krishi Vigyan Kendra.",
      },
      callbacks: {
        onopen: () => {
          if (clientWs.readyState === WebSocket.OPEN) {
            clientWs.send(JSON.stringify({ ready: true, targetLang }));
          }
        },
        onmessage: (message: LiveServerMessage) => {
          if (clientWs.readyState !== WebSocket.OPEN) return;
          const content = message.serverContent;
          if (content?.inputTranscription?.text) {
            clientWs.send(
              JSON.stringify({ inputTranscript: content.inputTranscription.text })
            );
          }
          if (content?.outputTranscription?.text) {
            clientWs.send(
              JSON.stringify({ outputTranscript: content.outputTranscription.text })
            );
          }
          if (content?.interrupted) {
            clientWs.send(JSON.stringify({ interrupted: true }));
          }
          for (const part of content?.modelTurn?.parts ?? []) {
            if (part.inlineData?.data) {
              clientWs.send(JSON.stringify({ audio: part.inlineData.data }));
            }
          }
        },
        onerror: (errEvent) => {
          if (clientWs.readyState === WebSocket.OPEN) {
            clientWs.send(
              JSON.stringify({
                error:
                  (errEvent as { message?: string })?.message ||
                  "Live translation session encountered an error.",
              })
            );
          }
        },
        onclose: () => {
          if (!closed && clientWs.readyState === WebSocket.OPEN) {
            clientWs.send(JSON.stringify({ closed: true }));
            clientWs.close();
          }
        },
      },
    });
  } catch (err) {
    const formatted = formatGeminiError(err);
    if (clientWs.readyState === WebSocket.OPEN) {
      clientWs.send(JSON.stringify({ error: formatted.message }));
      clientWs.close();
    }
    return;
  }

  clientWs.on("message", (raw) => {
    if (!liveSession || closed) return;
    try {
      const msg = JSON.parse(raw.toString());
      if (msg.audio && typeof msg.audio === "string") {
        liveSession.sendRealtimeInput({
          audio: { data: msg.audio, mimeType: "audio/pcm;rate=16000" },
        });
      }
    } catch {
      // ignore malformed frame
    }
  });

  clientWs.on("close", () => {
    closed = true;
    try {
      liveSession?.close();
    } catch {
      // ignore close error
    }
  });
});

// Mount Vite dev server or production static files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*path}", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Smart Krishi Sahayak server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
