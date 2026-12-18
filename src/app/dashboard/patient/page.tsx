"use client";
import { useState } from "react";
import AppointmentList from "@/components/appointments/AppointmentList";
import PaymentHistory from "@/components/patient/PaymentHistory";

const tabs = ["Appointments", "Payments"];

export default function Page() {
  const [tab, setTab] = useState("Appointments");
  return (
    <section className="mx-auto max-w-3xl p-6">
      <div className="mb-6 flex gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-4 py-2 ${tab === t ? "bg-teal-600 text-white" : "border"}`}
          >
            {t}
          </button>
        ))}
      </div>
      {tab === "Appointments" ? <AppointmentList /> : <PaymentHistory />}
    </section>
  );
}
