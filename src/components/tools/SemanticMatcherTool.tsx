import React, { useRef, useState } from "react";
import { ImagePlus, Loader2, Search, X } from "lucide-react";
import { Language, SUPPORTED_CROPS } from "../../data/cropKnowledge";
import { TRANSLATIONS } from "../../data/translations";

interface SemanticMatchItem {
  id: string;
  cropId: string;
  cropName: { en: string; hi: string };
  isHealthy: boolean;
  name: { en: string; hi: string };
  pathogenType: { en: string; hi: string };
  symptoms: { en: string[]; hi: string[] };
  educationalCare: { en: string[]; hi: string[] };
  favorableSeason: { en: string; hi: string };
  similarity: number;
}

export function SemanticMatcherTool({ language }: { language: Language }) {
  const t = TRANSLATIONS[language].tools.search;
  const fileRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [cropFilter, setCropFilter] = useState("all");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageMime, setImageMime] = useState("image/jpeg");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [matches, setMatches] = useState<SemanticMatchItem[]>([]);

  const handleImage = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
      setImageMime(file.type || "image/jpeg");
    };
    reader.readAsDataURL(file);
  };

  const runSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() && !imagePreview) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/semantic-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: query.trim(),
          cropFilter,
          imageBase64: imagePreview || undefined,
          mimeType: imageMime,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Semantic search failed.");
        return;
      }
      setMatches(data.matches ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error during search.");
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

      <form onSubmit={runSearch} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-7">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.placeholder}
              className="w-full px-4 py-2.5 rounded-lg border border-[#DCE8D9] bg-white text-sm text-[#142617] focus:outline-none focus:border-[#166534]"
            />
          </div>
          <div className="md:col-span-3">
            <select
              value={cropFilter}
              onChange={(e) => setCropFilter(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE8D9] bg-white text-sm text-[#142617] focus:outline-none focus:border-[#166534]"
            >
              <option value="all">{t.cropFilterAll}</option>
              {SUPPORTED_CROPS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name[language]}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={loading || (!query.trim() && !imagePreview)}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] disabled:opacity-45 cursor-pointer whitespace-nowrap"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              <span>{loading ? t.searching : t.button}</span>
            </button>
          </div>
        </div>

        {/* Optional Leaf Image Attachment for Multimodal Embedding Match */}
        <div className="flex flex-wrap items-center gap-3">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleImage(f);
            }}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#DCE8D9] bg-white text-xs font-medium text-[#2A3F2D] hover:bg-[#F3F8F1] cursor-pointer whitespace-nowrap"
          >
            <ImagePlus className="w-4 h-4 text-[#166534]" />
            <span>{t.imageLabel}</span>
          </button>

          {imagePreview && (
            <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#ECF5EC] border border-[#C6DEC5]">
              <img
                src={imagePreview}
                alt="Query leaf thumbnail"
                className="w-7 h-7 rounded object-cover"
              />
              <span className="text-xs font-medium text-[#14532D]">
                {language === "hi" ? "फोटो संलग्न" : "Image attached"}
              </span>
              <button
                type="button"
                onClick={() => {
                  setImagePreview(null);
                  if (fileRef.current) fileRef.current.value = "";
                }}
                aria-label="Remove query image"
                className="p-0.5 text-[#14532D] hover:text-red-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </form>

      {error && (
        <div
          role="alert"
          className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-900"
        >
          {error}
        </div>
      )}

      {matches.length === 0 && !loading && !error && (
        <p className="text-sm text-[#546857] py-6 text-center border border-dashed border-[#DCE8D9] rounded-lg bg-white">
          {t.noResults}
        </p>
      )}

      {matches.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {matches.map((m) => (
            <div
              key={m.id}
              className="p-5 rounded-xl bg-white border border-[#DCE8D9] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#546857]">
                  <span>
                    {m.cropName[language]} · {m.pathogenType[language]}
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-[#166534]">
                    {t.similarityLabel}: {(Math.max(0, m.similarity) * 100).toFixed(1)}%
                  </span>
                </div>
                <h4 className="mt-1.5 text-base font-bold text-[#142617]">
                  {m.name[language]}
                </h4>
                <ul className="mt-2.5 space-y-1 text-xs text-[#394D3C] list-disc pl-4 leading-relaxed">
                  {m.symptoms[language].slice(0, 2).map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-3 pt-3 border-t border-[#ECF3EB] text-xs text-[#4C6150]">
                {m.educationalCare[language][0]}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
