"use client";
import { useEffect, useState, type FormEvent } from "react";
import { isAxiosError } from "axios";
import { toast } from "sonner";
import { api } from "@/lib/axios";
import { dayLabel, t12 } from "@/lib/format";
import StatusBadge from "@/components/shared/StatusBadge";

type Item = {
  _id: string;
  patientName: string;
  date: string;
  startTime: string;
  mode?: string;
  status: string;
  prescription?: string;
  notes?: string;
};

const nextStep: Record<string, { label: string; status: string }> = {
  confirmed: { label: "Start visit", status: "in-progress" },
  "in-progress": { label: "Mark completed", status: "completed" },
};

const groups = [
  {
    title: "In your queue",
    match: ["confirmed", "in-progress"],
    empty: "Nothing is waiting in your queue.",
  },
  { title: "Waiting for payment", match: ["pending"], empty: "" },
  { title: "Completed", match: ["completed"], empty: "" },
];

export default function PatientQueue() {
  const [items, setItems] = useState<Item[] | null>(null);
  const [open, setOpen] = useState("");

  const fail = (e: unknown) =>
    toast.error(
      isAxiosError<{ message?: string }>(e)
        ? (e.response?.data?.message ??
            "Something went wrong. Please try again.")
        : "Something went wrong. Please try again.",
    );
  const load = () =>
    api
      .get("/api/operator/appointments")
      .then((r) => setItems(r.data))
      .catch((e) => {
        setItems([]);
        fail(e);
      });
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
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const { data } = await api.patch(
        `/api/operator/appointments/${id}/prescription`,
        body,
      );
      toast.success(data.message);
      setOpen("");
      load();
    } catch (err) {
      fail(err);
    }
  }

  if (items === null)
    return (
      <div className="space-y-3">
        {[0, 1].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-card bg-line" />
        ))}
      </div>
    );

  if (!items.length)
    return (
      <div className="card p-8">
        <h2 className="text-xl font-semibold">No appointments yet</h2>
        <p className="mt-2 text-muted">
          Patients who book your slots will appear here.
        </p>
      </div>
    );

  return (
    <div className="space-y-8">
      {groups.map((g, gi) => {
        const list = items.filter((a) => g.match.includes(a.status));
        if (!list.length && gi > 0) return null;
        return (
          <section key={g.title}>
            <h2 className="mb-3 text-xl font-semibold">
              {g.title} <span className="text-muted">({list.length})</span>
            </h2>
            {!list.length ? (
              <p className="text-muted">{g.empty}</p>
            ) : (
              <ul className="space-y-3">
                {list.map((a) => (
                  <li key={a._id} className="card p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold">
                          {a.patientName}
                        </h3>
                        <p className="mt-1 text-muted">
                          {dayLabel(a.date)}, {t12(a.startTime)}
                          {a.mode &&
                            ` · ${a.mode === "online" ? "Online" : "In person"}`}
                        </p>
                      </div>
                      <StatusBadge status={a.status} />
                    </div>

                    {a.status === "pending" ? (
                      <p className="mt-3 text-sm text-muted">
                        This visit is confirmed once the patient pays.
                      </p>
                    ) : (
                      <div className="mt-4 flex flex-wrap gap-3">
                        {nextStep[a.status] && (
                          <button
                            onClick={() =>
                              move(a._id, nextStep[a.status].status)
                            }
                            className="btn btn-primary"
                          >
                            {nextStep[a.status].label}
                          </button>
                        )}
                        <button
                          onClick={() => setOpen(open === a._id ? "" : a._id)}
                          className="btn btn-outline"
                        >
                          {a.prescription
                            ? "Edit prescription"
                            : "Write prescription"}
                        </button>
                      </div>
                    )}

                    {a.prescription && open !== a._id && (
                      <div className="mt-4 rounded-field bg-brand-soft p-4">
                        <p className="font-semibold">Issued prescription</p>
                        <p className="mt-1 whitespace-pre-wrap">
                          {a.prescription}
                        </p>
                      </div>
                    )}

                    {open === a._id && (
                      <form
                        onSubmit={(e) => save(e, a._id)}
                        className="mt-4 space-y-3"
                      >
                        <label className="block">
                          <span className="mb-1.5 block font-medium">
                            Prescription
                          </span>
                          <textarea
                            name="prescription"
                            required
                            rows={4}
                            defaultValue={a.prescription}
                            placeholder="Medicines and dosage"
                            className="field"
                          />
                        </label>
                        <label className="block">
                          <span className="mb-1.5 block font-medium">
                            Consultation notes
                          </span>
                          <textarea
                            name="notes"
                            rows={2}
                            defaultValue={a.notes}
                            className="field"
                          />
                        </label>
                        <button className="btn btn-primary">
                          Save prescription
                        </button>
                      </form>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
