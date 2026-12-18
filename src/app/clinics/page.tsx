import Link from "next/link";

const clinics = [
  {
    name: "Green Life Care",
    city: "Dhaka",
    focus: "Cardiology and General Medicine",
  },
  {
    name: "Port City Clinic",
    city: "Chattogram",
    focus: "Pediatrics and Dermatology",
  },
  {
    name: "Surma Diagnostics",
    city: "Sylhet",
    focus: "Neurology and Diagnostics",
  },
  { name: "Padma Specialist Center", city: "Rajshahi", focus: "Orthopedics" },
  { name: "Rupsha Health Point", city: "Khulna", focus: "General Medicine" },
];

export default function Page() {
  return (
    <section className="mx-auto max-w-7xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Partner Clinics</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {clinics.map((c) => (
          <div
            key={c.name}
            className="flex h-full flex-col rounded-xl border p-5"
          >
            <h2 className="font-semibold">{c.name}</h2>
            <p className="text-teal-600">{c.city}</p>
            <p className="my-2 text-sm">{c.focus}</p>
            <Link
              href={`/doctors?location=${c.city}`}
              className="mt-auto rounded-lg bg-teal-600 p-2 text-center text-white"
            >
              View specialists
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
