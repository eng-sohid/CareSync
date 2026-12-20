import Link from "next/link";
import ResultCard from "@/components/payment/ResultCard";

export default function Page() {
  return (
    <ResultCard
      tone="error"
      title="Payment did not go through"
      actions={
        <Link
          href="/dashboard/patient?tab=appointments"
          className="btn btn-primary"
        >
          Try again
        </Link>
      }
    >
      No money was taken. Your appointment is still pending, so you can pay
      again from your appointments.
    </ResultCard>
  );
}
