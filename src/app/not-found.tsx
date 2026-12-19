import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | MBC Atlas",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 sm:py-28 space-y-6">
      <span className="text-6xl font-serif font-bold text-brand-600">404</span>
      <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
        This page could not be found.
      </h1>
      <p className="text-ink-muted max-w-md">
        The page you were looking for does not exist or may have been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center px-5 py-2.5 rounded-lg bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700 transition-colors shadow-soft"
      >
        Back to Home
      </Link>
    </div>
  );
}
