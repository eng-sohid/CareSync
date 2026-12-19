import Link from "next/link";
import { departments } from "@/lib/departments";
import SectionHeading from "@/components/shared/SectionHeading";

export default function Departments() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <SectionHeading
        title="Browse by department"
        description="Pick a specialty to see verified doctors and open slots."
      />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {departments.map((d) => (
          <Link
            key={d.name}
            href={`/doctors?department=${encodeURIComponent(d.name)}`}
            className={`rounded-card p-6 font-display text-lg font-semibold transition-shadow hover:shadow-md ${d.chip}`}
          >
            {d.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
