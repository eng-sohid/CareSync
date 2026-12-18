"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { api } from "@/lib/axios";
import { resetWishlist } from "@/lib/wishlist";

type Doctor = {
  _id: string;
  name: string;
  department: string;
  location: string;
  fee: number;
  rating: number;
};

export default function SavedSpecialists() {
  const [items, setItems] = useState<Doctor[]>([]);

  useEffect(() => {
    api
      .get("/api/wishlist")
      .then((r) => setItems(r.data))
      .catch(() => toast.error("Could not load saved specialists"));
  }, []);

  async function remove(id: string) {
    try {
      await api.delete(`/api/wishlist/${id}`);
      resetWishlist();
      setItems((list) => list.filter((d) => d._id !== id));
      toast.success("Removed from saved");
    } catch {
      toast.error("Could not remove");
    }
  }

  if (!items.length) return <p>You have not saved any specialists yet.</p>;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((d) => (
        <div key={d._id} className="flex h-full flex-col rounded-xl border p-5">
          <h3 className="font-semibold">{d.name}</h3>
          <p className="text-teal-600">{d.department}</p>
          <p className="text-sm">
            {d.location} · ★ {d.rating} · ৳{d.fee}
          </p>
          <div className="mt-4 flex items-center gap-3">
            <Link
              href={`/booking?doctor=${d._id}`}
              className="flex-1 rounded-lg bg-teal-600 p-2 text-center text-white"
            >
              Book Now
            </Link>
            <button onClick={() => remove(d._id)} className="text-red-600">
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
