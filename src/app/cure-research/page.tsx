import { Suspense } from "react";
import { BIOLOGY_BARRIERS } from "@/data/atlas";
import { CurePathwayCards } from "@/components/CurePathwayCards";
import { FrontierPapersLibrary } from "@/components/FrontierPapersLibrary";
import { MetastaticSitesGuide } from "@/components/MetastaticSitesGuide";
import { DeepDiveToggle } from "@/components/DeepDiveToggle";
import { ListenButton } from "@/components/ListenButton";
import { LocalizedPageHeader } from "@/components/LocalizedPageHeader";

export const revalidate = 3600;

export const metadata = {
  title: "Cure Research & Biology | MBC Atlas",
  description: "Explore five active pathways toward durable remission, with optional deep dives into organ sites, scans, and metastasis biology.",
};

export default function CureResearchPage() {
  return (
    <div className="space-y-12">
      <LocalizedPageHeader pageKey="cureResearch">
        <nav aria-label="Jump to section" className="no-print flex flex-wrap gap-2 pt-1">
          <a href="#exceptional-responders" className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-semibold text-ink hover:border-brand-300">Cure Pathways</a>
          <a href="#frontier-papers-deep-dive" className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-semibold text-ink hover:border-brand-300">24 Research Papers</a>
          <a href="#sites-deep-dive" className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-semibold text-ink hover:border-brand-300">Metastatic Sites &amp; Scans</a>
          <a href="#biology-deep-dive" className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-semibold text-ink hover:border-brand-300">Biology Barriers</a>
        </nav>
      </LocalizedPageHeader>

      <section className="space-y-5" aria-label="Pathways toward cure">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl font-bold text-ink">
              Five Active Pathways Toward Cure
            </h2>
            <p className="text-sm text-ink-muted mt-0.5">
              Each card starts with the plain idea. Open the evidence list only if you want to look closer.
            </p>
          </div>
          <ListenButton
            text="Researchers are pursuing five active pathways toward cure in Stage 4 breast cancer: treatment-free remission in exceptional responders such as STOP-HER2, refined local therapy for oligometastatic disease, minimal residual disease tracking with blood-based ctDNA tests, disrupting tumor dormancy niches, and building lasting immune memory with vaccines, TILs, and CAR-T therapies."
            label="Listen to summary"
          />
        </div>
        <CurePathwayCards />
      </section>

      <DeepDiveToggle
        id="frontier-papers-deep-dive"
        title="24 Frontier Research Papers (With PubMed & DOI Links)"
        subtitle="Optional curated bibliography of 24 peer-reviewed studies across dormancy, immunotherapy, resistance, brain delivery, organoids, and AI."
        buttonLabel="Open 24 research papers"
        openOnHashPrefixes={["paper-", "frontier-papers"]}
      >
        <FrontierPapersLibrary />
      </DeepDiveToggle>

      <DeepDiveToggle
        id="sites-deep-dive"
        title="Metastatic Sites, Imaging & RECIST Scan Guide"
        subtitle="Optional detail on bone, liver, lung, brain, and special histologies, including how to read scan terms."
        buttonLabel="Open organ & scan guide"
        openOnHashPrefixes={["sites", "recist"]}
      >
        <Suspense
          fallback={
            <div className="bg-surface border border-border rounded-2xl p-6 text-sm text-ink-muted">
              Loading metastatic sites guide...
            </div>
          }
        >
          <MetastaticSitesGuide />
        </Suspense>
      </DeepDiveToggle>

      <DeepDiveToggle
        id="biology-deep-dive"
        title="Why Metastatic Breast Cancer Resists Cure (Deep Biology)"
        subtitle="Optional technical breakdown of tumor dormancy, heterogeneity, resistance, microenvironment, and the blood-brain barrier."
        buttonLabel="Open biology deep dive"
        openOnHashPrefixes={["biology", "barrier-", "heterogeneity", "resistance", "tme", "bbb"]}
      >
        <section id="biology" className="scroll-mt-24 grid grid-cols-1 md:grid-cols-2 gap-4">
          {BIOLOGY_BARRIERS.map((barrier) => (
            <article
              key={barrier.id}
              id={barrier.id}
              className="scroll-mt-24 bg-surface border border-border rounded-2xl p-6 shadow-soft print-card"
            >
              <h3 className="font-serif text-lg font-bold text-ink">
                {barrier.title}
              </h3>
              <div className="mt-3 space-y-2.5 text-sm">
                <p>
                  <strong className="text-ink">Mechanism:</strong>{" "}
                  <span className="text-ink-muted">{barrier.mechanism}</span>
                </p>
                <p>
                  <strong className="text-ink">Why it matters:</strong>{" "}
                  <span className="text-ink-muted">{barrier.whyItMatters}</span>
                </p>
                <p>
                  <strong className="text-brand-700">Active counters:</strong>{" "}
                  <span className="text-ink-muted">{barrier.activeCounters}</span>
                </p>
              </div>
            </article>
          ))}
        </section>
      </DeepDiveToggle>

      <section className="bg-surface border border-border rounded-3xl p-6 sm:p-8 shadow-soft">
        <h2 className="font-serif text-2xl font-bold text-ink">
          Defining Outcomes Clearly
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
          <div className="rounded-2xl bg-canvas border border-border p-4">
            <h3 className="font-semibold text-ink">Chronic Disease Control</h3>
            <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
              Keeping cancer stable or shrinking with sequential treatments while protecting daily quality of life. Achievable for years for many patients.
            </p>
          </div>
          <div className="rounded-2xl bg-brand-50 border border-brand-200 p-4">
            <h3 className="font-semibold text-brand-800">Functional Cure (Durable NED)</h3>
            <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
              No evidence of disease off or on minimal therapy for many years. Documented in subsets of exceptional responders.
            </p>
          </div>
          <div className="rounded-2xl bg-warm-50 border border-warm-200 p-4">
            <h3 className="font-semibold text-warm-900">Biological Eradication</h3>
            <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
              Eliminating every last tumor cell including dormant cells. Primary long-term target of vaccines, cell therapies, and dormancy drugs.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
