"use client";
import { useEffect, useState } from "react";
import { Camera } from "lucide-react";

export default function AvatarUpload({
  name,
  image,
}: {
  name: string;
  image?: string | null;
}) {
  const [preview, setPreview] = useState<string | null>(null);
  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );
  const src = preview ?? image;

  return (
    <div className="flex items-center gap-5">
      {src ? (
        <img src={src} alt="" className="h-24 w-24 rounded-full object-cover" />
      ) : (
        <span className="grid h-24 w-24 place-items-center rounded-full bg-brand font-display text-3xl font-bold text-on-brand">
          {name.charAt(0)}
        </span>
      )}
      <div>
        <input
          id="avatar"
          name="avatar"
          type="file"
          accept="image/*"
          className="peer sr-only"
          onChange={(e) => {
            const f = e.target.files?.[0];
            setPreview(f ? URL.createObjectURL(f) : null);
          }}
        />
        <label
          htmlFor="avatar"
          className="btn btn-outline cursor-pointer peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand"
        >
          <Camera size={16} /> Change photo
        </label>
        <p className="mt-2 text-sm text-muted">JPG or PNG, up to 2 MB.</p>
      </div>
    </div>
  );
}
