"use client";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Banknote, CalendarCheck, Star } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/axios";
import StatCard from "@/components/dashboard/StatCard";

type Stats = {
  summary: { totalAppointments: number; revenue: number; avgRating: number };
  monthly: { month: string; appointments: number; revenue: number }[];
};

const monthLabel = (m: string) =>
  new Date(`${m}-01T00:00:00`).toLocaleDateString("en-GB", {
    month: "short",
    year: "2-digit",
  });

export default function EarningsChart() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    api
      .get("/api/analytics/operator")
      .then((r) => setStats(r.data))
      .catch(() => {
        setStats({
          summary: { totalAppointments: 0, revenue: 0, avgRating: 0 },
          monthly: [],
        });
        toast.error("Could not load your analytics");
      });
  }, []);

  if (!stats)
    return <div className="h-64 animate-pulse rounded-card bg-line" />;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Paid appointments"
          value={stats.summary.totalAppointments}
          icon={CalendarCheck}
          tone="bg-ortho-soft text-ortho"
        />
        <StatCard
          label="Revenue"
          value={`৳${stats.summary.revenue}`}
          icon={Banknote}
          tone="bg-general-soft text-general"
        />
        <StatCard
          label="Average rating"
          value={stats.summary.avgRating || "-"}
          icon={Star}
          tone="bg-peds-soft text-peds"
          hint={stats.summary.avgRating ? undefined : "No ratings yet"}
        />
      </div>

      <section className="card p-6">
        <h2 className="text-xl font-semibold">Monthly revenue (৳)</h2>
        {stats.monthly.length === 0 ? (
          <p className="mt-3 text-muted">
            Revenue shows up here after your first paid visit.
          </p>
        ) : (
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={stats.monthly.map((m) => ({
                  ...m,
                  label: monthLabel(m.month),
                }))}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--line)"
                  vertical={false}
                />
                <XAxis
                  dataKey="label"
                  tick={{ fill: "var(--muted)" }}
                  stroke="var(--line)"
                />
                <YAxis tick={{ fill: "var(--muted)" }} stroke="var(--line)" />
                <Tooltip
                  cursor={{ fill: "var(--brand-soft)" }}
                  contentStyle={{
                    background: "var(--surface)",
                    border: "1px solid var(--line)",
                    borderRadius: 10,
                    color: "var(--ink)",
                  }}
                />
                <Bar
                  dataKey="revenue"
                  name="Revenue"
                  fill="var(--brand)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>
    </div>
  );
}
