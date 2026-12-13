import React, { useState } from "react";
import { CheckSquare, Loader2 } from "lucide-react";
import { CropId, Language, SUPPORTED_CROPS } from "../../data/cropKnowledge";
import { TRANSLATIONS } from "../../data/translations";

interface TriageResult {
  cropName: { en: string; hi: string };
  urgency: {
    rawScore: number;
    maxScore: number;
    normalized: number;
    topLevelLabel: string;
    confidence: number;
  };
  primaryCategory: {
    id: string;
    confidence: number;
    probabilities: Record<string, number>;
  } | null;
  checks: Array<{
    id: string;
    probability: number;
    confidence: number;
  }>;
}

const CHECK_LABELS: Record<string, { en: string; hi: string }> = {
  fungal_weather_risk: {
    en: "Elevated Fungal / Blight Weather Risk",
    hi: "फफूँद / झुलसा मौसम जोखिम",
  },
  moisture_or_drainage_stress: {
    en: "Moisture or Drainage Stress Signal",
    hi: "नमी या जल निकासी तनाव संकेत",
  },
  kvk_expert_visit_needed: {
    en: "Prompt KVK / Agronomist Verification Advised",
    hi: "त्वरित KVK / कृषि विशेषज्ञ जाँच की सलाह",
  },
};

const CATEGORY_LABELS: Record<string, { en: string; hi: string }> = {
  fungal_or_blight: { en: "Fungal / Blight Infection", hi: "फफूँद / झुलसा संक्रमण" },
  bacterial_disease: { en: "Bacterial Disease", hi: "जीवाणु जनित रोग" },
  nutrient_or_soil: { en: "Nutrient / Soil Imbalance", hi: "पोषक तत्व / मिट्टी असंतुलन" },
  water_or_heat_stress: { en: "Water / Heat Stress", hi: "पानी / गर्मी का तनाव" },
  healthy_normal: { en: "Healthy / Routine", hi: "स्वस्थ / सामान्य" },
};

export function FieldTriageTool({
  language,
  selectedCrop,
}: {
  language: Language;
  selectedCrop: CropId;
}) {
  const t = TRANSLATIONS[language].tools.triage;

  const [cropId, setCropId] = useState<CropId>(selectedCrop);
  const [weather, setWeather] = useState(t.weatherOptions[0]);
  const [irrigation, setIrrigation] = useState(t.irrigationOptions[1]);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TriageResult | null>(null);

  const runTriage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (notes.trim().length < 5) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/triage-score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cropId, weather, irrigation, notes }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Field triage evaluation failed.");
        return;
      }
      setResult(data as TriageResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error during triage.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-[#142617]">{t.title}</h3>
        <p className="mt-1 text-sm text-[#425545] leading-relaxed">{t.desc}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={runTriage}
          className="lg:col-span-6 p-5 rounded-xl bg-white border border-[#DCE8D9] space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#394D3C] mb-1">
                {language === "hi" ? "फसल" : "Crop"}
              </label>
              <select
                value={cropId}
                onChange={(e) => setCropId(e.target.value as CropId)}
                className="w-full px-3 py-2 rounded-lg border border-[#DCE8D9] bg-[#FAFCF8] text-xs text-[#142617]"
              >
                {SUPPORTED_CROPS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name[language]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#394D3C] mb-1">
                {t.weatherLabel}
              </label>
              <select
                value={weather}
                onChange={(e) => setWeather(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#DCE8D9] bg-[#FAFCF8] text-xs text-[#142617]"
              >
                {t.weatherOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#394D3C] mb-1">
                {t.irrigationLabel}
              </label>
              <select
                value={irrigation}
                onChange={(e) => setIrrigation(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#DCE8D9] bg-[#FAFCF8] text-xs text-[#142617]"
              >
                {t.irrigationOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#394D3C] mb-1.5">
              {t.notesLabel}
            </label>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.notesPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE8D9] bg-[#FAFCF8] text-sm text-[#142617] focus:outline-none focus:border-[#166534]"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-900"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || notes.trim().length < 5}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] disabled:opacity-45 cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <CheckSquare className="w-4 h-4" />
            )}
            <span>{loading ? t.evaluatingBtn : t.evaluateBtn}</span>
          </button>
        </form>

        <div className="lg:col-span-6 p-5 rounded-xl bg-white border border-[#DCE8D9] min-h-[280px]">
          {!result && !loading && (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4 text-sm text-[#546857]">
              {language === "hi"
                ? "कैलिब्रेटेड जोखिम स्कोर और हाँ/नहीं संकेत देखने के लिए खेत का विवरण दर्ज करें।"
                : "Enter your field notes and weather conditions to receive calibrated urgency scoring and yes/no checks."}
            </div>
          )}

          {loading && (
            <div className="h-full flex flex-col items-center justify-center py-12">
              <Loader2 className="w-7 h-7 animate-spin text-[#166534] mb-2" />
              <span className="text-xs text-[#4C6150]">{t.evaluatingBtn}</span>
            </div>
          )}

          {result && !loading && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4 pb-4 border-b border-[#ECF3EB]">
                <div>
                  <div className="text-xs text-[#546857]">{t.riskScoreLabel}</div>
                  <div className="mt-1 text-2xl font-bold font-mono tabular-nums text-[#142617]">
                    {result.urgency.rawScore.toFixed(2)}
                    <span className="text-xs font-normal text-[#546857]">
                      {" "}
                      / {result.urgency.maxScore}.0
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#425545] leading-snug">
                    {result.urgency.topLevelLabel}
                  </p>
                </div>

                {result.primaryCategory && (
                  <div>
                    <div className="text-xs text-[#546857]">
                      {t.primaryCategoryLabel}
                    </div>
                    <div className="mt-1 text-base font-bold text-[#166534]">
                      {CATEGORY_LABELS[result.primaryCategory.id]?.[language] ||
                        result.primaryCategory.id}
                    </div>
                    <div className="mt-1 text-xs font-mono tabular-nums text-[#546857]">
                      {language === "hi" ? "विश्वास" : "Confidence"}:{" "}
                      {(result.primaryCategory.confidence * 100).toFixed(1)}%
                    </div>
                  </div>
                )}
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#425545] mb-3">
                  {t.checksTitle}
                </h4>
                <div className="space-y-3">
                  {result.checks.map((chk) => {
                    const pct = chk.probability * 100;
                    const isHigh = chk.probability >= 0.55;
                    return (
                      <div key={chk.id} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-[#17291A]">
                            {CHECK_LABELS[chk.id]?.[language] || chk.id}
                          </span>
                          <span className="font-mono tabular-nums font-semibold text-[#142617]">
                            {pct.toFixed(0)}% ({isHigh ? (language === "hi" ? "हाँ" : "Yes") : language === "hi" ? "नहीं" : "No"})
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-[#ECF3EB] overflow-hidden">
                          <div
                            className={`h-full ${isHigh ? "bg-[#B45309]" : "bg-[#166534]"}`}
                            style={{ width: `${Math.max(3, pct)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
