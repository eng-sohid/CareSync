"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/axios";
import { resetWishlist } from "@/lib/wishlist";
import { initials } from "@/lib/format";
import { departmentStyle } from "@/lib/departments";
import DepartmentBadge from "@/components/shared/DepartmentBadge";
import type { Doctor } from "@/components/doctors/DoctorCard";

export default function SavedSpecialists() {
  const [items, setItems] = useState<Doctor[] | null>(null);

  useEffect(() => {
    api
      .get("/api/wishlist")
      .then((r) => setItems(r.data))
      .catch(() => {
        setItems([]);
        toast.error("Could not load saved specialists");
      });
  }, []);

  async function remove(id: string) {
    try {
      await api.delete(`/api/wishlist/${id}`);
      resetWishlist();
      setItems((list) => (list ?? []).filter((d) => d._id !== id));
      toast.success("Removed from saved");
    } catch {
      toast.error("Could not remove this specialist");
    }
  }

  if (items === null)
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className="h-44 animate-pulse rounded-card bg-line" />
        ))}
      </div>
    );

  if (!items.length)
    return (
      <div className="card p-8">
        <h2 className="text-xl font-semibold">No saved specialists</h2>
        <p className="mt-2 text-muted">
          Tap the heart on a doctor to keep them here for quick booking.
        </p>
        <Link href="/doctors" className="btn btn-primary mt-5">
          Browse specialists
        </Link>
      </div>
    );

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((d) => (
        <article key={d._id} className="card flex flex-col p-5">
          <div className="flex items-center gap-4">
            <span
              className={`grid h-14 w-14 place-items-center rounded-field font-display text-xl font-bold ${departmentStyle(d.department).chip}`}
            >
              {initials(d.name)}
            </span>
            <div className="min-w-0">
              <h3 className="truncate text-lg font-semibold">{d.name}</h3>
              <p className="text-sm text-muted">{d.location}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <DepartmentBadge name={d.department} />
            <span className="flex items-center gap-1 font-medium">
              <Star size={16} className="fill-peds text-peds" />
              {d.rating ? d.rating : "New"}
            </span>
          </div>
          <div className="mt-4 flex items-center gap-3 border-t border-line pt-4">
            <span className="font-display text-xl font-bold">৳{d.fee}</span>
            <Link
              href={`/booking?doctor=${d._id}`}
              className="btn btn-primary ml-auto"
            >
              Book
            </Link>
            <button onClick={() => remove(d._id)} className="btn btn-outline">
              Remove
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
