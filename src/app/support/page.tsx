import { ConsultationChecklist } from "@/components/ConsultationChecklist";
import { MythsAccordion } from "@/components/MythsAccordion";
import { SideEffectExplorer } from "@/components/SideEffectExplorer";
import { UrgentTriageCard } from "@/components/UrgentTriageCard";
import { DeepDiveToggle } from "@/components/DeepDiveToggle";
import { GroundingBreathingCard } from "@/components/GroundingBreathingCard";
import { LocalizedPageHeader } from "@/components/LocalizedPageHeader";

export const revalidate = 3600;

export const metadata = {
  title: "Checklist & Supportive Care | MBC Atlas",
  description: "Printable oncology visit brief, calm urgent symptom guide, optional myths and side-effect references, and daily-living support.",
};

export default function SupportPage() {
  return (
    <div id="support-page-stack" className="space-y-12 sm:space-y-14">
      <LocalizedPageHeader pageKey="support">
        <nav aria-label="Jump to section" className="no-print flex flex-wrap gap-2 pt-1">
          <a href="#grounding-breath" className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-semibold text-ink hover:border-brand-300">1-Minute Pause</a>
          <a href="#visit-brief-section" className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-semibold text-ink hover:border-brand-300">Visit Brief</a>
          <a href="#urgent-triage" className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-semibold text-ink hover:border-brand-300">When to Call Today</a>
          <a href="#myths-deep-dive" className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-semibold text-ink hover:border-brand-300">Myths vs. Evidence</a>
          <a href="#side-effects-deep-dive" className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-semibold text-ink hover:border-brand-300">Side Effects</a>
          <a href="#daily-living" className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-semibold text-ink hover:border-brand-300">Daily Living</a>
        </nav>
      </LocalizedPageHeader>

      <GroundingBreathingCard />
      <ConsultationChecklist />
      <UrgentTriageCard />

      <DeepDiveToggle
        id="myths-deep-dive"
        title="Common Myths vs. Evidence"
        subtitle="Optional plain answers to high-anxiety questions about sugar, surgery, placebos, and statistics."
        buttonLabel="Read myths vs. evidence"
        openOnHashPrefixes={["myths", "myth-"]}
      >
        <MythsAccordion />
      </DeepDiveToggle>

      <DeepDiveToggle
        id="side-effects-deep-dive"
        title="Detailed Drug-Class Side-Effect Guide"
        subtitle="Optional symptom-searchable reference for specific drug classes. Open only for the treatment you are taking or considering."
        buttonLabel="Open side-effect guide"
        openOnHashPrefixes={["side-effects", "side-effect-"]}
      >
        <SideEffectExplorer />
      </DeepDiveToggle>

      <section id="daily-living" className="scroll-mt-24 rounded-3xl bg-warm-50/75 border border-warm-200 p-6 sm:p-8 space-y-5 print-card">
        <div>
          <h2 className="font-serif text-2xl font-bold text-ink">
            Evidence-Based Daily Living
          </h2>
          <p className="text-sm text-ink-muted mt-1">
            Small, gentle habits that help protect energy, bone strength, and comfort alongside treatment.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <article className="bg-surface border border-border rounded-2xl p-5 shadow-soft print-card">
            <h3 className="font-semibold text-ink">Bone Health Protection</h3>
            <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
              For bone metastases or prolonged endocrine therapy, ask about zoledronic acid or denosumab (complete dental checkups first), calcium/vitamin D, and safe weight-bearing movement.
            </p>
          </article>
          <article className="bg-surface border border-border rounded-2xl p-5 shadow-soft print-card">
            <h3 className="font-semibold text-ink">Structured Exercise</h3>
            <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
              Aerobic plus gentle resistance training reduces cancer-related fatigue, protects muscle mass, and improves mood. Clear specific movements with oncology if bone metastases are present.
            </p>
          </article>
          <article className="bg-surface border border-border rounded-2xl p-5 shadow-soft print-card">
            <h3 className="font-semibold text-ink">Nutrition &amp; Supplement Safety</h3>
            <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
              Focus on sufficient protein and hydration rather than restrictive &ldquo;cancer-starving&rdquo; diets. Always review herbs or high-dose supplements with an oncology pharmacist for drug interactions.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
