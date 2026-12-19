"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BIOMARKERS } from "@/data/atlas";
import { Check, Dna, Sparkles } from "lucide-react";
import { useHashHighlight } from "@/hooks/useHashHighlight";
import { usePatientProfile } from "@/context/PatientProfileContext";
import { useToast } from "@/hooks/useToast";

const SUBTYPE_LINKS: Record<string, string> = {
  "HR+ / HER2-": "/subtypes?selected=hr-pos",
  "HER2+": "/subtypes?selected=her2-pos",
  "TNBC": "/subtypes?selected=tnbc",
};

const CATEGORIES = [
  "All",
  "Tissue IHC/ISH",
  "Somatic NGS / ctDNA",
  "Germline Genetic",
  "Liquid Biopsy",
];

export function BiomarkerMatcher() {
  const { addBiomarkers } = usePatientProfile();
  const [category, setCategory] = useState("All");
  const [selectedMarkers, setSelectedMarkers] = useState<string[]>([]);
  const { visible: addedToast, show: showAddedToast } = useToast();
  const highlightedId = useHashHighlight("bio-", () => setCategory("All"));

  const visible = useMemo(() => {
    if (category === "All") return BIOMARKERS;
    return BIOMARKERS.filter((b) => b.category === category);
  }, [category]);

  const toggleMarker = (id: string) => {
    setSelectedMarkers((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const matchedOptions = useMemo(() => {
    const picked = BIOMARKERS.filter((b) => selectedMarkers.includes(b.id));
    const unique = new Set<string>();
    picked.forEach((p) => p.matchedTherapies.forEach((t) => unique.add(t)));
    return Array.from(unique);
  }, [selectedMarkers]);

  return (
    <div className="space-y-6">
      <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-600" />
              Interactive Biomarker-to-Therapy Explorer
            </h2>
            <p className="text-sm text-ink-muted mt-1">
              Select any biomarkers present on a pathology or NGS report to preview potentially relevant therapy classes to discuss with an oncologist.
            </p>
          </div>
          {selectedMarkers.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedMarkers([])}
              className="text-xs font-semibold text-brand-700 hover:underline"
            >
              Clear selection ({selectedMarkers.length})
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {BIOMARKERS.map((b) => {
            const active = selectedMarkers.includes(b.id);
            return (
              <button
                key={b.id}
                type="button"
                aria-pressed={active}
                onClick={() => toggleMarker(b.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  active
                    ? "bg-brand-600 text-white border-brand-600"
                    : "bg-canvas text-ink border-border hover:border-brand-400"
                }`}
              >
                {b.marker}
              </button>
            );
          })}
        </div>

        {matchedOptions.length > 0 && (
          <div className="mt-5 rounded-xl bg-brand-50 border border-brand-200 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-700 mb-2">
              Associated Therapy Classes &amp; Trial Directions
            </h3>
            <div className="flex flex-wrap gap-2">
              {matchedOptions.map((opt) => (
                <span
                  key={opt}
                  className="px-2.5 py-1 rounded-md bg-surface text-ink text-xs font-medium border border-brand-200"
                >
                  {opt}
                </span>
              ))}
            </div>
            <div
              role="note"
              className="mt-3 rounded-lg border-2 border-amber-300 bg-amber-50 px-4 py-3"
            >
              <p className="text-sm font-semibold text-amber-900">
                Educational reference only.
              </p>
              <p className="text-sm text-amber-800 mt-1">
                Actual eligibility depends on exact IHC/ISH score, prior lines, mutation variant, organ function, and physician guidance.
              </p>
              <p className="text-sm text-amber-800 mt-1">
                Biomarker presence alone does not guarantee trial eligibility. Always discuss with your oncology team.
              </p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  const labels = BIOMARKERS.filter((b) =>
                    selectedMarkers.includes(b.id)
                  ).map((b) => b.marker);
                  addBiomarkers(labels);
                  showAddedToast();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold"
              >
                {addedToast ? <Check className="w-3.5 h-3.5" /> : null}
                {addedToast ? "Added to Visit Brief" : "Add to My Visit Brief"}
              </button>
              <Link
                href="/trials#query-builder"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-brand-300 bg-surface text-brand-700 text-xs font-semibold hover:bg-brand-50"
              >
                Search Recruiting Trials
              </Link>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={category === cat}
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              category === cat
                ? "bg-ink text-white border-ink"
                : "bg-surface text-ink-muted border-border hover:text-ink"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visible.map((b) => (
          <article
            key={b.id}
            id={`bio-${b.id}`}
            className={`scroll-mt-24 bg-surface border border-border rounded-xl p-5 shadow-sm print-card ${
              highlightedId === `bio-${b.id}` ? "target-highlight" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700">
                <Dna className="w-3.5 h-3.5" />
                {b.category}
              </span>
              <span className="text-xs text-ink-muted">{b.prevalence}</span>
            </div>
            <h3 className="font-semibold text-ink text-lg">{b.marker}</h3>
            <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">{b.summary}</p>
            <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px]">
              {b.subtypes.map((sub) => {
                const href = SUBTYPE_LINKS[sub];
                return href ? (
                  <Link
                    key={sub}
                    href={href}
                    className="text-brand-700 hover:underline font-semibold"
                  >
                    {sub}
                  </Link>
                ) : (
                  <span key={sub} className="text-ink-muted font-medium">
                    {sub}
                  </span>
                );
              })}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {b.matchedTherapies.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded bg-surface-muted text-ink text-xs font-medium"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
