"use client";

import { useMemo, useState } from "react";
import { ExternalLink, Globe, RotateCcw } from "lucide-react";
import {
  ACTION_ORGANIZATIONS,
  type ActionCategory,
} from "@/data/shareAndAction";
import { useHashHighlight } from "@/hooks/useHashHighlight";

type CategoryFilter = "All" | ActionCategory;
type RegionFilter = "All" | "US" | "Europe" | "Denmark" | "Global";

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Patient-Powered Research & Data Donation",
  "Stage 4 & Breast Cancer Research Funds",
  "Free Clinical Trial Navigation",
];

const REGIONS: RegionFilter[] = ["All", "US", "Europe", "Denmark", "Global"];

function matchesRegion(orgRegion: string, filter: RegionFilter): boolean {
  if (filter === "All") return true;
  if (filter === "Europe") {
    return orgRegion.includes("Europe") || orgRegion.includes("Denmark");
  }
  return orgRegion.includes(filter);
}

export function TakeActionDirectory() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [region, setRegion] = useState<RegionFilter>("All");

  const highlightedId = useHashHighlight("action-", () => {
    setCategory("All");
    setRegion("All");
  });

  const filtered = useMemo(() => {
    return ACTION_ORGANIZATIONS.filter((org) => {
      const categoryOk = category === "All" || org.category === category;
      const regionOk = matchesRegion(org.region, region);
      return categoryOk && regionOk;
    });
  }, [category, region]);

  const isFiltered = category !== "All" || region !== "All";

  const resetFilters = () => {
    setCategory("All");
    setRegion("All");
  };

  return (
    <section
      id="directory"
      aria-labelledby="directory-heading"
      className="scroll-mt-24 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h2
            id="directory-heading"
            className="font-serif text-2xl font-bold text-ink"
          >
            Verified Organizations &amp; Research Registries
          </h2>
          <p className="text-sm text-ink-muted mt-1 max-w-3xl leading-relaxed">
            Every organization below links directly to its official public site. No sponsorships, referral links, or third-party trackers are used.
          </p>
        </div>
        <span aria-live="polite" className="shrink-0 text-xs font-medium text-ink-muted">
          Showing {filtered.length} of {ACTION_ORGANIZATIONS.length} organizations
        </span>
      </div>

      <div className="bg-surface border border-border rounded-2xl p-5 shadow-soft space-y-4 no-print">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Category
          </p>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter organizations by category"
          >
            {CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(item)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    active
                      ? "bg-brand-700 text-white border-brand-700"
                      : "bg-warm-50 text-ink border-border hover:border-brand-300 hover:text-brand-700"
                  }`}
                >
                  {item === "All" ? "All Categories" : item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-3 border-t border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Region
            </p>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter organizations by region"
            >
              {REGIONS.map((item) => {
                const active = region === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRegion(item)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      active
                        ? "bg-brand-700 text-white border-brand-700"
                        : "bg-canvas text-ink border-border hover:border-brand-300 hover:text-brand-700"
                    }`}
                  >
                    {item === "All" ? "All Regions" : item}
                  </button>
                );
              })}
            </div>
          </div>

          {isFiltered && (
            <button
              type="button"
              onClick={resetFilters}
              className="self-start sm:self-end inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-canvas hover:border-brand-300 text-xs font-semibold text-brand-700 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface border border-border rounded-2xl p-8 text-center shadow-soft space-y-3">
          <p className="text-sm text-ink-muted">
            No organizations match that combination of category and region.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-warm-50 hover:border-brand-300 text-xs font-semibold text-brand-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Show all {ACTION_ORGANIZATIONS.length} organizations</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((org) => {
            const isClosedNote = Boolean(
              org.statusTag && org.statusTag.toLowerCase().includes("closed")
            );
            return (
              <article
                key={org.id}
                id={`action-${org.id}`}
                className={`scroll-mt-24 bg-surface border border-border rounded-2xl p-5 shadow-soft flex flex-col print-card ${
                  highlightedId === `action-${org.id}` ? "target-highlight" : ""
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  {org.statusTag ? (
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-xs font-semibold ${
                        isClosedNote
                          ? "bg-warm-50 text-warm-900 border-warm-200"
                          : "bg-brand-50 text-brand-700 border-brand-200"
                      }`}
                    >
                      {org.statusTag}
                    </span>
                  ) : (
                    <span />
                  )}
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted">
                    <Globe className="w-3.5 h-3.5 text-brand-700" aria-hidden="true" />
                    <span>{org.region}</span>
                  </span>
                </div>

                <p className="text-xs font-medium text-ink-muted">
                  {org.category}
                </p>

                <h3 className="font-serif text-lg font-bold text-ink leading-snug mt-1">
                  <a
                    href={org.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-baseline gap-1.5 hover:text-brand-700 transition-colors group"
                  >
                    <span className="group-hover:underline underline-offset-4">
                      {org.name}
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                    <ExternalLink
                      className="w-3.5 h-3.5 text-brand-700 shrink-0 translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </h3>

                <p className="text-sm text-ink-muted mt-2.5 leading-relaxed flex-1">
                  {org.description}
                </p>

                <div className="mt-4 rounded-xl bg-warm-50 border border-warm-200 p-3.5 text-xs text-warm-900 leading-relaxed">
                  <strong className="text-ink">How this helps:</strong>{" "}
                  {org.howToHelp}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
