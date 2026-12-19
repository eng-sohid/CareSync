import Link from "next/link";
import SlotTicket, { type NextSlot } from "./SlotTicket";

const offsets = ["", "lg:ml-8", "lg:ml-16"];

export default async function NextSlots() {
  let slots: NextSlot[] = [];
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/next-slots`,
      {
        cache: "no-store",
      },
    );
    if (res.ok) slots = await res.json();
  } catch {}

  if (!slots.length)
    return (
      <div className="rounded-ticket border border-dashed border-line bg-surface p-8">
        <h3 className="text-xl font-semibold">No open slots right now</h3>
        <p className="mt-2 text-muted">
          Doctors add new times every day. Browse specialists to see who is free
          soon.
        </p>
        <Link href="/doctors" className="btn btn-primary mt-5">
          Browse specialists
        </Link>
      </div>
    );

  return (
    <div className="space-y-4">
      {slots.map((s, i) => (
        <SlotTicket key={s.slotId} slot={s} className={offsets[i]} />
      ))}
    </div>
  );
}
