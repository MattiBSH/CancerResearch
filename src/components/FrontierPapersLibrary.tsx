"use client";

import { useMemo, useState } from "react";
import { BookOpen, ExternalLink, Search } from "lucide-react";
import {
  FRONTIER_PAPERS,
  type FrontierPillar,
  type FrontierStage,
} from "@/data/atlas";
import { useHashHighlight } from "@/hooks/useHashHighlight";

const PILLARS: Array<"All" | FrontierPillar> = [
  "All",
  "Dormancy & Protective Niches",
  "Immunotherapy, Cell Therapy & Vaccines",
  "Outpacing Resistance & Brain Barrier",
  "Multi-Omics, Organoids, AI & Synthetic Lethality",
];

const STAGE_STYLES: Record<FrontierStage, string> = {
  "Phase 3 Clinical Trial": "bg-brand-50 text-brand-700 border-brand-200",
  "Phase 2 Clinical Trial": "bg-brand-50 text-brand-700 border-brand-200",
  "Phase 1 Clinical Trial": "bg-warm-100 text-warm-900 border-warm-200",
  "Preclinical / Translational": "bg-warm-50 text-warm-900 border-warm-200",
  "AI / Multi-Omics": "bg-surface-muted text-ink border-border",
};

export function FrontierPapersLibrary() {
  const [query, setQuery] = useState("");
  const [pillar, setPillar] = useState<"All" | FrontierPillar>("All");
  const [showAll, setShowAll] = useState(false);

  const highlightedId = useHashHighlight("paper-", () => {
    setQuery("");
    setPillar("All");
    setShowAll(true);
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FRONTIER_PAPERS.filter((paper) => {
      const pillarOk = pillar === "All" || paper.pillar === pillar;
      if (!pillarOk) return false;
      if (!q) return true;
      return (
        paper.title.toLowerCase().includes(q) ||
        paper.authors.toLowerCase().includes(q) ||
        paper.journal.toLowerCase().includes(q) ||
        String(paper.year).includes(q) ||
        paper.pillar.toLowerCase().includes(q) ||
        paper.stage.toLowerCase().includes(q) ||
        paper.finding.toLowerCase().includes(q) ||
        paper.whyItMatters.toLowerCase().includes(q) ||
        paper.doi.toLowerCase().includes(q) ||
        (paper.pmid ? String(paper.pmid).includes(q) : false)
      );
    });
  }, [query, pillar]);

  const isFiltering = Boolean(query.trim()) || pillar !== "All";
  const visible = isFiltering || showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="frontier-papers" className="scroll-mt-24 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-sm text-ink-muted leading-relaxed">
            A curated bibliography of 24 peer-reviewed studies (2018 to 2026) with direct PubMed and DOI links. Preclinical and early-phase studies represent active research directions rather than established standard-of-care treatments.
          </p>
        </div>
        <span className="shrink-0 text-xs font-medium text-ink-muted">
          Showing {visible.length} of {filtered.length} papers
        </span>
      </div>

      <div className="bg-surface border border-border rounded-2xl p-4 shadow-soft space-y-3 no-print">
        <div className="relative">
          <Search className="w-4 h-4 text-ink-muted absolute start-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search papers by keyword, author, journal, or year"
            placeholder="Search by keyword, author, journal, or year (e.g., CLEVER, 2025, ESR1, CAR-T)..."
            className="w-full rounded-xl border border-border bg-canvas ps-9 pe-3 py-2 text-sm text-ink focus:outline-none focus:border-brand-600"
          />
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter papers by research pillar"
        >
          {PILLARS.map((item) => {
            const active = pillar === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setPillar(item)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  active
                    ? "bg-brand-700 text-white border-brand-700"
                    : "bg-warm-50 text-ink border-border hover:border-brand-300 hover:text-brand-700"
                }`}
              >
                {item === "All" ? "All 4 Pillars" : item}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface border border-border rounded-2xl p-8 text-center text-sm text-ink-muted shadow-soft">
          No papers match that search. Try clearing the pillar filter or searching for dormancy, ESR1, HER2, or organoids.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visible.map((paper) => (
            <article
              key={paper.id}
              id={`paper-${paper.id}`}
              className={`scroll-mt-24 bg-surface border border-border rounded-2xl p-5 shadow-soft flex flex-col print-card ${
                highlightedId === `paper-${paper.id}` ? "target-highlight" : ""
              }`}
            >
              <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-warm-50 border border-warm-200 text-xs font-bold text-ink">
                  #{paper.number}
                </span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-xs font-semibold ${STAGE_STYLES[paper.stage]}`}
                >
                  {paper.stage}
                </span>
                <span className="text-xs font-medium text-ink-muted">
                  {paper.pillar}
                </span>
              </div>

              <h3 className="font-serif text-base sm:text-lg font-bold text-ink leading-snug">
                {paper.title}
              </h3>

              <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
                <span className="font-medium text-ink">{paper.authors}</span> ·{" "}
                <em>{paper.journal}</em>, {paper.year}
              </p>

              <p className="text-sm text-ink-muted mt-3 leading-relaxed flex-1">
                {paper.finding}
              </p>

              <div className="mt-3.5 rounded-xl bg-warm-50 border border-warm-200 p-3 text-xs text-warm-900 leading-relaxed">
                <strong className="text-ink">Why it matters:</strong>{" "}
                {paper.whyItMatters}
              </div>

              <div className="mt-4 pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                  <BookOpen className="w-3.5 h-3.5 text-brand-700" />
                  <span>Direct citation</span>
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {paper.pmid && (
                    <a
                      href={`https://pubmed.ncbi.nlm.nih.gov/${paper.pmid}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open PubMed record ${paper.pmid} for ${paper.title}`}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-border bg-warm-50 hover:border-brand-300 text-xs font-semibold text-brand-700 transition-colors"
                    >
                      <span>PubMed</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <a
                    href={`https://doi.org/${paper.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open DOI ${paper.doi} for ${paper.title}`}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-border bg-surface hover:border-brand-300 text-xs font-semibold text-brand-700 transition-colors"
                  >
                    <span>DOI</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {!isFiltering && filtered.length > 6 && (
        <div className="text-center pt-1 no-print">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-border bg-surface hover:border-brand-300 text-sm font-semibold text-brand-700 shadow-soft transition-colors"
          >
            {showAll
              ? "Show fewer papers"
              : `Show all ${FRONTIER_PAPERS.length} papers`}
          </button>
        </div>
      )}
    </section>
  );
}
