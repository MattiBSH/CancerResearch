"use client";

import { useState } from "react";
import { ChevronDown, Clock } from "lucide-react";

interface TimelineEntry {
  year: string;
  label: string;
  status: string;
  projected?: boolean;
}

const TIMELINE_ITEMS: TimelineEntry[] = [
  { year: "1986", label: "TIL cell therapy first human trials (NCI)", status: "Still advancing" },
  { year: "1992", label: "Trastuzumab first tested in HER2+ breast cancer (approved 1998)", status: "Foundation" },
  { year: "2007", label: "Palbociclib first-in-human CDK4/6 trial (approved 2015)", status: "Approved" },
  { year: "2005", label: "Olaparib first-in-human PARP trial begins (MBC approved 2018)", status: "Approved" },
  { year: "2010", label: "Modern second-generation CAR-T trials begin", status: "Expanding" },
  { year: "2011", label: "Pembrolizumab & capivasertib enter trials (mTNBC approved 2020)", status: "Approved" },
  { year: "2012", label: "Sacituzumab govitecan (TROP2 ADC) first tried (approved 2020)", status: "Approved" },
  { year: "2013", label: "Tucatinib & early mRNA cancer vaccines enter trials", status: "Approved / Trial" },
  { year: "2015", label: "T-DXd (Enhertu) first-in-human trial (approved 2019)", status: "Approved" },
  { year: "2016", label: "Elacestrant & inavolisib enter early human trials", status: "Approved" },
  { year: "2018", label: "Dato-DXd & camizestrant first human trials", status: "Approved / Trial" },
  { year: "2019", label: "PROTAC degraders (vepdegestrant class) enter human trials", status: "Approved 2026", projected: true },
  { year: "2026", label: "STOP-HER2 tests safely stopping therapy in long-term responders", status: "New milestone", projected: true },
];

export function TreatmentTimeline() {
  const [open, setOpen] = useState(false);

  return (
    <section className="rounded-3xl bg-warm-50/75 border border-warm-200 p-6 shadow-soft no-print">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-warm-600 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            Forty Years of Momentum (1986 to 2026)
          </p>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink mt-1">
            When Researchers First Began Testing These Treatments
          </h2>
          <p className="text-sm text-ink-muted mt-1 max-w-2xl">
            Every breakthrough today grew out of years of quiet, steady work. Open the timeline if you want to see how fast options are accelerating.
          </p>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={open ? "treatment-timeline-list" : undefined}
          onClick={() => setOpen((prev) => !prev)}
          className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-border bg-surface hover:border-brand-300 text-xs font-semibold text-brand-700"
        >
          <span>{open ? "Hide timeline" : "View timeline (optional)"}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {open && (
        <ol
          id="treatment-timeline-list"
          className="mt-6 border-s-2 border-brand-200 ps-5 space-y-4"
        >
          {TIMELINE_ITEMS.map((item) => (
            <li key={item.year} className="relative">
              <span
                className={`absolute -start-[27px] top-1.5 w-3 h-3 rounded-full border-2 border-surface ${
                  item.projected
                    ? "bg-amber-500 ring-2 ring-amber-200"
                    : "bg-brand-600"
                }`}
              />
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-serif font-bold text-brand-700 text-base">
                  {item.year}
                </span>
                <span className="text-sm text-ink">{item.label}</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-surface border border-border text-ink-muted">
                  {item.status}
                </span>
                {item.projected && (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800">
                    Projected
                  </span>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
