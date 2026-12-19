"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { CURE_PATHWAYS } from "@/data/atlas";
import { StatusBadge } from "@/components/StatusBadge";

export function CurePathwayCards() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-4">
      {CURE_PATHWAYS.map((pathway) => {
        const isOpen = Boolean(expanded[pathway.id]);
        const panelId = `pathway-details-${pathway.id}`;
        return (
          <article
            key={pathway.id}
            id={pathway.id}
            className="scroll-mt-24 bg-surface border border-border rounded-2xl p-6 shadow-soft print-card"
          >
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <StatusBadge status={pathway.status} label={pathway.tag} />
            </div>
            <h3 className="font-serif text-xl font-bold text-ink">
              {pathway.title}
            </h3>
            <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
              {pathway.summary}
            </p>

            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() =>
                setExpanded((prev) => ({ ...prev, [pathway.id]: !prev[pathway.id] }))
              }
              className="no-print mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 hover:underline"
            >
              <span>{isOpen ? "Hide evidence" : "See the evidence (optional)"}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <ul
              id={panelId}
              className={`mt-3.5 pt-3.5 border-t border-border space-y-2 ${
                isOpen ? "block" : "hidden print:block"
              }`}
            >
              {pathway.evidencePoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2 text-sm text-ink">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </div>
  );
}
