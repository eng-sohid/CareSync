import Link from "next/link";
import { HeartPulse } from "lucide-react";

export default function Logo({
  onClick,
  light,
}: {
  onClick?: () => void;
  light?: boolean;
}) {
  return (
    <Link href="/" onClick={onClick} className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-field bg-brand text-on-brand">
        <HeartPulse size={20} />
      </span>
      <span
        className={`font-display text-xl font-bold ${light ? "text-white" : "text-ink"}`}
      >
        CareSync
      </span>
    </Link>
  );
}
