import React, { useState } from "react";
import {
  CheckSquare,
  Languages,
  Layers,
  MessageSquareText,
  Search,
} from "lucide-react";
import type { CropId, Language } from "../data/cropKnowledge";
import { TRANSLATIONS } from "../data/translations";
import { SemanticMatcherTool } from "./tools/SemanticMatcherTool";
import { KrishiChatbotTool } from "./tools/KrishiChatbotTool";
import { LiveTranslatorTool } from "./tools/LiveTranslatorTool";
import { FieldTriageTool } from "./tools/FieldTriageTool";
import { EditableLayerStudioTool } from "./tools/EditableLayerStudioTool";

type ToolTabId = "search" | "chat" | "translate" | "triage" | "layers";

export function AIToolsHub({
  language,
  selectedCrop,
}: {
  language: Language;
  selectedCrop: CropId;
}) {
  const t = TRANSLATIONS[language].tools;
  const [activeTab, setActiveTab] = useState<ToolTabId>("search");

  const tabs: { id: ToolTabId; label: string; icon: React.ReactNode }[] = [
    { id: "search", label: t.tabs.search, icon: <Search className="w-4 h-4" /> },
    { id: "chat", label: t.tabs.chat, icon: <MessageSquareText className="w-4 h-4" /> },
    { id: "translate", label: t.tabs.translate, icon: <Languages className="w-4 h-4" /> },
    { id: "triage", label: t.tabs.triage, icon: <CheckSquare className="w-4 h-4" /> },
    { id: "layers", label: t.tabs.layers, icon: <Layers className="w-4 h-4" /> },
  ];

  return (
    <section
      id="tools"
      className="py-16 md:py-20 bg-[#F3F8F1] border-b border-[#DCE8D9] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#142617]">
            {t.sectionTitle}
          </h2>
          <p className="mt-3 text-base text-[#425545] leading-relaxed">
            {t.sectionSubtitle}
          </p>
        </div>

        {/* Clean Segmented Tool Switcher */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto p-1.5 rounded-xl bg-white border border-[#DCE8D9] mb-6"
          role="tablist"
          aria-label={t.sectionTitle}
        >
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-[#166534] text-white"
                    : "text-[#394D3C] hover:text-[#142617] hover:bg-[#F3F8F1]"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tool Stage */}
        <div className="p-6 sm:p-8 rounded-xl bg-[#FAFCF8] border border-[#DCE8D9]">
          {activeTab === "search" && <SemanticMatcherTool language={language} />}
          {activeTab === "chat" && (
            <KrishiChatbotTool language={language} selectedCrop={selectedCrop} />
          )}
          {activeTab === "translate" && <LiveTranslatorTool language={language} />}
          {activeTab === "triage" && (
            <FieldTriageTool language={language} selectedCrop={selectedCrop} />
          )}
          {activeTab === "layers" && (
            <EditableLayerStudioTool language={language} selectedCrop={selectedCrop} />
          )}
        </div>
      </div>
    </section>
  );
}
