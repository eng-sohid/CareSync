import { CalendarCheck, CreditCard, FileText } from "lucide-react";
import Logo from "@/components/shared/Logo";

const points = [
  {
    Icon: CalendarCheck,
    tone: "bg-ortho-soft text-ortho",
    title: "See real open slots",
    text: "Booked times disappear, so the time you pick is yours.",
  },
  {
    Icon: CreditCard,
    tone: "bg-derm-soft text-derm",
    title: "Pay on a secure page",
    text: "Your visit is confirmed as soon as the payment goes through.",
  },
  {
    Icon: FileText,
    tone: "bg-general-soft text-general",
    title: "Keep your prescriptions",
    text: "Find every prescription and receipt in your account.",
  },
];

export default function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid min-h-[calc(100vh-4.5rem)] lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-[#0c1c2c] p-12 text-white lg:flex">
        <Logo light />
        <div>
          <h2 className="font-display text-4xl font-bold leading-tight">
            Care that fits your schedule
          </h2>
          <ul className="mt-8 space-y-5">
            {points.map(({ Icon, tone, title, text }) => (
              <li key={title} className="flex gap-4">
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-field ${tone}`}
                >
                  <Icon size={20} />
                </span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-[#b8c9d6]">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-[#b8c9d6]">
          CareSync does not replace professional medical advice.
        </p>
      </aside>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="mt-2 text-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </section>
  );
}
