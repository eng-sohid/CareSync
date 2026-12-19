import ClinicCard from "@/components/clinics/ClinicCard";
import { clinics } from "@/lib/clinics";

export default function Page() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="text-4xl font-bold">Partner clinics</h1>
      <p className="mt-2 max-w-prose text-muted">
        Visit a specialist in person at a partner clinic near you.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {clinics.map((c) => (
          <ClinicCard key={c.name} {...c} />
        ))}
      </div>
    </section>
  );
}
