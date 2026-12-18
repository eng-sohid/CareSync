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
    return <p className="p-10 text-center">Loading...</p>;
  return (
    <section className="mx-auto max-w-3xl p-6">
      <h1 className="mb-6 text-2xl font-bold">My Appointments</h1>
      <AppointmentList />
    </section>
  );
}
