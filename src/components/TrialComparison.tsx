"use client";

import { useMemo, useState } from "react";
import { LANDMARK_TRIALS } from "@/data/atlas";
import { StatusBadge } from "@/components/StatusBadge";
import { useHashHighlight } from "@/hooks/useHashHighlight";

const SUBTYPE_OPTIONS = ["All", "HER2+", "HR+ / HER2-", "HER2-Low", "TNBC", "All Subtypes"];

export function TrialComparison() {
  const [subtypeFilter, setSubtypeFilter] = useState("All");
  const highlightedId = useHashHighlight("trial-", () => setSubtypeFilter("All"));

  const filtered = useMemo(() => {
    if (subtypeFilter === "All") return LANDMARK_TRIALS;
    return LANDMARK_TRIALS.filter((t) => t.subtype === subtypeFilter);
  }, [subtypeFilter]);

  const visualTrials = useMemo(
    () =>
      filtered.filter(
        (t) => t.pfsNumericExp !== null && t.pfsNumericCtrl !== null
      ),
    [filtered]
  );

  const maxPfs = useMemo(() => {
    const nums = visualTrials.flatMap((t) => [
      t.pfsNumericExp ?? 0,
      t.pfsNumericCtrl ?? 0,
    ]);
    return Math.max(42, ...nums);
  }, [visualTrials]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-bold text-ink">
            Landmark Clinical Trials
          </h2>
          <p className="text-sm text-ink-muted">
            Side-by-side comparison of median Progression-Free Survival (PFS) and Overall Survival (OS).
          </p>
        </div>

        <label className="flex items-center gap-2 text-sm">
          <span className="text-ink-muted font-medium">Subtype</span>
          <select
            value={subtypeFilter}
            onChange={(e) => setSubtypeFilter(e.target.value)}
            className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-ink"
          >
            {SUBTYPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      {visualTrials.length > 0 && (
        <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm print-card">
          <h3 className="text-sm font-bold uppercase tracking-wider text-ink-muted mb-4">
            Median PFS Comparison (Months, Experimental vs. Control Arm)
          </h3>
          <div className="space-y-4">
            {visualTrials.map((trial) => {
              const expPct = ((trial.pfsNumericExp ?? 0) / maxPfs) * 100;
              const ctrlPct = ((trial.pfsNumericCtrl ?? 0) / maxPfs) * 100;
              return (
                <div key={trial.id} className="space-y-1.5">
                  <div className="flex flex-wrap justify-between gap-2 text-sm">
                    <span className="font-semibold text-ink">
                      {trial.name}{" "}
                      <span className="font-normal text-ink-muted">
                        ({trial.subtype})
                      </span>
                    </span>
                    <span className="text-xs text-ink-muted">
                      {trial.medianPfsExp} vs. {trial.medianPfsCtrl}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-16 text-[11px] font-medium text-brand-700 shrink-0">
                        Exp.
                      </span>
                      <div className="flex-1 h-3 rounded-full bg-surface-muted overflow-hidden">
                        <div
                          className="h-full rounded-full bg-brand-600 transition-all duration-300"
                          style={{ width: `${Math.max(expPct, 3)}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-16 text-[11px] text-ink-muted shrink-0">
                        Control
                      </span>
                      <div className="flex-1 h-2.5 rounded-full bg-surface-muted overflow-hidden">
                        <div
                          className="h-full rounded-full bg-ink-muted/40 transition-all duration-300"
                          style={{ width: `${Math.max(ctrlPct, 3)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-ink-muted">
            Note: Cross-trial comparisons should be interpreted cautiously because trials enroll different lines of therapy, subtypes, and patient populations.
          </p>
        </div>
      )}

      <div className="bg-surface border border-border rounded-2xl shadow-sm overflow-hidden print-card">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead className="bg-surface-muted text-ink-muted text-xs uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3 font-semibold">Trial</th>
                <th className="px-4 py-3 font-semibold">Subtype &amp; Setting</th>
                <th className="px-4 py-3 font-semibold">Median PFS</th>
                <th className="px-4 py-3 font-semibold">Median OS</th>
                <th className="px-4 py-3 font-semibold">Key Takeaway</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((t) => (
                <tr
                  key={t.id}
                  id={`trial-${t.id}`}
                  className={`scroll-mt-24 hover:bg-brand-50/30 transition-colors align-top ${
                    highlightedId === `trial-${t.id}` ? "target-highlight" : ""
                  }`}
                >
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="font-semibold text-ink">{t.name}</div>
                    <div className="text-xs text-ink-muted mt-0.5">
                      {t.phase}, {t.year}
                    </div>
                    <div className="mt-1.5">
                      <StatusBadge
                        status={t.status}
                        label={
                          t.status === "approved"
                            ? "Practice-Changing"
                            : t.status === "caution"
                            ? "Nuanced / Negative"
                            : "Trial Signal"
                        }
                      />
                    </div>
                  </td>
                  <td className="px-4 py-4 min-w-[200px]">
                    <div className="font-medium text-ink">{t.subtype}</div>
                    <div className="text-xs text-ink-muted mt-0.5">{t.setting}</div>
                    <div className="text-xs text-ink mt-1.5">
                      <strong>Exp:</strong> {t.experimentalArm}
                    </div>
                    <div className="text-xs text-ink-muted">
                      <strong>Ctrl:</strong> {t.controlArm}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="font-semibold text-brand-700">{t.medianPfsExp}</div>
                    <div className="text-xs text-ink-muted">vs. {t.medianPfsCtrl}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="font-medium text-ink">{t.medianOsExp}</div>
                    <div className="text-xs text-ink-muted">vs. {t.medianOsCtrl}</div>
                  </td>
                  <td className="px-4 py-4 min-w-[260px] text-ink-muted leading-relaxed">
                    {t.takeaway}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
