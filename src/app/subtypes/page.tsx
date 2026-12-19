import { Suspense } from "react";
import { SubtypeExplorer } from "@/components/SubtypeExplorer";
import { LocalizedPageHeader } from "@/components/LocalizedPageHeader";

export const revalidate = 3600;

export const metadata = {
  title: "Subtypes & Sequencing | MBC Atlas",
  description: "Explore standard-of-care sequencing and cure-research outlook for HR+/HER2-, HER2+, HER2-low/ultralow, and TNBC.",
};

export default function SubtypesPage() {
  return (
    <div className="space-y-6">
      <LocalizedPageHeader pageKey="subtypes" />

      <Suspense
        fallback={
          <div className="bg-surface border border-border rounded-2xl p-8 text-sm text-ink-muted">
            Loading subtype explorer...
          </div>
        }
      >
        <SubtypeExplorer />
      </Suspense>
    </div>
  );
}
