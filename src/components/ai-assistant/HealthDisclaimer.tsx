import { TriangleAlert } from "lucide-react";

export default function HealthDisclaimer() {
  return (
    <p
      role="note"
      className="flex gap-3 rounded-card bg-peds-soft p-4 text-peds"
    >
      <TriangleAlert size={20} className="mt-0.5 shrink-0" />
      <span>
        This assistant gives general guidance and does not replace professional
        medical advice. In an emergency, call 999 or go to the nearest hospital.
      </span>
    </p>
  );
}
