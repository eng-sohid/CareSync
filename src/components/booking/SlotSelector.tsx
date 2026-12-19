"use client";
import { MapPin, Video } from "lucide-react";
import { dayLabel, t12 } from "@/lib/format";

export type Slot = {
  _id: string;
  date: string;
  startTime: string;
  endTime: string;
  fee: number;
  mode: string;
  booked?: boolean;
};

export default function SlotSelector({
  slots,
  selectedId,
  onSelect,
}: {
  slots: Slot[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const days = new Map<string, Slot[]>();
  slots.forEach((s) => days.set(s.date, [...(days.get(s.date) ?? []), s]));

  return (
    <div className="space-y-6">
      {[...days.entries()].map(([date, list]) => (
        <div key={date}>
          <h3 className="mb-2 text-lg font-semibold">{dayLabel(date)}</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {list.map((s) => {
              const selected = selectedId === s._id;
              return (
                <button
                  key={s._id}
                  type="button"
                  disabled={s.booked}
                  aria-pressed={selected}
                  onClick={() => onSelect(s._id)}
                  className={`rounded-card border p-3 text-left transition-colors ${
                    selected
                      ? "border-brand bg-brand-soft ring-2 ring-brand"
                      : "border-line bg-surface hover:border-brand"
                  } ${s.booked ? "cursor-not-allowed opacity-50" : ""}`}
                >
                  <span className="block font-display text-lg font-bold">
                    {t12(s.startTime)}
                  </span>
                  <span className="mt-1 flex items-center gap-1 text-sm text-muted">
                    {s.mode === "online" ? (
                      <Video size={14} />
                    ) : (
                      <MapPin size={14} />
                    )}
                    {s.mode === "online" ? "Online" : "In person"}
                  </span>
                  <span className="text-sm font-medium">
                    {s.booked ? "Booked" : `৳${s.fee}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
