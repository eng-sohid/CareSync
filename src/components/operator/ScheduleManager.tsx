"use client";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { api } from "@/lib/axios";

type Slot = {
  _id: string;
  date: string;
  startTime: string;
  endTime: string;
  fee: number;
  mode: string;
};
const input = "rounded-lg border bg-transparent p-2";
const button = "rounded-lg bg-teal-600 px-4 py-2 text-white";

export default function ScheduleManager() {
  const [slots, setSlots] = useState<Slot[]>([]);
  const load = () =>
    api
      .get("/api/slots/mine")
      .then((r) => setSlots(r.data))
      .catch(() => toast.error("Could not load slots"));
  useEffect(() => {
    load();
  }, []);

  async function send(e: FormEvent<HTMLFormElement>, url: string) {
    e.preventDefault();
    try {
      const { data } = await api.post(
        url,
        Object.fromEntries(new FormData(e.currentTarget)),
      );
      toast.success(data.message);
      load();
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? "Something went wrong");
    }
  }

  async function remove(id: string) {
    try {
      await api.delete(`/api/slots/${id}`);
      toast.success("Slot removed");
      load();
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? "Could not remove");
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8 p-6">
      <form
        onSubmit={(e) => send(e, "/api/operator/profile")}
        className="flex flex-wrap gap-3"
      >
        <h2 className="w-full text-xl font-bold">My Profile</h2>
        <select name="department" className={input}>
          {[
            "Cardiology",
            "Neurology",
            "Pediatrics",
            "Dermatology",
            "Orthopedics",
            "General Medicine",
          ].map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
        <select name="location" className={input}>
          {["Dhaka", "Chattogram", "Sylhet", "Rajshahi", "Khulna"].map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
        <input
          name="clinic"
          placeholder="Clinic name"
          required
          className={input}
        />
        <input
          name="fee"
          type="number"
          min="1"
          placeholder="Fee"
          required
          className={input}
        />
        <button className={button}>Save</button>
      </form>

      <form
        onSubmit={(e) => send(e, "/api/slots")}
        className="flex flex-wrap gap-3"
      >
        <h2 className="w-full text-xl font-bold">Add Slot</h2>
        <input name="date" type="date" required className={input} />
        <input name="startTime" type="time" required className={input} />
        <input name="endTime" type="time" required className={input} />
        <input
          name="fee"
          type="number"
          min="1"
          placeholder="Fee"
          required
          className={input}
        />
        <select name="mode" className={input}>
          <option value="online">Online</option>
          <option value="in-person">In-Person</option>
        </select>
        <button className={button}>Create</button>
      </form>

      <ul className="space-y-2">
        {slots.map((s) => (
          <li
            key={s._id}
            className="flex justify-between rounded-lg border p-3"
          >
            <span>
              {s.date} · {s.startTime}-{s.endTime} · {s.mode} · ৳{s.fee}
            </span>
            <button onClick={() => remove(s._id)} className="text-red-600">
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
