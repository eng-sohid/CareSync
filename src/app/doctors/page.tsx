import { Suspense } from "react";
import DoctorGrid, { type Params } from "@/components/doctors/DoctorGrid";

export default function Page({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  return (
    <section className="mx-auto max-w-7xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Find Specialists</h1>
      <Suspense fallback={<p>Loading doctors...</p>}>
        <DoctorGrid searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
