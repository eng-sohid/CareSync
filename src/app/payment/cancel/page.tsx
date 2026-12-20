import Link from "next/link";
import ResultCard from "@/components/payment/ResultCard";

export default function Page() {
  return (
    <ResultCard
      tone="info"
      title="Payment cancelled"
      actions={
        <Link
          href="/dashboard/patient?tab=appointments"
          className="btn btn-primary"
        >
          Go to appointments
        </Link>
      }
    >
      Your appointment is still pending. Pay any time from your appointments to
      confirm it.
    </ResultCard>
  );
}
