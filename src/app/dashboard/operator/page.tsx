"use client";
import { Suspense } from "react";
import { CalendarClock, TrendingUp, Users } from "lucide-react";
import DashboardShell, {
  type DashboardTab,
} from "@/components/dashboard/DashboardShell";
import ProfileStatus from "@/components/operator/ProfileStatus";
import EarningsChart from "@/components/operator/EarningsChart";
import PatientQueue from "@/components/operator/PatientQueue";
import ScheduleManager from "@/components/operator/ScheduleManager";

const tabs: DashboardTab[] = [
  {
    id: "overview",
    label: "Overview",
    description: "Your earnings, visits and patient ratings.",
    icon: TrendingUp,
    render: () => (
      <>
        <ProfileStatus />
        <EarningsChart />
      </>
    ),
  },
  {
    id: "patients",
    label: "Patients",
    description: "Run your queue, update progress and issue prescriptions.",
    icon: Users,
    render: () => <PatientQueue />,
  },
  {
    id: "schedule",
    label: "Schedule",
    description:
      "Keep your profile current and manage your consultation times.",
    icon: CalendarClock,
    render: () => <ScheduleManager />,
  },
];

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto my-8 h-64 max-w-7xl animate-pulse rounded-card bg-line" />
      }
    >
      <DashboardShell role="operator" tabs={tabs} />
    </Suspense>
  );
}
