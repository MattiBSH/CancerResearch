"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Compass,
  Dna,
  FlaskConical,
  Heart,
  Microscope,
  Sparkles,
} from "lucide-react";
import { BIOLOGY_BARRIERS, MILESTONE_STATS } from "@/data/atlas";
import { BiophilicHeroAccent } from "@/components/BiophilicHeroAccent";
import { ListenButton } from "@/components/ListenButton";
import { useLanguage } from "@/context/LanguageContext";

const START_META = [
  { href: "/support", icon: Heart },
  { href: "/biomarkers", icon: Compass },
  { href: "/cure-research", icon: Sparkles },
];

const PORTAL_META = [
  { href: "/subtypes", icon: Microscope },
  { href: "/trials", icon: FlaskConical },
  { href: "/cure-research", icon: Sparkles },
  { href: "/biomarkers", icon: Dna },
  { href: "/support", icon: ClipboardCheck },
  { href: "/glossary", icon: BookOpen },
];

export function HomePageClient() {
  const { locale, dict } = useLanguage();
  const h = dict.home;

  return (
    <div className="space-y-12 sm:space-y-14">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-surface via-surface to-warm-50 border border-border p-8 sm:p-12 shadow-soft">
        <BiophilicHeroAccent />
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-xs font-semibold tracking-wide text-brand-700">
            {h.heroEyebrow}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ink mt-4 leading-[1.18] max-w-4xl">
            {h.heroTitle}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-ink-muted max-w-3xl leading-relaxed">
            {h.heroIntro}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-8">
            <Link
              href="/subtypes"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition-colors shadow-soft"
            >
              {h.ctaSubtypes}
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
            <Link
              href="/cure-research"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-surface hover:bg-warm-50 text-ink text-sm font-semibold transition-colors"
            >
              {h.ctaCureResearch}
            </Link>
            <Link
              href="/support"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-surface hover:bg-warm-50 text-ink text-sm font-semibold transition-colors"
            >
              {h.ctaSupport}
            </Link>
            <ListenButton
              text={`${h.heroTitle}. ${h.heroIntro}`}
              label={h.listenIntro}
              lang={locale}
            />
          </div>
        </div>
      </section>

      <section aria-label={h.startTitle} className="space-y-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink">
            {h.startTitle}
          </h2>
          <p className="text-sm text-ink-muted mt-0.5">{h.startSubtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {START_META.map((meta, idx) => {
            const Icon = meta.icon;
            const copy = h.startPaths[idx];
            return (
              <Link
                key={meta.href}
                href={meta.href}
                className="group rounded-2xl bg-warm-50/75 border border-warm-200 p-5 hover:bg-surface hover:border-brand-300 transition-all shadow-soft flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-full bg-surface border border-warm-200 text-warm-600 flex items-center justify-center mb-3 group-hover:bg-brand-50 group-hover:text-brand-700 group-hover:border-brand-200 transition-colors">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-ink">
                    {copy.title}
                  </h3>
                  <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
                    {copy.desc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 group-hover:underline">
                  {copy.cta}
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-label={h.milestonesTitle} className="space-y-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-ink">
            {h.milestonesTitle}
          </h2>
          <p className="text-sm text-ink-muted mt-0.5">{h.milestonesSubtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MILESTONE_STATS.map((stat, idx) => {
            const loc = h.milestones[idx];
            return (
              <article
                key={stat.id}
                className="bg-surface border border-border rounded-2xl p-5 shadow-soft"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-brand-600">
                  {stat.label}
                </p>
                <p className="font-serif text-3xl font-bold text-ink mt-1.5">
                  {stat.value}
                </p>
                <p className="text-sm text-ink mt-2 leading-snug">
                  {loc ? loc.detail : stat.detail}
                </p>
                <p className="text-xs text-ink-muted mt-2">
                  {loc ? loc.source : stat.source}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-surface border border-border rounded-3xl p-6 sm:p-8 shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-2xl font-bold text-ink">
              {h.hopeTitle}
            </h2>
            <ListenButton
              text={`${h.hopeP1} ${h.hopeP2} ${h.hopeP3}`}
              label={h.listenShort}
              lang={locale}
            />
          </div>
          <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
            {h.hopeP1}
          </p>
          <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
            {h.hopeP2}
          </p>
          <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
            {h.hopeP3}
          </p>
        </div>

        <div className="lg:col-span-2 bg-brand-50 border border-brand-200 rounded-3xl p-6 sm:p-8 shadow-soft flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
              {h.researchEyebrow}
            </p>
            <h2 className="font-serif text-2xl font-bold text-ink mt-2">
              {h.researchTitle}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ink leading-relaxed">
              {BIOLOGY_BARRIERS.slice(0, 3).map((b) => (
                <li key={b.id} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0" />
                  <span>
                    <strong className="text-ink">{b.title}:</strong>{" "}
                    <span className="text-ink-muted">{b.activeCounters}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <Link
            href="/cure-research#biology"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline"
          >
            {h.researchCta}
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="font-serif text-2xl font-bold text-ink">
              {h.exploreTitle}
            </h2>
            <p className="text-sm text-ink-muted mt-0.5">{h.exploreSubtitle}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PORTAL_META.map((portal, idx) => {
            const Icon = portal.icon;
            const copy = h.portals[idx];
            return (
              <Link
                key={portal.href}
                href={portal.href}
                className="group bg-surface border border-border rounded-2xl p-5 shadow-soft hover:border-brand-300 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center mb-3.5 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-ink text-base flex items-center justify-between gap-2">
                  {copy.title}
                  <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-brand-600 rtl:rotate-180 transition-all" aria-hidden="true" />
                </h3>
                <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
                  {copy.desc}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="rounded-3xl bg-warm-50/80 border border-warm-200 p-6 sm:p-8 shadow-soft">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-warm-600">
              {h.bottomEyebrow}
            </p>
            <h2 className="font-serif text-2xl font-bold text-ink mt-1">
              {h.bottomTitle}
            </h2>
            <p className="text-sm text-ink-muted mt-1 max-w-2xl leading-relaxed">
              {h.bottomDesc}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold transition-colors"
            >
              {h.bottomRoadmap}
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
            </Link>
            <Link
              href="/share"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-border bg-surface hover:border-brand-300 text-ink text-xs font-semibold transition-colors"
            >
              {h.bottomShare}
            </Link>
            <Link
              href="/take-action"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-border bg-surface hover:border-brand-300 text-ink text-xs font-semibold transition-colors"
            >
              {h.bottomAction}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
