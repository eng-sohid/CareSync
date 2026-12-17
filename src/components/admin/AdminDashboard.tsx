"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/axios";

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");
  const load = () =>
    api
      .get("/api/admin/overview")
      .then((r) => setData(r.data))
      .catch((e) => setError(e.response?.data?.message ?? "Could not load"));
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
      .catch((e) => toast.error(e.response?.data?.message ?? "Update failed"));

  if (error) return <p className="p-10 text-center">{error}</p>;
  if (!data) return <p className="p-10 text-center">Loading...</p>;
  const row = "flex flex-wrap items-center justify-between gap-2 border-b py-2";

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <p className="rounded-xl border p-5">Revenue: ৳{data.revenue}</p>
        <p className="rounded-xl border p-5">Users: {data.users}</p>
        <p className="rounded-xl border p-5">
          Active appointments: {data.active}
        </p>
      </div>
      <p>
        Top specialties:{" "}
        {data.top.map((t: any) => `${t._id} (${t.count})`).join(", ") ||
          "None yet"}
      </p>

      <section>
        <h2 className="text-xl font-bold">Doctors</h2>
        {data.doctors.map((d: any) => (
          <div key={d._id} className={row}>
            <span>
              {d.name} · {d.department} ·{" "}
              {d.verified ? "Verified" : "Not verified"}
            </span>
            <button
              className="text-teal-600"
              onClick={() =>
                update(`/api/admin/doctors/${d._id}`, { verified: !d.verified })
              }
            >
              {d.verified ? "Suspend" : "Approve"}
            </button>
          </div>
        ))}
      </section>

      <section>
        <h2 className="text-xl font-bold">Users</h2>
        {data.userList.map((u: any) => (
          <div key={u._id} className={row}>
            <span>
              {u.name} · {u.email}
            </span>
            <select
              value={u.role ?? "patient"}
              className="rounded border bg-transparent p-1"
              onChange={(e) =>
                update(`/api/admin/users/${u._id}`, { role: e.target.value })
              }
            >
              <option value="patient">Patient</option>
              <option value="operator">Operator</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        ))}
      </section>

      <section>
        <h2 className="text-xl font-bold">Transactions</h2>
        {data.payments.map((p: any) => (
          <div key={p._id} className={row}>
            <span>{p.tranId}</span>
            <span>
              ৳{p.amount} · {p.status}
            </span>
          </div>
        ))}
      </section>
    </div>
  );
}
