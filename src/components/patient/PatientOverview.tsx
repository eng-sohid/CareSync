"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarCheck, CircleCheck, Clock, Wallet } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/axios";
import { dayLabel, t12 } from "@/lib/format";
import StatCard from "@/components/dashboard/StatCard";
import StatusBadge from "@/components/shared/StatusBadge";

type Item = {
  _id: string;
  doctorName: string;
  date: string;
  startTime: string;
  fee: number;
  status: string;
  paymentStatus: string;
};

export default function PatientOverview() {
  const [items, setItems] = useState<Item[] | null>(null);

  useEffect(() => {
    api
      .get("/api/appointments/mine")
      .then((r) => setItems(r.data))
      .catch(() => {
        setItems([]);
        toast.error("Could not load your appointments");
      });
  }, []);

  if (items === null)
    return <div className="h-64 animate-pulse rounded-card bg-line" />;

  const active = items.filter((a) =>
    ["pending", "confirmed", "in-progress"].includes(a.status),
  );
  const next = [...active].sort((a, b) =>
    `${a.date} ${a.startTime}`.localeCompare(`${b.date} ${b.startTime}`),
  )[0];
  const completed = items.filter((a) => a.status === "completed").length;
  const due = items.filter((a) => a.status === "pending").length;
  const spent = items
    .filter((a) => a.paymentStatus === "paid" && a.status !== "cancelled")
    .reduce((sum, a) => sum + a.fee, 0);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active visits"
          value={active.length}
          icon={CalendarCheck}
          tone="bg-ortho-soft text-ortho"
        />
        <StatCard
          label="Payment due"
          value={due}
          icon={Clock}
          tone="bg-peds-soft text-peds"
        />
        <StatCard
          label="Completed"
          value={completed}
          icon={CircleCheck}
          tone="bg-general-soft text-general"
        />
        <StatCard
          label="Total paid"
          value={`৳${spent}`}
          icon={Wallet}
          tone="bg-derm-soft text-derm"
        />
      </div>

      <section className="card p-6">
        <h2 className="text-xl font-semibold">Your next visit</h2>
        {next ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-lg font-semibold">{next.doctorName}</p>
              <p className="text-muted">
                {dayLabel(next.date)}, {t12(next.startTime)} · ৳{next.fee}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={next.status} />
              <Link
                href="/dashboard/patient?tab=appointments"
                className="btn btn-primary"
              >
                {next.status === "pending" ? "Pay to confirm" : "View details"}
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-2">
            <p className="text-muted">
              You have no upcoming visits. Find a specialist and pick a time.
            </p>
            <Link href="/doctors" className="btn btn-primary mt-4">
              Find a specialist
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
