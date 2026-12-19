import { Suspense } from "react";
import DoctorGrid, { type Params } from "@/components/doctors/DoctorGrid";

function Skeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
      <div className="h-96 animate-pulse rounded-card bg-line" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-56 animate-pulse rounded-card bg-line" />
        ))}
      </div>
    </div>
  );
}

export default function Page({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="text-4xl font-bold">Find a specialist</h1>
      <p className="mt-2 max-w-prose text-muted">
        Every doctor here is verified. Filter by department, city and fee, then
        book an open slot.
      </p>
      <div className="mt-8">
        <Suspense fallback={<Skeleton />}>
          <DoctorGrid searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}
