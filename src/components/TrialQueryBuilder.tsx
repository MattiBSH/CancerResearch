"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, ExternalLink, Search } from "lucide-react";
import { BIOMARKERS, SUBTYPES } from "@/data/atlas";
import { usePatientProfile } from "@/context/PatientProfileContext";

const SUBTYPE_TOKENS: Record<string, string> = {
  "HR+ / HER2-": "HR-positive HER2-negative",
  "HER2+": "HER2-positive",
  "HER2-Low / Ultralow": "HER2-low",
  "TNBC": "triple-negative",
};

const BIOMARKER_TOKENS: Record<string, string> = {
  "ER / PR": "ER-positive",
  "HER2 (IHC / ISH)": "HER2",
  "PD-L1 (CPS)": "PD-L1",
  "PIK3CA": "PIK3CA",
  "AKT1 / PTEN": "AKT1 PTEN",
  "ESR1": "ESR1",
  "BRCA1 / BRCA2": "BRCA",
  "PALB2": "PALB2",
  "ERBB2 Mutation": "ERBB2",
  "TMB-High / MSI-H / dMMR": "TMB MSI-H",
  "ctDNA (MRD Tracking)": "ctDNA MRD",
};

const LINES = [
  { label: "First-line (newly metastatic)", token: "first-line" },
  { label: "Second-line (post-1st therapy)", token: "second-line" },
  { label: "Heavily pretreated (3+ lines)", token: "previously treated" },
  { label: "Exceptional responder (de-escalation)", token: "de-escalation" },
];

export function TrialQueryBuilder() {
  const { profile, hydrated } = usePatientProfile();
  const [subtype, setSubtype] = useState(SUBTYPES[0].shortName);
  const [line, setLine] = useState(LINES[0].label);
  const [brainMets, setBrainMets] = useState(false);
  const [selectedBiomarkers, setSelectedBiomarkers] = useState<string[]>([]);
  const [country, setCountry] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const copyTimerRef = useRef<number | null>(null);
  const appliedProfileRef = useRef(false);

  useEffect(() => {
    if (hydrated && !appliedProfileRef.current) {
      appliedProfileRef.current = true;
      if (profile.subtype && SUBTYPES.some((s) => s.shortName === profile.subtype)) {
        setSubtype(profile.subtype);
      }
      if (profile.biomarkers.length > 0) {
        setSelectedBiomarkers(profile.biomarkers);
      }
    }
  }, [hydrated, profile.subtype, profile.biomarkers]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const toggleBiomarker = (marker: string) => {
    setSelectedBiomarkers((prev) =>
      prev.includes(marker) ? prev.filter((m) => m !== marker) : [...prev, marker]
    );
  };

  const clinicalTrialsUrl = useMemo(() => {
    const terms: string[] = [];
    terms.push(SUBTYPE_TOKENS[subtype] || subtype);
    const lineObj = LINES.find((l) => l.label === line);
    if (lineObj?.token) terms.push(lineObj.token);
    for (const m of selectedBiomarkers) {
      terms.push(BIOMARKER_TOKENS[m] || m);
    }
    if (brainMets) terms.push("brain metastases");

    const params = new URLSearchParams();
    params.set("cond", "Metastatic Breast Cancer");
    params.set("term", terms.join(" "));
    params.set("aggFilters", "status:rec");
    if (country.trim()) params.set("locStr", country.trim());
    return `https://clinicaltrials.gov/search?${params.toString()}`;
  }, [subtype, line, selectedBiomarkers, brainMets, country]);

  const summaryText = useMemo(() => {
    const bmText = selectedBiomarkers.length
      ? selectedBiomarkers.join(", ")
      : "None selected yet";
    return [
      "Stage 4 Breast Cancer Clinical Trial Search Profile",
      `Subtype: ${subtype}`,
      `Treatment setting: ${line}`,
      `Biomarkers: ${bmText}`,
      `Brain metastases involved: ${brainMets ? "Yes" : "No / unspecified"}`,
      country.trim() ? `Preferred region: ${country.trim()}` : "Preferred region: Any",
      `ClinicalTrials.gov search: ${clinicalTrialsUrl}`,
    ].join("\n");
  }, [subtype, line, selectedBiomarkers, brainMets, country, clinicalTrialsUrl]);

  const copySummary = async () => {
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
    copyTimerRef.current = window.setTimeout(() => setCopyStatus("idle"), 2400);
  };

  return (
    <section
      id="query-builder"
      className="scroll-mt-24 bg-surface border border-border rounded-2xl p-6 shadow-sm space-y-5 print-card"
    >
      <div>
        <h2 className="font-serif text-2xl font-bold text-ink flex items-center gap-2">
          <Search className="w-5 h-5 text-brand-600" />
          Interactive Clinical Trial Query Builder
        </h2>
        <p className="text-sm text-ink-muted mt-1">
          Build a clean, recruiting-only ClinicalTrials.gov link using mapped search terms (auto-filled from your local MBC profile when set).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <label className="space-y-1.5 text-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
            Subtype
          </span>
          <select
            value={subtype}
            onChange={(e) => setSubtype(e.target.value)}
            className="w-full rounded-lg border border-border bg-canvas px-3 py-2 text-sm text-ink"
          >
            {SUBTYPES.map((s) => (
              <option key={s.id} value={s.shortName}>
                {s.name}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
            Line of Therapy
          </span>
          <select
            value={line}
            onChange={(e) => setLine(e.target.value)}
            className="w-full rounded-lg border border-border bg-canvas px-3 py-2 text-sm text-ink"
          >
            {LINES.map((l) => (
              <option key={l.label} value={l.label}>
                {l.label}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
            Country or Region (Optional)
          </span>
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="e.g., Denmark, United States, Germany"
            className="w-full rounded-lg border border-border bg-canvas px-3 py-2 text-sm text-ink"
          />
        </label>
      </div>

      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-ink-muted block">
          Include Biomarkers (All {BIOMARKERS.length} Available)
        </span>
        <div className="flex flex-wrap gap-1.5">
          {BIOMARKERS.map((bm) => {
            const active = selectedBiomarkers.includes(bm.marker);
            return (
              <button
                key={bm.id}
                type="button"
                aria-pressed={active}
                onClick={() => toggleBiomarker(bm.marker)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                  active
                    ? "bg-brand-600 text-white border-brand-600"
                    : "bg-canvas text-ink border-border hover:border-brand-300"
                }`}
              >
                {bm.marker}
              </button>
            );
          })}
        </div>
      </div>

      <label className="inline-flex items-center gap-2 text-sm text-ink cursor-pointer">
        <input
          type="checkbox"
          checked={brainMets}
          onChange={(e) => setBrainMets(e.target.checked)}
          className="h-4 w-4 rounded accent-brand-600"
        />
        <span>Prioritize trials allowing or targeting brain metastases</span>
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-border">
        <a
          href={clinicalTrialsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition-colors"
        >
          Search ClinicalTrials.gov
          <ExternalLink className="w-4 h-4" />
        </a>
        <a
          href="https://euclinicaltrials.eu/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-border bg-canvas hover:bg-surface-muted text-ink text-sm font-semibold transition-colors"
        >
          EU CTIS
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
        <a
          href="https://www.breastcancertrials.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-border bg-canvas hover:bg-surface-muted text-ink text-sm font-semibold transition-colors"
        >
          BreastCancerTrials.org
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
        <button
          type="button"
          onClick={copySummary}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-border bg-surface hover:bg-brand-50 text-ink text-sm font-semibold transition-colors ml-auto"
        >
          {copyStatus === "copied" ? (
            <>
              <Check className="w-4 h-4 text-brand-600" />
              Copied
            </>
          ) : copyStatus === "error" ? (
            "Copy failed"
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy Profile
            </>
          )}
        </button>
      </div>
    </section>
  );
}
