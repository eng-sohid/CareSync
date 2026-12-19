import type { LucideIcon } from "lucide-react";

export default function StatCard({
  label,
  value,
  icon: Icon,
  tone,
  hint,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone: string;
  hint?: string;
}) {
  return (
    <div className="card flex items-start gap-4 p-5">
      <span
        className={`grid h-12 w-12 shrink-0 place-items-center rounded-field ${tone}`}
      >
        <Icon size={22} />
      </span>
      <div className="min-w-0">
        <p className="text-muted">{label}</p>
        <p className="font-display text-3xl font-bold">{value}</p>
        {hint && <p className="text-sm text-muted">{hint}</p>}
      </div>
    </div>
  );
}
