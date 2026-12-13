import React, { useEffect, useRef, useState } from "react";
import { Languages, Mic, Square, Volume2 } from "lucide-react";
import type { Language } from "../../data/cropKnowledge";
import { TRANSLATIONS } from "../../data/translations";

function float32ToPcm16Base64(float32: Float32Array): string {
  const buffer = new ArrayBuffer(float32.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64Pcm16ToFloat32(base64: string): Float32Array<ArrayBuffer> {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer);
  const sampleCount = Math.floor(bytes.byteLength / 2);
  const out = new Float32Array(new ArrayBuffer(sampleCount * 4));
  for (let i = 0; i < sampleCount; i++) {
    out[i] = view.getInt16(i * 2, true) / 32768;
  }
  return out;
}

export function LiveTranslatorTool({ language }: { language: Language }) {
  const t = TRANSLATIONS[language].tools.translate;

  const [targetLang, setTargetLang] = useState<"en" | "hi">(language === "hi" ? "en" : "hi");
  const [status, setStatus] = useState<"idle" | "connecting" | "live">("idle");
  const [error, setError] = useState<string | null>(null);
  const [inputTranscript, setInputTranscript] = useState<string>("");
  const [outputTranscript, setOutputTranscript] = useState<string>("");

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);

  const stopSession = () => {
    try {
      processorRef.current?.disconnect();
    } catch {
      // ignore
    }
    processorRef.current = null;

    mediaStreamRef.current?.getTracks().forEach((tr) => tr.stop());
    mediaStreamRef.current = null;

    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch {
        // ignore
      }
    });
    activeSourcesRef.current = [];
    nextStartTimeRef.current = 0;

    if (inputCtxRef.current && inputCtxRef.current.state !== "closed") {
      inputCtxRef.current.close().catch(() => {});
    }
    inputCtxRef.current = null;

    if (outputCtxRef.current && outputCtxRef.current.state !== "closed") {
      outputCtxRef.current.close().catch(() => {});
    }
    outputCtxRef.current = null;

    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // ignore
      }
      wsRef.current = null;
    }
    setStatus("idle");
  };

  useEffect(() => {
    return () => {
      stopSession();
    };
  }, []);

  const scheduleAudioChunk = (base64Pcm: string) => {
    const outCtx = outputCtxRef.current;
    if (!outCtx || outCtx.state === "closed") return;

    const float32 = base64Pcm16ToFloat32(base64Pcm);
    if (float32.length === 0) return;

    const audioBuffer = outCtx.createBuffer(1, float32.length, 24000);
    audioBuffer.copyToChannel(float32, 0);

    const source = outCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(outCtx.destination);

    const now = outCtx.currentTime;
    const startAt = Math.max(now, nextStartTimeRef.current);
    source.start(startAt);
    nextStartTimeRef.current = startAt + audioBuffer.duration;

    activeSourcesRef.current.push(source);
    source.onended = () => {
      activeSourcesRef.current = activeSourcesRef.current.filter((s) => s !== source);
    };
  };

  const clearPlaybackQueue = () => {
    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch {
        // ignore
      }
    });
    activeSourcesRef.current = [];
    nextStartTimeRef.current = 0;
  };

  const startSession = async () => {
    stopSession();
    setError(null);
    setInputTranscript("");
    setOutputTranscript("");
    setStatus("connecting");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
        },
      });
      mediaStreamRef.current = stream;

      const inputCtx = new AudioContext({ sampleRate: 16000 });
      const outputCtx = new AudioContext({ sampleRate: 24000 });
      inputCtxRef.current = inputCtx;
      outputCtxRef.current = outputCtx;
      nextStartTimeRef.current = outputCtx.currentTime;

      const wsProto = window.location.protocol === "https:" ? "wss:" : "ws:";
      const ws = new WebSocket(
        `${wsProto}//${window.location.host}/ws/translate?targetLang=${targetLang}`
      );
      wsRef.current = ws;

      ws.onopen = () => {
        const source = inputCtx.createMediaStreamSource(stream);
        const processor = inputCtx.createScriptProcessor(4096, 1, 1);
        processorRef.current = processor;

        processor.onaudioprocess = (event) => {
          const socket = wsRef.current;
          if (!socket || socket.readyState !== WebSocket.OPEN) return;
          const pcmBase64 = float32ToPcm16Base64(event.inputBuffer.getChannelData(0));
          socket.send(JSON.stringify({ audio: pcmBase64 }));
        };

        source.connect(processor);
        processor.connect(inputCtx.destination);
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.ready) {
            setStatus("live");
          }
          if (msg.inputTranscript) {
            setInputTranscript((prev) =>
              prev ? `${prev} ${msg.inputTranscript}`.trim() : msg.inputTranscript
            );
          }
          if (msg.outputTranscript) {
            setOutputTranscript((prev) =>
              prev ? `${prev} ${msg.outputTranscript}`.trim() : msg.outputTranscript
            );
          }
          if (msg.audio) {
            scheduleAudioChunk(msg.audio);
          }
          if (msg.interrupted) {
            clearPlaybackQueue();
          }
          if (msg.error) {
            setError(msg.error);
            stopSession();
          }
        } catch {
          // ignore malformed frames
        }
      };

      ws.onerror = () => {
        setError(
          language === "hi"
            ? "लाइव अनुवाद वेबसॉकेट कनेक्शन में त्रुटि आई।"
            : "WebSocket connection error during live translation."
        );
        stopSession();
      };

      ws.onclose = () => {
        setStatus("idle");
      };
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Microphone access is required for live voice translation."
      );
      stopSession();
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-[#142617]">{t.title}</h3>
          <p className="mt-1 text-sm text-[#425545] leading-relaxed">{t.desc}</p>
        </div>

        {/* Direction Switch */}
        <div className="inline-flex items-center p-1 rounded-lg bg-[#ECF5EC] border border-[#DCE8D9] shrink-0">
          <button
            type="button"
            disabled={status !== "idle"}
            onClick={() => setTargetLang("en")}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60 ${
              targetLang === "en"
                ? "bg-[#166534] text-white"
                : "text-[#394D3C] hover:text-[#142617]"
            }`}
          >
            {t.directionHiEn}
          </button>
          <button
            type="button"
            disabled={status !== "idle"}
            onClick={() => setTargetLang("hi")}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60 ${
              targetLang === "hi"
                ? "bg-[#166534] text-white"
                : "text-[#394D3C] hover:text-[#142617]"
            }`}
          >
            {t.directionEnHi}
          </button>
        </div>
      </div>

      {/* Controls & Live Stream State */}
      <div className="p-5 rounded-xl bg-white border border-[#DCE8D9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {status === "idle" ? (
            <button
              type="button"
              onClick={startSession}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Mic className="w-4 h-4" />
              <span>{t.startBtn}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={stopSession}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#991B1B] text-white text-sm font-semibold hover:bg-[#7F1D1D] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Square className="w-4 h-4" />
              <span>{t.stopBtn}</span>
            </button>
          )}

          <div className="text-xs font-medium text-[#394D3C] flex items-center gap-2">
            {status === "live" && (
              <span
                className="inline-block w-2 h-2 rounded-full bg-[#166534]"
                aria-hidden="true"
              />
            )}
            <span>
              {status === "idle"
                ? t.statusIdle
                : status === "connecting"
                ? t.statusConnecting
                : t.statusLive}
            </span>
          </div>
        </div>

        <div className="text-xs text-[#546857] inline-flex items-center gap-1.5">
          <Volume2 className="w-4 h-4 text-[#166534] shrink-0" />
          <span>{t.micNote}</span>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-900"
        >
          {error}
        </div>
      )}

      {/* Dual Transcript Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-xl bg-white border border-[#DCE8D9] min-h-[180px]">
          <div className="flex items-center justify-between text-xs font-semibold text-[#546857] pb-2 border-b border-[#ECF3EB]">
            <span>{t.inputLabel}</span>
            <span>{targetLang === "en" ? "हिंदी" : "English"}</span>
          </div>
          <p className="mt-3 text-sm text-[#17291A] leading-relaxed whitespace-pre-wrap">
            {inputTranscript ||
              (language === "hi"
                ? "सत्र शुरू करें और स्वाभाविक रूप से बोलें..."
                : "Start a session and speak naturally into your microphone...")}
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[#F3F8F1] border border-[#DCE8D9] min-h-[180px]">
          <div className="flex items-center justify-between text-xs font-semibold text-[#166534] pb-2 border-b border-[#DCE8D9]">
            <span className="inline-flex items-center gap-1.5">
              <Languages className="w-3.5 h-3.5" />
              <span>{t.outputLabel}</span>
            </span>
            <span>{targetLang === "en" ? "English" : "हिंदी"}</span>
          </div>
          <p className="mt-3 text-sm text-[#142617] font-medium leading-relaxed whitespace-pre-wrap">
            {outputTranscript ||
              (language === "hi"
                ? "अनुवादित आवाज़ और टेक्स्ट यहाँ दिखाई देगा..."
                : "Translated speech and live transcript will appear here...")}
          </p>
        </div>
      </div>
    </div>
  );
}
