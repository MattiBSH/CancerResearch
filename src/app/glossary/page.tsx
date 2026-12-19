import { Suspense } from "react";
import { ExternalLink } from "lucide-react";
import { GlossaryExplorer } from "@/components/GlossaryExplorer";
import { LocalizedPageHeader } from "@/components/LocalizedPageHeader";
import { GLOBAL_RESOURCES } from "@/data/atlas";

export const revalidate = 3600;

export const metadata = {
  title: "Glossary & Global Sources | MBC Atlas",
  description: "Plain-language metastatic breast cancer glossary and directory of global clinical trial registries and oncology guidelines.",
};

export default function GlossaryPage() {
  return (
    <div className="space-y-12">
      <LocalizedPageHeader pageKey="glossary" />

      <section id="glossary-terms" className="scroll-mt-24 space-y-4">
        <h2 className="font-serif text-2xl font-bold text-ink">
          Oncology Glossary
        </h2>
        <Suspense
          fallback={
            <div className="bg-surface border border-border rounded-xl p-6 text-sm text-ink-muted">
              Loading glossary...
            </div>
          }
        >
          <GlossaryExplorer />
        </Suspense>
      </section>

      <section id="sources" className="scroll-mt-24 space-y-4">
        <h2 className="font-serif text-2xl font-bold text-ink">
          Authoritative Global Sources &amp; Trial Registries
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GLOBAL_RESOURCES.map((res) => (
            <a
              key={res.name}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-surface border border-border rounded-2xl p-5 shadow-sm hover:border-brand-300 transition-all flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-ink-muted mb-2">
                <span className="font-semibold text-brand-700">{res.category}</span>
                <span>{res.region}</span>
              </div>
              <h3 className="font-semibold text-ink text-base flex items-center justify-between gap-2 group-hover:text-brand-700">
                {res.name}
                <ExternalLink className="w-4 h-4 shrink-0 text-ink-muted group-hover:text-brand-600" />
              </h3>
              <p className="text-sm text-ink-muted mt-1.5 leading-relaxed flex-1">
                {res.description}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
