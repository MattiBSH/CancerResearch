"use client";

import { useEffect, useRef, useState } from "react";
import { Square, Volume2 } from "lucide-react";

interface ListenButtonProps {
  text: string;
  label?: string;
  lang?: string;
  className?: string;
}

const SPEECH_LANG_MAP: Record<string, string> = {
  en: "en-US",
  zh: "zh-CN",
  hi: "hi-IN",
  es: "es-ES",
  ar: "ar-SA",
  fr: "fr-FR",
  it: "it-IT",
};

export function ListenButton({
  text,
  label = "Listen",
  lang = "en",
  className = "",
}: ListenButtonProps) {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [langUnavailable, setLangUnavailable] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    const hasSupport =
      typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      typeof SpeechSynthesisUtterance !== "undefined";

    setSupported(hasSupport);

    if (!hasSupport) {
      return;
    }

    return () => {
      utteranceRef.current = null;
      window.speechSynthesis.cancel();
    };
  }, []);

  if (!supported) {
    return null;
  }

  const handleToggle = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }

    const synth = window.speechSynthesis;

    if (speaking) {
      utteranceRef.current = null;
      synth.cancel();
      setSpeaking(false);
      return;
    }

    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(trimmed);
    utterance.rate = 0.94;

    const desiredLang = SPEECH_LANG_MAP[lang] || lang || "en-US";
    const voices = synth.getVoices();
    const langPrefix = desiredLang.split("-")[0].toLowerCase();
    const hasVoice =
      voices.length === 0 ||
      voices.some((v) => v.lang.toLowerCase().startsWith(langPrefix));

    if (!hasVoice) {
      setLangUnavailable(true);
      setTimeout(() => setLangUnavailable(false), 3000);
      utterance.lang = "en-US";
    } else {
      utterance.lang = desiredLang;
    }

    utterance.onend = () => {
      if (utteranceRef.current === utterance) {
        utteranceRef.current = null;
        setSpeaking(false);
      }
    };

    utterance.onerror = () => {
      if (utteranceRef.current === utterance) {
        utteranceRef.current = null;
        setSpeaking(false);
      }
    };

    utteranceRef.current = utterance;
    setSpeaking(true);
    synth.speak(utterance);
  };

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={speaking}
        aria-label={speaking ? "Stop reading aloud" : label}
        className={`no-print inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-brand-700 transition-colors hover:bg-warm-50 ${className}`.trim()}
      >
        {speaking ? (
          <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
        ) : (
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>{speaking ? "Stop" : label}</span>
      </button>
      {langUnavailable && (
        <span
          role="status"
          className="text-xs text-ink-muted animate-pulse"
        >
          Language not available; using English.
        </span>
      )}
    </span>
  );
}
