"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Clock, Search } from "lucide-react";
import { THERAPIES, type EvidenceStatus } from "@/data/atlas";
import { StatusBadge } from "@/components/StatusBadge";
import { useHashHighlight } from "@/hooks/useHashHighlight";

export function TherapyCatalog() {
  const [query, setQuery] = useState("");
  const [modality, setModality] = useState("All");
  const [status, setStatus] = useState<"All" | EvidenceStatus>("All");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [showAll, setShowAll] = useState(false);

  const highlightedId = useHashHighlight("therapy-", (fullId) => {
    setQuery("");
    setModality("All");
    setStatus("All");
    setShowAll(true);
    const rawId = fullId.replace("therapy-", "");
    setExpandedIds((prev) => ({ ...prev, [rawId]: true }));
  });

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const modalities = useMemo(() => {
    const unique = Array.from(new Set(THERAPIES.map((t) => t.modality))).sort();
    return ["All", ...unique];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return THERAPIES.filter((item) => {
      const mOk = modality === "All" || item.modality === modality;
      const sOk = status === "All" || item.status === status;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.target.toLowerCase().includes(q) ||
        item.subtype.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.keyTrials.toLowerCase().includes(q) ||
        item.firstTriedYear.toLowerCase().includes(q);
      return mOk && sOk && qOk;
    });
  }, [query, modality, status]);

  const isFiltering = Boolean(query.trim()) || modality !== "All" || status !== "All";
  const visible = isFiltering || showAll ? filtered : filtered.slice(0, 6);
  const hiddenCount = Math.max(0, filtered.length - visible.length);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-ink">
            Therapies &amp; When They Began
          </h2>
          <p className="text-sm text-ink-muted mt-0.5">
            Starting with six core options to keep things calm. Filter or expand below to view all {THERAPIES.length} treatments and when human testing began.
          </p>
        </div>
        <span className="text-xs font-medium text-ink-muted">
          Showing {visible.length} of {filtered.length} matching entries
        </span>
      </div>

      <div className="bg-surface border border-border rounded-2xl p-4 flex flex-col md:flex-row gap-3 shadow-soft">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-ink-muted absolute start-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter therapies by drug, year, target, trial, or subtype"
            placeholder="Filter by drug, origin year, target, or subtype..."
            className="w-full rounded-xl border border-border bg-canvas ps-9 pe-3 py-2 text-sm text-ink focus:outline-none focus:border-brand-600"
          />
        </div>
        <select
          value={modality}
          onChange={(e) => setModality(e.target.value)}
          aria-label="Filter by modality"
          className="rounded-xl border border-border bg-canvas px-3 py-2 text-sm text-ink"
        >
          {modalities.map((m) => (
            <option key={m} value={m}>
              {m === "All" ? "All Modalities" : m}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as "All" | EvidenceStatus)}
          aria-label="Filter by evidence status"
          className="rounded-xl border border-border bg-canvas px-3 py-2 text-sm text-ink"
        >
          <option value="All">All Statuses</option>
          <option value="approved">FDA Approved</option>
          <option value="trial">Clinical Trials</option>
          <option value="research">Early / Curative Research</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface border border-border rounded-2xl p-8 text-center text-sm text-ink-muted">
          No therapies match those filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((item) => {
            const isExpanded = Boolean(expandedIds[item.id]);
            const detailId = `therapy-detail-${item.id}`;
            return (
              <article
                key={item.id}
                id={`therapy-${item.id}`}
                className={`scroll-mt-24 bg-surface border border-border rounded-2xl p-5 shadow-soft flex flex-col print-card ${
                  highlightedId === `therapy-${item.id}` ? "target-highlight" : ""
                }`}
              >
                <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                  <StatusBadge status={item.status} label={item.statusLabel} />
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-warm-100 text-warm-800 text-xs font-semibold">
                    <Clock className="w-3 h-3" />
                    {item.id === "dormancy" ? item.firstTriedYear : `First tried ${item.firstTriedYear}`}
                    {item.approvalYear ? ` · Approved ${item.approvalYear}` : ""}
                  </span>
                </div>

                <h3 className="font-semibold text-ink text-base leading-snug">
                  {item.name}
                </h3>

                <p className="text-sm text-ink-muted mt-2 leading-relaxed flex-1">
                  {item.summary}
                </p>

                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={detailId}
                  onClick={() => toggleExpanded(item.id)}
                  className="no-print mt-3.5 pt-3 border-t border-border flex items-center justify-between text-xs font-semibold text-brand-700 hover:text-brand-800"
                >
                  <span>{isExpanded ? "Hide clinical details" : "More details (optional)"}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  id={detailId}
                  className={`mt-2.5 space-y-1.5 text-xs text-ink-muted ${
                    isExpanded ? "block" : "hidden print:block"
                  }`}
                >
                  {item.originNote && (
                    <p className="leading-relaxed bg-warm-50 border border-warm-200 rounded-lg p-2.5 text-warm-900">
                      <strong className="text-ink">History:</strong> {item.originNote}
                    </p>
                  )}
                  <p>
                    <strong className="text-ink">Subtype:</strong> {item.subtype}
                  </p>
                  <p>
                    <strong className="text-ink">Target:</strong> {item.target}
                  </p>
                  <p>
                    <strong className="text-ink">Key Trials:</strong> {item.keyTrials}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {!isFiltering && filtered.length > 6 && (
        <div className="text-center pt-1 no-print">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-border bg-surface hover:border-brand-300 text-sm font-semibold text-brand-700 shadow-soft"
          >
            {showAll
              ? "Show fewer therapies"
              : `Show all ${filtered.length} therapies (${hiddenCount} more)`}
          </button>
        </div>
      )}
    </div>
  );
}
