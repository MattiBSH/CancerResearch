"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, FileText, Sparkles } from "lucide-react";
import { usePatientProfile } from "@/context/PatientProfileContext";

const WIZARD_MANAGED_MARKERS = [
  "ER / PR",
  "HER2 (IHC / ISH)",
  "PIK3CA",
  "ESR1",
  "PD-L1 (CPS)",
  "BRCA1 / BRCA2",
];

const DECODER_FIELDS = [
  {
    field: "ER / PR Percentage & Intensity",
    example: "ER 90% strong, PR 40% moderate",
    meaning: "Measures hormone receptor expression. >=1% is positive, though ER-low (1% to 10%) often behaves closer to TNBC biologically.",
  },
  {
    field: "HER2 IHC & ISH / FISH Score",
    example: "IHC 1+ (HER2-low) or IHC 0 faint (ultralow)",
    meaning: "IHC 3+ or ISH+ is HER2-positive. IHC 1+ or 2+/ISH- is HER2-low. IHC 0 with faint/focal staining is HER2-ultralow (may qualify for T-DXd).",
  },
  {
    field: "PD-L1 CPS (Combined Positive Score)",
    example: "CPS 12 (PD-L1 positive in TNBC)",
    meaning: "CPS >= 10 unlocks first-line pembrolizumab + chemotherapy in metastatic TNBC.",
  },
  {
    field: "Somatic vs. Germline Mutation",
    example: "Somatic PIK3CA H1047R vs. Germline BRCA2",
    meaning: "Somatic mutations exist only in cancer cells (NGS or ctDNA). Germline mutations are inherited in every cell (blood/saliva).",
  },
  {
    field: "VAF (Variant Allele Frequency)",
    example: "ESR1 D538G, VAF 1.8% (ctDNA)",
    meaning: "Share of DNA reads carrying a mutation. Useful for tracking clonal rise/decline across serial liquid biopsies.",
  },
  {
    field: "TMB & MSI-H / dMMR",
    example: "TMB 11 mut/Mb (High)",
    meaning: "TMB >= 10 mut/Mb or MSI-H qualifies patients for tumor-agnostic immune checkpoint inhibitors.",
  },
];

export function PathologyDecoder() {
  const { profile, updateProfile } = usePatientProfile();
  const [erPr, setErPr] = useState<"pos" | "neg">("pos");
  const [her2, setHer2] = useState<"pos" | "low" | "ultralow" | "zero">("low");
  const [mutations, setMutations] = useState<string[]>([]);
  const [savedToast, setSavedToast] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const toggleMutation = (m: string) => {
    setMutations((prev) =>
      prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]
    );
  };

  const classification = (() => {
    if (her2 === "pos") return { label: "HER2+", href: "/subtypes?selected=her2-pos" };
    if (erPr === "pos") return { label: "HR+ / HER2-", href: "/subtypes?selected=hr-pos" };
    return { label: "TNBC", href: "/subtypes?selected=tnbc" };
  })();

  const missingTests: string[] = [];
  if (erPr === "pos" && her2 !== "pos") {
    if (!mutations.includes("PIK3CA")) missingTests.push("PIK3CA (first-line INAVO120)");
    if (!mutations.includes("ESR1")) missingTests.push("ESR1 (oral SERDs / PROTACs)");
  }
  if (erPr === "neg" && her2 !== "pos" && !mutations.includes("PD-L1 (CPS)")) {
    missingTests.push("PD-L1 (CPS) for first-line immunotherapy");
  }
  if (!mutations.includes("BRCA1 / BRCA2")) {
    missingTests.push("Germline BRCA1/2 testing");
  }

  const saveToProfile = () => {
    const unmanaged = profile.biomarkers.filter(
      (m) => !WIZARD_MANAGED_MARKERS.includes(m)
    );
    const markersToSet = [...mutations];
    if (erPr === "pos") markersToSet.push("ER / PR");
    if (her2 !== "zero") markersToSet.push("HER2 (IHC / ISH)");
    const nextBiomarkers = Array.from(new Set([...unmanaged, ...markersToSet]));
    updateProfile({
      subtype: classification.label,
      biomarkers: nextBiomarkers,
    });
    setSavedToast(true);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setSavedToast(false), 2200);
  };

  return (
    <section className="space-y-6">
      <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm space-y-5 print-card">
        <div>
          <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-600" />
            Guided Pathology &amp; NGS Summary Wizard
          </h2>
          <p className="text-sm text-ink-muted mt-1">
            Toggle what appears on your biopsy or NGS report to see your primary classification, HER2-low eligibility, and commonly checked guideline tests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-ink-muted block">
              1. ER / PR Status
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                aria-pressed={erPr === "pos"}
                onClick={() => setErPr("pos")}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold border ${
                  erPr === "pos"
                    ? "bg-brand-600 text-white border-brand-600"
                    : "bg-canvas text-ink border-border"
                }`}
              >
                Positive (&gt;=1%)
              </button>
              <button
                type="button"
                aria-pressed={erPr === "neg"}
                onClick={() => setErPr("neg")}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold border ${
                  erPr === "neg"
                    ? "bg-brand-600 text-white border-brand-600"
                    : "bg-canvas text-ink border-border"
                }`}
              >
                Negative
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-ink-muted block">
              2. Exact HER2 IHC / ISH
            </span>
            <select
              aria-label="Select exact HER2 IHC or ISH score"
              value={her2}
              onChange={(e) => setHer2(e.target.value as "pos" | "low" | "ultralow" | "zero")}
              className="w-full rounded-lg border border-border bg-canvas px-3 py-2 text-xs font-medium text-ink"
            >
              <option value="pos">IHC 3+ or 2+/ISH+ (HER2-Positive)</option>
              <option value="low">IHC 1+ or 2+/ISH- (HER2-Low)</option>
              <option value="ultralow">IHC 0 faint/focal (HER2-Ultralow)</option>
              <option value="zero">IHC 0 completely absent (HER2-Zero)</option>
            </select>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-ink-muted block">
              3. Known Markers Found
            </span>
            <div className="flex flex-wrap gap-1.5">
              {["PIK3CA", "ESR1", "PD-L1 (CPS)", "BRCA1 / BRCA2"].map((m) => {
                const active = mutations.includes(m);
                return (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleMutation(m)}
                    className={`px-2 py-1 rounded text-[11px] font-semibold border ${
                      active
                        ? "bg-brand-600 text-white border-brand-600"
                        : "bg-canvas text-ink border-border"
                    }`}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-brand-50 border border-brand-200 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-ink">
              Classification:{" "}
              <span className="text-brand-700">{classification.label}</span>
              {(her2 === "low" || her2 === "ultralow") && (
                <span className="ml-2 px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 text-xs font-semibold">
                  {her2 === "low" ? "HER2-Low Eligible" : "HER2-Ultralow Eligible"}
                </span>
              )}
            </p>
            {missingTests.length > 0 && (
              <p className="text-xs text-ink-muted">
                <strong>Common tests to confirm:</strong> {missingTests.join(", ")}.
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={saveToProfile}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold"
            >
              {savedToast ? <Check className="w-3.5 h-3.5" /> : null}
              {savedToast ? "Saved to Local Profile" : "Save to My Profile"}
            </button>
            <Link
              href={classification.href}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-brand-300 bg-surface text-brand-700 text-xs font-semibold hover:bg-brand-50"
            >
              View Sequencing
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm space-y-4 print-card">
        <div>
          <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
            <FileText className="w-5 h-5 text-brand-600" />
            Pathology &amp; NGS Term Reference
          </h2>
          <p className="text-sm text-ink-muted mt-1">
            Plain-language definitions for the exact lab lines that appear on biopsy and liquid-biopsy (ctDNA) printouts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {DECODER_FIELDS.map((item) => (
            <article
              key={item.field}
              className="rounded-xl border border-border bg-canvas/70 p-4 space-y-1.5"
            >
              <h3 className="font-semibold text-sm text-ink">{item.field}</h3>
              <p className="text-[11px] font-mono bg-surface border border-border rounded px-2 py-1 text-brand-700">
                {item.example}
              </p>
              <p className="text-xs text-ink-muted leading-relaxed">{item.meaning}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
