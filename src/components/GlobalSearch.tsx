"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight } from "lucide-react";
import { notifyHashNavigation } from "@/hooks/useHashHighlight";
import {
  BIOLOGY_BARRIERS,
  BIOMARKERS,
  CURE_PATHWAYS,
  FRONTIER_PAPERS,
  GLOSSARY_TERMS,
  LANDMARK_TRIALS,
  METASTATIC_SITES,
  MYTHS_VS_FACTS,
  RECIST_TERMS,
  SIDE_EFFECT_GUIDES,
  SUBTYPES,
  THERAPIES,
} from "@/data/atlas";
import { CURATIVE_TRIALS, ROADMAP_MILESTONES } from "@/data/roadmap";
import { ACTION_ORGANIZATIONS, FACT_SHEETS } from "@/data/shareAndAction";

interface SearchHit {
  id: string;
  title: string;
  section: string;
  snippet: string;
  keywords?: string;
  href: string;
}

export function GlobalSearch({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const navigatedRef = useRef(false);

  useEffect(() => {
    if (open) {
      navigatedRef.current = false;
      lastFocusRef.current = document.activeElement as HTMLElement | null;
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = originalOverflow;
      };
    } else {
      setQuery("");
      setActiveIndex(0);
      if (!navigatedRef.current) {
        lastFocusRef.current?.focus?.();
      }
      navigatedRef.current = false;
    }
  }, [open]);

  const index = useMemo<SearchHit[]>(() => {
    const items: SearchHit[] = [];
    for (const s of SUBTYPES) {
      items.push({
        id: `sub-${s.id}`,
        title: s.name,
        section: "Subtypes",
        snippet: s.overview,
        href: `/subtypes?selected=${s.id}`,
      });
    }
    for (const t of LANDMARK_TRIALS) {
      items.push({
        id: `tr-${t.id}`,
        title: `${t.name} (${t.phase})`,
        section: "Landmark Trials",
        snippet: `${t.setting}. ${t.takeaway}`,
        href: `/trials#trial-${t.id}`,
      });
    }
    for (const th of THERAPIES) {
      items.push({
        id: `th-${th.id}`,
        title: th.name,
        section: "Therapies",
        snippet: `${th.modality} for ${th.subtype}. ${th.summary}`,
        href: `/trials#therapy-${th.id}`,
      });
    }
    for (const b of BIOMARKERS) {
      items.push({
        id: `bm-${b.id}`,
        title: b.marker,
        section: "Biomarkers",
        snippet: `${b.category}. ${b.summary}`,
        href: `/biomarkers#bio-${b.id}`,
      });
    }
    for (const p of CURE_PATHWAYS) {
      items.push({
        id: `cp-${p.id}`,
        title: p.title,
        section: "Cure Research",
        snippet: p.summary,
        href: `/cure-research#${p.id}`,
      });
    }
    for (const paper of FRONTIER_PAPERS) {
      items.push({
        id: `paper-${paper.id}`,
        title: paper.title,
        section: "Frontier Papers",
        snippet: `${paper.authors} (${paper.journal}, ${paper.year}). ${paper.finding}`,
        keywords: `${paper.pillar} ${paper.stage} ${paper.whyItMatters} ${paper.doi} ${paper.pmid ?? ""}`,
        href: `/cure-research#paper-${paper.id}`,
      });
    }
    for (const bar of BIOLOGY_BARRIERS) {
      items.push({
        id: `bar-${bar.id}`,
        title: bar.title,
        section: "Metastasis Biology",
        snippet: `${bar.mechanism} ${bar.activeCounters}`,
        href: `/cure-research#${bar.id}`,
      });
    }
    for (const site of METASTATIC_SITES) {
      items.push({
        id: `site-${site.id}`,
        title: `${site.name} Metastases`,
        section: "Metastatic Sites",
        snippet: `${site.overview} ${site.imagingCaveat}`,
        href: `/cure-research?site=${encodeURIComponent(site.id)}#sites`,
      });
    }
    for (const rec of RECIST_TERMS) {
      items.push({
        id: `rec-${rec.code}`,
        title: `${rec.code}: ${rec.name}`,
        section: "Scan & RECIST",
        snippet: rec.meaning,
        href: `/cure-research#recist`,
      });
    }
    for (const se of SIDE_EFFECT_GUIDES) {
      items.push({
        id: `se-${se.id}`,
        title: se.drugClass,
        section: "Safety & Side Effects",
        snippet: `${se.commonEffects.join(", ")}. Urgent: ${se.urgentSigns.join(", ")}.`,
        href: `/support#side-effect-${se.id}`,
      });
    }
    for (const m of MYTHS_VS_FACTS) {
      items.push({
        id: `myth-${m.id}`,
        title: m.myth,
        section: "Myths vs. Evidence",
        snippet: `${m.reality} ${m.detail}`,
        href: `/support#myth-${m.id}`,
      });
    }
    for (const g of GLOSSARY_TERMS) {
      items.push({
        id: `gl-${g.term}`,
        title: g.term,
        section: "Glossary",
        snippet: g.definition,
        href: `/glossary?q=${encodeURIComponent(g.term)}`,
      });
    }
    for (const m of ROADMAP_MILESTONES) {
      items.push({
        id: `rm-${m.id}`,
        title: `Step ${m.stepNumber}: ${m.title}`,
        section: "Research Directions",
        snippet: `${m.plainSummary} ${m.solvedToday}`,
        href: `/roadmap#roadmap-${m.id}`,
      });
    }
    for (const ct of CURATIVE_TRIALS) {
      items.push({
        id: `ct-${ct.id}`,
        title: `${ct.name} (${ct.nctId})`,
        section: "Verified NCT Trials",
        snippet: `${ct.phase}, ${ct.subtype}, ${ct.status}. ${ct.whatItTests}`,
        href: `/roadmap#${ct.id}`,
      });
    }
    for (const fs of FACT_SHEETS) {
      items.push({
        id: `fs-${fs.id}`,
        title: fs.title,
        section: "Printable Fact Sheets",
        snippet: fs.subtitle,
        href: `/share#factsheet-${fs.id}`,
      });
    }
    for (const org of ACTION_ORGANIZATIONS) {
      items.push({
        id: `org-${org.id}`,
        title: org.name,
        section: "Take Action",
        snippet: `${org.region}, ${org.category}. ${org.description}`,
        href: `/take-action#action-${org.id}`,
      });
    }
    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 8);
    return index
      .filter(
        (hit) =>
          hit.title.toLowerCase().includes(q) ||
          hit.snippet.toLowerCase().includes(q) ||
          hit.section.toLowerCase().includes(q) ||
          Boolean(hit.keywords && hit.keywords.toLowerCase().includes(q))
      )
      .slice(0, 14);
  }, [index, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (open && optionRefs.current[activeIndex]) {
      optionRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === "Enter" && results[activeIndex]) {
        const activeEl = document.activeElement;
        if (activeEl === inputRef.current) {
          e.preventDefault();
          const href = results[activeIndex].href;
          navigatedRef.current = true;
          onClose();
          router.push(href);
          notifyHashNavigation(href);
        }
      } else if (e.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, results, activeIndex, router]);

  if (!open) return null;

  const activeOptionId = results[activeIndex]
    ? `search-opt-${results[activeIndex].id}`
    : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink/45 backdrop-blur-sm p-4 pt-20 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Search MBC Atlas"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-2xl rounded-xl bg-surface shadow-2xl border border-border overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="w-5 h-5 text-ink-muted shrink-0" />
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={results.length > 0 ? "global-search-listbox" : undefined}
            aria-activedescendant={activeOptionId}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search drugs, trials, biomarkers, symptoms, myths, or glossary..."
            className="w-full bg-transparent text-ink placeholder:text-ink-muted focus:outline-none text-sm"
            aria-label="Search query"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1 rounded-md text-ink-muted hover:bg-surface-muted hover:text-ink"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {results.length === 0 ? (
          <p className="p-6 text-center text-sm text-ink-muted">
            No results found for &ldquo;{query}&rdquo;. Try searching for STOP-HER2, ESR1, T-DXd, neutropenia, or sugar.
          </p>
        ) : (
          <div
            id="global-search-listbox"
            role="listbox"
            aria-label="Search results"
            className="max-h-[60vh] overflow-y-auto divide-y divide-border/70"
          >
            {results.map((hit, idx) => {
              const selected = idx === activeIndex;
              return (
                <Link
                  key={hit.id}
                  id={`search-opt-${hit.id}`}
                  role="option"
                  aria-selected={selected}
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  href={hit.href}
                  onClick={() => {
                    navigatedRef.current = true;
                    onClose();
                    notifyHashNavigation(hit.href);
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`flex items-start justify-between gap-3 px-4 py-3 transition-colors ${
                    selected ? "bg-brand-50" : "hover:bg-brand-50/50"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                        {hit.section}
                      </span>
                    </div>
                    <p className="font-semibold text-sm text-ink truncate">{hit.title}</p>
                    <p className="text-xs text-ink-muted line-clamp-2 mt-0.5">{hit.snippet}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-ink-muted shrink-0 mt-1" />
                </Link>
              );
            })}
          </div>
        )}

        <div className="border-t border-border bg-surface-muted/60 px-4 py-2 text-xs text-ink-muted flex justify-between gap-2">
          <span>Use Arrow keys to navigate, Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
