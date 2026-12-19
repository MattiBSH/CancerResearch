"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { SHARE_SNIPPETS } from "@/data/shareAndAction";

interface CopyState {
  id: string | null;
  status: "idle" | "copied" | "error";
}

export function ShareSnippets() {
  const [copyState, setCopyState] = useState<CopyState>({
    id: null,
    status: "idle",
  });
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopySnippet = async (id: string, text: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    try {
      if (
        typeof navigator === "undefined" ||
        !navigator.clipboard ||
        typeof navigator.clipboard.writeText !== "function"
      ) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(text);
      setCopyState({ id, status: "copied" });
    } catch {
      setCopyState({ id, status: "error" });
    }

    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setCopyState({ id: null, status: "idle" });
    }, 2600);
  };

  return (
    <section id="share-snippets" className="scroll-mt-24 space-y-5">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
          Ready to Share
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink mt-1">
          Grounded Messages for Family Chats &amp; Awareness
        </h2>
        <p className="text-sm text-ink-muted mt-1 max-w-2xl leading-relaxed">
          Calm, myth-free wording you can copy in one click and adapt for family group messages, community posts, or a gentle note to someone newly diagnosed.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {SHARE_SNIPPETS.map((snippet) => {
          const isCurrent = copyState.id === snippet.id;
          const isCopied = isCurrent && copyState.status === "copied";
          const isError = isCurrent && copyState.status === "error";

          return (
            <article
              key={snippet.id}
              className="bg-surface border border-border rounded-3xl p-6 shadow-soft flex flex-col justify-between gap-4 print-card"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-warm-50 border border-warm-200 px-3 py-1 text-[11px] font-semibold text-brand-700">
                    <Share2 className="w-3 h-3" aria-hidden="true" />
                    Shareable Note
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-lg font-bold text-ink leading-snug">
                    {snippet.label}
                  </h3>
                  <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                    {snippet.context}
                  </p>
                </div>

                <p className="rounded-2xl bg-canvas border border-border p-4 text-sm text-ink leading-relaxed">
                  {snippet.text}
                </p>
              </div>

              <div className="no-print space-y-2">
                <button
                  type="button"
                  onClick={() => handleCopySnippet(snippet.id, snippet.text)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-brand-50 px-4 py-2 text-xs font-semibold text-brand-700 transition-colors hover:bg-warm-50"
                >
                  {isCopied ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {isCopied
                      ? "Copied message"
                      : isError
                      ? "Copy manually"
                      : "Copy message"}
                  </span>
                </button>

                {isError && (
                  <p role="status" className="text-xs text-ink-muted leading-relaxed">
                    Clipboard access is blocked here. Select the message box above to copy it manually.
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
