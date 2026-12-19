import type { Metadata } from "next";
import { FactSheetPrinter } from "@/components/FactSheetPrinter";
import {
  MultilingualStarter,
  MULTILINGUAL_GUIDE_COUNT,
} from "@/components/MultilingualStarter";
import { ShareSnippets } from "@/components/ShareSnippets";
import { LocalizedPageHeader } from "@/components/LocalizedPageHeader";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Share & Spread Clear Knowledge | MBC Atlas",
  description:
    "Printable 1-page Stage 4 breast cancer fact sheets, plain-language starter guides in English, Danish, and Spanish, and calm ready-to-share messages.",
};

export default function SharePage() {
  return (
    <div id="share-page-stack" className="space-y-12 sm:space-y-14">
      <div className="rounded-3xl bg-warm-50 border border-warm-200 p-6 sm:p-8 shadow-soft">
        <LocalizedPageHeader pageKey="share" showEnglishDataNote={false}>
          <nav
            aria-label="Jump to section"
            className="no-print flex flex-wrap gap-2 pt-2"
          >
            <a
              href="#active-fact-sheet"
              className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-semibold text-ink hover:bg-brand-50 transition-colors"
            >
              1-Page Fact Sheets
            </a>
            <a
              href="#multilingual-guides"
              className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-semibold text-ink hover:bg-brand-50 transition-colors"
            >
              Multilingual Guides ({MULTILINGUAL_GUIDE_COUNT} Languages)
            </a>
            <a
              href="#share-snippets"
              className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-semibold text-ink hover:bg-brand-50 transition-colors"
            >
              Ready-to-Share Messages
            </a>
          </nav>
        </LocalizedPageHeader>
      </div>

      <FactSheetPrinter />
      <MultilingualStarter />
      <ShareSnippets />
    </div>
  );
}
