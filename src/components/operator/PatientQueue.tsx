"use client";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { api } from "@/lib/axios";

type Item = {
  _id: string;
  patientName: string;
  date: string;
  startTime: string;
  mode: string;
  status: string;
  prescription?: string;
  notes?: string;
};

const nextStep: Record<string, { label: string; status: string }> = {
  confirmed: { label: "Start", status: "in-progress" },
  "in-progress": { label: "Mark completed", status: "completed" },
};

export default function PatientQueue() {
  const [items, setItems] = useState<Item[]>([]);
  const [open, setOpen] = useState("");
  const fail = (e: any) =>
    toast.error(e.response?.data?.message ?? "Something went wrong");
  const load = () =>
    api
      .get("/api/operator/appointments")
      .then((r) => setItems(r.data))
      .catch(fail);
  useEffect(() => {
    load();
  }, []);

  const move = (id: string, status: string) =>
    api
      .patch(`/api/operator/appointments/${id}/status`, { status })
      .then((r) => {
        toast.success(r.data.message);
        load();
      })
      .catch(fail);

  async function save(e: FormEvent<HTMLFormElement>, id: string) {
    e.preventDefault();
    try {
      const { data } = await api.patch(
        `/api/operator/appointments/${id}/prescription`,
        Object.fromEntries(new FormData(e.currentTarget)),
      );
      toast.success(data.message);
      setOpen("");
      load();
    } catch (err) {
      fail(err);
    }
  }

  if (!items.length) return <p>No appointments yet.</p>;
  return (
    <ul className="space-y-3">
      {items.map((a) => (
        <li key={a._id} className="space-y-3 rounded-lg border p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-semibold">{a.patientName}</p>
              <p>
                {a.date} · {a.startTime} · {a.mode}
              </p>
              <p className="text-sm capitalize">
                {a.status === "pending"
                  ? "Requested, awaiting payment"
                  : a.status}
              </p>
            </div>
            <div className="flex gap-3">
              {nextStep[a.status] && (
                <button
                  onClick={() => move(a._id, nextStep[a.status].status)}
                  className="rounded bg-teal-600 px-4 py-2 text-white"
                >
                  {nextStep[a.status].label}
                </button>
              )}
              {a.status !== "pending" && (
                <button
                  onClick={() => setOpen(open === a._id ? "" : a._id)}
                  className="rounded border px-4 py-2"
                >
                  Prescription
                </button>
              )}
            </div>
          </div>
          {a.prescription && (
            <p className="whitespace-pre-wrap text-sm">
              Issued: {a.prescription}
            </p>
          )}
          {open === a._id && (
            <form onSubmit={(e) => save(e, a._id)} className="space-y-2">
              <textarea
                name="prescription"
                required
                rows={4}
                defaultValue={a.prescription}
                placeholder="Medicines and dosage"
                className="w-full rounded-lg border bg-transparent p-2"
              />
              <textarea
                name="notes"
                rows={2}
                defaultValue={a.notes}
                placeholder="Consultation notes"
                className="w-full rounded-lg border bg-transparent p-2"
              />
              <button className="rounded bg-teal-600 px-4 py-2 text-white">
                Save
              </button>
            </form>
          )}
        </li>
      ))}
    </ul>
  );
}
