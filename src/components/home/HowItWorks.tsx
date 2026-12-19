import { CalendarClock, CreditCard, Search, Video } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";

const steps = [
  {
    title: "Find a doctor",
    text: "Search by specialty, city or fee and compare verified profiles.",
    Icon: Search,
    tone: "bg-brand-soft text-brand",
  },
  {
    title: "Pick a slot",
    text: "Choose an open time that suits you. Booked times never show up.",
    Icon: CalendarClock,
    tone: "bg-ortho-soft text-ortho",
  },
  {
    title: "Pay instantly",
    text: "Pay by card on a secure page and your visit is confirmed.",
    Icon: CreditCard,
    tone: "bg-derm-soft text-derm",
  },
  {
    title: "Get your consultation",
    text: "Join online or visit the clinic, then find your prescription here.",
    Icon: Video,
    tone: "bg-general-soft text-general",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 py-12"
    >
      <SectionHeading
        title="How CareSync works"
        description="From search to prescription in four steps."
      />
      <ol className="grid gap-4 md:grid-cols-4">
        {steps.map(({ title, text, Icon, tone }, i) => (
          <li key={title} className="card p-6">
            <div className="flex items-center justify-between">
              <span
                className={`grid h-12 w-12 place-items-center rounded-field ${tone}`}
              >
                <Icon size={22} />
              </span>
              <span className="text-sm font-medium text-muted">
                Step {i + 1}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-semibold">{title}</h3>
            <p className="mt-1 text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
