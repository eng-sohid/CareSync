"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { SendHorizontal, Sparkles } from "lucide-react";
import { toast } from "sonner";
import DepartmentBadge from "@/components/shared/DepartmentBadge";
import { departmentStyle } from "@/lib/departments";
import { initials } from "@/lib/format";

type Doctor = {
  _id: string;
  name: string;
  department: string;
  location: string;
  fee: number;
  rating: number;
};
type Msg = {
  role: "user" | "assistant";
  text: string;
  department?: string | null;
  doctors?: Doctor[];
};

const prompts = [
  "I have had a headache and blurry vision for two days",
  "আমার বাচ্চার জ্বর আর কাশি হয়েছে",
  "Itchy red rash on my arms",
  "Knee pain when I climb stairs",
];

export default function ChatWindow() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    box.current?.scrollTo({
      top: box.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  async function send(raw: string) {
    const text = raw.trim();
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
        {
          role: "assistant",
          text: data.reply,
          department: data.department,
          doctors: data.doctors,
        },
      ]);
    } catch (err: unknown) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Could not reach the assistant. Please try again.",
      );
      setMessages(messages);
      setInput(text);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  return (
    <div className="card overflow-hidden">
      <div
        ref={box}
        role="log"
        aria-live="polite"
        className="h-[32rem] space-y-5 overflow-y-auto p-5"
      >
        {messages.length === 0 && (
          <div className="flex h-full flex-col justify-center">
            <span className="grid h-12 w-12 place-items-center rounded-field bg-neuro-soft text-neuro">
              <Sparkles size={22} />
            </span>
            <h2 className="mt-4 text-2xl font-semibold">
              How are you feeling?
            </h2>
            <p className="mt-1 max-w-md text-muted">
              Describe your symptoms in English or Bangla. I will suggest a
              department and show specialists you can book.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {prompts.map((p) => (
                <button
                  key={p}
                  onClick={() => send(p)}
                  className="rounded-full border border-line bg-surface px-3.5 py-2 text-left hover:border-brand"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="flex justify-end">
              <p className="max-w-[85%] whitespace-pre-wrap rounded-card rounded-br-sm bg-brand px-4 py-2.5 text-on-brand">
                {m.text}
              </p>
            </div>
          ) : (
            <div key={i} className="flex gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-neuro-soft text-neuro">
                <Sparkles size={16} />
              </span>
              <div className="min-w-0 flex-1 space-y-3">
                <p className="max-w-[85%] whitespace-pre-wrap rounded-card rounded-tl-sm border border-line bg-paper px-4 py-2.5">
                  {m.text}
                </p>
                {m.department && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted">
                      Suggested department
                    </span>
                    <DepartmentBadge name={m.department} />
                  </div>
                )}
                {m.doctors && m.doctors.length > 0 && (
                  <div className="grid gap-3 sm:grid-cols-3">
                    {m.doctors.map((d) => (
                      <div
                        key={d._id}
                        className="rounded-card border border-line bg-surface p-3"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`grid h-10 w-10 shrink-0 place-items-center rounded-field font-display font-bold ${departmentStyle(d.department).chip}`}
                          >
                            {initials(d.name)}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-semibold">{d.name}</p>
                            <p className="text-sm text-muted">
                              {d.location} ·{" "}
                              {d.rating ? `★ ${d.rating}` : "New"}
                            </p>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="font-display font-bold">
                            ৳{d.fee}
                          </span>
                          <Link
                            href={`/booking?doctor=${d._id}`}
                            className="btn btn-primary px-3 py-1.5 text-sm"
                          >
                            Book
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ),
        )}

        {loading && (
          <div role="status" className="flex items-center gap-3 text-muted">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-neuro-soft text-neuro">
              <Sparkles size={16} />
            </span>
            <span className="animate-pulse">Thinking...</span>
          </div>
        )}
      </div>

      <form onSubmit={onSubmit} className="flex gap-2 border-t border-line p-4">
        <label htmlFor="chat-input" className="sr-only">
          Describe your symptoms
        </label>
        <input
          id="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={1000}
          placeholder="Describe your symptoms"
          className="field"
        />
        <button
          disabled={loading || !input.trim()}
          className="btn btn-primary"
          aria-label="Send"
        >
          <SendHorizontal size={18} />
        </button>
      </form>
    </div>
  );
}
