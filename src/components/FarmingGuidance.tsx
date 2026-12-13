import React, { useState } from "react";
import { AlertCircle } from "lucide-react";
import { FARMING_GUIDANCE, GuidanceTopic, Language } from "../data/cropKnowledge";
import { TRANSLATIONS } from "../data/translations";
import { SafeImage } from "./CropIcons";

type CategoryFilter = "all" | GuidanceTopic["category"];

export function FarmingGuidance({ language }: { language: Language }) {
  const t = TRANSLATIONS[language].guidance;
  const [category, setCategory] = useState<CategoryFilter>("all");

  const filtered =
    category === "all"
      ? FARMING_GUIDANCE
      : FARMING_GUIDANCE.filter((g) => g.category === category);

  const filterButtons: { id: CategoryFilter; label: string }[] = [
    { id: "all", label: t.categories.all },
    { id: "care", label: t.categories.care },
    { id: "irrigation", label: t.categories.irrigation },
    { id: "tips", label: t.categories.tips },
    { id: "prevention", label: t.categories.prevention },
    { id: "seasonal", label: t.categories.seasonal },
  ];

  return (
    <section
      id="guidance"
      className="py-16 md:py-20 bg-white border-b border-[#DCE8D9] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#142617]">
              {t.sectionTitle}
            </h2>
            <p className="mt-3 text-base text-[#425545] leading-relaxed">
              {t.sectionSubtitle}
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#F3F8F1] border border-[#DCE8D9]"
            role="tablist"
            aria-label={t.sectionTitle}
          >
            {filterButtons.map((btn) => {
              const active = category === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(btn.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-[#166534] text-white"
                      : "text-[#394D3C] hover:text-[#142617] hover:bg-white/70"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Editorial Feature Strip (3 crop field visuals) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          <div className="rounded-xl overflow-hidden border border-[#DCE8D9] bg-[#FAFCF8]">
            <div className="aspect-[4/3] overflow-hidden">
              <SafeImage
                src="/src/assets/images/crop_wheat_field_1797137334229.jpg"
                alt={language === "hi" ? "स्वस्थ गेहूँ की फसल" : "Healthy wheat crop leaves"}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <div className="text-xs text-[#546857]">
                {language === "hi" ? "रबी फसल · नवंबर – अप्रैल" : "Rabi Crop · Nov – Apr"}
              </div>
              <h3 className="mt-1 text-base font-semibold text-[#142617]">
                {language === "hi"
                  ? "गेहूँ में समयबद्ध सिंचाई और रतुआ निगरानी"
                  : "Wheat Critical Irrigation & Rust Scouting"}
              </h3>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-[#DCE8D9] bg-[#FAFCF8]">
            <div className="aspect-[4/3] overflow-hidden">
              <SafeImage
                src="/src/assets/images/crop_rice_paddy_1797137335204.jpg"
                alt={language === "hi" ? "धान के खेत की पत्तियाँ" : "Lush rice paddy leaves"}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <div className="text-xs text-[#546857]">
                {language === "hi" ? "खरीफ फसल · जून – नवंबर" : "Kharif Crop · Jun – Nov"}
              </div>
              <h3 className="mt-1 text-base font-semibold text-[#142617]">
                {language === "hi"
                  ? "धान में जल प्रबंधन और संतुलित पोषण"
                  : "Rice Paddy Water Hygiene & Split Nutrition"}
              </h3>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-[#DCE8D9] bg-[#FAFCF8]">
            <div className="aspect-[4/3] overflow-hidden">
              <SafeImage
                src="/src/assets/images/crop_tomato_potato_leaf_1797137334607.jpg"
                alt={
                  language === "hi"
                    ? "आलू और टमाटर की स्वस्थ पत्तियाँ"
                    : "Healthy tomato and potato foliage"
                }
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <div className="text-xs text-[#546857]">
                {language === "hi" ? "सब्जी फसलें · जड़ सिंचाई" : "Vegetable Crops · Root-Zone Watering"}
              </div>
              <h3 className="mt-1 text-base font-semibold text-[#142617]">
                {language === "hi"
                  ? "आलू व टमाटर में मल्चिंग तथा झुलसा बचाव"
                  : "Potato & Tomato Mulching & Blight Prevention"}
              </h3>
            </div>
          </div>
        </div>

        {/* Structured Guidance Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item, idx) => (
            <article
              key={item.id}
              className="p-6 rounded-xl bg-[#FAFCF8] border border-[#DCE8D9] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#546857]">
                  <span className="font-mono tabular-nums font-semibold text-[#166534]">
                    {String(idx + 1).padStart(2, "0")}.
                  </span>
                  <span>{t.categories[item.category]}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#142617]">
                  {item.title[language]}
                </h3>
                <p className="mt-1.5 text-sm text-[#425545] leading-relaxed">
                  {item.summary[language]}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#2D4030] list-disc pl-4 leading-relaxed">
                  {item.points[language].map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Non-Prescriptive Safety Banner */}
        <div className="mt-8 p-4 rounded-xl bg-[#FEF9E7] border border-[#EED991] flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#A16207] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#725614] leading-relaxed">
            {t.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
