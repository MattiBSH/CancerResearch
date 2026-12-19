"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X, HeartHandshake } from "lucide-react";
import { GlobalSearch } from "@/components/GlobalSearch";
import { PatientProfileProvider, usePatientProfile } from "@/context/PatientProfileContext";
import { ComfortSettingsProvider } from "@/context/ComfortSettingsContext";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { ComfortControls } from "@/components/ComfortControls";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

function HeaderProfilePill() {
  const { profile, hydrated } = usePatientProfile();
  if (!hydrated || (!profile.subtype && profile.biomarkers.length === 0)) {
    return null;
  }
  const label = profile.subtype
    ? `${profile.subtype}${profile.biomarkers.length ? ` (${profile.biomarkers.length})` : ""}`
    : `${profile.biomarkers.length} marker${profile.biomarkers.length === 1 ? "" : "s"}`;
  return (
    <Link
      href="/support#visit-brief-section"
      className="hidden xl:inline-flex items-center px-2.5 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold hover:bg-brand-100 transition-colors"
      title="Open your local Oncology Visit Brief"
    >
      {label}
    </Link>
  );
}

function SiteShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { dict } = useLanguage();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shortcutLabel, setShortcutLabel] = useState("Ctrl+K");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const navItems = [
    { href: "/", label: dict.shell.nav.overview },
    { href: "/subtypes", label: dict.shell.nav.subtypes },
    { href: "/trials", label: dict.shell.nav.trials },
    { href: "/cure-research", label: dict.shell.nav.research },
    { href: "/roadmap", label: dict.shell.nav.roadmap },
    { href: "/biomarkers", label: dict.shell.nav.biomarkers },
    { href: "/support", label: dict.shell.nav.support },
    { href: "/share", label: dict.shell.nav.share },
    { href: "/take-action", label: dict.shell.nav.takeAction },
    { href: "/glossary", label: dict.shell.nav.glossary },
  ];

  useEffect(() => {
    if (typeof navigator !== "undefined" && /Mac|iPhone|iPad/i.test(navigator.platform)) {
      setShortcutLabel("Cmd+K");
    }
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen && !searchOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenuOpen(false);
        setSearchOpen((prev) => !prev);
      } else if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !isEditable &&
        !searchOpen
      ) {
        e.preventDefault();
        setMenuOpen(false);
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen, menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-[60] focus:rounded-lg focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        {dict.shell.skipToContent}
      </a>

      <div className="bg-warm-100 text-warm-900 border-b border-warm-200 text-xs py-2.5 px-4 no-print">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
          <HeartHandshake className="w-3.5 h-3.5 shrink-0 text-warm-600" aria-hidden="true" />
          <span>
            <strong>{dict.shell.gentleNotePrefix}</strong> {dict.shell.gentleNoteBody}
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-border/80 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <span className="w-9 h-9 rounded-full bg-brand-600 text-brand-50 flex items-center justify-center font-serif font-bold text-sm shadow-soft group-hover:bg-brand-700 transition-colors">
              M4
            </span>
            <div className="leading-tight">
              <span className="block font-serif font-bold text-ink text-base">
                MBC Atlas
              </span>
              <span className="hidden 2xl:block text-[11px] text-ink-muted">
                {dict.shell.brandSubtitle}
              </span>
            </div>
          </Link>

          <nav className="hidden 2xl:flex items-center gap-0.5" aria-label="Main navigation">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-2.5 py-1.5 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "bg-brand-50 text-brand-700"
                      : "text-ink-muted hover:text-ink hover:bg-surface-muted"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <HeaderProfilePill />
            <LanguageSwitcher />
            <ComfortControls />
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
              className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg border border-border bg-canvas hover:bg-surface-muted text-sm text-ink-muted transition-colors"
              aria-label={dict.shell.search}
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">{dict.shell.search}</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-semibold bg-surface border border-border rounded text-ink-muted">
                {shortcutLabel}
              </kbd>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="2xl:hidden p-2 rounded-lg border border-border text-ink-muted hover:bg-surface-muted"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav-drawer"
            className="2xl:hidden max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border bg-surface px-4 py-3 space-y-1"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                    active
                      ? "bg-brand-50 text-brand-700"
                      : "text-ink-muted hover:bg-surface-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 print:py-0 focus:outline-none"
      >
        {children}
      </main>

      <footer className="border-t border-border bg-warm-50/70 mt-14 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-muted">
          <div>
            <p className="font-serif font-semibold text-sm text-ink">
              {dict.shell.footerTitle}
            </p>
            <p className="mt-1">{dict.shell.footerNote}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/roadmap" className="hover:text-brand-600">{dict.shell.nav.roadmap}</Link>
            <Link href="/trials" className="hover:text-brand-600">{dict.shell.nav.trials}</Link>
            <Link href="/cure-research" className="hover:text-brand-600">{dict.shell.nav.research}</Link>
            <Link href="/share" className="hover:text-brand-600">{dict.shell.nav.share}</Link>
            <Link href="/take-action" className="hover:text-brand-600">{dict.shell.nav.takeAction}</Link>
            <Link href="/support" className="hover:text-brand-600">{dict.shell.nav.support}</Link>
          </div>
        </div>
      </footer>

      <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <ComfortSettingsProvider>
        <PatientProfileProvider>
          <SiteShellInner>{children}</SiteShellInner>
        </PatientProfileProvider>
      </ComfortSettingsProvider>
    </LanguageProvider>
  );
}
