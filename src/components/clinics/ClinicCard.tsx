import Link from "next/link";
import { Building2, MapPin } from "lucide-react";
import DepartmentBadge from "@/components/shared/DepartmentBadge";
import { departmentStyle } from "@/lib/departments";

export default function ClinicCard({
  name,
  city,
  departments,
}: {
  name: string;
  city: string;
  departments: string[];
}) {
  const s = departmentStyle(departments[0]);
  return (
    <article className="card flex h-full flex-col p-6">
      <span
        className={`grid h-12 w-12 place-items-center rounded-field ${s.chip}`}
      >
        <Building2 size={22} />
      </span>
      <h2 className="mt-4 text-xl font-semibold">{name}</h2>
      <p className="mt-1 flex items-center gap-1.5 text-muted">
        <MapPin size={16} /> {city}
      </p>
      <div className="mb-6 mt-4 flex flex-wrap gap-2">
        {departments.map((d) => (
          <DepartmentBadge key={d} name={d} />
        ))}
      </div>
      <Link
        href={`/doctors?location=${encodeURIComponent(city)}`}
        className="btn btn-outline mt-auto"
      >
        View specialists in {city}
      </Link>
    </article>
  );
}
