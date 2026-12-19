"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type ClipboardStatus = "idle" | "copied" | "error";

interface UseClipboardReturn {
  status: ClipboardStatus;
  copy: (text: string) => void;
}

export function useClipboard(resetDelay = 2400): UseClipboardReturn {
  const [status, setStatus] = useState<ClipboardStatus>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copy = useCallback(
    (text: string) => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      (async () => {
        try {
          if (
            typeof navigator === "undefined" ||
            !navigator.clipboard ||
            typeof navigator.clipboard.writeText !== "function"
          ) {
            throw new Error("Clipboard API unavailable");
          }
          await navigator.clipboard.writeText(text);
          setStatus("copied");
        } catch {
          setStatus("error");
        }

        timerRef.current = window.setTimeout(() => {
          timerRef.current = null;
          setStatus("idle");
        }, resetDelay);
      })();
    },
    [resetDelay],
  );

  return { status, copy };
}
