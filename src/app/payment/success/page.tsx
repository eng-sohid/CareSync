import Link from "next/link";

export default function Page() {
  return (
    <div className="p-16 text-center">
      <h1 className="mb-4 text-2xl font-bold">Payment successful</h1>
      <Link href="/appointments" className="text-teal-600">
        View appointments
      </Link>
    </div>
  );
}
