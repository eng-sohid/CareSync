import { Suspense } from "react";
import Link from "next/link";
import BookingForm from "@/components/booking/BookingForm";

type Props = { searchParams: Promise<{ doctor?: string }> };

async function Content({ searchParams }: Props) {
  const { doctor } = await searchParams;
  if (!doctor)
    return (
      <div className="card p-8">
        <h1 className="text-2xl font-semibold">Choose a doctor first</h1>
        <p className="mt-2 text-muted">
          Pick a specialist to see their open times.
        </p>
        <Link href="/doctors" className="btn btn-primary mt-5">
          Find a specialist
        </Link>
      </div>
    );
  return <BookingForm doctorId={doctor} />;
}

export default function Page({ searchParams }: Props) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <Suspense
        fallback={<div className="h-64 animate-pulse rounded-card bg-line" />}
      >
        <Content searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
