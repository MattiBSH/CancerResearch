"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { MYTHS_VS_FACTS } from "@/data/atlas";
import { useHashHighlight } from "@/hooks/useHashHighlight";

export function MythsAccordion() {
  const [openId, setOpenId] = useState<string | null>(MYTHS_VS_FACTS[0].id);
  const highlightedId = useHashHighlight("myth-", (fullId) => {
    setOpenId(fullId.replace("myth-", ""));
  });

  return (
    <section id="myths" className="scroll-mt-24 space-y-4">
      <div>
        <h2 className="font-serif text-2xl font-bold text-ink flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-brand-600" />
          Common Myths vs. Evidence
        </h2>
        <p className="text-sm text-ink-muted mt-1">
          Direct, evidence-based answers to the highest-anxiety questions patients encounter online.
        </p>
      </div>

      <div className="bg-surface border border-border rounded-2xl divide-y divide-border shadow-sm overflow-hidden print-card">
        {MYTHS_VS_FACTS.map((item) => {
          const isOpen = openId === item.id;
          const isHighlighted = highlightedId === `myth-${item.id}`;
          return (
            <div
              key={item.id}
              id={`myth-${item.id}`}
              className={`scroll-mt-24 ${isHighlighted ? "target-highlight" : ""}`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`myth-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start hover:bg-brand-50/40 transition-colors"
              >
                <span className="font-semibold text-sm sm:text-base text-ink">
                  {item.myth}
                </span>
                <ChevronDown
                  className={`no-print w-4 h-4 text-ink-muted shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-brand-600" : ""
                  }`}
                />
              </button>
              <div
                id={`myth-panel-${item.id}`}
                className={`px-5 pb-5 pt-0 text-sm space-y-1.5 bg-brand-50/20 ${
                  isOpen ? "block" : "hidden print:block"
                }`}
              >
                <p className="font-semibold text-brand-700">{item.reality}</p>
                <p className="text-ink-muted leading-relaxed">{item.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
