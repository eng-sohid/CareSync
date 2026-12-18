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
import { api } from "@/lib/axios";

type Stats = {
  summary: { totalAppointments: number; revenue: number; avgRating: number };
  monthly: { month: string; appointments: number; revenue: number }[];
};

export default function EarningsChart() {
  const [stats, setStats] = useState<Stats | null>(null);
  useEffect(() => {
    api
      .get("/api/analytics/operator")
      .then((r) => setStats(r.data))
      .catch(() => {});
  }, []);
  if (!stats) return <p>Loading...</p>;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <p className="rounded-xl border p-5">
          Appointments: {stats.summary.totalAppointments}
        </p>
        <p className="rounded-xl border p-5">
          Revenue: ৳{stats.summary.revenue}
        </p>
        <p className="rounded-xl border p-5">
          Avg rating: {stats.summary.avgRating || "No ratings yet"}
        </p>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={stats.monthly}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#0d9488" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
