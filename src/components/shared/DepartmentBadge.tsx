import { departmentStyle } from "@/lib/departments";

export default function DepartmentBadge({ name }: { name: string }) {
  const s = departmentStyle(name);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-medium ${s.chip}`}
    >
      <span className={`h-2 w-2 rounded-full ${s.dot}`} />
      {name}
    </span>
  );
}
