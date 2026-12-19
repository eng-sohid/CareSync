const zone = "Asia/Dhaka";

export const t12 = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

export function dayLabel(date: string) {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: zone });
  const tomorrow = new Date(Date.now() + 86400000).toLocaleDateString("en-CA", {
    timeZone: zone,
  });
  if (date === today) return "Today";
  if (date === tomorrow) return "Tomorrow";
  return new Date(`${date}T00:00:00+06:00`).toLocaleDateString("en-GB", {
    timeZone: zone,
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export const initials = (name: string) =>
  name
    .replace(/^Dr\.?\s*/i, "")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
