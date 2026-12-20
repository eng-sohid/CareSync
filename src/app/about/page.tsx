import Link from "next/link";
import { Banknote, CalendarCheck, Lock, ShieldCheck } from "lucide-react";
import DepartmentBadge from "@/components/shared/DepartmentBadge";
import SectionHeading from "@/components/shared/SectionHeading";
import { clinics } from "@/lib/clinics";
import { departmentStyle } from "@/lib/departments";
import { initials } from "@/lib/format";

const standards = [
  {
    Icon: ShieldCheck,
    tone: "bg-general-soft text-general",
    title: "Verified doctors only",
    text: "An admin reviews every doctor before their profile goes live.",
  },
  {
    Icon: Banknote,
    tone: "bg-peds-soft text-peds",
    title: "Clear fees",
    text: "You see the consultation fee before you book, with no extra charges.",
  },
  {
    Icon: CalendarCheck,
    tone: "bg-ortho-soft text-ortho",
    title: "Guaranteed times",
    text: "A paid slot belongs to you. Two patients can never hold the same time.",
  },
  {
    Icon: Lock,
    tone: "bg-neuro-soft text-neuro",
    title: "Private records",
    text: "Only you and your doctor can see your prescriptions and notes.",
  },
];

const advisors = [
  {
    name: "Dr. Anwar Hossain",
    role: "Senior consultant, Cardiology",
    department: "Cardiology",
  },
  {
    name: "Dr. Shirin Sultana",
    role: "Consultant pediatrician",
    department: "Pediatrics",
  },
  {
    name: "Dr. Kamrul Islam",
    role: "General physician",
    department: "General Medicine",
  },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <header className="max-w-3xl">
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
          Care that is easy to reach and easy to trust
        </h1>
        <p className="mt-4 text-lg text-muted">
          CareSync connects patients in Bangladesh with verified specialists,
          clinics and diagnostic centers, so finding the right doctor takes
          minutes, not days.
        </p>
      </header>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <section className="rounded-card bg-brand-soft p-8">
          <h2 className="text-2xl font-bold">Our vision</h2>
          <p className="mt-3">
            Every family can reach a trusted specialist, wherever they live and
            whatever their schedule.
          </p>
        </section>
        <section className="rounded-card bg-ortho-soft p-8">
          <h2 className="text-2xl font-bold">Our mission</h2>
          <p className="mt-3">
            Make booking simple, fees transparent and consultations dependable,
            for patients and for the doctors who treat them.
          </p>
        </section>
      </div>

      <section className="mt-16">
        <SectionHeading
          title="Our clinical standards"
          description="The promises every booking on CareSync is built on."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {standards.map(({ Icon, tone, title, text }) => (
            <div key={title} className="card p-6">
              <span
                className={`grid h-12 w-12 place-items-center rounded-field ${tone}`}
              >
                <Icon size={22} />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading
          title="Healthcare advisory team"
          description="Senior clinicians who guide how we review doctors and set standards."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {advisors.map((a) => (
            <div key={a.name} className="card flex items-center gap-4 p-5">
              <span
                className={`grid h-16 w-16 shrink-0 place-items-center rounded-card font-display text-2xl font-bold ${departmentStyle(a.department).chip}`}
              >
                {initials(a.name)}
              </span>
              <div className="min-w-0">
                <h3 className="font-semibold">{a.name}</h3>
                <p className="mb-2 text-sm text-muted">{a.role}</p>
                <DepartmentBadge name={a.department} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading
          title="Partner medical centers"
          description="Visit a specialist in person at one of our partners."
          href="/clinics"
          linkLabel="See all clinics"
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clinics.map((c) => (
            <li key={c.name} className="card p-5">
              <p className="font-semibold">{c.name}</p>
              <p className="text-muted">{c.city}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="card mt-16 flex flex-wrap items-center justify-between gap-4 p-8">
        <div>
          <h2 className="text-2xl font-bold">Ready to see a specialist?</h2>
          <p className="text-muted">
            Pick a doctor and book a time that suits you.
          </p>
        </div>
        <Link href="/doctors" className="btn btn-primary">
          Find a specialist
        </Link>
      </section>
    </div>
  );
}
