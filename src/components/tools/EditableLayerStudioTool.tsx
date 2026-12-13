import React, { useCallback, useEffect, useRef, useState } from "react";
import DOMPurify from "dompurify";
import {
  ArrowDown,
  ArrowUp,
  Download,
  Eye,
  EyeOff,
  Layers,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { CropId, Language, SUPPORTED_CROPS } from "../../data/cropKnowledge";
import { TRANSLATIONS } from "../../data/translations";

interface SvgLayerItem {
  index: number;
  id: string;
  label: string;
  visible: boolean;
}

interface SvgTextItem {
  index: number;
  content: string;
}

const POSTER_TOPICS = [
  {
    id: "disease_awareness",
    en: "Leaf Disease Identification Field Poster",
    hi: "पत्ती रोग पहचान कृषि पोस्टर",
  },
  {
    id: "irrigation_guide",
    en: "Water-Smart Irrigation & Mulching Diagram",
    hi: "स्मार्ट सिंचाई व मल्चिंग आरेख",
  },
  {
    id: "crop_rotation",
    en: "Seasonal Crop Care & Prevention Infographic",
    hi: "मौसमी फसल देखभाल व रोकथाम चार्ट",
  },
];

export function EditableLayerStudioTool({
  language,
  selectedCrop,
}: {
  language: Language;
  selectedCrop: CropId;
}) {
  const t = TRANSLATIONS[language].tools.layers;

  const [cropId, setCropId] = useState<CropId>(selectedCrop);
  const [topicId, setTopicId] = useState<string>(POSTER_TOPICS[0].id);
  const [customFocus, setCustomFocus] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [rawSanitizedSvg, setRawSanitizedSvg] = useState<string>("");
  const [layers, setLayers] = useState<SvgLayerItem[]>([]);
  const [textItems, setTextItems] = useState<SvgTextItem[]>([]);
  const [accentColor, setAccentColor] = useState<string>("#166534");
  const [bgTint, setBgTint] = useState<string>("#FAFCF8");

  const svgHostRef = useRef<HTMLDivElement>(null);

  const syncMetadataFromDom = useCallback(() => {
    const host = svgHostRef.current;
    if (!host) return;
    const svgEl = host.querySelector("svg");
    if (!svgEl) return;

    svgEl.setAttribute("width", "100%");
    svgEl.setAttribute("height", "auto");
    svgEl.style.maxHeight = "440px";
    svgEl.style.display = "block";

    // Inspect direct child <g> layers (or fallback to nested <g id=...>)
    let gNodes = Array.from(svgEl.children).filter(
      (el) => el.tagName.toLowerCase() === "g"
    ) as SVGGElement[];

    if (gNodes.length === 0) {
      gNodes = Array.from(svgEl.querySelectorAll("g")).slice(0, 12) as SVGGElement[];
    }

    const parsedLayers: SvgLayerItem[] = gNodes.map((g, idx) => {
      const id = g.getAttribute("id") || `layer_${idx + 1}`;
      g.setAttribute("data-layer-uid", id);
      const visible = g.style.display !== "none" && g.getAttribute("visibility") !== "hidden";
      return {
        index: idx,
        id,
        label: id.replace(/[_-]+/g, " "),
        visible,
      };
    });
    setLayers(parsedLayers);

    const tNodes = Array.from(svgEl.querySelectorAll("text"));
    const parsedTexts: SvgTextItem[] = tNodes.map((node, idx) => ({
      index: idx,
      content: node.textContent ?? "",
    }));
    setTextItems(parsedTexts);
  }, []);

  // Mount sanitized SVG safely using DOMPurify
  useEffect(() => {
    const host = svgHostRef.current;
    if (!host) return;
    if (!rawSanitizedSvg) {
      host.innerHTML = "";
      setLayers([]);
      setTextItems([]);
      return;
    }

    const clean = DOMPurify.sanitize(rawSanitizedSvg, {
      USE_PROFILES: { svg: true },
    });
    host.innerHTML = clean;
    syncMetadataFromDom();
  }, [rawSanitizedSvg, syncMetadataFromDom]);

  const generateLayeredSvg = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const topicObj = POSTER_TOPICS.find((p) => p.id === topicId) ?? POSTER_TOPICS[0];
      const res = await fetch("/api/editable-layers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cropId,
          topic: topicObj.en,
          customFocus: customFocus.trim(),
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to generate editable SVG layers.");
        return;
      }
      if (data.svg) {
        const sanitized = DOMPurify.sanitize(data.svg, {
          USE_PROFILES: { svg: true },
        });
        setRawSanitizedSvg(sanitized);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Network error while creating layered SVG."
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleLayerVisibility = (layerId: string) => {
    const host = svgHostRef.current;
    if (!host) return;
    const g = host.querySelector(`g[data-layer-uid="${CSS.escape(layerId)}"]`) as SVGGElement | null;
    if (!g) return;
    const isHidden = g.style.display === "none";
    g.style.display = isHidden ? "" : "none";
    syncMetadataFromDom();
  };

  const moveLayer = (layerId: string, direction: "up" | "down") => {
    const host = svgHostRef.current;
    if (!host) return;
    const g = host.querySelector(`g[data-layer-uid="${CSS.escape(layerId)}"]`);
    if (!g || !g.parentNode) return;
    const parent = g.parentNode;

    if (direction === "up" && g.previousElementSibling) {
      parent.insertBefore(g, g.previousElementSibling);
    } else if (direction === "down" && g.nextElementSibling) {
      parent.insertBefore(g.nextElementSibling, g);
    }
    syncMetadataFromDom();
  };

  const updateTextNode = (idx: number, nextValue: string) => {
    const host = svgHostRef.current;
    if (!host) return;
    const tNodes = host.querySelectorAll("text");
    const target = tNodes[idx];
    if (target) {
      target.textContent = nextValue;
      setTextItems((prev) =>
        prev.map((item) => (item.index === idx ? { ...item, content: nextValue } : item))
      );
    }
  };

  const applyColorRestyle = (newAccent: string, newBg: string) => {
    setAccentColor(newAccent);
    setBgTint(newBg);
    const host = svgHostRef.current;
    if (!host) return;
    const svgEl = host.querySelector("svg");
    if (!svgEl) return;

    // Restyle primary background rect if present
    const firstRect = svgEl.querySelector("rect");
    if (firstRect) {
      firstRect.setAttribute("fill", newBg);
    }

    // Restyle text elements & dark green strokes/fills gently
    svgEl.querySelectorAll("text").forEach((txt) => {
      txt.setAttribute("fill", newAccent);
    });
    svgEl.querySelectorAll("path, circle, polygon").forEach((shape, i) => {
      if (i % 3 === 0) {
        const stroke = shape.getAttribute("stroke");
        if (stroke && stroke !== "none") {
          shape.setAttribute("stroke", newAccent);
        }
      }
    });
  };

  const exportSvg = () => {
    const host = svgHostRef.current;
    const svgEl = host?.querySelector("svg");
    if (!svgEl) return;
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgEl);
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `smart-krishi-sahayak-${cropId}-poster.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetEdits = () => {
    if (!rawSanitizedSvg || !svgHostRef.current) return;
    const clean = DOMPurify.sanitize(rawSanitizedSvg, {
      USE_PROFILES: { svg: true },
    });
    svgHostRef.current.innerHTML = clean;
    syncMetadataFromDom();
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-[#142617]">{t.title}</h3>
        <p className="mt-1 text-sm text-[#425545] leading-relaxed">{t.desc}</p>
      </div>

      {/* Generator Controls */}
      <form
        onSubmit={generateLayeredSvg}
        className="p-5 rounded-xl bg-white border border-[#DCE8D9] grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
      >
        <div className="md:col-span-3">
          <label className="block text-xs font-semibold text-[#394D3C] mb-1">
            {t.cropLabel}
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

        <div className="md:col-span-3">
          <label className="block text-xs font-semibold text-[#394D3C] mb-1">
            {t.topicLabel}
          </label>
          <select
            value={topicId}
            onChange={(e) => setTopicId(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#DCE8D9] bg-[#FAFCF8] text-xs text-[#142617]"
          >
            {POSTER_TOPICS.map((pt) => (
              <option key={pt.id} value={pt.id}>
                {pt[language]}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-4">
          <label className="block text-xs font-semibold text-[#394D3C] mb-1">
            {t.focusLabel}
          </label>
          <input
            type="text"
            value={customFocus}
            onChange={(e) => setCustomFocus(e.target.value)}
            placeholder={t.focusPlaceholder}
            className="w-full px-3 py-2 rounded-lg border border-[#DCE8D9] bg-[#FAFCF8] text-xs text-[#142617]"
          />
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#166534] text-white text-xs font-semibold hover:bg-[#14532D] disabled:opacity-45 cursor-pointer whitespace-nowrap"
          >
            {loading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Layers className="w-3.5 h-3.5" />
            )}
            <span>{loading ? t.generatingBtn : t.generateBtn}</span>
          </button>
        </div>
      </form>

      {error && (
        <div
          role="alert"
          className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-900 leading-relaxed"
        >
          {error}
        </div>
      )}

      {/* Workspace Split: Live Editable SVG Canvas + Layer/Text/Color Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Canvas */}
        <div className="lg:col-span-7 p-5 rounded-xl bg-white border border-[#DCE8D9] min-h-[380px] flex flex-col">
          <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#ECF3EB]">
            <span className="text-xs font-semibold text-[#394D3C]">
              {language === "hi" ? "संपादन योग्य वेक्टर कैनवास" : "Editable Vector Canvas"}
            </span>
            {rawSanitizedSvg && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={resetEdits}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#DCE8D9] text-xs text-[#394D3C] hover:bg-[#F3F8F1] cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.resetEditsBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={exportSvg}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#166534] text-white text-xs font-semibold hover:bg-[#14532D] cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.exportSvgBtn}</span>
                </button>
              </div>
            )}
          </div>

          {!rawSanitizedSvg && !loading && (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-14 px-4 text-sm text-[#546857]">
              <Layers className="w-8 h-8 text-[#166534]/60 mb-3" />
              <p className="max-w-md">{t.emptyCanvas}</p>
            </div>
          )}

          {loading && (
            <div className="flex-1 flex flex-col items-center justify-center py-16">
              <Loader2 className="w-8 h-8 animate-spin text-[#166534] mb-3" />
              <p className="text-xs text-[#4C6150]">{t.generatingBtn}</p>
            </div>
          )}

          <div
            ref={svgHostRef}
            className={`w-full overflow-hidden rounded-lg border border-[#ECF3EB] bg-[#FAFCF8] ${
              rawSanitizedSvg && !loading ? "p-2" : "hidden"
            }`}
          />
        </div>

        {/* Right Panel: Layers (<g>), Live <text> Editor, Color Restyler */}
        <div className="lg:col-span-5 space-y-4">
          {/* <g> Layers Panel */}
          <div className="p-4 rounded-xl bg-white border border-[#DCE8D9]">
            <h4 className="text-xs font-bold text-[#142617] mb-3">{t.layersPanelTitle}</h4>
            {layers.length === 0 ? (
              <p className="text-xs text-[#546857]">
                {language === "hi"
                  ? "पोस्टर बनने के बाद लेयर्स यहाँ दिखाई देंगी।"
                  : "Semantic SVG layers will appear here once generated."}
              </p>
            ) : (
              <div className="space-y-1.5 max-h-[180px] overflow-y-auto">
                {layers.map((layer, idx) => (
                  <div
                    key={layer.id}
                    className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#FAFCF8] border border-[#ECF3EB] text-xs"
                  >
                    <span
                      className={`truncate font-medium ${
                        layer.visible ? "text-[#142617]" : "text-[#8A9A8C] line-through"
                      }`}
                    >
                      {layer.label}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveLayer(layer.id, "up")}
                        aria-label="Move layer up"
                        className="p-1 rounded hover:bg-[#ECF5EC] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5 text-[#394D3C]" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === layers.length - 1}
                        onClick={() => moveLayer(layer.id, "down")}
                        aria-label="Move layer down"
                        className="p-1 rounded hover:bg-[#ECF5EC] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5 text-[#394D3C]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleLayerVisibility(layer.id)}
                        aria-label="Toggle layer visibility"
                        className="p-1 rounded hover:bg-[#ECF5EC] cursor-pointer"
                      >
                        {layer.visible ? (
                          <Eye className="w-3.5 h-3.5 text-[#166534]" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5 text-[#8A9A8C]" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Live <text> Editor */}
          <div className="p-4 rounded-xl bg-white border border-[#DCE8D9]">
            <h4 className="text-xs font-bold text-[#142617] mb-3">{t.textEditorTitle}</h4>
            {textItems.length === 0 ? (
              <p className="text-xs text-[#546857]">
                {language === "hi"
                  ? "संपादन योग्य टेक्स्ट लेबल यहाँ सूचीबद्ध होंगे।"
                  : "Editable SVG text nodes will appear here."}
              </p>
            ) : (
              <div className="space-y-2 max-h-[160px] overflow-y-auto">
                {textItems.map((item) => (
                  <input
                    key={item.index}
                    type="text"
                    value={item.content}
                    onChange={(e) => updateTextNode(item.index, e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-md border border-[#DCE8D9] bg-[#FAFCF8] text-xs text-[#142617] focus:outline-none focus:border-[#166534]"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Color Restyler */}
          <div className="p-4 rounded-xl bg-white border border-[#DCE8D9]">
            <h4 className="text-xs font-bold text-[#142617] mb-3">{t.colorEditorTitle}</h4>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#FAFCF8] border border-[#ECF3EB]">
                <span className="text-[#394D3C]">
                  {language === "hi" ? "मुख्य रंग" : "Accent"}
                </span>
                <input
                  type="color"
                  value={accentColor}
                  disabled={!rawSanitizedSvg}
                  onChange={(e) => applyColorRestyle(e.target.value, bgTint)}
                  className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                />
              </label>
              <label className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#FAFCF8] border border-[#ECF3EB]">
                <span className="text-[#394D3C]">
                  {language === "hi" ? "पृष्ठभूमि" : "Canvas"}
                </span>
                <input
                  type="color"
                  value={bgTint}
                  disabled={!rawSanitizedSvg}
                  onChange={(e) => applyColorRestyle(accentColor, e.target.value)}
                  className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
