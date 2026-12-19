import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { departmentStyle } from "@/lib/departments";

export default function DepartmentCard({
  name,
  about,
  doctors,
}: {
  name: string;
  about: string;
  doctors: number;
}) {
  const s = departmentStyle(name);
  return (
    <Link
      href={`/doctors?department=${encodeURIComponent(name)}`}
      className={`flex h-full flex-col rounded-card p-6 transition-shadow hover:shadow-md ${s.chip}`}
    >
      <h2 className="font-display text-2xl font-bold">{name}</h2>
      <p className="mt-2 text-ink">{about}</p>
      <div className="mt-auto flex items-center justify-between pt-6 font-semibold">
        <span>
          {doctors === 0
            ? "No doctors listed yet"
            : `${doctors} verified ${doctors === 1 ? "doctor" : "doctors"}`}
        </span>
        <ChevronRight size={20} aria-hidden />
      </div>
    </Link>
  );
}
