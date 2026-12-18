"use client";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/authClient";

export default function ProfileForm() {
  const { data: session, isPending } = authClient.useSession();
  const [saving, setSaving] = useState(false);
  const user = session?.user;

  if (isPending) return <p>Loading...</p>;
  if (!user) return <p>Please login to edit your profile.</p>;

  async function uploadImage(file: File) {
    if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024)
      throw new Error("Please choose an image under 2 MB");
    const body = new FormData();
    body.append("image", file);
    const res = await fetch(
      `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`,
      { method: "POST", body },
    );
    const json = await res.json();
    if (!res.ok || !json.data?.url)
      throw new Error(json.error?.message ?? "Image upload failed");
    return json.data.url as string;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const file = f.get("avatar") as File;
    setSaving(true);
    try {
      const image =
        file && file.size > 0
          ? await uploadImage(file)
          : (user?.image ?? undefined);
      const { error } = await authClient.updateUser({
        name: String(f.get("name")),
        phone: String(f.get("phone")),
        bio: String(f.get("bio")),
        image,
      });
      if (error) throw new Error(error.message);
      toast.success("Profile updated");
    } catch (err: unknown) {
      toast.error(
        err instanceof Error ? err.message : "Could not update profile",
      );
    } finally {
      setSaving(false);
    }
  }

  const input = "w-full rounded-lg border bg-transparent p-3";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="flex items-center gap-4">
        {user.image ? (
          <img
            src={user.image}
            alt={user.name}
            className="h-20 w-20 rounded-full object-cover"
          />
        ) : (
          <span className="grid h-20 w-20 place-items-center rounded-full bg-teal-600 text-2xl text-white">
            {user.name.charAt(0)}
          </span>
        )}
        <input name="avatar" type="file" accept="image/*" />
      </div>
      <input
        name="name"
        defaultValue={user.name}
        required
        placeholder="Full name"
        className={input}
      />
      <input value={user.email} disabled className={`${input} opacity-60`} />
      <input
        name="phone"
        defaultValue={user.phone ?? ""}
        placeholder="Phone number"
        className={input}
      />
      <textarea
        name="bio"
        defaultValue={user.bio ?? ""}
        rows={4}
        placeholder="Short bio"
        className={input}
      />
      <button
        disabled={saving}
        className="rounded-lg bg-teal-600 px-6 py-3 text-white"
      >
        {saving ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}
