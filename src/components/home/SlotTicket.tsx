import Link from "next/link";
import { MapPin, Video } from "lucide-react";
import DepartmentBadge from "@/components/shared/DepartmentBadge";
import { departmentStyle } from "@/lib/departments";

export type NextSlot = {
  slotId: string;
  doctorId: string;
  doctorName: string;
  department: string;
  location: string;
  rating: number;
  when: string;
  time: string;
  fee: number;
  mode: string;
};

export default function SlotTicket({
  slot,
  className = "",
}: {
  slot: NextSlot;
  className?: string;
}) {
  const s = departmentStyle(slot.department);
  const online = slot.mode === "online";
  return (
    <article
      className={`relative overflow-hidden rounded-ticket border border-line bg-surface shadow-sm ${className}`}
    >
      <span className={`absolute inset-y-0 left-0 w-2 ${s.dot}`} aria-hidden />
      <div className="p-6 pl-8">
        <div className="flex items-center justify-between gap-3">
          <DepartmentBadge name={slot.department} />
          <span className="flex items-center gap-1.5 text-sm text-muted">
            {online ? <Video size={16} /> : <MapPin size={16} />}
            {online ? "Online" : "In person"}
          </span>
        </div>
        <h3 className="mt-4 text-2xl font-semibold">{slot.doctorName}</h3>
        <p className="text-muted">
          {slot.location} · {slot.rating ? `★ ${slot.rating}` : "New"}
        </p>
        <div className="my-5 border-t border-dashed border-line" />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-xl font-bold">{slot.when}</p>
            <p className="text-muted">{slot.time}</p>
          </div>
          <div className="flex items-center gap-4">
            <p className="font-display text-xl font-bold">৳{slot.fee}</p>
            <Link
              href={`/booking?doctor=${slot.doctorId}`}
              className="btn btn-primary"
            >
              Book this slot
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
