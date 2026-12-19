"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { DICTIONARIES, LOCALE_ORDER } from "@/i18n";

export function LanguageSwitcher() {
  const { locale, dict, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative no-print">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={open ? "language-switcher-popover" : undefined}
        aria-label={`${dict.shell.languageLabel}: ${dict.meta.nativeLabel}`}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-canvas hover:bg-surface-muted text-sm text-ink-muted hover:text-ink transition-colors"
      >
        <Globe className="w-4 h-4 shrink-0 text-brand-700" aria-hidden="true" />
        <span className="hidden sm:inline text-xs font-semibold text-ink">
          {dict.meta.nativeLabel}
        </span>
      </button>

      {open && (
        <div
          id="language-switcher-popover"
          role="dialog"
          aria-label={dict.shell.languageLabel}
          className="absolute end-0 mt-2 w-52 rounded-2xl border border-border bg-surface p-2 shadow-soft z-50"
        >
          <p className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
            {dict.shell.languageLabel}
          </p>
          <div className="space-y-1">
            {LOCALE_ORDER.map((code) => {
              const item = DICTIONARIES[code].meta;
              const active = code === locale;
              return (
                <button
                  key={code}
                  type="button"
                  lang={code}
                  aria-pressed={active}
                  onClick={() => {
                    setLocale(code);
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-start text-sm transition-colors ${
                    active
                      ? "bg-brand-600 text-white font-semibold"
                      : "text-ink hover:bg-warm-50"
                  }`}
                >
                  <span>
                    <span className="block leading-tight">{item.nativeLabel}</span>
                    <span
                      className={`block text-[11px] ${
                        active ? "text-brand-100" : "text-ink-muted"
                      }`}
                    >
                      {item.englishName}
                    </span>
                  </span>
                  {active && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
