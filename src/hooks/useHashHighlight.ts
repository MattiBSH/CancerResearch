"use client";

import { useEffect, useRef, useState } from "react";

export const HASH_NAV_EVENT = "mbc:navigate-hash";

export function notifyHashNavigation(href: string) {
  const hashIdx = href.indexOf("#");
  if (hashIdx === -1) return;
  const hash = href.slice(hashIdx);
  window.setTimeout(() => {
    window.dispatchEvent(new CustomEvent(HASH_NAV_EVENT, { detail: { hash } }));
  }, 40);
}

export function useHashHighlight(
  prefix: string,
  onMatch?: (fullId: string) => void,
  block: ScrollLogicalPosition = "center"
) {
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const clearTimerRef = useRef<number | null>(null);
  const onMatchRef = useRef(onMatch);
  onMatchRef.current = onMatch;

  useEffect(() => {
    const clearTimers = () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = null;
      }
      if (clearTimerRef.current !== null) {
        window.clearTimeout(clearTimerRef.current);
        clearTimerRef.current = null;
      }
    };

    const runForHash = (rawHash: string) => {
      if (!rawHash.startsWith(`#${prefix}`)) return;
      const id = rawHash.slice(1);
      clearTimers();
      onMatchRef.current?.(id);
      setHighlightedId(id);

      const prefersReduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      scrollTimerRef.current = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({
            behavior: prefersReduced ? "auto" : "smooth",
            block,
          });
        }
      }, 60);

      clearTimerRef.current = window.setTimeout(() => {
        setHighlightedId((curr) => (curr === id ? null : curr));
      }, 2400);
    };

    const onHashChange = () => runForHash(window.location.hash);
    const onCustomNav = (e: Event) => {
      const detail = (e as CustomEvent<{ hash?: string }>).detail;
      if (detail?.hash) runForHash(detail.hash);
    };

    runForHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener(HASH_NAV_EVENT, onCustomNav);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener(HASH_NAV_EVENT, onCustomNav);
      clearTimers();
    };
  }, [prefix, block]);

  return highlightedId;
}
