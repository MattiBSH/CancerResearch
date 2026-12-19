import { BiomarkerMatcher } from "@/components/BiomarkerMatcher";
import { PathologyDecoder } from "@/components/PathologyDecoder";
import { DeepDiveToggle } from "@/components/DeepDiveToggle";
import { LocalizedPageHeader } from "@/components/LocalizedPageHeader";

export const revalidate = 3600;

export const metadata = {
  title: "Biomarkers & Precision Testing | MBC Atlas",
  description: "Decode pathology and NGS reports in calm, plain language with optional deep dives into biomarkers and liquid biopsies.",
};

export default function BiomarkersPage() {
  return (
    <div className="space-y-10">
      <LocalizedPageHeader pageKey="biomarkers" />

      <PathologyDecoder />

      <DeepDiveToggle
        id="biomarkers-deep-dive"
        title="Full Biomarker-to-Therapy Reference"
        subtitle="Optional interactive list of all 11 actionable markers and how they connect to targeted options."
        buttonLabel="Explore all biomarkers"
        openOnHashPrefixes={["bio-"]}
      >
        <BiomarkerMatcher />
      </DeepDiveToggle>

      <DeepDiveToggle
        id="biopsy-comparison-deep-dive"
        title="Tissue Biopsy vs. Liquid Biopsy (ctDNA)"
        subtitle="Optional comparison table explaining what each test can and cannot see."
        buttonLabel="Compare biopsy types"
      >
        <section className="bg-surface border border-border rounded-2xl p-6 shadow-soft print-card">
          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead className="bg-surface-muted text-ink-muted text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3 font-semibold">Feature</th>
                  <th className="px-4 py-3 font-semibold">Tissue Biopsy</th>
                  <th className="px-4 py-3 font-semibold">Liquid Biopsy (ctDNA)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="px-4 py-3 font-medium text-ink">What it measures</td>
                  <td className="px-4 py-3 text-ink-muted">Tumor architecture, ER/PR/HER2 IHC, PD-L1, exact histology</td>
                  <td className="px-4 py-3 text-ink-muted">DNA fragments shed into the blood from tumors across the body</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-ink">Invasiveness</td>
                  <td className="px-4 py-3 text-ink-muted">Requires needle biopsy of a metastatic site</td>
                  <td className="px-4 py-3 text-ink-muted">Simple blood draw, easy to repeat longitudinally</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-ink">Heterogeneity</td>
                  <td className="px-4 py-3 text-ink-muted">Samples a single lesion only</td>
                  <td className="px-4 py-3 text-ink-muted">Captures mutations shed from multiple organ sites</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-ink">Key limitation</td>
                  <td className="px-4 py-3 text-ink-muted">Can miss mutations present in un-biopsied spots</td>
                  <td className="px-4 py-3 text-ink-muted">Low-shedding disease (e.g., bone-only) may give false negatives</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </DeepDiveToggle>
    </div>
  );
}
