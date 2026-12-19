import type { EvidenceStatus } from "@/data/atlas";

const STYLES: Record<EvidenceStatus, string> = {
  approved: "bg-brand-50 text-brand-700 border-brand-200",
  trial: "bg-amber-50 text-amber-800 border-amber-200",
  research: "bg-violet-50 text-violet-800 border-violet-200",
  caution: "bg-rose-50 text-rose-800 border-rose-200",
};

export function StatusBadge({
  status,
  label,
}: {
  status: EvidenceStatus;
  label: string;
}) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold border ${STYLES[status]}`}
    >
      {label}
    </span>
  );
}
