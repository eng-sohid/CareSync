"use client";
import { Suspense } from "react";
import { CalendarCheck, Heart, LayoutDashboard, Receipt } from "lucide-react";
import DashboardShell, {
  type DashboardTab,
} from "@/components/dashboard/DashboardShell";
import PatientOverview from "@/components/patient/PatientOverview";
import AppointmentList from "@/components/appointments/AppointmentList";
import PaymentHistory from "@/components/patient/PaymentHistory";
import SavedSpecialists from "@/components/patient/SavedSpecialists";

const tabs: DashboardTab[] = [
  {
    id: "overview",
    label: "Overview",
    description: "Your next visit and a summary of your care.",
    icon: LayoutDashboard,
    render: () => <PatientOverview />,
  },
  {
    id: "appointments",
    label: "Appointments",
    description: "Pay to confirm a pending visit and find your prescriptions.",
    icon: CalendarCheck,
    render: () => <AppointmentList />,
  },
  {
    id: "payments",
    label: "Payments",
    description: "Your payment history and downloadable receipts.",
    icon: Receipt,
    render: () => <PaymentHistory />,
  },
  {
    id: "saved",
    label: "Saved specialists",
    description: "Doctors you saved for quick booking.",
    icon: Heart,
    render: () => <SavedSpecialists />,
  },
];

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto my-8 h-64 max-w-7xl animate-pulse rounded-card bg-line" />
      }
    >
      <DashboardShell role="patient" tabs={tabs} />
    </Suspense>
  );
}
