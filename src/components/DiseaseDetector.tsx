import React, { useRef, useState } from "react";
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  ImagePlus,
  Loader2,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  CropId,
  getCropById,
  getDiseasesForCrop,
  Language,
  SUPPORTED_CROPS,
} from "../data/cropKnowledge";
import { TRANSLATIONS } from "../data/translations";
import { CropBotanicalIcon } from "./CropIcons";

interface RankedProbability {
  id: string;
  name: { en: string; hi: string };
  probability: number;
  isHealthy: boolean;
}

interface DetectionResult {
  status: "detected" | "invalid_image" | "uncertain" | "unsupported_crop";
  cropId: CropId;
  cropName: { en: string; hi: string };
  reason?: { en: string; hi: string };
  leafProbability?: number;
  clarityScore?: number;
  clarityLabel?: string;
  confidence?: number;
  probabilities?: RankedProbability[];
  disease?: {
    id: string;
    isHealthy: boolean;
    name: { en: string; hi: string };
    pathogenType: { en: string; hi: string };
    symptoms: { en: string[]; hi: string[] };
    educationalCare: { en: string[]; hi: string[] };
    prevention: { en: string[]; hi: string[] };
    favorableSeason: { en: string; hi: string };
  };
  metrics?: {
    confidence: number;
    leafProbability: number;
    cropMatchProbability: number;
    clarityScore: number;
    clarityLabel: string;
    severityScore: number;
    severityRaw: number;
    severityLabel: string;
  };
  visualObservation?: string;
  tailoredAdvice?: string[];
  deepReasoning?: string;
  deepThinkingUsed?: boolean;
  deepThinkingNote?: string | null;
}

interface DiseaseDetectorProps {
  language: Language;
  selectedCrop: CropId;
  onSelectCrop: (crop: CropId) => void;
}

export function DiseaseDetector({
  language,
  selectedCrop,
  onSelectCrop,
}: DiseaseDetectorProps) {
  const t = TRANSLATIONS[language].detect;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageMime, setImageMime] = useState<string>("image/jpeg");
  const [fileName, setFileName] = useState<string>("");
  const [deepAnalysis, setDeepAnalysis] = useState<boolean>(false);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const activeCropInfo = getCropById(selectedCrop)!;
  const activeCropClasses = getDiseasesForCrop(selectedCrop);

  const handleFileSelected = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setErrorMsg(
        language === "hi"
          ? "कृपया केवल वैध इमेज फ़ाइल (JPG, PNG, WebP) अपलोड करें।"
          : "Please upload a valid image file (JPG, PNG, or WebP)."
      );
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      setErrorMsg(
        language === "hi"
          ? "फोटो का आकार 12MB से कम होना चाहिए।"
          : "Please choose an image smaller than 12MB."
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
      setImageMime(file.type || "image/jpeg");
      setFileName(file.name);
      setErrorMsg(null);
      setResult(null);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelected(file);
  };

  const clearImage = () => {
    setImagePreview(null);
    setFileName("");
    setResult(null);
    setErrorMsg(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleCropChange = (cropId: CropId) => {
    onSelectCrop(cropId);
    setResult(null);
    setErrorMsg(null);
  };

  const runAnalysis = async () => {
    if (!imagePreview) return;
    setIsAnalyzing(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/detect-disease", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cropId: selectedCrop,
          imageBase64: imagePreview,
          mimeType: imageMime,
          language,
          deepAnalysis,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data.error || "Server returned an error during leaf analysis.");
        setResult(null);
        return;
      }

      setResult(data as DetectionResult);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Network error while contacting the crop detection backend."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <section
      id="detect"
      className="py-16 md:py-20 border-b border-[#DCE8D9] bg-white scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#142617]">
            {t.sectionTitle}
          </h2>
          <p className="mt-3 text-base text-[#425545] leading-relaxed">
            {t.sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Crop Selection + Upload Form */}
          <div className="lg:col-span-5 space-y-6">
            {/* Step 1: Crop Selection */}
            <div className="p-6 rounded-xl bg-[#FAFCF8] border border-[#DCE8D9]">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="text-base font-semibold text-[#142617]">
                  {t.step1Title}
                </h3>
                <span className="text-xs font-medium text-[#166534]">
                  {t.selectedCropLabel}: {activeCropInfo.name[language]}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
                {SUPPORTED_CROPS.map((crop) => {
                  const isActive = crop.id === selectedCrop;
                  return (
                    <button
                      key={crop.id}
                      type="button"
                      onClick={() => handleCropChange(crop.id)}
                      className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534] ${
                        isActive
                          ? "bg-[#166534] text-white border-[#166534]"
                          : "bg-white text-[#1B2C1D] border-[#DCE8D9] hover:border-[#166534]/50 hover:bg-[#F3F8F1]"
                      }`}
                    >
                      <CropBotanicalIcon
                        cropId={crop.id}
                        className={`w-6 h-6 shrink-0 ${
                          isActive ? "text-[#FEF08A]" : "text-[#166534]"
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">
                          {crop.name[language]}
                        </div>
                        <div
                          className={`text-xs truncate ${
                            isActive ? "text-emerald-100" : "text-[#586C5B]"
                          }`}
                        >
                          {crop.season[language]}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Crop Summary Strip */}
              <div className="mt-4 pt-4 border-t border-[#DCE8D9] text-sm">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4C6150]">
                  <span className="font-semibold text-[#166534]">
                    {activeCropInfo.name[language]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="italic">{activeCropInfo.scientificName}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeCropInfo.optimalTemp}</span>
                </div>
                <p className="mt-1.5 text-xs text-[#4C6150] leading-relaxed">
                  <span className="font-medium text-[#1F3522]">
                    {t.supportedClassesLabel}:{" "}
                  </span>
                  {activeCropClasses.map((c) => c.name[language]).join(" / ")}
                </p>
              </div>
            </div>

            {/* Step 2: Leaf Image Upload */}
            <div className="p-6 rounded-xl bg-[#FAFCF8] border border-[#DCE8D9]">
              <h3 className="text-base font-semibold text-[#142617] mb-4">
                {t.step2Title}
              </h3>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileSelected(file);
                }}
              />

              {!imagePreview ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  className={`flex flex-col items-center justify-center p-8 rounded-lg border-2 border-dashed transition-colors cursor-pointer text-center min-h-[210px] ${
                    isDragging
                      ? "border-[#166534] bg-[#ECF5EC]"
                      : "border-[#B9D1BC] bg-white hover:border-[#166534] hover:bg-[#F3F8F1]"
                  }`}
                >
                  <ImagePlus className="w-8 h-8 text-[#166534] mb-3" />
                  <p className="text-sm font-semibold text-[#17291A]">
                    {t.uploadTitle}
                  </p>
                  <p className="mt-1.5 text-xs text-[#546857] max-w-xs">
                    {t.uploadHint}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="relative rounded-lg overflow-hidden border border-[#DCE8D9] bg-white aspect-[4/3]">
                    <img
                      src={imagePreview}
                      alt={`${activeCropInfo.name[language]} leaf preview`}
                      className="w-full h-full object-contain bg-[#F3F8F1]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4C6150]">
                    <span className="truncate font-mono">{fileName}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#DCE8D9] bg-white text-[#1A2E1D] hover:bg-[#F3F8F1] font-medium whitespace-nowrap cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        {t.changeImage}
                      </button>
                      <button
                        type="button"
                        onClick={clearImage}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#DCE8D9] bg-white text-[#991B1B] hover:bg-red-50 font-medium whitespace-nowrap cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        {t.removeImage}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Deep Thinking Option */}
              <label className="mt-5 flex items-start gap-3 p-3.5 rounded-lg bg-[#FEF9E7] border border-[#EED991] cursor-pointer">
                <input
                  type="checkbox"
                  checked={deepAnalysis}
                  onChange={(e) => setDeepAnalysis(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded accent-[#166534] cursor-pointer"
                />
                <div className="text-xs leading-relaxed">
                  <div className="font-semibold text-[#5C4304] flex items-center gap-1.5">
                    <Brain className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.deepThinkingLabel}</span>
                  </div>
                  <p className="text-[#725614] mt-0.5">{t.deepThinkingHint}</p>
                </div>
              </label>

              {/* Analyze Primary Action */}
              <button
                type="button"
                disabled={!imagePreview || isAnalyzing}
                onClick={runAnalysis}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#166534] text-white font-semibold text-sm hover:bg-[#14532D] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t.analyzingButton}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>{t.analyzeButton}</span>
                  </>
                )}
              </button>

              {errorMsg && (
                <div
                  role="alert"
                  className="mt-4 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-900 leading-relaxed"
                >
                  <span className="font-semibold">{t.errorPrefix} </span>
                  {errorMsg}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Detection Results Panel */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-xl bg-[#FAFCF8] border border-[#DCE8D9] min-h-[540px] flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#DCE8D9]">
                <h3 className="text-base font-semibold text-[#142617]">
                  {t.resultTitle}
                </h3>
                <span className="text-xs text-[#546857]">
                  {activeCropInfo.name[language]} · {activeCropClasses.length}{" "}
                  {language === "hi" ? "प्रमाणित वर्ग" : "validated classes"}
                </span>
              </div>

              {/* Empty state */}
              {!result && !isAnalyzing && (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-14 px-4">
                  <div className="w-14 h-14 rounded-full bg-[#ECF5EC] text-[#166534] flex items-center justify-center mb-4">
                    <CropBotanicalIcon cropId={selectedCrop} className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-semibold text-[#17291A]">
                    {t.emptyStateTitle}
                  </h4>
                  <p className="mt-2 text-sm text-[#4C6150] max-w-md leading-relaxed">
                    {t.emptyStateBody}
                  </p>
                </div>
              )}

              {/* Loading state */}
              {isAnalyzing && (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-16 px-4">
                  <Loader2 className="w-9 h-9 text-[#166534] animate-spin mb-4" />
                  <p className="text-base font-semibold text-[#17291A]">
                    {t.analyzingButton}
                  </p>
                  <p className="mt-1.5 text-xs text-[#546857] max-w-sm">
                    {language === "hi"
                      ? "पत्ती की स्पष्टता, फसल मिलान और कैलिब्रेटेड रोग संभाव्यता की गणना की जा रही है..."
                      : "Checking leaf quality, crop consistency, and calibrated class probabilities..."}
                  </p>
                </div>
              )}

              {/* Invalid / Non-leaf image state */}
              {result && !isAnalyzing && result.status === "invalid_image" && (
                <div className="py-6 space-y-5">
                  <div className="p-5 rounded-lg bg-[#FEF9E7] border border-[#EED991]">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-[#A16207] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-base font-semibold text-[#5C4304]">
                          {t.invalidImageTitle}
                        </h4>
                        <p className="mt-1.5 text-sm text-[#725614] leading-relaxed">
                          {result.reason?.[language]}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono tabular-nums text-[#725614]">
                          <span>
                            {language === "hi" ? "पत्ती संभावना" : "Leaf Match"}:{" "}
                            {((result.leafProbability ?? 0) * 100).toFixed(1)}%
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {t.clarityField}:{" "}
                            {((result.clarityScore ?? 0) * 100).toFixed(0)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] cursor-pointer"
                  >
                    <ImagePlus className="w-4 h-4" />
                    {t.tryAgain}
                  </button>
                </div>
              )}

              {/* Uncertain prediction state */}
              {result && !isAnalyzing && result.status === "uncertain" && (
                <div className="py-6 space-y-5">
                  <div className="p-5 rounded-lg bg-[#FEF9E7] border border-[#EED991]">
                    <div className="flex items-start gap-3">
                      <ShieldAlert className="w-5 h-5 text-[#A16207] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-base font-semibold text-[#5C4304]">
                          {t.uncertainTitle}
                        </h4>
                        <p className="mt-1.5 text-sm text-[#725614] leading-relaxed">
                          {result.reason?.[language]}
                        </p>
                      </div>
                    </div>
                  </div>

                  {result.probabilities && result.probabilities.length > 0 && (
                    <div>
                      <h5 className="text-xs font-semibold text-[#425545] mb-3">
                        {t.probabilitiesTitle}
                      </h5>
                      <div className="space-y-2.5">
                        {result.probabilities.map((p) => (
                          <div key={p.id} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="text-[#1F3522] font-medium">
                                {p.name[language]}
                              </span>
                              <span className="font-mono tabular-nums text-[#4C6150]">
                                {(p.probability * 100).toFixed(1)}%
                              </span>
                            </div>
                            <div className="h-2 rounded-full bg-[#E6EFE4] overflow-hidden">
                              <div
                                className="h-full bg-[#84A98C]"
                                style={{ width: `${Math.max(2, p.probability * 100)}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] cursor-pointer"
                  >
                    <ImagePlus className="w-4 h-4" />
                    {t.tryAgain}
                  </button>
                </div>
              )}

              {/* Detected Result State */}
              {result && !isAnalyzing && result.status === "detected" && result.disease && result.metrics && (
                <div className="pt-5 space-y-6">
                  {/* Top Summary Header with Uploaded Thumbnail */}
                  <div className="flex flex-col sm:flex-row gap-5 items-start">
                    {imagePreview && (
                      <img
                        src={imagePreview}
                        alt={result.disease.name[language]}
                        className="w-full sm:w-32 h-32 object-cover rounded-lg border border-[#DCE8D9] shrink-0 bg-white"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4C6150]">
                        <span>
                          {t.selectedCropField}:{" "}
                          <strong className="text-[#17291A]">
                            {result.cropName[language]}
                          </strong>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{result.disease.pathogenType[language]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{result.disease.favorableSeason[language]}</span>
                      </div>

                      <div className="mt-2 flex items-center gap-2.5">
                        {result.disease.isHealthy ? (
                          <CheckCircle2 className="w-6 h-6 text-[#166534] shrink-0" />
                        ) : (
                          <AlertTriangle className="w-6 h-6 text-[#B45309] shrink-0" />
                        )}
                        <h4 className="text-xl sm:text-2xl font-bold text-[#142617]">
                          {result.disease.name[language]}
                        </h4>
                      </div>

                      {/* Key Tabular Metrics Row */}
                      <div className="mt-4 grid grid-cols-3 gap-3 pt-3 border-t border-[#DCE8D9]">
                        <div>
                          <div className="text-xs text-[#546857]">{t.confidenceField}</div>
                          <div className="mt-0.5 text-lg font-bold font-mono tabular-nums text-[#166534]">
                            {(result.metrics.confidence * 100).toFixed(1)}%
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-[#546857]">{t.severityField}</div>
                          <div className="mt-0.5 text-lg font-bold font-mono tabular-nums text-[#17291A]">
                            {result.metrics.severityRaw.toFixed(1)}
                            <span className="text-xs font-normal text-[#546857]"> / 3.0</span>
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-[#546857]">{t.clarityField}</div>
                          <div className="mt-0.5 text-lg font-bold font-mono tabular-nums text-[#17291A]">
                            {(result.metrics.clarityScore * 100).toFixed(0)}%
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Leaf-Specific Visual Observation */}
                  {result.visualObservation && (
                    <div className="p-4 rounded-lg bg-white border border-[#DCE8D9]">
                      <h5 className="text-xs font-semibold text-[#166534] mb-1.5">
                        {t.visualObsTitle}
                      </h5>
                      <p className="text-sm text-[#243827] leading-relaxed">
                        {result.visualObservation}
                      </p>
                    </div>
                  )}

                  {/* Deep Thinking Agronomy Report (if enabled) */}
                  {result.deepThinkingNote && (
                    <div className="p-3.5 rounded-lg bg-[#FEF9E7] border border-[#EED991] text-xs text-[#725614]">
                      {result.deepThinkingNote}
                    </div>
                  )}
                  {result.deepReasoning && (
                    <div className="p-4 rounded-lg bg-[#F3F8F1] border border-[#C6DEC5]">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#14532D] mb-1.5">
                        <Brain className="w-4 h-4" />
                        <span>{t.deepReasoningTitle}</span>
                      </div>
                      <p className="text-sm text-[#1F3522] leading-relaxed whitespace-pre-line">
                        {result.deepReasoning}
                      </p>
                    </div>
                  )}

                  {/* Symptoms & Educational Care */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <h5 className="text-sm font-semibold text-[#142617] mb-2">
                        {t.symptomsTitle}
                      </h5>
                      <ul className="space-y-1.5 text-sm text-[#394D3C] list-disc pl-4 leading-relaxed">
                        {result.disease.symptoms[language].map((s, idx) => (
                          <li key={idx}>{s}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h5 className="text-sm font-semibold text-[#142617] mb-2">
                        {t.careTitle}
                      </h5>
                      <ul className="space-y-1.5 text-sm text-[#394D3C] list-disc pl-4 leading-relaxed">
                        {(result.tailoredAdvice && result.tailoredAdvice.length > 0
                          ? result.tailoredAdvice
                          : result.disease.educationalCare[language]
                        ).map((c, idx) => (
                          <li key={idx}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Class Probability Breakdown */}
                  {result.probabilities && result.probabilities.length > 0 && (
                    <div className="pt-4 border-t border-[#DCE8D9]">
                      <h5 className="text-xs font-semibold text-[#425545] mb-3">
                        {t.probabilitiesTitle}
                      </h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                        {result.probabilities.map((p) => (
                          <div key={p.id} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span
                                className={
                                  p.id === result.disease?.id
                                    ? "font-semibold text-[#142617]"
                                    : "text-[#4C6150]"
                                }
                              >
                                {p.name[language]}
                              </span>
                              <span className="font-mono tabular-nums text-[#394D3C]">
                                {(p.probability * 100).toFixed(1)}%
                              </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-[#E6EFE4] overflow-hidden">
                              <div
                                className={`h-full ${
                                  p.id === result.disease?.id
                                    ? p.isHealthy
                                      ? "bg-[#166534]"
                                      : "bg-[#B45309]"
                                    : "bg-[#9BB89E]"
                                }`}
                                style={{ width: `${Math.max(2, p.probability * 100)}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Mandatory Agricultural Expert Disclaimer */}
                  <div className="p-4 rounded-lg bg-[#FEF9E7] border border-[#EED991]">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-[#A16207] shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-xs font-bold text-[#5C4304]">
                          {t.expertWarningTitle}
                        </h5>
                        <p className="mt-1 text-xs text-[#725614] leading-relaxed">
                          {t.expertWarningBody}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
