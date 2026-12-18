import Link from "next/link";

export default function Page() {
  return (
    <div className="p-16 text-center">
      <h1 className="mb-4 text-2xl font-bold">Payment cancelled</h1>
      <p className="mb-4">
        Your appointment is still pending. You can pay anytime from your
        appointments.
      </p>
      <Link href="/appointments" className="text-teal-600">
        Back to appointments
      </Link>
    </div>
  );
}
