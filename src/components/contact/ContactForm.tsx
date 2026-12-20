"use client";
import { useState, type FormEvent } from "react";
import { CircleCheck } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/authClient";

export default function ContactForm() {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));
    setSending(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        },
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      toast.success("Support ticket submitted");
      setSent(true);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Could not send your message. Please try again.";
      toast.error(message);
    } finally {
      setSending(false);
    }
  }

  if (sent)
    return (
      <div className="card p-8">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-general-soft text-general">
          <CircleCheck size={28} />
        </span>
        <h2 className="mt-4 text-2xl font-semibold">We got your message</h2>
        <p className="mt-2 text-muted">
          Our support team will reply to your email within one working day.
        </p>
        <button onClick={() => setSent(false)} className="btn btn-outline mt-5">
          Send another message
        </button>
      </div>
    );

  return (
    <form
      key={user?.id ?? "guest"}
      onSubmit={onSubmit}
      className="card space-y-4 p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-1.5 block font-medium">
            Name
          </label>
          <input
            id="c-name"
            name="name"
            required
            defaultValue={user?.name}
            autoComplete="name"
            className="field"
          />
        </div>
        <div>
          <label htmlFor="c-email" className="mb-1.5 block font-medium">
            Email
          </label>
          <input
            id="c-email"
            name="email"
            type="email"
            required
            defaultValue={user?.email}
            autoComplete="email"
            className="field"
          />
        </div>
      </div>
      <div>
        <label htmlFor="c-subject" className="mb-1.5 block font-medium">
          Subject
        </label>
        <input id="c-subject" name="subject" required className="field" />
      </div>
      <div>
        <label htmlFor="c-message" className="mb-1.5 block font-medium">
          How can we help?
        </label>
        <textarea
          id="c-message"
          name="message"
          rows={6}
          required
          maxLength={2000}
          className="field"
        />
      </div>
      <button disabled={sending} className="btn btn-primary">
        {sending ? "Sending..." : "Submit support ticket"}
      </button>
    </form>
  );
}
