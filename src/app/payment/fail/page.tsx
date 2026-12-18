import Link from "next/link";

export default function Page() {
  return (
    <div className="p-16 text-center">
      <h1 className="mb-4 text-2xl font-bold">Payment failed</h1>
      <p className="mb-4">No money was taken. Please try again.</p>
      <Link href="/appointments" className="text-teal-600">
        Back to appointments
      </Link>
    </div>
  );
}
