import { Suspense } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { departments } from "@/lib/departments";
import NextSlots from "./NextSlots";

function TicketsSkeleton() {
  return (
    <div className="space-y-4">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-52 animate-pulse rounded-ticket bg-line" />
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 lg:grid-cols-2 lg:py-20">
      <div>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          Book a verified specialist at a time that suits you
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted">
          Compare fees, pick an open slot and pay securely. Consult online or
          visit the clinic.
        </p>

        <form action="/doctors" className="mt-8 flex max-w-xl gap-2">
          <label htmlFor="hero-search" className="sr-only">
            Specialty, doctor or city
          </label>
          <div className="relative flex-1">
            <Search
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              id="hero-search"
              name="search"
              placeholder="Specialty, doctor or city"
              className="field pl-10"
            />
          </div>
          <button className="btn btn-primary">Search</button>
        </form>

        <div className="mt-5 flex flex-wrap gap-2">
          {departments.map((d) => (
            <Link
              key={d.name}
              href={`/doctors?department=${encodeURIComponent(d.name)}`}
              className={`rounded-full px-3 py-1.5 text-sm font-medium ${d.chip}`}
            >
              {d.name}
            </Link>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 font-semibold text-muted">Next open slots</p>
        <Suspense fallback={<TicketsSkeleton />}>
          <NextSlots />
        </Suspense>
      </div>
    </section>
  );
}
