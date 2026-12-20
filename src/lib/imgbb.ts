export async function uploadImage(file: File) {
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
