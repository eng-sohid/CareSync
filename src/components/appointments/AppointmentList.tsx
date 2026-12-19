"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Star, Video } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/axios";
import { dayLabel, t12 } from "@/lib/format";
import StatusBadge from "@/components/shared/StatusBadge";

type Item = {
  _id: string;
  doctorName: string;
  date: string;
  startTime: string;
  fee: number;
  mode?: string;
  status: string;
  paymentStatus: string;
  transactionId?: string;
  rating?: number;
  prescription?: string;
  notes?: string;
};

const edge: Record<string, string> = {
  pending: "border-l-peds",
  confirmed: "border-l-ortho",
  "in-progress": "border-l-neuro",
  completed: "border-l-general",
  cancelled: "border-l-muted",
};

export default function AppointmentList() {
  const [items, setItems] = useState<Item[] | null>(null);
  const [confirmId, setConfirmId] = useState("");
  const [payingId, setPayingId] = useState("");

  const fail = (err: unknown) => {
    const response =
      typeof err === "object" && err !== null && "response" in err
        ? (err.response as { data?: { message?: string } } | undefined)
        : undefined;

    toast.error(
      response?.data?.message ?? "Something went wrong. Please try again.",
    );
  };
  const load = () =>
    api
      .get("/api/appointments/mine")
      .then((r) => setItems(r.data))
      .catch((e) => {
        setItems([]);
        fail(e);
      });
  useEffect(() => {
    load();
  }, []);

  const pay = (id: string) => {
    setPayingId(id);
    api
      .post("/api/payment/init", { appointmentId: id })
      .then((r) => window.location.assign(r.data.url))
      .catch((e) => {
        setPayingId("");
        fail(e);
      });
  };
  const cancel = (id: string) =>
    api
      .patch(`/api/appointments/${id}/cancel`)
      .then((r) => {
        toast.success(r.data.message);
        setConfirmId("");
        load();
      })
      .catch(fail);
  const rate = (id: string, rating: number) =>
    api
      .patch(`/api/appointments/${id}/rate`, { rating })
      .then((r) => {
        toast.success(r.data.message);
        load();
      })
      .catch(fail);

  if (items === null)
    return (
      <div className="space-y-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-card bg-line" />
        ))}
      </div>
    );

  if (!items.length)
    return (
      <div className="card p-8">
        <h2 className="text-xl font-semibold">No appointments yet</h2>
        <p className="mt-2 text-muted">
          Find a specialist and book your first visit.
        </p>
        <Link href="/doctors" className="btn btn-primary mt-5">
          Find a specialist
        </Link>
      </div>
    );

  return (
    <ul className="space-y-4">
      {items.map((a) => {
        const paid = a.paymentStatus === "paid";
        return (
          <li
            key={a._id}
            className={`card border-l-4 p-5 ${edge[a.status] ?? edge.cancelled}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold">{a.doctorName}</h3>
                <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-muted">
                  <span>
                    {dayLabel(a.date)}, {t12(a.startTime)}
                  </span>
                  {a.mode && (
                    <span className="flex items-center gap-1">
                      {a.mode === "online" ? (
                        <Video size={14} />
                      ) : (
                        <MapPin size={14} />
                      )}
                      {a.mode === "online" ? "Online" : "In person"}
                    </span>
                  )}
                  <span>৳{a.fee}</span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={a.status} />
                {a.status !== "cancelled" && (
                  <span
                    className={`rounded-full px-2.5 py-1 text-sm font-medium ${
                      paid
                        ? "bg-general-soft text-general"
                        : "bg-peds-soft text-peds"
                    }`}
                  >
                    {paid ? "Paid" : "Payment due"}
                  </span>
                )}
              </div>
            </div>

            {a.transactionId && (
              <p className="mt-2 text-sm text-muted">
                Transaction {a.transactionId}
              </p>
            )}

            {a.status === "pending" && (
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => pay(a._id)}
                  disabled={payingId === a._id}
                  className="btn btn-primary"
                >
                  {payingId === a._id ? "Opening payment..." : "Pay now"}
                </button>
                {confirmId === a._id ? (
                  <>
                    <button
                      onClick={() => cancel(a._id)}
                      className="btn btn-outline text-cardio"
                    >
                      Yes, cancel it
                    </button>
                    <button
                      onClick={() => setConfirmId("")}
                      className="btn btn-outline"
                    >
                      Keep appointment
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setConfirmId(a._id)}
                    className="btn btn-outline"
                  >
                    Cancel
                  </button>
                )}
              </div>
            )}

            {a.prescription && (
              <div className="mt-4 rounded-field bg-brand-soft p-4">
                <p className="font-semibold">Prescription</p>
                <p className="mt-1 whitespace-pre-wrap">{a.prescription}</p>
                {a.notes && <p className="mt-2 text-muted">Notes: {a.notes}</p>}
              </div>
            )}

            {a.status === "completed" && (
              <div className="mt-4 flex items-center gap-2">
                {a.rating ? (
                  <p className="flex items-center gap-1 font-medium">
                    You rated this visit
                    <Star size={16} className="fill-peds text-peds" />{" "}
                    {a.rating}
                  </p>
                ) : (
                  <>
                    <span className="text-muted">Rate this visit</span>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        onClick={() => rate(a._id, n)}
                        aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
                        className="text-peds hover:scale-110"
                      >
                        <Star size={22} />
                      </button>
                    ))}
                  </>
                )}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
