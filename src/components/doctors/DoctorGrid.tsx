import Link from "next/link";
import DoctorCard, { type Doctor } from "./DoctorCard";
import DoctorFilters, { type Params } from "./DoctorFilters";

export type { Params };

type Result = {
  doctors: Doctor[];
  page: number;
  totalPages: number;
  total?: number;
};

export default async function DoctorGrid({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  const params = await searchParams;
  const query = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => v && query.set(k, v));

  let data: Result | null = null;
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/doctors?${query}`,
      { cache: "no-store" },
    );
    if (res.ok) data = await res.json();
  } catch {}

  const pageLink = (n: number) => {
    const q = new URLSearchParams(query);
    q.set("page", String(n));
    return `/doctors?${q}`;
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
      <DoctorFilters params={params} />

      <div>
        {!data ? (
          <div className="card p-8">
            <h2 className="text-xl font-semibold">
              We could not load specialists
            </h2>
            <p className="mt-2 text-muted">
              Check your connection and try again in a moment.
            </p>
            <Link href="/doctors" className="btn btn-primary mt-5">
              Try again
            </Link>
          </div>
        ) : data.doctors.length === 0 ? (
          <div className="card p-8">
            <h2 className="text-xl font-semibold">
              No specialists match these filters
            </h2>
            <p className="mt-2 text-muted">
              Try a different department or city, or widen the fee range.
            </p>
            <Link href="/doctors" className="btn btn-primary mt-5">
              Clear all filters
            </Link>
          </div>
        ) : (
          <>
            <p aria-live="polite" className="mb-4 text-muted">
              {data.total ?? data.doctors.length}{" "}
              {(data.total ?? data.doctors.length) === 1
                ? "specialist"
                : "specialists"}{" "}
              found
            </p>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {data.doctors.map((d) => (
                <DoctorCard key={d._id} d={d} />
              ))}
            </div>

            {data.totalPages > 1 && (
              <nav
                aria-label="Pagination"
                className="mt-8 flex items-center justify-center gap-4"
              >
                {data.page > 1 ? (
                  <Link
                    href={pageLink(data.page - 1)}
                    className="btn btn-outline"
                  >
                    Previous
                  </Link>
                ) : (
                  <span className="btn btn-outline pointer-events-none opacity-50">
                    Previous
                  </span>
                )}
                <span className="text-muted">
                  Page {data.page} of {data.totalPages}
                </span>
                {data.page < data.totalPages ? (
                  <Link
                    href={pageLink(data.page + 1)}
                    className="btn btn-outline"
                  >
                    Next
                  </Link>
                ) : (
                  <span className="btn btn-outline pointer-events-none opacity-50">
                    Next
                  </span>
                )}
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
}
