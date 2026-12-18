"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { toast } from "sonner";

type Doctor = {
  _id: string;
  name: string;
  department: string;
  location: string;
  fee: number;
  rating: number;
};
type Msg = { role: "user" | "assistant"; text: string; doctors?: Doctor[] };

export default function ChatWindow() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    const next: Msg[] = [...messages, { role: "user", text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/ai/chat`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: next.map(({ role, text }) => ({ role, text })),
          }),
        },
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setMessages([
        ...next,
        { role: "assistant", text: data.reply, doctors: data.doctors },
      ]);
    } catch (err: any) {
      toast.error(err.message || "Could not reach the assistant");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="h-[28rem] space-y-3 overflow-y-auto rounded-xl border p-4">
        <p className="max-w-[85%] rounded-lg bg-teal-50 p-3 text-black">
          Hello! Tell me your symptoms and I will suggest a suitable department
          and specialists.
        </p>
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "text-right" : ""}>
            <p
              className={`inline-block max-w-[85%] whitespace-pre-wrap rounded-lg p-3 text-left ${
                m.role === "user"
                  ? "bg-teal-600 text-white"
                  : "bg-teal-50 text-black"
              }`}
            >
              {m.text}
            </p>
            {m.doctors && m.doctors.length > 0 && (
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {m.doctors.map((d) => (
                  <div
                    key={d._id}
                    className="flex flex-col rounded-lg border p-3 text-left"
                  >
                    <p className="font-semibold">{d.name}</p>
                    <p className="text-sm">
                      {d.department} · {d.location}
                    </p>
                    <p className="text-sm">
                      ★ {d.rating} · ৳{d.fee}
                    </p>
                    <Link
                      href={`/booking?doctor=${d._id}`}
                      className="mt-2 rounded bg-teal-600 p-1 text-center text-white"
                    >
                      Book
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        {loading && <p className="opacity-70">Thinking...</p>}
        <div ref={bottom} />
      </div>
      <form onSubmit={onSubmit} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={1000}
          placeholder="Describe your symptoms"
          className="min-w-0 flex-1 rounded-lg border bg-transparent p-3"
        />
        <button
          disabled={loading}
          className="rounded-lg bg-teal-600 px-6 text-white"
        >
          Send
        </button>
      </form>
    </div>
  );
}
