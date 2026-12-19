import Link from "next/link";
import { CureRoadmap } from "@/components/CureRoadmap";
import { ActiveTrialsTracker } from "@/components/ActiveTrialsTracker";
import { ListenButton } from "@/components/ListenButton";
import { LocalizedPageHeader } from "@/components/LocalizedPageHeader";
import { CURATIVE_TRIALS } from "@/data/roadmap";

export const revalidate = 3600;

export const metadata = {
  title: "Research Directions & Verified NCT Trials | MBC Atlas",
  description:
    "Explore the six-step scientific roadmap toward functional cure in Stage 4 breast cancer alongside 21 verified NCT clinical trials.",
};

const ROADMAP_INTRO_AUDIO =
  "Researchers are building a six-step path toward functional cure in Stage 4 breast cancer. Step 1 deepens initial tumor shrinkage with targeted drugs and antibody-drug conjugates. Step 2 uses routine blood tests called ctDNA to catch resistance months before scans change. Step 3 clears sleeping dormant cells hiding in bone marrow and lungs. Step 4 improves drug and immune cell delivery across the blood-brain barrier. Step 5 helps the immune system recognize tumors and build lasting memory. Step 6 studies when exceptional long-term responders can safely pause ongoing infusions under close blood monitoring.";

export default function RoadmapPage() {
  return (
    <div className="space-y-12">
      <LocalizedPageHeader pageKey="roadmap">
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <nav
            aria-label="Jump to section"
            className="no-print flex flex-wrap gap-2"
          >
            <a
              href="#cure-roadmap"
              className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-semibold text-ink hover:border-brand-300 transition-colors"
            >
              6-Step Research Directions
            </a>
            <a
              href="#active-trials-tracker"
              className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-semibold text-ink hover:border-brand-300 transition-colors"
            >
              Verified NCT Trials Tracker
            </a>
          </nav>

          <ListenButton
            text={ROADMAP_INTRO_AUDIO}
            label="Listen to roadmap overview"
          />
        </div>
      </LocalizedPageHeader>

      <CureRoadmap />

      <div className="space-y-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
            Verified NCT Trials Tracker ({CURATIVE_TRIALS.length} Studies)
          </h2>
          <p className="text-sm text-ink-muted mt-1 max-w-3xl leading-relaxed">
            Curated clinical trials mapped to each roadmap step with direct ClinicalTrials.gov links. Starts with 6 cards so the view stays calm.
          </p>
        </div>
        <ActiveTrialsTracker />
      </div>

      <section className="bg-surface border border-border rounded-3xl p-6 sm:p-8 shadow-soft">
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink">
          Reading This Roadmap With Your Care Team
        </h2>
        <p className="text-sm text-ink-muted mt-2 max-w-3xl leading-relaxed">
          Each step above combines therapies already available in clinics today
          with active research trials shaping the next decade. If a specific
          step or NCT trial feels relevant to your subtype, bring the NCT number
          to your oncologist to check eligibility, location, and timing.
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5 no-print">
          <Link
            href="/cure-research#frontier-papers-deep-dive"
            className="inline-flex items-center px-4 py-2 rounded-full border border-border bg-warm-50 hover:border-brand-300 text-xs font-semibold text-brand-700 transition-colors"
          >
            Explore all 24 linked research papers
          </Link>
          <a
            href="https://clinicaltrials.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 rounded-full border border-border bg-canvas hover:border-brand-300 text-xs font-semibold text-ink transition-colors"
          >
            Search full ClinicalTrials.gov registry
          </a>
        </div>
      </section>
    </div>
  );
}
