import { Clock, Mail, Phone } from "lucide-react";

const rows = [
  {
    Icon: Phone,
    tone: "bg-ortho-soft text-ortho",
    label: "Support hotline",
    value: "+880 1700-000000",
  },
  {
    Icon: Mail,
    tone: "bg-derm-soft text-derm",
    label: "Email",
    value: "support@caresync.com",
  },
  {
    Icon: Clock,
    tone: "bg-general-soft text-general",
    label: "Support hours",
    value: "Saturday to Thursday, 9 AM to 9 PM",
  },
];

export default function SupportInfo() {
  return (
    <div className="space-y-4">
      <div className="card divide-y divide-line">
        {rows.map(({ Icon, tone, label, value }) => (
          <div key={label} className="flex items-center gap-4 p-5">
            <span
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-field ${tone}`}
            >
              <Icon size={20} />
            </span>
            <div>
              <p className="text-muted">{label}</p>
              <p className="font-semibold">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div role="note" className="rounded-card bg-cardio-soft p-5 text-cardio">
        <p className="font-display text-xl font-bold">
          Medical emergency? Call 999
        </p>
        <p className="mt-1">
          Do not wait for a support reply. Go to the nearest hospital right
          away.
        </p>
      </div>

      <iframe
        title="CareSync office location on the map"
        loading="lazy"
        src="https://maps.google.com/maps?q=Dhaka&output=embed"
        className="h-64 w-full rounded-card border border-line"
      />
    </div>
  );
}
