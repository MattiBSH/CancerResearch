"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertTriangle, CheckCircle2, Scan } from "lucide-react";
import { METASTATIC_SITES, RECIST_TERMS } from "@/data/atlas";
import { useHashHighlight } from "@/hooks/useHashHighlight";

export function MetastaticSitesGuide() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const siteParam = searchParams.get("site");
  const validInitial = METASTATIC_SITES.some((s) => s.id === siteParam)
    ? (siteParam as string)
    : METASTATIC_SITES[0].id;

  const [activeId, setActiveId] = useState(validInitial);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const recistHighlighted = useHashHighlight("recist");

  useEffect(() => {
    if (siteParam && METASTATIC_SITES.some((s) => s.id === siteParam)) {
      setActiveId(siteParam);
    } else if (!siteParam) {
      setActiveId(METASTATIC_SITES[0].id);
    }
  }, [siteParam]);

  const selectSite = (id: string, focusIndex?: number) => {
    setActiveId(id);
    router.replace(`/cure-research?site=${encodeURIComponent(id)}#sites`, {
      scroll: false,
    });
    if (typeof focusIndex === "number") {
      const clampedIndex = Math.max(0, Math.min(focusIndex, tabRefs.current.length - 1));
      tabRefs.current[clampedIndex]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % METASTATIC_SITES.length;
      selectSite(METASTATIC_SITES[next].id, next);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + METASTATIC_SITES.length) % METASTATIC_SITES.length;
      selectSite(METASTATIC_SITES[prev].id, prev);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectSite(METASTATIC_SITES[0].id, 0);
    } else if (e.key === "End") {
      e.preventDefault();
      const last = METASTATIC_SITES.length - 1;
      selectSite(METASTATIC_SITES[last].id, last);
    }
  };

  const current =
    METASTATIC_SITES.find((s) => s.id === activeId) || METASTATIC_SITES[0];

  return (
    <section id="sites" className="space-y-5 scroll-mt-24">
      <div>
        <h2 className="font-serif text-2xl font-bold text-ink">
          Metastatic Sites, Imaging &amp; Response Guide
        </h2>
        <p className="text-sm text-ink-muted mt-1">
          Symptoms, preferred scans, imaging caveats (such as bone flare and lobular PET limitations), and site-specific management strategies.
        </p>
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Metastatic organ sites">
        {METASTATIC_SITES.map((site, idx) => {
          const active = site.id === activeId;
          return (
            <button
              key={site.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`site-panel-${site.id}`}
              id={`site-tab-${site.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => selectSite(site.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                active
                  ? "bg-brand-600 text-white border-brand-600"
                  : "bg-surface text-ink border-border hover:border-brand-300"
              }`}
            >
              {site.name}
            </button>
          );
        })}
      </div>

      <article
        role="tabpanel"
        id={`site-panel-${current.id}`}
        aria-labelledby={`site-tab-${current.id}`}
        className="bg-surface border border-border rounded-2xl p-6 sm:p-7 shadow-sm print-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-ink">
            {current.name}
          </h3>
          <span className="px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-semibold">
            {current.frequency}
          </span>
        </div>
        <p className="text-sm text-ink-muted leading-relaxed">{current.overview}</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-5">
          <div className="rounded-xl bg-canvas border border-border p-4 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-700 flex items-center gap-1.5">
              <Scan className="w-3.5 h-3.5" />
              Preferred Imaging &amp; Caveat
            </h4>
            <p className="text-sm text-ink">
              <strong>Imaging:</strong> {current.preferredImaging}
            </p>
            <p className="text-xs text-ink-muted leading-relaxed">
              <strong>Important caveat:</strong> {current.imagingCaveat}
            </p>
          </div>

          <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              Red-Flag Symptoms (Report Promptly)
            </h4>
            <ul className="space-y-1 text-xs text-rose-950 list-disc ps-4">
              {current.redFlags.map((flag) => (
                <li key={flag}>{flag}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
            Core Management Strategies
          </h4>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {current.management.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 rounded-lg border border-border bg-canvas/60 p-3 text-xs text-ink"
              >
                <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>

      <div
        id="recist"
        className={`scroll-mt-24 bg-surface border border-border rounded-2xl p-6 shadow-sm print-card ${
          recistHighlighted === "recist" ? "target-highlight" : ""
        }`}
      >
        <h3 className="font-serif text-lg font-bold text-ink">
          Decoding Scan Reports (RECIST) &amp; Blood Tumor Markers
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 mt-4">
          {RECIST_TERMS.map((item) => (
            <div
              key={item.code}
              className="rounded-xl border border-border bg-canvas/70 p-3.5"
            >
              <span className="inline-block px-2 py-0.5 rounded bg-brand-50 text-brand-700 text-xs font-bold">
                {item.code}
              </span>
              <h4 className="font-semibold text-xs text-ink mt-1.5">{item.name}</h4>
              <p className="text-xs text-ink-muted mt-1 leading-relaxed">{item.meaning}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
