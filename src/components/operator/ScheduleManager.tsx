"use client";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";
import { api } from "@/lib/axios";
import { dayLabel, t12 } from "@/lib/format";
import { departments } from "@/lib/departments";
import { uploadImage } from "@/lib/imgbb";

type Slot = {
  _id: string;
  date: string;
  startTime: string;
  endTime: string;
  fee: number;
  mode: string;
  booked?: boolean;
};
type Profile = {
  department: string;
  location: string;
  clinic: string;
  fee: number;
  verified: boolean;
  licenseNumber: string;
  licenseUrl: string;
} | null;

const locations = ["Dhaka", "Chattogram", "Sylhet", "Rajshahi", "Khulna"];

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-medium">{label}</span>
      {children}
    </label>
  );
}

export default function ScheduleManager() {
  const [profile, setProfile] = useState<Profile | undefined>(undefined);
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [confirmId, setConfirmId] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Dhaka",
  });

  const loadAll = () => {
    api
      .get("/api/operator/profile")
      .then((r) => setProfile(r.data))
      .catch(() => setProfile(null));
    api
      .get("/api/slots/mine")
      .then((r) => setSlots(r.data))
      .catch(() => {
        setSlots([]);
        toast.error("Could not load your slots");
      });
  };
  useEffect(() => {
    loadAll();
  }, []);

  async function saveProfile(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const file = f.get("license") as File;
    setSavingProfile(true);
    try {
      let licenseUrl = profile?.licenseUrl ?? "";
      if (file && file.size > 0) licenseUrl = await uploadImage(file);
      if (!licenseUrl) throw new Error("Please upload a photo of your license");
      const { data } = await api.post("/api/operator/profile", {
        department: f.get("department"),
        location: f.get("location"),
        clinic: f.get("clinic"),
        fee: f.get("fee"),
        licenseNumber: f.get("licenseNumber"),
        licenseUrl,
      });
      toast.success(data.message);
      loadAll();
    } catch (err: any) {
      toast.error(
        err.response?.data?.message ??
          err.message ??
          "Could not save your profile",
      );
    } finally {
      setSavingProfile(false);
    }
  }

  async function addSlot(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    try {
      const { data } = await api.post("/api/slots", body);
      toast.success(data.message);
      form.reset();
      loadAll();
    } catch (err: any) {
      toast.error(
        err.response?.data?.message ??
          "Something went wrong. Please try again.",
      );
    }
  }

  async function remove(id: string) {
    try {
      await api.delete(`/api/slots/${id}`);
      toast.success("Slot removed");
      setConfirmId("");
      loadAll();
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? "Could not remove this slot");
    }
  }

  const formKey = profile === undefined ? "loading" : "ready";

  return (
    <div className="space-y-8">
      <section className="card p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Your profile</h2>
          {profile && (
            <span
              className={`rounded-full px-2.5 py-1 text-sm font-medium ${
                profile.verified
                  ? "bg-general-soft text-general"
                  : "bg-peds-soft text-peds"
              }`}
            >
              {profile.verified ? "Verified" : "Awaiting verification"}
            </span>
          )}
        </div>
        <form
          key={`p-${formKey}`}
          onSubmit={saveProfile}
          className="grid gap-4 sm:grid-cols-2"
        >
          <Field label="Department">
            <select
              name="department"
              defaultValue={profile?.department}
              className="field"
            >
              {departments.map((d) => (
                <option key={d.name}>{d.name}</option>
              ))}
            </select>
          </Field>
          <Field label="City">
            <select
              name="location"
              defaultValue={profile?.location}
              className="field"
            >
              {locations.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </Field>
          <Field label="Clinic name">
            <input
              name="clinic"
              required
              defaultValue={profile?.clinic}
              className="field"
            />
          </Field>
          <Field label="Consultation fee (৳)">
            <input
              name="fee"
              type="number"
              min="1"
              required
              defaultValue={profile?.fee}
              className="field"
            />
          </Field>
          <Field label="Medical registration number (BMDC)">
            <input
              name="licenseNumber"
              required
              defaultValue={profile?.licenseNumber}
              className="field"
            />
          </Field>
          <div>
            <label htmlFor="license" className="mb-1.5 block font-medium">
              Photo of your license
            </label>
            <input
              id="license"
              name="license"
              type="file"
              accept="image/*"
              required={!profile?.licenseUrl}
              className="field file:mr-3 file:rounded-field file:border-0 file:bg-brand-soft file:px-3 file:py-1 file:text-brand"
            />
            {profile?.licenseUrl && (
              <p className="mt-1 text-sm">
                <a
                  href={profile.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-brand hover:underline"
                >
                  View submitted document
                </a>
              </p>
            )}
          </div>
          <p className="text-sm text-muted sm:col-span-2">
            An admin reviews your license before patients can find you. Changing
            your license sends your profile for review again.
          </p>
          <div className="sm:col-span-2">
            <button disabled={savingProfile} className="btn btn-primary">
              {savingProfile ? "Saving..." : "Save profile"}
            </button>
          </div>
        </form>
      </section>

      <section className="card p-6">
        <h2 className="mb-4 text-xl font-semibold">Add a slot</h2>
        <form
          key={`s-${formKey}`}
          onSubmit={addSlot}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          <Field label="Date">
            <input
              name="date"
              type="date"
              min={today}
              required
              className="field"
            />
          </Field>
          <Field label="Start">
            <input name="startTime" type="time" required className="field" />
          </Field>
          <Field label="End">
            <input name="endTime" type="time" required className="field" />
          </Field>
          <Field label="Fee (৳)">
            <input
              name="fee"
              type="number"
              min="1"
              required
              defaultValue={profile?.fee}
              className="field"
            />
          </Field>
          <Field label="Visit type">
            <select name="mode" className="field">
              <option value="online">Online</option>
              <option value="in-person">In person</option>
            </select>
          </Field>
          <div className="sm:col-span-2 lg:col-span-5">
            <button className="btn btn-primary">Create slot</button>
          </div>
        </form>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Your slots</h2>
        {slots === null ? (
          <div className="h-24 animate-pulse rounded-card bg-line" />
        ) : slots.length === 0 ? (
          <div className="card p-6 text-muted">
            No slots yet. Add your first time above and patients can start
            booking.
          </div>
        ) : (
          <ul className="space-y-3">
            {slots.map((s) => (
              <li
                key={s._id}
                className="card flex flex-wrap items-center justify-between gap-3 p-4"
              >
                <div>
                  <p className="font-semibold">
                    {dayLabel(s.date)}, {t12(s.startTime)} – {t12(s.endTime)}
                  </p>
                  <p className="text-muted">
                    {s.mode === "online" ? "Online" : "In person"} · ৳{s.fee}
                  </p>
                </div>
                {s.booked ? (
                  <span className="rounded-full bg-ortho-soft px-2.5 py-1 text-sm font-medium text-ortho">
                    Booked
                  </span>
                ) : confirmId === s._id ? (
                  <div className="flex gap-2">
                    <button
                      onClick={() => remove(s._id)}
                      className="btn btn-outline text-cardio"
                    >
                      Yes, remove
                    </button>
                    <button
                      onClick={() => setConfirmId("")}
                      className="btn btn-outline"
                    >
                      Keep
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmId(s._id)}
                    className="btn btn-outline"
                  >
                    Remove
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
