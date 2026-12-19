"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AppointmentList from "@/components/appointments/AppointmentList";
import { authClient } from "@/lib/authClient";

export default function Page() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const role = session?.user?.role;
  const isPatient = !role || role === "patient";

  useEffect(() => {
    if (role && role !== "patient") router.replace(`/dashboard/${role}`);
  }, [role, router]);

  if (isPending || !isPatient)
    return (
      <div className="mx-auto h-40 max-w-3xl animate-pulse rounded-card bg-line" />
    );

  return (
    <section className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-4xl font-bold">My appointments</h1>
      <p className="mb-8 mt-2 text-muted">
        Pay to confirm a pending visit, and find your prescriptions here.
      </p>
      <AppointmentList />
    </section>
  );
}
