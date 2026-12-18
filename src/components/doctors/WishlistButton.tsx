"use client";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/authClient";
import { api } from "@/lib/axios";
import { getWishlistIds } from "@/lib/wishlist";

export default function WishlistButton({ doctorId }: { doctorId: string }) {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const isPatient = user?.role === "patient";
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user && isPatient)
      getWishlistIds(user.id).then((ids) => setSaved(ids.has(doctorId)));
  }, [user, isPatient, doctorId]);

  async function toggle() {
    if (!user || !isPatient)
      return void toast.info("Login as a patient to save specialists");
    try {
      if (saved) await api.delete(`/api/wishlist/${doctorId}`);
      else await api.put(`/api/wishlist/${doctorId}`);
      const ids = await getWishlistIds(user.id);
      if (saved) ids.delete(doctorId);
      else ids.add(doctorId);
      setSaved(!saved);
      toast.success(saved ? "Removed from saved" : "Saved for later");
    } catch {
      toast.error("Could not update your saved list");
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label={saved ? "Remove from saved" : "Save specialist"}
    >
      <Heart className={saved ? "fill-red-500 text-red-500" : ""} />
    </button>
  );
}
