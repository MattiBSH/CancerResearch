import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FlaskConical, HeartHandshake, Share2 } from "lucide-react";
import { TakeActionDirectory } from "@/components/TakeActionDirectory";
import { LocalizedPageHeader } from "@/components/LocalizedPageHeader";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Take Action & Support Research | MBC Atlas",
  description:
    "Practical, verified ways patients, caregivers, healthy volunteers, and allies can help accelerate Stage 4 metastatic breast cancer research.",
};

const INTRO_ACTIONS = [
  {
    title: "Join a Trial or Registry",
    description:
      "Clinical trials and patient-powered registries turn everyday experience into better medicines faster. Both people living with breast cancer and healthy volunteers can take part.",
    href: "/roadmap",
    cta: "Explore Research Directions",
    icon: FlaskConical,
  },
  {
    title: "Support Dedicated Stage 4 Research",
    description:
      "Most general breast cancer awareness funding goes toward early detection. Supporting verified Stage 4 research funds and academic trial groups puts resources where cure gaps remain largest.",
    href: "/take-action#directory",
    cta: "Browse verified organizations",
    icon: HeartHandshake,
  },
  {
    title: "Share Accurate Knowledge",
    description:
      "Calm, myth-free information helps families show up thoughtfully and encourages newly diagnosed patients to ask about biomarker testing and clinical trials early.",
    href: "/share",
    cta: "Open fact sheets & share guides",
    icon: Share2,
  },
];

export default function TakeActionPage() {
  return (
    <div className="space-y-12">
      <LocalizedPageHeader pageKey="takeAction" />

      <section
        aria-label="Three practical ways to help"
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {INTRO_ACTIONS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bg-surface border border-border rounded-2xl p-6 shadow-soft flex flex-col"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-50 border border-brand-200 flex items-center justify-center text-brand-700 mb-4">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-lg font-bold text-ink leading-snug">
                {card.title}
              </h2>
              <p className="text-sm text-ink-muted mt-2 leading-relaxed flex-1">
                {card.description}
              </p>
              <div className="mt-5 pt-3 border-t border-border/70">
                <Link
                  href={card.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline underline-offset-4"
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          );
        })}
      </section>

      <TakeActionDirectory />

      <section
        aria-label="Editorial independence note"
        className="bg-warm-50 border border-warm-200 rounded-2xl p-6 text-sm text-warm-900 leading-relaxed"
      >
        <p className="font-serif font-bold text-ink text-base">
          Independent and Non-Commercial
        </p>
        <p className="mt-1.5">
          This directory is curated strictly for educational reference. Enrollment windows, regional eligibility, and charity allocation policies can change over time, so please confirm current details directly on each organization&apos;s official website.
        </p>
      </section>
    </div>
  );
}
