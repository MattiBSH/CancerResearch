"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Sparkles,
} from "lucide-react";
import { FRONTIER_PAPERS, type FrontierPaper } from "@/data/atlas";
import {
  CURATIVE_TRIALS,
  ROADMAP_MILESTONES,
  type RoadmapPillarId,
} from "@/data/roadmap";
import {
  notifyHashNavigation,
  useHashHighlight,
} from "@/hooks/useHashHighlight";

export const FILTER_TRIALS_PILLAR_EVENT = "mbc:filter-trials-pillar";

export function CureRoadmap() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const papersById = useMemo(() => {
    const map = new Map<string, FrontierPaper>();
    for (const paper of FRONTIER_PAPERS) {
      map.set(paper.id, paper);
    }
    return map;
  }, []);

  const trialCountsByPillar = useMemo(() => {
    const counts: Record<RoadmapPillarId, number> = {
      "frontline-debulking": 0,
      "ctdna-interception": 0,
      "dormancy-clearance": 0,
      "brain-barrier": 0,
      "immune-activation": 0,
      "treatment-cessation": 0,
    };
    for (const trial of CURATIVE_TRIALS) {
      counts[trial.pillarId] += 1;
    }
    return counts;
  }, []);

  const highlightedId = useHashHighlight(
    "roadmap-",
    (fullId) => {
      const suffix = fullId.slice("roadmap-".length);
      const matched = ROADMAP_MILESTONES.find(
        (m) => m.id === suffix || String(m.stepNumber) === suffix
      );
      if (matched) {
        setExpanded((prev) => ({ ...prev, [matched.id]: true }));
      }
    },
    "start"
  );

  const handleJumpToPillarTrials = (pillarId: RoadmapPillarId) => {
    window.dispatchEvent(
      new CustomEvent(FILTER_TRIALS_PILLAR_EVENT, { detail: { pillarId } })
    );
    notifyHashNavigation("#active-trials-tracker");
  };

  return (
    <section
      id="cure-roadmap"
      className="scroll-mt-24 space-y-6"
      aria-label="Six-step research directions"
    >
      <div
        role="note"
        className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 leading-relaxed"
      >
        <strong>Important:</strong> The milestones below represent active
        research directions, not guaranteed outcomes. Timelines are speculative
        and subject to change. Discuss any findings with your oncology team.
      </div>

      <div className="bg-surface border border-border rounded-2xl p-4 sm:p-5 shadow-soft no-print">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-3">
          The Six-Step Arc at a Glance
        </p>
        <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {ROADMAP_MILESTONES.map((milestone) => (
            <li key={milestone.id}>
              <a
                href={`#roadmap-${milestone.id}`}
                onClick={() =>
                  setExpanded((prev) => ({ ...prev, [milestone.id]: true }))
                }
                className="flex items-center gap-2 rounded-xl border border-border bg-canvas hover:border-brand-300 hover:bg-brand-50/60 px-2.5 py-2 transition-colors h-full"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-brand-700 text-white text-xs font-bold shrink-0">
                  {milestone.stepNumber}
                </span>
                <span className="text-xs font-semibold text-ink leading-tight">
                  {milestone.shortTitle}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>

      <div className="relative">
        <div
          aria-hidden="true"
          className="hidden sm:block absolute start-6 top-8 bottom-8 w-px bg-brand-200"
        />
        <ol className="relative space-y-5">

        {ROADMAP_MILESTONES.map((milestone) => {
          const isOpen = Boolean(expanded[milestone.id]);
          const panelId = `roadmap-details-${milestone.id}`;
          const elementId = `roadmap-${milestone.id}`;
          const linkedPapers = milestone.relatedPaperIds
            .map((paperId) => papersById.get(paperId))
            .filter((paper): paper is FrontierPaper => Boolean(paper));
          const trialCount = trialCountsByPillar[milestone.id];

          return (
            <li
              key={milestone.id}
              id={elementId}
              className="scroll-mt-24 relative sm:ps-16"
            >
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute start-0 top-6 w-12 h-12 rounded-full bg-brand-50 border-2 border-brand-200 text-brand-700 font-serif text-lg font-bold items-center justify-center shadow-soft"
              >
                {milestone.stepNumber}
              </div>

              <article
                className={`bg-surface border border-border rounded-2xl p-5 sm:p-6 shadow-soft print-card transition-shadow ${
                  highlightedId === elementId ? "target-highlight" : ""
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="sm:hidden inline-flex items-center justify-center w-7 h-7 rounded-full bg-brand-700 text-white text-xs font-bold">
                    {milestone.stepNumber}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-brand-50 border border-brand-200 text-xs font-semibold text-brand-700">
                    Step {milestone.stepNumber} of {ROADMAP_MILESTONES.length}
                  </span>
                  <span className="text-xs font-medium text-ink-muted">
                    {trialCount} verified{" "}
                    {trialCount === 1 ? "NCT trial" : "NCT trials"}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-ink leading-snug">
                  {milestone.title}
                </h3>

                <p className="text-sm sm:text-base text-ink-muted mt-2 leading-relaxed">
                  {milestone.plainSummary}
                </p>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() =>
                    setExpanded((prev) => ({
                      ...prev,
                      [milestone.id]: !prev[milestone.id],
                    }))
                  }
                  className="no-print mt-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-warm-50 hover:border-brand-300 px-3.5 py-2 text-xs font-semibold text-brand-700 transition-colors"
                >
                  <span>
                    {isOpen
                      ? "Hide milestone details"
                      : "See what is solved, what blocks us, and linked papers"}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  id={panelId}
                  className={`mt-5 pt-5 border-t border-border space-y-4 ${
                    isOpen ? "block" : "hidden print:block"
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
                    <div className="rounded-xl bg-brand-50 border border-brand-200 p-4">
                      <div className="flex items-center gap-2 text-brand-800">
                        <CheckCircle2
                          aria-hidden="true"
                          className="w-4 h-4 text-brand-700 shrink-0"
                        />
                        <h4 className="text-xs font-bold uppercase tracking-wider">
                          Solved Today
                        </h4>
                      </div>
                      <p className="text-sm text-ink mt-2 leading-relaxed">
                        {milestone.solvedToday}
                      </p>
                    </div>

                    <div className="rounded-xl bg-warm-50 border border-warm-200 p-4">
                      <div className="flex items-center gap-2 text-warm-900">
                        <Clock
                          aria-hidden="true"
                          className="w-4 h-4 text-warm-800 shrink-0"
                        />
                        <h4 className="text-xs font-bold uppercase tracking-wider">
                          Still Blocking a Cure
                        </h4>
                      </div>
                      <p className="text-sm text-ink mt-2 leading-relaxed">
                        {milestone.stillBlocking}
                      </p>
                    </div>

                    <div className="rounded-xl bg-canvas border border-border p-4">
                      <div className="flex items-center gap-2 text-ink">
                        <Sparkles
                          aria-hidden="true"
                          className="w-4 h-4 text-brand-700 shrink-0"
                        />
                        <h4 className="text-xs font-bold uppercase tracking-wider">
                          Next Breakthrough
                        </h4>
                      </div>
                      <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                        {milestone.nextBreakthrough}
                      </p>
                    </div>
                  </div>

                  {linkedPapers.length > 0 && (
                    <div className="space-y-2">
                      <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-muted">
                        <BookOpen
                          aria-hidden="true"
                          className="w-3.5 h-3.5 text-brand-700"
                        />
                        <span>Linked Research Papers</span>
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {linkedPapers.map((paper) => (
                          <Link
                            key={paper.id}
                            href={`/cure-research#paper-${paper.id}`}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-canvas hover:border-brand-300 hover:bg-brand-50/50 px-3 py-1.5 text-xs text-ink transition-colors"
                          >
                            <span className="font-bold text-brand-700">
                              #{paper.number}
                            </span>
                            <span className="font-medium line-clamp-1 max-w-[18rem] sm:max-w-[24rem]">
                              {paper.title}
                            </span>
                            <span className="text-ink-muted shrink-0">
                              ({paper.journal}, {paper.year})
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 no-print">
                    <a
                      href="#active-trials-tracker"
                      onClick={() => handleJumpToPillarTrials(milestone.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 hover:border-brand-400 px-4 py-2 text-xs font-semibold text-brand-700 transition-colors"
                    >
                      <ArrowDown aria-hidden="true" className="w-3.5 h-3.5" />
                      <span>
                        Jump to {trialCount} matching{" "}
                        {trialCount === 1 ? "NCT trial" : "NCT trials"} below
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
        </ol>
      </div>
    </section>
  );
}
