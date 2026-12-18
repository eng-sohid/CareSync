import Link from "next/link";
import WishlistButton from "@/components/doctors/WishlistButton";

type Doctor = {
  _id: string;
  name: string;
  department: string;
  location: string;
  fee: number;
  rating: number;
};

async function getDoctors(): Promise<Doctor[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/doctors/featured`,
      { cache: "no-store" },
    );
    return res.ok ? res.json() : [];
  } catch {
    return [];
  }
}

export default async function FeaturedDoctors() {
  const doctors = await getDoctors();
  return (
    <section className="mx-auto max-w-7xl p-6">
      <h2 className="mb-6 text-2xl font-bold">Featured Specialists</h2>
      {doctors.length === 0 && <p>No doctors available right now.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {doctors.map((d) => (
          <div
            key={d._id}
            className="flex h-full flex-col rounded-xl border p-5"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold">{d.name}</h3>
              <WishlistButton doctorId={d._id} />
            </div>
            <p className="text-teal-600">{d.department}</p>
            <p className="text-sm">
              {d.location} · ★ {d.rating}
            </p>
            <p className="my-3 font-medium">৳{d.fee}</p>
            <Link
              href={`/booking?doctor=${d._id}`}
              className="mt-auto rounded-lg bg-teal-600 p-2 text-center text-white"
            >
              Book Now
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
