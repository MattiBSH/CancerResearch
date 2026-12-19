"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, FileText, Printer } from "lucide-react";
import { FACT_SHEETS } from "@/data/shareAndAction";
import { useHashHighlight } from "@/hooks/useHashHighlight";

export function FactSheetPrinter() {
  const [selectedId, setSelectedId] = useState(FACT_SHEETS[0].id);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const copyTimerRef = useRef<number | null>(null);

  useHashHighlight("factsheet-", (fullId) => {
    const id = fullId.slice("factsheet-".length);
    if (FACT_SHEETS.some((s) => s.id === id)) {
      setSelectedId(id);
    }
  });

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      document.body.classList.remove("print-factsheet-only");
    };
  }, []);

  const current =
    FACT_SHEETS.find((sheet) => sheet.id === selectedId) ?? FACT_SHEETS[0];

  const selectSheet = (id: string, focusIndex?: number) => {
    setSelectedId(id);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    setCopyStatus("idle");
    if (typeof focusIndex === "number") {
      tabRefs.current[focusIndex]?.focus();
    }
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % FACT_SHEETS.length;
      selectSheet(FACT_SHEETS[next].id, next);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + FACT_SHEETS.length) % FACT_SHEETS.length;
      selectSheet(FACT_SHEETS[prev].id, prev);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectSheet(FACT_SHEETS[0].id, 0);
    } else if (e.key === "End") {
      e.preventDefault();
      const last = FACT_SHEETS.length - 1;
      selectSheet(FACT_SHEETS[last].id, last);
    }
  };

  const buildPlainText = () => {
    const lines = [
      current.title,
      current.subtitle,
      `Audience: ${current.audience}`,
      "",
      ...current.keyPoints.flatMap((point, idx) => [
        `${idx + 1}. ${point.heading}`,
        point.text,
        "",
      ]),
      `Key Takeaway: ${current.takeaway}`,
      "",
      "Educational summary prepared via MBC Atlas. Not medical advice. Please discuss testing and treatment decisions with a licensed oncology team.",
    ];
    return lines.join("\n");
  };

  const handleCopyPlainText = async () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }

    try {
      if (
        typeof navigator === "undefined" ||
        !navigator.clipboard ||
        typeof navigator.clipboard.writeText !== "function"
      ) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(buildPlainText());
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }

    copyTimerRef.current = window.setTimeout(() => {
      copyTimerRef.current = null;
      setCopyStatus("idle");
    }, 2600);
  };

  const handlePrintFactSheet = () => {
    const cleanup = () => {
      document.body.classList.remove("print-factsheet-only");
    };
    window.addEventListener("afterprint", cleanup, { once: true });
    document.body.classList.add("print-factsheet-only");
    window.print();
  };

  return (
    <section id="active-fact-sheet" className="scroll-mt-24 space-y-5">
      <div className="no-print space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
            Printable Handouts
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink mt-1">
            1-Page Fact Sheets
          </h2>
          <p className="text-sm text-ink-muted mt-1 max-w-2xl leading-relaxed">
            Choose a handout below to print on a single page for appointments, family conversations, or community notice boards, or copy as clean plain text.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Printable 1-page fact sheets"
          className="grid grid-cols-1 md:grid-cols-3 gap-3"
        >
          {FACT_SHEETS.map((sheet, idx) => {
            const active = sheet.id === current.id;
            return (
              <button
                key={sheet.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`factsheet-tab-${sheet.id}`}
                aria-selected={active}
                aria-controls={`factsheet-panel-${sheet.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => selectSheet(sheet.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`text-left rounded-2xl border p-4 transition-colors ${
                  active
                    ? "bg-brand-50 border-brand-200 shadow-soft"
                    : "bg-surface border-border hover:bg-warm-50"
                }`}
              >
                <span className="block text-[11px] font-bold uppercase tracking-wider text-brand-700">
                  {sheet.audience}
                </span>
                <span className="block font-serif text-base font-bold text-ink mt-1 leading-snug">
                  {sheet.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <article
        role="tabpanel"
        id={`factsheet-panel-${current.id}`}
        aria-labelledby={`factsheet-tab-${current.id}`}
        className="bg-surface border border-border rounded-3xl p-6 sm:p-8 print:p-4 shadow-soft print:shadow-none space-y-6 print:space-y-3"
      >
        <div className="hidden print:flex items-center justify-between border-b border-border pb-3 text-xs text-ink-muted">
          <span className="font-bold uppercase tracking-wider text-brand-700">
            MBC Atlas: 1-Page Educational Fact Sheet
          </span>
          <span>Audience: {current.audience}</span>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 border border-brand-200 px-3 py-1 text-xs font-semibold text-brand-700">
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              {current.audience}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink leading-tight">
              {current.title}
            </h3>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {current.subtitle}
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrintFactSheet}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-800"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Print 1-Page Handout
            </button>

            <button
              type="button"
              onClick={handleCopyPlainText}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-brand-700 transition-colors hover:bg-warm-50"
            >
              {copyStatus === "copied" ? (
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>
                {copyStatus === "copied"
                  ? "Copied Plain Text"
                  : copyStatus === "error"
                  ? "Copy Unavailable"
                  : "Copy Plain Text"}
              </span>
            </button>
          </div>
        </div>

        <span role="status" className="sr-only">
          {copyStatus === "copied"
            ? "Fact sheet copied to clipboard."
            : copyStatus === "error"
            ? "Unable to copy fact sheet automatically."
            : ""}
        </span>

        {copyStatus === "error" && (
          <p
            role="status"
            className="no-print rounded-xl bg-warm-50 border border-warm-200 px-4 py-2.5 text-xs text-ink-muted"
          >
            Automatic clipboard copy is unavailable in this browser. You can print this handout or select and copy the text directly.
          </p>
        )}

        <div className="space-y-3.5 print:space-y-2.5">
          {current.keyPoints.map((point, idx) => (
            <div
              key={point.heading}
              className="rounded-2xl bg-canvas border border-border p-4 sm:p-5 print:p-3 print-card"
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 border border-brand-200 text-xs font-bold text-brand-700 mt-0.5"
                >
                  {idx + 1}
                </span>
                <div className="space-y-1">
                  <h4 className="font-semibold text-ink text-sm sm:text-base">
                    {point.heading}
                  </h4>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {point.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-warm-50 border border-warm-200 p-5 print:p-3 print-card">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Key Takeaway
          </p>
          <p className="text-sm text-ink mt-1.5 leading-relaxed">
            {current.takeaway}
          </p>
        </div>

        <footer className="hidden print:block pt-4 border-t border-border text-[11px] leading-relaxed text-ink-muted">
          Educational handout prepared via MBC Atlas. For learning and conversation only, not medical advice. Always discuss testing, symptoms, and treatment choices with a licensed oncology team.
        </footer>
      </article>
    </section>
  );
}
