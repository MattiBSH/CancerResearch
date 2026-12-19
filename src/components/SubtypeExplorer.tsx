"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SUBTYPES } from "@/data/atlas";
import { CheckCircle2, ChevronDown, Layers } from "lucide-react";

export function SubtypeExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("selected");
  const validInitial = SUBTYPES.some((s) => s.id === initialParam)
    ? (initialParam as string)
    : SUBTYPES[0].id;

  const [selectedId, setSelectedId] = useState(validInitial);
  const [openLines, setOpenLines] = useState<Record<number, boolean>>({ 0: true });
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (initialParam && SUBTYPES.some((s) => s.id === initialParam)) {
      setSelectedId(initialParam);
    } else if (!initialParam) {
      setSelectedId(SUBTYPES[0].id);
    }
  }, [initialParam]);

  const selectSubtype = (id: string, focusIndex?: number) => {
    setSelectedId(id);
    setOpenLines({ 0: true });
    router.replace(`/subtypes?selected=${encodeURIComponent(id)}`, { scroll: false });
    if (typeof focusIndex === "number") {
      const clampedIndex = Math.max(0, Math.min(focusIndex, tabRefs.current.length - 1));
      tabRefs.current[clampedIndex]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % SUBTYPES.length;
      selectSubtype(SUBTYPES[next].id, next);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + SUBTYPES.length) % SUBTYPES.length;
      selectSubtype(SUBTYPES[prev].id, prev);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectSubtype(SUBTYPES[0].id, 0);
    } else if (e.key === "End") {
      e.preventDefault();
      const last = SUBTYPES.length - 1;
      selectSubtype(SUBTYPES[last].id, last);
    }
  };

  const current = SUBTYPES.find((s) => s.id === selectedId) || SUBTYPES[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Breast cancer subtypes">
        {SUBTYPES.map((subtype, idx) => {
          const active = subtype.id === selectedId;
          return (
            <button
              key={subtype.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`subtype-tab-${subtype.id}`}
              aria-selected={active}
              aria-controls={`subtype-panel-${subtype.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => selectSubtype(subtype.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                active
                  ? "bg-brand-600 text-white border-brand-600 shadow-sm"
                  : "bg-surface text-ink border-border hover:border-brand-300 hover:bg-brand-50/40"
              }`}
            >
              {subtype.shortName}
            </button>
          );
        })}
      </div>

      <article
        role="tabpanel"
        id={`subtype-panel-${current.id}`}
        aria-labelledby={`subtype-tab-${current.id}`}
        className="bg-surface border border-border rounded-2xl p-6 sm:p-8 shadow-sm print-card"
      >
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${current.accent}`}>
            {current.share}
          </span>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
          {current.name}
        </h2>
        <p className="mt-2 text-ink-muted max-w-3xl leading-relaxed">
          {current.overview}
        </p>

        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800">
            Remission &amp; Cure-Research Outlook
          </h3>
          <p className="mt-1.5 text-sm text-amber-950 leading-relaxed">
            {current.cureOutlook}
          </p>
        </div>

        <div className="mt-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2.5 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-brand-600" />
            Required Testing &amp; Biomarkers
          </h3>
          <div className="flex flex-wrap gap-2">
            {current.biomarkersRequired.map((bm) => (
              <span
                key={bm}
                className="px-3 py-1 rounded-lg bg-surface-muted text-ink text-xs font-medium border border-border"
              >
                {bm}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-xl font-semibold text-ink">
              Typical Sequencing Lines
            </h3>
            <span className="text-xs text-ink-muted">
              Step 1 is shown first. Open later steps only when you want to look ahead.
            </span>
          </div>
          {current.lines.map((line, idx) => {
            const isOpen = Boolean(openLines[idx]);
            const linePanelId = `subtype-${current.id}-line-${idx}`;
            return (
              <div
                key={line.stage}
                className="rounded-2xl border border-border bg-canvas/70 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={linePanelId}
                  onClick={() =>
                    setOpenLines((prev) => ({ ...prev, [idx]: !prev[idx] }))
                  }
                  className="w-full p-5 flex items-start justify-between gap-3 text-start hover:bg-warm-50/70 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full bg-brand-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="font-semibold text-ink text-base">{line.stage}</h4>
                      <p className="text-sm text-ink-muted mt-0.5">{line.summary}</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`no-print w-4 h-4 text-ink-muted shrink-0 mt-1.5 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-brand-600" : ""
                    }`}
                  />
                </button>
                <div
                  id={linePanelId}
                  className={`px-5 pb-5 ps-[3.75rem] ${isOpen ? "block" : "hidden print:block"}`}
                >
                  <ul className="space-y-2">
                    {line.options.map((opt) => (
                      <li key={opt} className="flex items-start gap-2 text-sm text-ink leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                        <span>{opt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </article>
    </div>
  );
}
