import { departments } from "@/lib/departments";
import DepartmentCard from "./DepartmentCard";

export default async function DepartmentGrid() {
  let counts: Record<string, number> = {};
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/departments`,
      {
        cache: "no-store",
      },
    );
    if (res.ok) {
      const rows: { department: string; doctors: number }[] = await res.json();
      counts = Object.fromEntries(rows.map((r) => [r.department, r.doctors]));
    }
  } catch {}

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {departments.map((d) => (
        <DepartmentCard
          key={d.name}
          name={d.name}
          about={d.about}
          doctors={counts[d.name] ?? 0}
        />
      ))}
    </div>
  );
}
