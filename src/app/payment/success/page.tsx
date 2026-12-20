"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/axios";
import ResultCard from "@/components/payment/ResultCard";

type State = "loading" | "paid" | "refunded" | "failed";

function Result() {
  const sessionId = useSearchParams().get("session_id");
  const [state, setState] = useState<State>(() =>
    sessionId ? "loading" : "failed",
  );
  const called = useRef(false);

  useEffect(() => {
    if (called.current) return;
    called.current = true;
    if (!sessionId) {
      return;
    }
    api
      .post("/api/payment/confirm", { sessionId })
      .then((r) =>
        setState(
          r.data.status === "paid"
            ? "paid"
            : r.data.status === "refunded"
              ? "refunded"
              : "failed",
        ),
      )
      .catch(() => setState("failed"));
  }, [sessionId]);

  if (state === "loading")
    return (
      <div role="status" className="mx-auto max-w-lg px-6 py-16">
        <div className="card animate-pulse p-8 text-center">
          <div className="mx-auto h-16 w-16 rounded-full bg-line" />
          <p className="mt-5 text-lg font-semibold">
            Confirming your payment...
          </p>
          <p className="mt-1 text-muted">Please keep this page open.</p>
        </div>
      </div>
    );

  if (state === "paid")
    return (
      <ResultCard
        tone="success"
        title="Payment successful"
        actions={
          <>
            <Link
              href="/dashboard/patient?tab=appointments"
              className="btn btn-primary"
            >
              View appointment
            </Link>
            <Link
              href="/dashboard/patient?tab=payments"
              className="btn btn-outline"
            >
              See receipt
            </Link>
          </>
        }
      >
        Your appointment is confirmed. You can find the details and your receipt
        in your dashboard.
      </ResultCard>
    );

  if (state === "refunded")
    return (
      <ResultCard
        tone="info"
        title="This time was just taken"
        actions={
          <Link href="/doctors" className="btn btn-primary">
            Choose another time
          </Link>
        }
      >
        Another patient confirmed this slot a moment before your payment
        finished, so your payment is being refunded.
      </ResultCard>
    );

  return (
    <ResultCard
      tone="error"
      title="We could not confirm this payment"
      actions={
        <Link
          href="/dashboard/patient?tab=appointments"
          className="btn btn-primary"
        >
          Check my appointments
        </Link>
      }
    >
      If money was taken from your card, it will be returned automatically.
      Check your appointments to see whether the visit was confirmed.
    </ResultCard>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto my-16 h-64 max-w-lg animate-pulse rounded-card bg-line" />
      }
    >
      <Result />
    </Suspense>
  );
}
