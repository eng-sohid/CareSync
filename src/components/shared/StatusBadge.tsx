const styles: Record<string, string> = {
  pending: "bg-peds-soft text-peds",
  confirmed: "bg-ortho-soft text-ortho",
  "in-progress": "bg-neuro-soft text-neuro",
  completed: "bg-general-soft text-general",
  cancelled: "bg-line text-muted",
};
const labels: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  "in-progress": "In progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-sm font-medium ${styles[status] ?? styles.cancelled}`}
    >
      {labels[status] ?? status}
    </span>
  );
}
