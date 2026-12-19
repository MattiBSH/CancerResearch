"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, CheckCircle2, Copy, Globe } from "lucide-react";
import { MULTILINGUAL_STARTERS } from "@/data/shareAndAction";
import { DICTIONARIES, LOCALE_ORDER } from "@/i18n";
import { useLanguage } from "@/context/LanguageContext";

interface StarterGuideView {
  code: string;
  languageName: string;
  nativeLabel: string;
  dir: "ltr" | "rtl";
  headline: string;
  intro: string;
  disclaimer: string;
  sections: { heading: string; bullets: string[] }[];
}

export function MultilingualStarter() {
  const { locale } = useLanguage();
  const [selectedCode, setSelectedCode] = useState<string>(locale);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setSelectedCode(locale);
  }, [locale]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const guides = useMemo<StarterGuideView[]>(() => {
    const topFive: StarterGuideView[] = LOCALE_ORDER.map((code) => {
      const d = DICTIONARIES[code];
      return {
        code: d.meta.code,
        languageName: d.meta.englishName,
        nativeLabel: d.meta.nativeLabel,
        dir: d.meta.dir,
        headline: d.starterGuide.headline,
        intro: d.starterGuide.intro,
        disclaimer: d.starterGuide.disclaimer,
        sections: d.starterGuide.sections,
      };
    });
    const danish = MULTILINGUAL_STARTERS.find((g) => g.code === "da");
    if (danish) {
      topFive.push({
        code: danish.code,
        languageName: danish.languageName,
        nativeLabel: danish.nativeLabel,
        dir: "ltr",
        headline: danish.headline,
        intro: danish.intro,
        disclaimer: danish.disclaimer,
        sections: danish.sections,
      });
    }
    return topFive;
  }, []);

  const current =
    guides.find((guide) => guide.code === selectedCode) ?? guides[0];

  const handleCopy = async () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }

    const plainText = [
      current.headline,
      "",
      current.intro,
      "",
      ...current.sections.flatMap((sec) => [
        sec.heading,
        ...sec.bullets.map((b) => `- ${b}`),
        "",
      ]),
      current.disclaimer,
    ].join("\n");

    try {
      if (
        typeof navigator === "undefined" ||
        !navigator.clipboard ||
        typeof navigator.clipboard.writeText !== "function"
      ) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(plainText);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }

    copyTimerRef.current = window.setTimeout(() => {
      copyTimerRef.current = null;
      setCopyStatus("idle");
    }, 2400);
  };

  return (
    <section id="multilingual-guides" className="scroll-mt-24 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
            Multilingual Starter Guides
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink mt-1">
            8 Languages: Global Top 5, Français, Italiano &amp; Dansk
          </h2>
          <p className="text-sm text-ink-muted mt-1 max-w-2xl leading-relaxed">
            Switch between English, 中文, हिन्दी, Español, العربية, Français, Italiano, and Dansk to read or copy a calm starting overview.
          </p>
        </div>

        <div
          role="group"
          aria-label="Starter guide language"
          className="no-print flex flex-wrap gap-2"
        >
          {guides.map((guide) => {
            const active = guide.code === current.code;
            return (
              <button
                key={guide.code}
                type="button"
                lang={guide.code}
                aria-pressed={active}
                onClick={() => {
                  setSelectedCode(guide.code);
                  setCopyStatus("idle");
                }}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-brand-700 text-white border-brand-700"
                    : "bg-surface text-ink border-border hover:bg-warm-50"
                }`}
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{guide.nativeLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      <article
        lang={current.code}
        dir={current.dir}
        className="bg-surface border border-border rounded-3xl p-6 sm:p-8 shadow-soft print-card space-y-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2.5 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 border border-brand-200 px-3 py-1 text-xs font-semibold text-brand-700">
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              {current.nativeLabel} ({current.languageName})
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink leading-tight">
              {current.headline}
            </h3>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {current.intro}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="no-print shrink-0 inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-brand-700 transition-colors hover:bg-warm-50"
          >
            {copyStatus === "copied" ? (
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>
              {copyStatus === "copied"
                ? "Copied"
                : copyStatus === "error"
                ? "Copy Unavailable"
                : "Copy Plain Text"}
            </span>
          </button>
        </div>

        <span role="status" className="sr-only">
          {copyStatus === "copied"
            ? `${current.languageName} starter guide copied to clipboard.`
            : copyStatus === "error"
            ? "Unable to copy guide automatically."
            : ""}
        </span>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {current.sections.map((section) => (
            <div
              key={section.heading}
              className="rounded-2xl bg-canvas border border-border p-5 space-y-3 print-card"
            >
              <h4 className="font-serif text-lg font-bold text-ink">
                {section.heading}
              </h4>
              <ul className="space-y-2.5">
                {section.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm text-ink leading-relaxed"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-brand-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="rounded-2xl bg-warm-50 border border-warm-200 px-4 py-3 text-xs text-ink-muted leading-relaxed">
          {current.disclaimer}
        </p>
      </article>
    </section>
  );
}
