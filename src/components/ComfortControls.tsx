"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Moon, Sun, Type } from "lucide-react";
import {
  useComfortSettings,
  type TextSize,
} from "@/context/ComfortSettingsContext";
import { useLanguage } from "@/context/LanguageContext";

export function ComfortControls() {
  const { textSize, eveningMode, hydrated, setTextSize, setEveningMode } =
    useComfortSettings();
  const { dict } = useLanguage();
  const c = dict.comfort;

  const textSizeOptions: { value: TextSize; label: string; sampleClass: string }[] = [
    { value: "normal", label: c.standard, sampleClass: "text-xs" },
    { value: "large", label: c.large, sampleClass: "text-sm" },
    { value: "xl", label: c.extraLarge, sampleClass: "text-base" },
  ];
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const textSizeHeadingId = useId();
  const themeHeadingId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (containerRef.current && target && !containerRef.current.contains(target)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKeyDown, true);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKeyDown, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const firstActive = panelRef.current?.querySelector<HTMLButtonElement>(
      'button[aria-pressed="true"]'
    );
    firstActive?.focus();
  }, [open]);

  const hasCustomSettings =
    hydrated && (textSize !== "normal" || eveningMode);

  return (
    <div ref={containerRef} className="relative no-print">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={open ? panelId : undefined}
        aria-label={c.buttonLabel}
        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
          open || hasCustomSettings
            ? "border-brand-300 bg-warm-50 text-ink"
            : "border-border bg-surface text-ink-muted hover:bg-warm-50 hover:text-ink"
        }`}
      >
        <Type className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{c.buttonLabel}</span>
        {hydrated && eveningMode ? (
          <Moon className="h-3 w-3 shrink-0 text-brand-600" aria-hidden="true" />
        ) : (
          <Sun className="h-3 w-3 shrink-0 text-ink-muted" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-label={c.buttonLabel}
          className="absolute end-0 z-50 mt-2 w-72 rounded-xl border border-border bg-surface p-4 text-ink shadow-soft"
        >
          <div className="mb-3">
            <h3
              id={textSizeHeadingId}
              className="text-xs font-semibold uppercase tracking-wide text-ink-muted"
            >
              {c.textSizeTitle}
            </h3>
            <div
              role="group"
              aria-labelledby={textSizeHeadingId}
              className="mt-2.5 grid grid-cols-3 gap-1.5 rounded-lg bg-warm-50 p-1 border border-border"
            >
              {textSizeOptions.map((option) => {
                const active = textSize === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTextSize(option.value)}
                    className={`flex flex-col items-center justify-center rounded-md px-2 py-2 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                      active
                        ? "bg-brand-600 text-brand-50 shadow-sm"
                        : "text-ink hover:bg-surface"
                    }`}
                  >
                    <span className={`font-serif font-semibold leading-none ${option.sampleClass}`}>
                      Aa
                    </span>
                    <span className="mt-1 text-[11px] font-medium leading-tight">
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-border pt-3">
            <h3
              id={themeHeadingId}
              className="text-xs font-semibold uppercase tracking-wide text-ink-muted"
            >
              {c.themeTitle}
            </h3>
            <div
              role="group"
              aria-labelledby={themeHeadingId}
              className="mt-2.5 grid grid-cols-2 gap-1.5 rounded-lg bg-warm-50 p-1 border border-border"
            >
              <button
                type="button"
                aria-pressed={!eveningMode}
                onClick={() => setEveningMode(false)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  !eveningMode
                    ? "bg-brand-600 text-brand-50 shadow-sm"
                    : "text-ink hover:bg-surface"
                }`}
              >
                <Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{c.daylight}</span>
              </button>
              <button
                type="button"
                aria-pressed={eveningMode}
                onClick={() => setEveningMode(true)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  eveningMode
                    ? "bg-brand-600 text-brand-50 shadow-sm"
                    : "text-ink hover:bg-surface"
                }`}
              >
                <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{c.evening}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
