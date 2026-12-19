"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ExternalLink, RotateCcw, Search } from "lucide-react";
import {
  CURATIVE_TRIALS,
  ROADMAP_MILESTONES,
  type RoadmapPillarId,
  type TrialRecruitmentStatus,
} from "@/data/roadmap";
import { useHashHighlight } from "@/hooks/useHashHighlight";
import { FILTER_TRIALS_PILLAR_EVENT } from "@/components/CureRoadmap";

const STATUS_OPTIONS: Array<"All" | TrialRecruitmentStatus> = [
  "All",
  "Recruiting",
  "Active, not recruiting",
  "Completed with results",
];

const SUBTYPE_OPTIONS = [
  "All",
  "HER2+",
  "HR+ / HER2-",
  "TNBC",
  "All Subtypes",
] as const;

type SubtypeFilter = (typeof SUBTYPE_OPTIONS)[number];

const STATUS_STYLES: Record<TrialRecruitmentStatus, string> = {
  Recruiting: "bg-brand-50 text-brand-700 border-brand-200",
  "Active, not recruiting": "bg-warm-50 text-warm-800 border-warm-200",
  "Completed with results": "bg-surface-muted text-ink-muted border-border",
};

const INITIAL_VISIBLE_COUNT = 6;

export function ActiveTrialsTracker() {
  const [query, setQuery] = useState("");
  const [pillar, setPillar] = useState<"All" | RoadmapPillarId>("All");
  const [status, setStatus] = useState<"All" | TrialRecruitmentStatus>("All");
  const [subtype, setSubtype] = useState<SubtypeFilter>("All");
  const [showAll, setShowAll] = useState(false);
  const [expandedFit, setExpandedFit] = useState<Record<string, boolean>>({});

  const highlightedId = useHashHighlight("nct-", () => {
    setQuery("");
    setPillar("All");
    setStatus("All");
    setSubtype("All");
    setShowAll(true);
  });

  useEffect(() => {
    const onFilterPillar = (event: Event) => {
      const detail = (event as CustomEvent<{ pillarId?: RoadmapPillarId }>)
        .detail;
      if (!detail?.pillarId) return;
      setPillar(detail.pillarId);
      setQuery("");
      setStatus("All");
      setSubtype("All");
      setShowAll(true);
    };

    window.addEventListener(FILTER_TRIALS_PILLAR_EVENT, onFilterPillar);
    return () => {
      window.removeEventListener(FILTER_TRIALS_PILLAR_EVENT, onFilterPillar);
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CURATIVE_TRIALS.filter((trial) => {
      if (pillar !== "All" && trial.pillarId !== pillar) return false;
      if (status !== "All" && trial.status !== status) return false;
      if (subtype !== "All") {
        if (subtype === "All Subtypes") {
          if (trial.subtype !== "All Subtypes") return false;
        } else {
          const matchesExact = trial.subtype === subtype;
          const matchesAll = trial.subtype === "All Subtypes";
          const matchesHrAny =
            trial.subtype === "HR+ (Any HER2)" &&
            (subtype === "HR+ / HER2-" || subtype === "HER2+");
          if (!matchesExact && !matchesAll && !matchesHrAny) return false;
        }
      }
      if (!q) return true;
      return (
        trial.name.toLowerCase().includes(q) ||
        trial.nctId.toLowerCase().includes(q) ||
        trial.pillarLabel.toLowerCase().includes(q) ||
        trial.phase.toLowerCase().includes(q) ||
        trial.subtype.toLowerCase().includes(q) ||
        trial.status.toLowerCase().includes(q) ||
        (trial.statusNote
          ? trial.statusNote.toLowerCase().includes(q)
          : false) ||
        trial.whatItTests.toLowerCase().includes(q) ||
        trial.whoItMayFit.toLowerCase().includes(q)
      );
    });
  }, [query, pillar, status, subtype]);

  const isFiltering =
    Boolean(query.trim()) ||
    pillar !== "All" ||
    status !== "All" ||
    subtype !== "All";

  const visible =
    isFiltering || showAll
      ? filtered
      : filtered.slice(0, INITIAL_VISIBLE_COUNT);

  const resetFilters = () => {
    setQuery("");
    setPillar("All");
    setStatus("All");
    setSubtype("All");
  };

  return (
    <section
      id="active-trials-tracker"
      className="scroll-mt-24 space-y-5"
      aria-label="Verified NCT clinical trials tracker"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <p className="text-sm text-ink-muted leading-relaxed max-w-3xl">
          Every entry below links directly to its verified ClinicalTrials.gov
          record by NCT identifier. Recruitment statuses can shift as cohorts
          fill, so always confirm current openings with your oncology team or
          the official registry link.
        </p>
        <div className="shrink-0 flex items-center gap-3">
          <span aria-live="polite" className="text-xs font-medium text-ink-muted">
            Showing {visible.length} of {filtered.length} trials
            {subtype !== "All" && subtype !== "All Subtypes"
              ? " (includes All-Subtypes studies)"
              : ""}
          </span>
          {isFiltering && (
            <button
              type="button"
              onClick={resetFilters}
              className="no-print inline-flex items-center gap-1 rounded-full border border-border bg-surface hover:border-brand-300 px-3 py-1 text-xs font-semibold text-brand-700 transition-colors"
            >
              <RotateCcw aria-hidden="true" className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="bg-surface border border-border rounded-2xl p-4 sm:p-5 shadow-soft space-y-4 no-print">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-ink-muted absolute start-3 top-1/2 -translate-y-1/2"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search trials by name, NCT ID, subtype, or focus"
            placeholder="Search by trial name, NCT ID, subtype, or mechanism (e.g., NCT05721248, STOP-HER2, ctDNA, TIL)..."
            className="w-full rounded-xl border border-border bg-canvas ps-9 pe-3 py-2 text-sm text-ink focus:outline-none focus:border-brand-600"
          />
        </div>

        <div className="space-y-3">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-ink-muted">Roadmap Step</p>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter trials by roadmap pillar"
            >
              <button
                type="button"
                aria-pressed={pillar === "All"}
                onClick={() => setPillar("All")}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  pillar === "All"
                    ? "bg-brand-700 text-white border-brand-700"
                    : "bg-warm-50 text-ink border-border hover:border-brand-300 hover:text-brand-700"
                }`}
              >
                All 6 Pillars
              </button>
              {ROADMAP_MILESTONES.map((milestone) => {
                const active = pillar === milestone.id;
                return (
                  <button
                    key={milestone.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPillar(milestone.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      active
                        ? "bg-brand-700 text-white border-brand-700"
                        : "bg-warm-50 text-ink border-border hover:border-brand-300 hover:text-brand-700"
                    }`}
                  >
                    {milestone.stepNumber}. {milestone.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-ink-muted">Status</p>
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter trials by recruitment status"
              >
                {STATUS_OPTIONS.map((item) => {
                  const active = status === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setStatus(item)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                        active
                          ? "bg-brand-700 text-white border-brand-700"
                          : "bg-canvas text-ink border-border hover:border-brand-300 hover:text-brand-700"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-ink-muted">Subtype</p>
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter trials by breast cancer subtype"
              >
                {SUBTYPE_OPTIONS.map((item) => {
                  const active = subtype === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSubtype(item)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                        active
                          ? "bg-brand-700 text-white border-brand-700"
                          : "bg-canvas text-ink border-border hover:border-brand-300 hover:text-brand-700"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface border border-border rounded-2xl p-8 text-center shadow-soft space-y-3">
          <p className="text-sm text-ink-muted">
            No trials match that combination of filters. Try widening the status
            or subtype filter, or reset to browse all {CURATIVE_TRIALS.length}{" "}
            verified trials.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-warm-50 hover:border-brand-300 px-4 py-2 text-xs font-semibold text-brand-700 transition-colors"
          >
            <RotateCcw aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Clear all filters</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visible.map((trial) => {
            const fitOpen = Boolean(expandedFit[trial.id]);
            const fitPanelId = `trial-fit-${trial.id}`;
            return (
              <article
                key={trial.id}
                id={trial.id}
                className={`scroll-mt-24 bg-surface border border-border rounded-2xl p-5 shadow-soft flex flex-col print-card ${
                  highlightedId === trial.id ? "target-highlight" : ""
                }`}
              >
                <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-xs font-semibold ${STATUS_STYLES[trial.status]}`}
                  >
                    {trial.status}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-border bg-canvas text-xs font-semibold text-ink-muted">
                    {trial.phase}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-warm-200 bg-warm-50 text-xs font-semibold text-warm-900">
                    {trial.subtype}
                  </span>
                </div>

                <p className="text-xs font-semibold text-brand-700">
                  {trial.pillarLabel}
                </p>

                <h3 className="font-serif text-lg font-bold text-ink mt-0.5 leading-snug">
                  {trial.name}
                </h3>

                {trial.statusNote && (
                  <p className="text-xs text-ink-muted mt-1">
                    {trial.statusNote}
                  </p>
                )}

                <p className="text-sm text-ink-muted mt-3 leading-relaxed flex-1">
                  {trial.whatItTests}
                </p>

                <div className="mt-3.5">
                  <button
                    type="button"
                    aria-expanded={fitOpen}
                    aria-controls={fitPanelId}
                    onClick={() =>
                      setExpandedFit((prev) => ({
                        ...prev,
                        [trial.id]: !prev[trial.id],
                      }))
                    }
                    className="no-print inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 hover:underline"
                  >
                    <span>Who it may fit</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        fitOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    id={fitPanelId}
                    className={`mt-2 rounded-xl bg-warm-50 border border-warm-200 p-3 text-xs text-warm-900 leading-relaxed ${
                      fitOpen ? "block" : "hidden print:block"
                    }`}
                  >
                    <strong className="text-ink">Who it may fit:</strong>{" "}
                    {trial.whoItMayFit}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-ink-muted">
                    Verified registry record
                  </span>
                  <a
                    href={`https://clinicaltrials.gov/study/${trial.nctId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${trial.name} (${trial.nctId}) on ClinicalTrials.gov`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-brand-200 bg-brand-50 hover:border-brand-400 text-xs font-semibold text-brand-700 transition-colors"
                  >
                    <span>{trial.nctId}</span>
                    <ExternalLink aria-hidden="true" className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {!isFiltering && filtered.length > INITIAL_VISIBLE_COUNT && (
        <div className="text-center pt-1 no-print">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-border bg-surface hover:border-brand-300 text-sm font-semibold text-brand-700 shadow-soft transition-colors"
          >
            {showAll
              ? "Show fewer trials"
              : `Show all ${CURATIVE_TRIALS.length} verified trials`}
          </button>
        </div>
      )}
    </section>
  );
}
