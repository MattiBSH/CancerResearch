import Link from "next/link";
import { TRIAL_PHASES } from "@/data/atlas";
import { ArrowRight } from "lucide-react";

export function TrialPhasesPrimer() {
  return (
    <section className="bg-surface border border-border rounded-2xl p-6 shadow-sm space-y-4 print-card">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-bold text-ink">
            How Oncology Clinical Trials Work
          </h2>
          <p className="text-sm text-ink-muted mt-0.5">
            Stage 4 trials never withhold standard care in favor of a placebo alone. Consider trials before each new line of therapy, not only as a last resort.
          </p>
        </div>
        <Link
          href="/glossary#sources"
          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:underline"
        >
          Global trial registries
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {TRIAL_PHASES.map((item) => (
          <div
            key={item.phase}
            className="rounded-xl border border-border bg-canvas/70 p-4 flex flex-col"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
              {item.phase}
            </span>
            <h3 className="font-semibold text-sm text-ink mt-1">{item.goal}</h3>
            <p className="text-xs text-ink-muted mt-1.5 leading-relaxed flex-1">
              {item.summary}
            </p>
            <p className="text-[11px] text-ink mt-2.5 pt-2 border-t border-border">
              <strong>Example:</strong> {item.example}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
