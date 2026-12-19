import Link from "next/link";
import { Star } from "lucide-react";
import DepartmentBadge from "@/components/shared/DepartmentBadge";
import WishlistButton from "@/components/doctors/WishlistButton";
import { departmentStyle } from "@/lib/departments";

export type Doctor = {
  _id: string;
  name: string;
  department: string;
  location: string;
  fee: number;
  rating: number;
};

const initials = (name: string) =>
  name
    .replace(/^Dr\.?\s*/i, "")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

export default function DoctorCard({ d }: { d: Doctor }) {
  const s = departmentStyle(d.department);
  return (
    <article className="card flex h-full flex-col p-5">
      <div className="flex items-start gap-4">
        <span
          className={`grid h-14 w-14 shrink-0 place-items-center rounded-field font-display text-xl font-bold ${s.chip}`}
        >
          {initials(d.name)}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-lg font-semibold">{d.name}</h3>
          <p className="text-sm text-muted">{d.location}</p>
        </div>
        <WishlistButton doctorId={d._id} />
      </div>
      <div className="mt-4 flex items-center justify-between">
        <DepartmentBadge name={d.department} />
        <span className="flex items-center gap-1 text-sm font-medium">
          <Star size={16} className="fill-peds text-peds" />
          {d.rating ? d.rating : "New"}
        </span>
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
        <p>
          <span className="font-display text-xl font-bold">৳{d.fee}</span>{" "}
          <span className="text-sm text-muted">per visit</span>
        </p>
        <Link href={`/booking?doctor=${d._id}`} className="btn btn-primary">
          Book
        </Link>
      </div>
    </article>
  );
}
