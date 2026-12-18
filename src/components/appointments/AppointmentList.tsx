"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/axios";

type Item = {
  _id: string;
  doctorName: string;
  date: string;
  startTime: string;
  fee: number;
  status: string;
  paymentStatus: string;
  transactionId?: string;
  rating?: number;
  prescription?: string;
  notes?: string;
};

export default function AppointmentList() {
  const [items, setItems] = useState<Item[]>([]);
  const fail = (err: any) =>
    toast.error(err.response?.data?.message ?? "Something went wrong");
  const load = () =>
    api
      .get("/api/appointments/mine")
      .then((r) => setItems(r.data))
      .catch(fail);
  useEffect(() => {
    load();
  }, []);

  const pay = (id: string) =>
    api
      .post("/api/payment/init", { appointmentId: id })
      .then((r) => window.location.assign(r.data.url))
      .catch(fail);
  const cancel = (id: string) =>
    api
      .patch(`/api/appointments/${id}/cancel`)
      .then((r) => {
        toast.success(r.data.message);
        load();
      })
      .catch(fail);
  const rate = (id: string, rating: string) =>
    api
      .patch(`/api/appointments/${id}/rate`, { rating: Number(rating) })
      .then((r) => {
        toast.success(r.data.message);
        load();
      })
      .catch(fail);

  if (!items.length) return <p>No appointments yet.</p>;
  return (
    <ul className="space-y-3">
      {items.map((a) => (
        <li
          key={a._id}
          className="flex flex-wrap justify-between gap-3 rounded-lg border p-4"
        >
          <div>
            <p className="font-semibold">{a.doctorName}</p>
            <p>
              {a.date} · {a.startTime} · ৳{a.fee}
            </p>
            <p className="text-sm capitalize">
              {a.status} · {a.paymentStatus} {a.transactionId}
            </p>
          </div>
          {a.status === "pending" && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => pay(a._id)}
                className="rounded bg-teal-600 px-4 py-2 text-white"
              >
                Pay Now
              </button>
              <button onClick={() => cancel(a._id)} className="text-red-600">
                Cancel
              </button>
            </div>
          )}
          {a.prescription && (
            <div className="w-full rounded bg-teal-50 p-3 text-sm text-black">
              <p className="font-medium">Prescription</p>
              <p className="whitespace-pre-wrap">{a.prescription}</p>
              {a.notes && <p className="mt-1">Notes: {a.notes}</p>}
            </div>
          )}
          {a.status === "completed" && !a.rating && (
            <select
              defaultValue=""
              onChange={(e) => rate(a._id, e.target.value)}
              className="rounded border bg-transparent p-2"
            >
              <option value="" disabled>
                Rate this visit
              </option>
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} stars
                </option>
              ))}
            </select>
          )}
        </li>
      ))}
    </ul>
  );
}
