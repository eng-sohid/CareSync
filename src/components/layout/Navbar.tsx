"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HeartPulse, Menu, X } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/authClient";
import ThemeToggle from "@/components/shared/ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/doctors", label: "Find Specialists" },
  { href: "/departments", label: "Clinics & Departments" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/ai-assistant", label: "AI Health Assistant" },
];

export default function Navbar() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const user = session?.user;
  const role = user?.role ?? "patient";
  const close = () => {
    setMenu(false);
    setDrop(false);
  };

  async function logout() {
    const { error } = await authClient.signOut();
    if (error) return void toast.error("Logout failed");
    close();
    toast.success("Logged out");
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 p-4">
        <Link
          href="/"
          onClick={close}
          className="flex items-center gap-2 text-xl font-bold text-teal-600"
        >
          <HeartPulse /> CareSync
        </Link>

        <div
          className={`${menu ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-4 border-b bg-background p-4 lg:static lg:flex lg:w-auto lg:flex-row lg:border-0 lg:p-0`}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              className="hover:text-teal-600"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {isPending ? null : user ? (
            <div className="relative">
              <button
                onClick={() => setDrop(!drop)}
                className="flex items-center gap-2"
              >
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                ) : (
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-teal-600 text-white">
                    {user.name.charAt(0)}
                  </span>
                )}
                <span className="hidden sm:block">{user.name}</span>
                <span className="rounded-full bg-teal-100 px-2 text-xs capitalize text-teal-800">
                  {role}
                </span>
              </button>
              {drop && (
                <div className="absolute right-0 mt-2 flex w-48 flex-col rounded-lg border bg-background p-2 shadow-lg">
                  <Link
                    href={`/dashboard/${role}`}
                    onClick={close}
                    className="p-2"
                  >
                    Dashboard
                  </Link>
                  {role === "operator" && (
                    <Link
                      href="/dashboard/operator"
                      onClick={close}
                      className="p-2"
                    >
                      Schedule Queue
                    </Link>
                  )}
                  {role === "patient" && (
                    <Link href="/appointments" onClick={close} className="p-2">
                      My Appointments
                    </Link>
                  )}
                  <Link href="/profile" onClick={close} className="p-2">
                    Profile Settings
                  </Link>
                  <button
                    onClick={logout}
                    className="p-2 text-left text-red-600"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/signin" className="font-medium">
                Login
              </Link>
              <Link
                href="/signup"
                className="rounded-lg bg-teal-600 px-4 py-2 text-white"
              >
                Register
              </Link>
            </>
          )}
          <button
            onClick={() => setMenu(!menu)}
            className="lg:hidden"
            aria-label="Toggle menu"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
    </header>
  );
}
