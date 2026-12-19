import { Suspense } from "react";
import Link from "next/link";
import DepartmentGrid from "@/components/departments/DepartmentGrid";

export default function Page() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="text-4xl font-bold">Clinics and departments</h1>
      <p className="mt-2 max-w-prose text-muted">
        Not sure which doctor you need? Pick the department that matches your
        problem, or ask the AI assistant to suggest one.
      </p>

      <div className="mt-8">
        <Suspense
          fallback={
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="h-44 animate-pulse rounded-card bg-line"
                />
              ))}
            </div>
          }
        >
          <DepartmentGrid />
        </Suspense>
      </div>

      <div className="card mt-10 flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <h2 className="text-xl font-semibold">Prefer to visit in person?</h2>
          <p className="text-muted">
            Our partner clinics are in Dhaka, Chattogram, Sylhet, Rajshahi and
            Khulna.
          </p>
        </div>
        <Link href="/clinics" className="btn btn-primary">
          See partner clinics
        </Link>
      </div>
    </section>
  );
}
