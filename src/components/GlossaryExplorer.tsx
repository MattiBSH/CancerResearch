"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { GLOSSARY_TERMS } from "@/data/atlas";

export function GlossaryExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const lastPushedRef = useRef(initialQuery);
  const debounceRef = useRef<number | null>(null);

  useEffect(() => {
    if (initialQuery !== lastPushedRef.current) {
      setQuery(initialQuery);
      lastPushedRef.current = initialQuery;
    }
  }, [initialQuery]);

  useEffect(() => {
    return () => {
      if (debounceRef.current !== null) window.clearTimeout(debounceRef.current);
    };
  }, []);

  const handleChange = (val: string) => {
    setQuery(val);
    if (debounceRef.current !== null) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => {
      lastPushedRef.current = val;
      const nextUrl = val.trim() ? `/glossary?q=${encodeURIComponent(val)}` : "/glossary";
      router.replace(nextUrl, { scroll: false });
    }, 250);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-4">
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-ink-muted absolute start-3 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          aria-label="Search glossary terms"
          placeholder="Search glossary terms (e.g., ctDNA, PROTAC, ILD)..."
          className="w-full rounded-xl border border-border bg-surface ps-9 pe-3 py-2.5 text-sm text-ink focus:outline-none focus:border-brand-600"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface border border-border rounded-xl p-8 text-center text-sm text-ink-muted">
          No glossary terms match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <article
              key={item.term}
              className="bg-surface border border-border rounded-xl p-5 shadow-sm print-card"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600">
                {item.category}
              </span>
              <h3 className="font-serif text-lg font-bold text-ink mt-0.5">
                {item.term}
              </h3>
              <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
                {item.definition}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
