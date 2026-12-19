import DoctorCard, { type Doctor } from "@/components/doctors/DoctorCard";
import SectionHeading from "@/components/shared/SectionHeading";

async function getDoctors(): Promise<Doctor[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/doctors/featured`,
      {
        cache: "no-store",
      },
    );
    return res.ok ? res.json() : [];
  } catch {
    return [];
  }
}

export default async function FeaturedDoctors() {
  const doctors = await getDoctors();
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <SectionHeading
        title="Top-rated specialists"
        description="Verified doctors with the best patient ratings."
        href="/doctors"
        linkLabel="See all specialists"
      />
      {doctors.length === 0 ? (
        <p className="card p-6 text-muted">
          No verified doctors are listed yet. Please check back soon.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((d) => (
            <DoctorCard key={d._id} d={d} />
          ))}
        </div>
      )}
    </section>
  );
}
