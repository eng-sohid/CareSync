import Link from "next/link";
import WishlistButton from "@/components/doctors/WishlistButton";

export type Params = Record<string, string | undefined>;
type Doctor = {
  _id: string;
  name: string;
  department: string;
  location: string;
  fee: number;
  rating: number;
};

export default async function DoctorGrid({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  const params = await searchParams;
  const query = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => v && query.set(k, v));

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/doctors?${query}`,
    { cache: "no-store" },
  );
  if (!res.ok) return <p>Could not load doctors.</p>;
  const {
    doctors,
    page,
    totalPages,
  }: { doctors: Doctor[]; page: number; totalPages: number } = await res.json();

  const pageLink = (n: number) => {
    const q = new URLSearchParams(query);
    q.set("page", String(n));
    return `/doctors?${q}`;
  };
  const input = "rounded-lg border bg-transparent p-2";

  return (
    <>
      <form
        key={query.toString()}
        action="/doctors"
        className="mb-6 flex flex-wrap gap-3"
      >
        <input
          name="search"
          placeholder="Name, specialty, city"
          defaultValue={params.search}
          className={input}
        />
        <select
          name="department"
          defaultValue={params.department ?? ""}
          className={input}
        >
          <option value="">All departments</option>
          {[
            "Cardiology",
            "Neurology",
            "Pediatrics",
            "Dermatology",
            "Orthopedics",
            "General Medicine",
          ].map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
        <select
          name="location"
          defaultValue={params.location ?? ""}
          className={input}
        >
          <option value="">All locations</option>
          {["Dhaka", "Chattogram", "Sylhet", "Rajshahi", "Khulna"].map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
        <input
          name="minFee"
          type="number"
          min="0"
          placeholder="Min fee"
          defaultValue={params.minFee}
          className={input}
        />
        <input
          name="maxFee"
          type="number"
          min="0"
          placeholder="Max fee"
          defaultValue={params.maxFee}
          className={input}
        />
        <select
          name="sort"
          defaultValue={params.sort ?? "rating"}
          className={input}
        >
          <option value="rating">Top rated</option>
          <option value="feeLow">Fee: low to high</option>
          <option value="feeHigh">Fee: high to low</option>
        </select>
        <button className="rounded-lg bg-teal-600 px-5 text-white">
          Apply
        </button>
        <Link href="/doctors" className="p-2">
          Reset
        </Link>
      </form>

      {doctors.length === 0 && <p>No doctors match your filters.</p>}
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

      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          {page > 1 && (
            <Link
              href={pageLink(page - 1)}
              className="rounded border px-4 py-1"
            >
              Previous
            </Link>
          )}
          <span>
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={pageLink(page + 1)}
              className="rounded border px-4 py-1"
            >
              Next
            </Link>
          )}
        </div>
      )}
    </>
  );
}
