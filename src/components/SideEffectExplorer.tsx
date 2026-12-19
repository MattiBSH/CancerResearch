"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, HeartPulse, Search } from "lucide-react";
import { SIDE_EFFECT_GUIDES } from "@/data/atlas";
import { useHashHighlight } from "@/hooks/useHashHighlight";

export function SideEffectExplorer() {
  const [query, setQuery] = useState("");
  const highlightedId = useHashHighlight("side-effect-", () => setQuery(""));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SIDE_EFFECT_GUIDES;
    return SIDE_EFFECT_GUIDES.filter(
      (g) =>
        g.drugClass.toLowerCase().includes(q) ||
        g.commonEffects.some((e) => e.toLowerCase().includes(q)) ||
        g.urgentSigns.some((u) => u.toLowerCase().includes(q)) ||
        g.monitoringStrategy.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section id="side-effects" className="scroll-mt-24 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-ink flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-brand-600" />
            Drug-Class Side-Effect &amp; Safety Guide
          </h2>
          <p className="text-sm text-ink-muted mt-1">
            Search by symptom (e.g., cough, diarrhea, glucose, rash, anemia) or drug class. Dose reductions often preserve efficacy while protecting daily life.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-ink-muted absolute start-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter side-effect guides by symptom or drug class"
            placeholder="Filter by symptom or drug..."
            className="w-full rounded-lg border border-border bg-surface ps-9 pe-3 py-2 text-sm text-ink focus:outline-none focus:border-brand-600"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface border border-border rounded-2xl p-8 text-center text-sm text-ink-muted">
          No drug-class guides match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((guide) => (
            <article
              key={guide.id}
              id={`side-effect-${guide.id}`}
              className={`scroll-mt-24 bg-surface border border-border rounded-2xl p-6 shadow-sm print-card ${
                highlightedId === `side-effect-${guide.id}` ? "target-highlight" : ""
              }`}
            >
              <h3 className="font-serif text-lg font-bold text-ink">
                {guide.drugClass}
              </h3>
              <div className="mt-3 space-y-3 text-sm">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                    Common Side Effects
                  </h4>
                  <ul className="mt-1 list-disc ps-5 text-ink-muted space-y-0.5">
                    {guide.commonEffects.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-rose-50 border border-rose-200 p-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Report Promptly
                  </h4>
                  <ul className="mt-1 list-disc ps-5 text-rose-950 text-xs space-y-0.5">
                    {guide.urgentSigns.map((u) => (
                      <li key={u}>{u}</li>
                    ))}
                  </ul>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  <strong className="text-ink">Typical monitoring:</strong>{" "}
                  {guide.monitoringStrategy}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
