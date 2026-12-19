"use client";

import { useLanguage } from "@/context/LanguageContext";
import type { SiteDictionary } from "@/i18n";

interface LocalizedPageHeaderProps {
  pageKey: keyof SiteDictionary["pages"];
  showEnglishDataNote?: boolean;
  children?: React.ReactNode;
}

export function LocalizedPageHeader({
  pageKey,
  showEnglishDataNote = true,
  children,
}: LocalizedPageHeaderProps) {
  const { dict } = useLanguage();
  const copy = dict.pages[pageKey];

  return (
    <header className="space-y-3">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-brand-600">
          {copy.eyebrow}
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink mt-1.5">
          {copy.title}
        </h1>
        <p className="text-ink-muted mt-2 max-w-3xl leading-relaxed">
          {copy.subtitle}
        </p>
      </div>

      {showEnglishDataNote && dict.shell.clinicalEnglishNotice && (
        <p className="no-print rounded-xl bg-warm-50 border border-warm-200 px-4 py-2.5 text-xs text-ink-muted max-w-3xl leading-relaxed">
          {dict.shell.clinicalEnglishNotice}
        </p>
      )}

      {children}
    </header>
  );
}
