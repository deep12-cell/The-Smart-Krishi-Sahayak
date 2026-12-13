import React, { useEffect, useRef, useState } from "react";
import { Brain, Loader2, RotateCcw, Send, Zap } from "lucide-react";
import { CropId, getCropById, Language } from "../../data/cropKnowledge";
import { TRANSLATIONS } from "../../data/translations";

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  deepThinking?: boolean;
}

export function KrishiChatbotTool({
  language,
  selectedCrop,
}: {
  language: Language;
  selectedCrop: CropId;
}) {
  const t = TRANSLATIONS[language].tools.chat;
  const cropInfo = getCropById(selectedCrop)!;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "greeting",
      role: "model",
      text: t.greeting,
    },
  ]);
  const [input, setInput] = useState("");
  const [useDeepThinking, setUseDeepThinking] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === "greeting"
        ? [{ id: "greeting", role: "model", text: t.greeting }]
        : prev
    );
  }, [language, t.greeting]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, loading]);

  const sendMessage = async (textToSend?: string) => {
    const clean = (textToSend ?? input).trim();
    if (!clean || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: clean,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      // Send only real conversation turns (omit static initial greeting)
      const apiMessages = nextHistory
        .filter((m) => m.id !== "greeting")
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: apiMessages,
          language,
          cropContext: selectedCrop,
          useDeepThinking,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not get a response from Krishi Assistant.");
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: "model",
          text: data.reply || "",
          deepThinking: data.deepThinking,
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error while chatting.");
    } finally {
      setLoading(false);
    }
  };

  const resetChat = () => {
    setMessages([{ id: "greeting", role: "model", text: t.greeting }]);
    setError(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#142617]">{t.title}</h3>
          <p className="mt-1 text-sm text-[#425545]">{t.desc}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Mode Switcher: Fast Advisory vs Deep Thinking (gemini-4-carbon HIGH) */}
          <div className="inline-flex items-center p-1 rounded-lg bg-[#ECF5EC] border border-[#DCE8D9]">
            <button
              type="button"
              onClick={() => setUseDeepThinking(false)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                !useDeepThinking
                  ? "bg-white text-[#142617] shadow-xs"
                  : "text-[#4C6150] hover:text-[#142617]"
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-[#166534]" />
              <span>{t.fastMode}</span>
            </button>
            <button
              type="button"
              onClick={() => setUseDeepThinking(true)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                useDeepThinking
                  ? "bg-[#166534] text-white"
                  : "text-[#4C6150] hover:text-[#142617]"
              }`}
            >
              <Brain className="w-3.5 h-3.5" />
              <span>{t.deepMode}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={resetChat}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DCE8D9] bg-white text-xs font-medium text-[#394D3C] hover:bg-[#F3F8F1] whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.clear}</span>
          </button>
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-2">
        {t.quickPrompts.map((prompt, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => sendMessage(prompt)}
            disabled={loading}
            className="px-3 py-1.5 rounded-lg border border-[#DCE8D9] bg-white text-xs text-[#2D4030] hover:border-[#166534] hover:bg-[#F3F8F1] transition-colors cursor-pointer text-left"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Scrollable Conversation Thread */}
      <div className="h-[360px] overflow-y-auto rounded-xl border border-[#DCE8D9] bg-white p-4 sm:p-5 space-y-4">
        <div className="text-xs text-[#546857] pb-2 border-b border-[#ECF3EB]">
          {language === "hi" ? "वर्तमान फसल संदर्भ" : "Current crop context"}:{" "}
          <strong className="text-[#166534]">{cropInfo.name[language]}</strong>
          {" · "}
          {useDeepThinking ? t.deepMode : t.fastMode}
        </div>

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                msg.role === "user"
                  ? "bg-[#166534] text-white"
                  : "bg-[#F3F8F1] text-[#17291A] border border-[#DCE8D9]"
              }`}
            >
              {msg.deepThinking && (
                <div className="text-[11px] font-semibold text-[#166534] mb-1">
                  {t.deepMode}
                </div>
              )}
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs bg-[#F3F8F1] text-[#394D3C] border border-[#DCE8D9]">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#166534]" />
              <span>
                {useDeepThinking
                  ? language === "hi"
                    ? "गहन कृषि तर्क तैयार किया जा रहा है..."
                    : "Reasoning deeply through agronomy factors..."
                  : language === "hi"
                  ? "उत्तर तैयार हो रहा है..."
                  : "Preparing agronomy guidance..."}
              </span>
            </div>
          </div>
        )}
        <div ref={scrollEndRef} />
      </div>

      {error && (
        <div
          role="alert"
          className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-900"
        >
          {error}
        </div>
      )}

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="flex gap-2.5"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.placeholder}
          className="flex-1 px-4 py-2.5 rounded-lg border border-[#DCE8D9] bg-white text-sm text-[#142617] focus:outline-none focus:border-[#166534]"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] disabled:opacity-45 cursor-pointer whitespace-nowrap"
        >
          <Send className="w-4 h-4" />
          <span>{t.send}</span>
        </button>
      </form>
    </div>
  );
}
