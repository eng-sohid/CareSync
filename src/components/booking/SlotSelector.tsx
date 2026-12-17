"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/axios";

type Slot = {
  _id: string;
  date: string;
  startTime: string;
  endTime: string;
  fee: number;
  mode: string;
};

export default function SlotSelector({ doctorId }: { doctorId: string }) {
  const [slots, setSlots] = useState<Slot[]>([]);

  useEffect(() => {
    api
      .get("/api/slots", { params: { doctorId } })
      .then((r) => setSlots(r.data))
      .catch(() => toast.error("Could not load slots"));
  }, [doctorId]);

  async function book(slotId: string) {
    try {
      const { data } = await api.post("/api/appointments", { slotId });
      toast.success(data.message);
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? "Booking failed");
    }
  }

  if (!slots.length) return <p>No slots available for this doctor.</p>;
  return (
    <ul className="space-y-2">
      {slots.map((s) => (
        <li key={s._id} className="flex justify-between rounded-lg border p-3">
          <span>
            {s.date} · {s.startTime}-{s.endTime} · {s.mode} · ৳{s.fee}
          </span>
          <button
            onClick={() => book(s._id)}
            className="rounded bg-teal-600 px-4 text-white"
          >
            Book
          </button>
        </li>
      ))}
    </ul>
  );
}
