"use client";
import { type FormEvent } from "react";
import { toast } from "sonner";
import { api } from "@/lib/axios";

export default function Page() {
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    try {
      const { data } = await api.post(
        "/api/contact",
        Object.fromEntries(new FormData(form)),
      );
      toast.success(data.message);
      form.reset();
    } catch {
      toast.error("Could not send message");
    }
  }
  const input = "w-full rounded-lg border bg-transparent p-3";

  return (
    <section className="mx-auto grid max-w-5xl gap-8 p-6 md:grid-cols-2">
      <form onSubmit={onSubmit} className="space-y-3">
        <h1 className="text-3xl font-bold">Contact Us</h1>
        <input name="name" placeholder="Name" required className={input} />
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className={input}
        />
        <input
          name="subject"
          placeholder="Subject"
          required
          className={input}
        />
        <textarea
          name="message"
          placeholder="Message"
          rows={5}
          required
          className={input}
        />
        <button className="rounded-lg bg-teal-600 px-6 py-3 text-white">
          Submit Ticket
        </button>
      </form>
      <div className="space-y-3">
        <p>Support hotline: +880 1700-000000</p>
        <p>Emergency: call 999</p>
        <iframe
          title="Map"
          loading="lazy"
          className="h-80 w-full rounded-xl border"
          src="https://maps.google.com/maps?q=Dhaka&output=embed"
        />
      </div>
    </section>
  );
}
