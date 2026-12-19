"use client";
import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { authClient } from "@/lib/authClient";

export type DashboardTab = {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
  render: () => ReactNode;
};

const roleStyle: Record<string, string> = {
  patient: "bg-ortho-soft text-ortho",
  operator: "bg-general-soft text-general",
  admin: "bg-neuro-soft text-neuro",
};

export default function DashboardShell({
  role,
  tabs,
}: {
  role: "patient" | "operator" | "admin";
  tabs: DashboardTab[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const userRole = user?.role ?? "patient";

  useEffect(() => {
    if (isPending) return;
    if (!user) router.replace("/signin");
    else if (userRole !== role) router.replace(`/dashboard/${userRole}`);
  }, [isPending, user, userRole, role, router]);

  if (isPending || !user || userRole !== role)
    return (
      <div className="mx-auto my-8 h-64 max-w-7xl animate-pulse rounded-card bg-line" />
    );

  const active = tabs.find((t) => t.id === params.get("tab")) ?? tabs[0];

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[16rem_1fr]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="card p-3 lg:p-4">
          <div className="mb-4 hidden items-center gap-3 border-b border-line pb-4 lg:flex">
            {user.image ? (
              <img
                src={user.image}
                alt=""
                className="h-11 w-11 rounded-full object-cover"
              />
            ) : (
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand font-semibold text-on-brand">
                {user.name.charAt(0)}
              </span>
            )}
            <div className="min-w-0">
              <p className="truncate font-semibold">{user.name}</p>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${roleStyle[role]}`}
              >
                {role}
              </span>
            </div>
          </div>
          <nav
            aria-label="Dashboard"
            className="flex gap-1 overflow-x-auto lg:flex-col"
          >
            {tabs.map((t) => {
              const on = t.id === active.id;
              return (
                <Link
                  key={t.id}
                  href={`${pathname}?tab=${t.id}`}
                  scroll={false}
                  aria-current={on ? "page" : undefined}
                  className={`flex shrink-0 items-center gap-2.5 rounded-field px-3 py-2.5 font-medium ${
                    on ? "bg-brand-soft text-brand" : "hover:bg-line"
                  }`}
                >
                  <t.icon size={18} />
                  {t.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="mb-6">
          <h1 className="text-3xl font-bold">{active.label}</h1>
          <p className="mt-1 text-muted">{active.description}</p>
        </header>
        <div key={active.id}>{active.render()}</div>
      </div>
    </div>
  );
}
