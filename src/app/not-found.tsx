import Link from "next/link";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-6 py-20 text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-peds-soft text-peds">
        <SearchX size={32} />
      </span>
      <h1 className="mt-5 text-4xl font-bold">We could not find that page</h1>
      <p className="mt-2 text-muted">
        The link may be old or mistyped. Try finding a specialist instead.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Go home
        </Link>
        <Link href="/doctors" className="btn btn-outline">
          Find a specialist
        </Link>
      </div>
    </div>
  );
}
