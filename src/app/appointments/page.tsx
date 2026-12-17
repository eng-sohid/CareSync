import AppointmentList from "@/components/appointments/AppointmentList";

export default function Page() {
  return (
    <section className="mx-auto max-w-3xl p-6">
      <h1 className="mb-6 text-2xl font-bold">My Appointments</h1>
      <AppointmentList />
    </section>
  );
}
