"use client";
import { Suspense } from "react";
import { CreditCard, LayoutDashboard, Stethoscope, Users } from "lucide-react";
import DashboardShell, {
  type DashboardTab,
} from "@/components/dashboard/DashboardShell";
import AdminPanel from "@/components/admin/AdminPanel";

const tabs: DashboardTab[] = [
  {
    id: "overview",
    label: "Overview",
    description: "Platform revenue, users and demand across specialties.",
    icon: LayoutDashboard,
    render: () => <AdminPanel view="overview" />,
  },
  {
    id: "doctors",
    label: "Doctors",
    description: "Approve new doctors and suspend listings when needed.",
    icon: Stethoscope,
    render: () => <AdminPanel view="doctors" />,
  },
  {
    id: "users",
    label: "Users",
    description: "See everyone on the platform and change their role.",
    icon: Users,
    render: () => <AdminPanel view="users" />,
  },
  {
    id: "payments",
    label: "Transactions",
    description: "Every payment processed through Stripe.",
    icon: CreditCard,
    render: () => <AdminPanel view="payments" />,
  },
];

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto my-8 h-64 max-w-7xl animate-pulse rounded-card bg-line" />
      }
    >
      <DashboardShell role="admin" tabs={tabs} />
    </Suspense>
  );
}
