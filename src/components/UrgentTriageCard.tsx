"use client";

import { useEffect } from "react";
import { AlertCircle, ClipboardList, PhoneCall, Printer } from "lucide-react";

const TIERS = [
  {
    level: "Seek Immediate Care",
    borderClass: "border-s-[#9b4b42]",
    headerClass: "text-[#7d3730] bg-[#f8eeec]",
    icon: AlertCircle,
    items: [
      {
        lead: "Fever of 38.0 C (100.4 F) or higher",
        detail: "while on chemo, CDK4/6, or PARP therapy: your team will want to check your white blood cell count quickly.",
      },
      {
        lead: "New leg weakness, numbness, or trouble controlling bladder or bowels:",
        detail: "have this evaluated right away so your spine and nerves stay protected.",
      },
      {
        lead: "Sudden shortness of breath, chest pain, or coughing up blood:",
        detail: "call emergency services so doctors can check your lungs and heart promptly.",
      },
      {
        lead: "New confusion, seizure, sudden speech or vision changes, or marked swelling in one leg:",
        detail: "needs urgent medical attention today.",
      },
    ],
  },
  {
    level: "Call Your Clinic Same Day",
    borderClass: "border-s-warm-600",
    headerClass: "text-warm-800 bg-warm-50",
    icon: PhoneCall,
    items: [
      {
        lead: "New persistent dry cough or mild breathlessness",
        detail: "while taking T-DXd, Dato-DXd, or immunotherapy: early checks keep your lungs safe.",
      },
      {
        lead: "Diarrhea that will not settle",
        detail: "(four or more loose stools above your usual pattern) or feeling dizzy from dehydration.",
      },
      {
        lead: "Painful mouth sores",
        detail: "making it hard to drink fluids or eat comfortably.",
      },
      {
        lead: "Unusual thirst, frequent urination, or yellowing of skin or eyes:",
        detail: "your team can quickly run bloodwork and adjust supportive meds.",
      },
    ],
  },
  {
    level: "Note for Your Next Visit",
    borderClass: "border-s-brand-600",
    headerClass: "text-brand-800 bg-brand-50",
    icon: ClipboardList,
    items: [
      {
        lead: "Mild fatigue, joint stiffness, or hot flashes",
        detail: "that are gradual and manageable at home.",
      },
      {
        lead: "Minor nail changes, dry skin, or sleep shifts:",
        detail: "keep a short note so your care team can suggest comfort strategies.",
      },
      {
        lead: "Questions about dose comfort:",
        detail: "ask if a gentle adjustment could help you feel more like yourself day to day.",
      },
    ],
  },
];

export function UrgentTriageCard() {
  useEffect(() => {
    return () => {
      document.body.classList.remove("print-triage-only");
    };
  }, []);

  const printTriage = () => {
    const cleanup = () => {
      document.body.classList.remove("print-triage-only");
    };
    window.addEventListener("afterprint", cleanup, { once: true });
    document.body.classList.add("print-triage-only");
    window.print();
  };

  return (
    <section
      id="urgent-triage"
      className="scroll-mt-24 bg-surface border border-border rounded-3xl p-6 sm:p-7 shadow-soft space-y-5 print-card"
    >
      <div
        role="alert"
        aria-live="assertive"
        className="rounded-xl border-2 border-red-400 bg-red-50 px-4 py-3 text-sm text-red-900 font-semibold leading-relaxed"
      >
        <span aria-hidden="true" className="me-1.5">&#9888;&#65039;</span>
        If you are experiencing a medical emergency, call{" "}
        <strong>911</strong> (US), <strong>112</strong> (EU), or your local
        emergency number immediately. Do not rely on this guide for emergency
        decisions.
      </div>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-bold text-ink">
            When to Call Oncology Today
          </h2>
          <p className="text-sm text-ink-muted mt-1 max-w-2xl leading-relaxed">
            You are never bothering your oncology team by calling. Triage nurses prefer an early check-in over waiting at home.
          </p>
        </div>

        <button
          type="button"
          onClick={printTriage}
          className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border bg-canvas hover:bg-warm-50 text-xs font-semibold text-ink transition-colors"
        >
          <Printer className="w-3.5 h-3.5" />
          Print Triage Card
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {TIERS.map((tier) => {
          const Icon = tier.icon;
          return (
            <div
              key={tier.level}
              className={`rounded-2xl border border-border border-s-4 ${tier.borderClass} bg-surface overflow-hidden flex flex-col`}
            >
              <h3 className={`px-4 py-3 text-xs font-bold uppercase tracking-wider flex items-center gap-2 border-b border-border/70 ${tier.headerClass}`}>
                <Icon className="w-4 h-4 shrink-0" />
                {tier.level}
              </h3>
              <ul className="p-4 space-y-3 text-sm leading-relaxed text-ink">
                {tier.items.map((item) => (
                  <li key={item.lead}>
                    <strong className="font-semibold text-ink">{item.lead}</strong>{" "}
                    <span className="text-ink-muted">{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl bg-warm-50/70 border border-warm-200 p-4 text-xs text-ink-muted">
        <div>
          <strong className="text-ink block mb-1">Oncologist Phone:</strong>
          <div className="h-5 border-b border-ink-muted/35" />
        </div>
        <div>
          <strong className="text-ink block mb-1">After-Hours Triage Line:</strong>
          <div className="h-5 border-b border-ink-muted/35" />
        </div>
        <div>
          <strong className="text-ink block mb-1">Current Regimen &amp; Dose:</strong>
          <div className="h-5 border-b border-ink-muted/35" />
        </div>
      </div>
    </section>
  );
}
