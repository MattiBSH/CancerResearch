"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center text-center py-20 sm:py-28 space-y-6">
      <span className="text-6xl font-serif font-bold text-brand-600">
        Oops
      </span>
      <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
        Something went wrong.
      </h1>
      <p className="text-ink-muted max-w-md">
        An unexpected error occurred. You can try again, or head back to the
        home page.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center px-5 py-2.5 rounded-lg bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700 transition-colors shadow-soft"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex items-center px-5 py-2.5 rounded-lg border border-border bg-surface text-sm font-semibold text-ink hover:bg-surface-muted transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
