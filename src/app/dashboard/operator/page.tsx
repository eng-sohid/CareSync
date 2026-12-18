"use client";
import { useState } from "react";
import ScheduleManager from "@/components/operator/ScheduleManager";
import PatientQueue from "@/components/operator/PatientQueue";
import EarningsChart from "@/components/operator/EarningsChart";

const tabs = ["Schedule", "Patients", "Earnings"];

export default function Page() {
  const [tab, setTab] = useState("Schedule");
  return (
    <section className="mx-auto max-w-4xl p-6">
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
      {tab === "Schedule" && <ScheduleManager />}
      {tab === "Patients" && <PatientQueue />}
      {tab === "Earnings" && <EarningsChart />}
    </section>
  );
}
