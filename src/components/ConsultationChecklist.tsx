"use client";

import { useEffect, useMemo } from "react";
import { Check, Copy, Printer, RotateCcw, Star } from "lucide-react";
import { BIOMARKERS, CONSULTATION_CHECKLIST, SUBTYPES } from "@/data/atlas";
import { usePatientProfile } from "@/context/PatientProfileContext";
import { useClipboard } from "@/hooks/useClipboard";

/** Maps each known subtype shortName to the checklist item IDs most relevant to it. */
const SUBTYPE_CHECKLIST_RELEVANCE: Record<string, string[]> = {
  "HR+ / HER2-": ["c1", "c2", "c3", "c5", "c9", "c11"],
  "HER2+": ["c1", "c7", "c8", "c9", "c10"],
  "TNBC": ["c1", "c2", "c3", "c7", "c9"],
  "HER2-Low / Ultralow": ["c1", "c2", "c9"],
};

export function ConsultationChecklist() {
  const {
    profile,
    hydrated,
    updateProfile,
    toggleBiomarker,
    toggleChecklistItem,
    resetProfile,
  } = usePatientProfile();

  const { status: copyStatus, copy } = useClipboard();

  const relevantIds = useMemo(() => {
    if (!profile.subtype) return new Set<string>();
    return new Set(SUBTYPE_CHECKLIST_RELEVANCE[profile.subtype] ?? []);
  }, [profile.subtype]);

  useEffect(() => {
    return () => {
      document.body.classList.remove("print-checklist-only");
    };
  }, []);

  const doneCount = CONSULTATION_CHECKLIST.filter((i) => profile.checked[i.id]).length;
  const pct = Math.round((doneCount / CONSULTATION_CHECKLIST.length) * 100);

  const buildBriefText = () => {
    const unchecked = CONSULTATION_CHECKLIST.filter((i) => !profile.checked[i.id]);
    const lines = [
      "MBC Atlas: Oncology Visit Brief",
      profile.subtype ? `Subtype: ${profile.subtype}` : "Subtype: Not selected",
      profile.biomarkers.length
        ? `Biomarkers to confirm/discuss: ${profile.biomarkers.join(", ")}`
        : "Biomarkers: Not selected",
      "",
      `Open Questions (${unchecked.length}):`,
      ...unchecked.map((u) => `- [${u.category}] ${u.text}`),
    ];
    if (profile.notes.trim()) {
      lines.push("", "My Personal Questions / Notes:", profile.notes.trim());
    }
    return lines.join("\n");
  };

  const copyBrief = () => {
    copy(buildBriefText());
  };

  const printBriefOnly = () => {
    const cleanup = () => {
      document.body.classList.remove("print-checklist-only");
    };
    window.addEventListener("afterprint", cleanup, { once: true });
    document.body.classList.add("print-checklist-only");
    window.print();
  };

  return (
    <section
      id="visit-brief-section"
      className="bg-surface border border-border rounded-2xl p-6 shadow-sm print-card space-y-5"
    >
      <div className="hidden print:block border-b border-border pb-3">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
          MBC Atlas: Printable Oncology Visit Brief
        </p>
        <p className="text-sm text-ink mt-1">
          <strong>Subtype:</strong> {profile.subtype || "Not specified"} |{" "}
          <strong>Biomarkers:</strong>{" "}
          {profile.biomarkers.length ? profile.biomarkers.join(", ") : "Not specified"}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-bold text-ink">
            Oncology Visit Brief &amp; Testing Checklist
          </h2>
          <p className="text-sm text-ink-muted mt-0.5 no-print">
            {hydrated
              ? `${doneCount} of ${CONSULTATION_CHECKLIST.length} completed (${pct}%). Saved only on this device, never transmitted.`
              : "Loading checklist..."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 no-print">
          <button
            type="button"
            onClick={copyBrief}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-brand-200 bg-brand-50 hover:bg-brand-100 text-xs font-semibold text-brand-700"
          >
            {copyStatus === "copied" ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            {copyStatus === "copied"
              ? "Copied"
              : copyStatus === "error"
              ? "Copy failed"
              : "Copy for MyChart"}
          </button>
          <button
            type="button"
            onClick={printBriefOnly}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-canvas hover:bg-surface-muted text-xs font-semibold text-ink"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Brief
          </button>
          <button
            type="button"
            onClick={resetProfile}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-canvas hover:bg-surface-muted text-xs font-semibold text-ink"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-xl bg-canvas border border-border p-4 no-print">
        <label className="space-y-1.5 text-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
            My Subtype (Shared Across Atlas)
          </span>
          <select
            value={profile.subtype}
            onChange={(e) => updateProfile({ subtype: e.target.value })}
            className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink"
          >
            <option value="">Select subtype...</option>
            {SUBTYPES.map((s) => (
              <option key={s.id} value={s.shortName}>
                {s.name}
              </option>
            ))}
          </select>
        </label>

        <div className="space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-ink-muted block">
            All Biomarkers (Optional)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {BIOMARKERS.map((b) => {
              const active = profile.biomarkers.includes(b.marker);
              return (
                <button
                  key={b.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleBiomarker(b.marker)}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${
                    active
                      ? "bg-brand-600 text-white border-brand-600"
                      : "bg-surface text-ink border-border hover:border-brand-300"
                  }`}
                >
                  {b.marker}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        className="h-2 rounded-full bg-surface-muted overflow-hidden no-print"
        role="progressbar"
        aria-label="Consultation checklist progress"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full bg-brand-600 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      {profile.subtype && relevantIds.size > 0 && (
        <div
          role="note"
          className="rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm text-brand-800"
        >
          <p className="font-semibold">
            Showing emphasis for {profile.subtype}
          </p>
          <p className="mt-0.5 text-xs text-brand-700">
            Items marked with a star are especially relevant to your selected subtype. All items remain important to review.
          </p>
        </div>
      )}

      <div className="divide-y divide-border">
        {CONSULTATION_CHECKLIST.map((item) => {
          const isDone = Boolean(profile.checked[item.id]);
          const isRelevant = relevantIds.has(item.id);
          return (
            <label
              key={item.id}
              className={`flex items-start gap-3.5 py-3.5 cursor-pointer group ${
                isRelevant ? "bg-brand-50/50 -mx-2 px-2 rounded-lg" : ""
              }`}
            >
              <input
                type="checkbox"
                checked={isDone}
                onChange={() => toggleChecklistItem(item.id)}
                className="mt-1 h-4 w-4 rounded border-border text-brand-600 accent-brand-600 shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600">
                    {item.category}
                  </span>
                  {isRelevant && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-100 border border-amber-300 rounded-full px-2 py-0.5">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      Recommended for {profile.subtype}
                    </span>
                  )}
                </div>
                <p
                  className={`text-sm font-medium mt-0.5 ${
                    isDone ? "line-through text-ink-muted" : "text-ink"
                  }`}
                >
                  {item.text}
                </p>
                <p className="text-xs text-ink-muted mt-0.5">{item.why}</p>
              </div>
            </label>
          );
        })}
      </div>

      <div className={`space-y-1.5 pt-2 border-t border-border ${profile.notes.trim() ? "" : "no-print"}`}>
        <label
          htmlFor="visit-brief-notes"
          className="text-xs font-bold uppercase tracking-wider text-ink-muted block no-print"
        >
          My Own Questions &amp; Symptom Notes
        </label>
        <textarea
          id="visit-brief-notes"
          rows={3}
          value={profile.notes}
          onChange={(e) => updateProfile({ notes: e.target.value })}
          placeholder="Jot down symptoms, scan dates, medications, or personal questions to bring to your appointment..."
          className="no-print w-full rounded-xl border border-border bg-canvas px-3 py-2.5 text-sm text-ink focus:outline-none focus:border-brand-600"
        />
        {profile.notes.trim() && (
          <div className="hidden print:block text-sm text-ink whitespace-pre-wrap">
            <strong className="block text-xs uppercase tracking-wider text-ink-muted mb-1">
              Personal Questions &amp; Notes
            </strong>
            {profile.notes.trim()}
          </div>
        )}
      </div>

      <p className="hidden print:block text-[11px] text-ink-muted pt-3 border-t border-border">
        Educational summary prepared via MBC Atlas. Not medical advice. Review all options and questions with a licensed oncology team.
      </p>
    </section>
  );
}
