import React, { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { CropId, Language, SUPPORTED_CROPS } from "./data/cropKnowledge";
import { TRANSLATIONS } from "./data/translations";
import { SafeImage } from "./components/CropIcons";
import { DiseaseDetector } from "./components/DiseaseDetector";
import { AIToolsHub } from "./components/AIToolsHub";
import { FarmingGuidance } from "./components/FarmingGuidance";
import { AboutAndContact } from "./components/AboutAndContact";

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [selectedCrop, setSelectedCrop] = useState<CropId>("wheat");
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);

  const t = TRANSLATIONS[language];

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "hi" : "en"));
  };

  const navItems = [
    { href: "#home", label: t.nav.home },
    { href: "#detect", label: t.nav.detect },
    { href: "#tools", label: t.nav.tools },
    { href: "#guidance", label: t.nav.guidance },
    { href: "#about", label: t.nav.about },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCF8] text-[#172318]">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-[#DCE8D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            className="text-lg font-extrabold tracking-tight text-[#14532D] whitespace-nowrap shrink-0"
          >
            {t.brand}
          </a>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#394D3C]"
            aria-label="Primary Navigation"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#166534] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action (Language Toggle) + Mobile Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              className="px-4 py-2 rounded-lg bg-[#166534] text-white text-xs font-semibold hover:bg-[#14532D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
            >
              {t.langToggle}
            </button>
            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 rounded-lg text-[#14532D] hover:bg-[#F3F8F1] cursor-pointer"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div className="md:hidden border-t border-[#DCE8D9] bg-white px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileNavOpen(false)}
                className="block py-2 text-sm font-medium text-[#2A3F2D] hover:text-[#166534]"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section — Green, White & Light-Yellow Agriculture Theme */}
        <section
          id="home"
          className="py-12 md:py-20 bg-gradient-to-b from-[#F3F8F1] via-[#FAFCF8] to-[#FEF9E7]/45 border-b border-[#DCE8D9]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              {/* Hero Copy Column */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#166534]">
                  <span>{t.hero.kicker}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#854D0E]">{t.tagline}</span>
                </div>

                <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold tracking-tight text-[#142617] leading-[1.12]">
                  {t.hero.headline}
                </h1>

                <p className="mt-5 text-base text-[#364939] leading-relaxed max-w-xl">
                  {t.hero.welcome}
                </p>

                <p className="mt-3 text-sm text-[#4C6150] leading-relaxed max-w-xl">
                  {t.hero.howItHelps}
                </p>

                {/* Primary CTA + Quiet Secondary Text Link */}
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href="#detect"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors whitespace-nowrap"
                  >
                    <span>{t.hero.ctaPrimary}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#guidance"
                    className="px-4 py-3 text-sm font-semibold text-[#166534] hover:text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    {t.hero.ctaSecondary}
                  </a>
                </div>
              </div>

              {/* Hero Editorial Visual Column */}
              <div className="lg:col-span-6">
                <div className="h-full min-h-[300px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-[#DCE8D9] bg-white">
                  <SafeImage
                    src="/src/assets/images/hero_smart_farming_1797137333464.jpg"
                    alt={
                      language === "hi"
                        ? "सूर्योदय के समय भारत के हरे-भरे कृषि खेत"
                        : "Irrigated green agricultural farmland at sunrise"
                    }
                    className="w-full h-full object-cover"
                    fallbackTitle={t.brand}
                  />
                </div>
              </div>
            </div>

            {/* Full-Width Key Coverage Strip Below Hero Split */}
            <div className="mt-10 pt-6 border-t border-[#DCE8D9] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <div className="text-xs text-[#546857]">{t.hero.supportedLabel}</div>
                <div className="mt-1 text-base font-bold text-[#142617]">
                  {SUPPORTED_CROPS.map((c) => c.name[language]).join(" · ")}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#546857]">
                  {language === "hi" ? "समर्थित फसलें" : "Crop Coverage"}
                </div>
                <div className="mt-1 text-base font-bold font-mono tabular-nums text-[#166534]">
                  {t.hero.statCrops}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#546857]">
                  {language === "hi" ? "मान्यता प्राप्त रोग वर्ग" : "Diagnostic Classes"}
                </div>
                <div className="mt-1 text-base font-bold font-mono tabular-nums text-[#166534]">
                  {t.hero.statClasses}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#546857]">
                  {language === "hi" ? "भाषा समर्थन" : "Language Access"}
                </div>
                <div className="mt-1 text-base font-bold text-[#854D0E]">
                  {t.hero.statBilingual}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Feature: AI-Based Crop Disease Detection */}
        <DiseaseDetector
          language={language}
          selectedCrop={selectedCrop}
          onSelectCrop={setSelectedCrop}
        />

        {/* Smart Agronomy AI Suite (Embeddings Search, Chat + High Thinking, Live Translation, Field Triage, Editable Layer Studio) */}
        <AIToolsHub language={language} selectedCrop={selectedCrop} />

        {/* Practical Farming Guidance */}
        <FarmingGuidance language={language} />

        {/* About, Validated Test Cases & Editable Contact */}
        <AboutAndContact language={language} />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-[#DCE8D9] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#4C6150]">
          <div>
            <div className="font-semibold text-[#14532D]">{t.footer.rights}</div>
            <p className="mt-1">{t.footer.educationalNote}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#166534] whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
