"use client";
import { useEffect, useState } from "react";
import { Banknote, CalendarCheck, ShieldCheck, Users } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/axios";
import { departmentStyle } from "@/lib/departments";
import StatCard from "@/components/dashboard/StatCard";
import DataTable, { type Column } from "@/components/dashboard/DataTable";
import DepartmentBadge from "@/components/shared/DepartmentBadge";

type DoctorRow = {
  _id: string;
  name: string;
  department: string;
  location: string;
  verified: boolean;
  userId?: string;
  licenseNumber?: string;
  licenseUrl?: string;
};
type UserRow = { _id: string; name: string; email: string; role?: string };
type PaymentRow = {
  _id: string;
  tranId: string;
  amount: number;
  status: string;
  createdAt: string;
};
type Overview = {
  users: number;
  active: number;
  revenue: number;
  top: { _id: string; count: number }[];
  doctors: DoctorRow[];
  userList: UserRow[];
  payments: PaymentRow[];
};
export type AdminView = "overview" | "doctors" | "users" | "payments";

const payStyle: Record<string, string> = {
  paid: "bg-general-soft text-general",
  unpaid: "bg-peds-soft text-peds",
  processing: "bg-neuro-soft text-neuro",
  refunded: "bg-ortho-soft text-ortho",
  "refund-needed": "bg-derm-soft text-derm",
};

export default function AdminPanel({ view }: { view: AdminView }) {
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState("");

  const load = () =>
    api
      .get("/api/admin/overview")
      .then((r) => setData(r.data))
      .catch((e) =>
        setError(e.response?.data?.message ?? "Could not load admin data"),
      );
  useEffect(() => {
    load();
  }, []);

  const update = (url: string, body: object) =>
    api
      .patch(url, body)
      .then((r) => {
        toast.success(r.data.message);
        load();
      })
      .catch((e) =>
        toast.error(
          e.response?.data?.message ?? "Update failed. Please try again.",
        ),
      );

  if (error) return <div className="card p-8 text-muted">{error}</div>;
  if (!data) return <div className="h-64 animate-pulse rounded-card bg-line" />;

  if (view === "overview") {
    const waiting = data.doctors.filter((d) => !d.verified).length;
    const max = Math.max(...data.top.map((t) => t.count), 1);
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Revenue"
            value={`৳${data.revenue}`}
            icon={Banknote}
            tone="bg-general-soft text-general"
          />
          <StatCard
            label="Users"
            value={data.users}
            icon={Users}
            tone="bg-ortho-soft text-ortho"
          />
          <StatCard
            label="Active appointments"
            value={data.active}
            icon={CalendarCheck}
            tone="bg-neuro-soft text-neuro"
          />
          <StatCard
            label="Awaiting verification"
            value={waiting}
            icon={ShieldCheck}
            tone="bg-peds-soft text-peds"
            hint={waiting ? "Review them in Doctors" : "All caught up"}
          />
        </div>
        <section className="card p-6">
          <h2 className="text-xl font-semibold">Top specialties by bookings</h2>
          {data.top.length === 0 ? (
            <p className="mt-3 text-muted">
              Bookings will show up here once patients start booking.
            </p>
          ) : (
            <ul className="mt-4 space-y-4">
              {data.top.map((t) => (
                <li key={t._id}>
                  <div className="flex items-center justify-between">
                    <DepartmentBadge name={t._id} />
                    <span className="font-medium">{t.count} bookings</span>
                  </div>
                  <div className="mt-2 h-2.5 rounded-full bg-line">
                    <div
                      className={`h-full rounded-full ${departmentStyle(t._id).dot}`}
                      style={{ width: `${(t.count / max) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    );
  }

  if (view === "doctors") {
    const columns: Column<DoctorRow>[] = [
      {
        header: "Doctor",
        cell: (d) => <span className="font-medium">{d.name}</span>,
      },
      {
        header: "Department",
        cell: (d) => <DepartmentBadge name={d.department} />,
      },
      { header: "City", cell: (d) => d.location },
      {
        header: "License",
        cell: (d) =>
          d.licenseUrl ? (
            <div>
              <p className="text-sm">{d.licenseNumber}</p>
              <a
                href={d.licenseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand hover:underline"
              >
                View document
              </a>
            </div>
          ) : (
            <span className="text-muted">
              {d.userId ? "Not submitted" : "Demo profile"}
            </span>
          ),
      },
      {
        header: "Status",
        cell: (d) => (
          <span
            className={`rounded-full px-2.5 py-1 text-sm font-medium ${
              d.verified
                ? "bg-general-soft text-general"
                : "bg-peds-soft text-peds"
            }`}
          >
            {d.verified ? "Verified" : "Awaiting review"}
          </span>
        ),
      },
      {
        header: "Action",
        cell: (d) => (
          <button
            onClick={() =>
              update(`/api/admin/doctors/${d._id}`, { verified: !d.verified })
            }
            disabled={!d.verified && !!d.userId && !d.licenseUrl}
            className={
              d.verified ? "btn btn-outline text-cardio" : "btn btn-primary"
            }
          >
            {d.verified ? "Suspend" : "Approve"}
          </button>
        ),
      },
    ];
    return (
      <DataTable
        columns={columns}
        rows={data.doctors}
        empty="No doctor profiles yet."
      />
    );
  }

  if (view === "users") {
    const columns: Column<UserRow>[] = [
      {
        header: "Name",
        cell: (u) => <span className="font-medium">{u.name}</span>,
      },
      { header: "Email", cell: (u) => u.email },
      {
        header: "Role",
        cell: (u) => (
          <select
            aria-label={`Role for ${u.name}`}
            value={u.role ?? "patient"}
            onChange={(e) =>
              update(`/api/admin/users/${u._id}`, { role: e.target.value })
            }
            className="field w-auto"
          >
            <option value="patient">Patient</option>
            <option value="operator">Doctor</option>
            <option value="admin">Admin</option>
          </select>
        ),
      },
    ];
    return (
      <DataTable columns={columns} rows={data.userList} empty="No users yet." />
    );
  }

  const columns: Column<PaymentRow>[] = [
    {
      header: "Transaction",
      cell: (p) => <span className="break-all text-sm">{p.tranId}</span>,
    },
    {
      header: "Amount",
      cell: (p) => <span className="font-semibold">৳{p.amount}</span>,
    },
    {
      header: "Status",
      cell: (p) => (
        <span
          className={`rounded-full px-2.5 py-1 text-sm font-medium capitalize ${payStyle[p.status] ?? payStyle.unpaid}`}
        >
          {p.status.replace("-", " ")}
        </span>
      ),
    },
    {
      header: "Date",
      cell: (p) => new Date(p.createdAt).toLocaleDateString("en-GB"),
    },
  ];
  return (
    <DataTable
      columns={columns}
      rows={data.payments}
      empty="No transactions yet."
    />
  );
}
