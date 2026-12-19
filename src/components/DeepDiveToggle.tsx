"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { HASH_NAV_EVENT } from "@/hooks/useHashHighlight";

interface DeepDiveToggleProps {
  id?: string;
  title: string;
  subtitle?: string;
  buttonLabel?: string;
  defaultOpen?: boolean;
  openOnHashPrefixes?: string[];
  children: React.ReactNode;
}

export function DeepDiveToggle({
  id,
  title,
  subtitle,
  buttonLabel = "Go deeper (optional)",
  defaultOpen = false,
  openOnHashPrefixes,
  children,
}: DeepDiveToggleProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = id ? `${id}-panel` : undefined;

  useEffect(() => {
    const scrollToTarget = (targetId: string) => {
      const prefersReduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({
              behavior: prefersReduced ? "auto" : "smooth",
              block: "start",
            });
          }
        });
      });
    };

    const checkHash = (rawHash: string) => {
      if (!rawHash || !rawHash.startsWith("#")) return;
      const targetId = rawHash.slice(1);
      const matchesOwnId = Boolean(id && targetId === id);
      const matchesPrefix = Boolean(
        openOnHashPrefixes && openOnHashPrefixes.some((p) => targetId.startsWith(p))
      );
      if (matchesOwnId || matchesPrefix) {
        setOpen(true);
        scrollToTarget(targetId);
      }
    };

    checkHash(window.location.hash);
    const onHashChange = () => checkHash(window.location.hash);
    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<{ hash?: string }>).detail;
      if (detail?.hash) checkHash(detail.hash);
    };
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener(HASH_NAV_EVENT, onCustom);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener(HASH_NAV_EVENT, onCustom);
    };
  }, [id, openOnHashPrefixes]);

  return (
    <div id={id} className="scroll-mt-24 space-y-4">
      <div className="rounded-2xl bg-warm-50/75 border border-warm-200 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print">
        <div className="min-w-0">
          <h2 className="font-serif text-lg sm:text-xl font-bold text-ink">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm text-ink-muted mt-0.5 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((prev) => !prev)}
          className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-border bg-surface hover:border-brand-300 text-xs font-semibold text-brand-700 transition-colors"
        >
          <span>{open ? "Hide details" : buttonLabel}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      <div id={panelId} className={open ? "block" : "hidden print:block"}>
        {children}
      </div>
    </div>
  );
}
