import { TrialComparison } from "@/components/TrialComparison";
import { TherapyCatalog } from "@/components/TherapyCatalog";
import { TrialPhasesPrimer } from "@/components/TrialPhasesPrimer";
import { TrialQueryBuilder } from "@/components/TrialQueryBuilder";
import { TreatmentTimeline } from "@/components/TreatmentTimeline";
import { DeepDiveToggle } from "@/components/DeepDiveToggle";
import { LocalizedPageHeader } from "@/components/LocalizedPageHeader";

export const revalidate = 3600;

export const metadata = {
  title: "Trials & Therapies | MBC Atlas",
  description: "Explore when Stage 4 breast cancer treatments began, compare landmark trials, and search approved drugs and investigational modalities at your own pace.",
};

export default function TrialsPage() {
  return (
    <div className="space-y-10 sm:space-y-12">
      <LocalizedPageHeader pageKey="trials" />

      <TreatmentTimeline />

      <TherapyCatalog />

      <DeepDiveToggle
        id="trials-deep-dive"
        title="Compare Landmark Trial Numbers"
        subtitle="Side-by-side survival and progression-free data from 17 practice-changing studies."
        buttonLabel="Open trial comparison"
        openOnHashPrefixes={["trial-"]}
      >
        <TrialComparison />
      </DeepDiveToggle>

      <DeepDiveToggle
        id="builder-deep-dive"
        title="Build a Recruiting Trial Search & Learn Trial Phases"
        subtitle="Optional tools to generate a tailored ClinicalTrials.gov link when you are ready to explore active studies."
        buttonLabel="Open trial tools"
        openOnHashPrefixes={["query-builder"]}
      >
        <div className="space-y-6">
          <TrialQueryBuilder />
          <TrialPhasesPrimer />
        </div>
      </DeepDiveToggle>
    </div>
  );
}
