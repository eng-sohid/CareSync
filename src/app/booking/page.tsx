import { Suspense } from "react";
import SlotSelector from "@/components/booking/SlotSelector";

type Props = { searchParams: Promise<{ doctor?: string }> };

async function Slots({ searchParams }: Props) {
  const { doctor } = await searchParams;
  return doctor ? (
    <SlotSelector doctorId={doctor} />
  ) : (
    <p>Select a doctor first.</p>
  );
}

export default function Page({ searchParams }: Props) {
  return (
    <section className="mx-auto max-w-3xl p-6">
      <h1 className="mb-6 text-2xl font-bold">Available Slots</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <Slots searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
