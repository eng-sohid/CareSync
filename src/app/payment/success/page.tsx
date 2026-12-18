"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/axios";

function Result() {
  const sessionId = useSearchParams().get("session_id");
  const [state, setState] = useState<"loading" | "paid" | "failed">("loading");
  const called = useRef(false);

  useEffect(() => {
    if (called.current) return;
    called.current = true;
    if (!sessionId) return setState("failed");
    api
      .post("/api/payment/confirm", { sessionId })
      .then((r) => setState(r.data.status === "paid" ? "paid" : "failed"))
      .catch(() => setState("failed"));
  }, [sessionId]);

  if (state === "loading") return <p>Confirming your payment...</p>;
  if (state === "failed")
    return (
      <>
        <h1 className="mb-4 text-2xl font-bold">
          We could not confirm this payment
        </h1>
        <p className="mb-4">If money was charged, it will be refunded.</p>
        <Link href="/appointments" className="text-teal-600">
          Back to appointments
        </Link>
      </>
    );
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Payment successful</h1>
      <Link href="/appointments" className="text-teal-600">
        View appointments
      </Link>
    </>
  );
}

export default function Page() {
  return (
    <div className="p-16 text-center">
      <Suspense fallback={<p>Loading...</p>}>
        <Result />
      </Suspense>
    </div>
  );
}
