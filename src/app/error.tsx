"use client";
import { useEffect } from "react";
import Link from "next/link";
import { TriangleAlert } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-lg px-6 py-20 text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-cardio-soft text-cardio">
        <TriangleAlert size={32} />
      </span>
      <h1 className="mt-5 text-4xl font-bold">Something went wrong</h1>
      <p className="mt-2 text-muted">
        This page could not load. Try again, and if it keeps happening, come
        back in a few minutes.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button onClick={reset} className="btn btn-primary">
          Try again
        </button>
        <Link href="/" className="btn btn-outline">
          Go home
        </Link>
      </div>
    </div>
  );
}
