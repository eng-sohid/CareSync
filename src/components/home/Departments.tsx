import Link from "next/link";

const list = [
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Dermatology",
  "Orthopedics",
  "General Medicine",
];

export default function Departments() {
  return (
    <section className="mx-auto max-w-7xl p-6">
      <h2 className="mb-6 text-2xl font-bold">Browse by Department</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {list.map((d) => (
          <Link
            key={d}
            href={`/doctors?department=${encodeURIComponent(d)}`}
            className="rounded-xl border p-6 text-center font-medium hover:border-teal-600"
          >
            {d}
          </Link>
        ))}
      </div>
    </section>
  );
}
