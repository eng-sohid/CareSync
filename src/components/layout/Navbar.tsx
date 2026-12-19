"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarCheck,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Sparkles,
  UserCog,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/authClient";
import Logo from "@/components/shared/Logo";
import ThemeToggle from "@/components/shared/ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/doctors", label: "Find Specialists" },
  { href: "/departments", label: "Clinics & Departments" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/ai-assistant", label: "AI Health Assistant" },
];

const roleStyle: Record<string, string> = {
  patient: "bg-ortho-soft text-ortho",
  operator: "bg-general-soft text-general",
  admin: "bg-neuro-soft text-neuro",
};

const item =
  "flex items-center gap-2.5 rounded-field px-3 py-2 text-left hover:bg-brand-soft";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);
  const user = session?.user;
  const role = user?.role ?? "patient";
  const close = () => {
    setMenu(false);
    setDrop(false);
  };

  useEffect(() => {
    if (!drop) return;
    const onClick = (e: MouseEvent) => {
      if (!dropRef.current?.contains(e.target as Node)) setDrop(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrop(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [drop]);

  async function logout() {
    const { error } = await authClient.signOut();
    if (error) return void toast.error("Logout failed. Please try again.");
    close();
    toast.success("You are logged out");
    router.push("/");
  }

  const linkClass = (href: string) =>
    `flex items-center gap-1.5 rounded-field px-3 py-2 font-medium hover:bg-brand-soft ${
      pathname === href ? "text-brand" : "text-ink"
    }`;

  const navLinks = links.map((l) => (
    <Link
      key={l.href}
      href={l.href}
      onClick={close}
      aria-current={pathname === l.href ? "page" : undefined}
      className={linkClass(l.href)}
    >
      {l.href === "/ai-assistant" && (
        <Sparkles size={16} className="text-neuro" />
      )}
      {l.label}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Logo onClick={close} />

        <div className="hidden items-center gap-1 lg:flex">{navLinks}</div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {isPending ? (
            <span className="h-9 w-24 animate-pulse rounded-full bg-line" />
          ) : user ? (
            <div className="relative" ref={dropRef}>
              <button
                onClick={() => setDrop(!drop)}
                aria-expanded={drop}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1 pr-3 hover:border-brand"
              >
                {user.image ? (
                  <img
                    src={user.image}
                    alt=""
                    className="h-8 w-8 rounded-full object-cover"
                  />
                ) : (
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand font-semibold text-on-brand">
                    {user.name.charAt(0)}
                  </span>
                )}
                <span className="hidden max-w-32 truncate font-medium sm:block">
                  {user.name}
                </span>
                <span
                  className={`hidden rounded-full px-2 py-0.5 text-xs font-semibold capitalize sm:block ${roleStyle[role] ?? roleStyle.patient}`}
                >
                  {role}
                </span>
                <ChevronDown size={16} className="text-muted" />
              </button>

              {drop && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 rounded-card border border-line bg-surface p-2 shadow-lg"
                >
                  <div className="mb-1 border-b border-line px-3 pb-2 pt-1">
                    <p className="truncate font-semibold">{user.name}</p>
                    <p className="truncate text-sm text-muted">{user.email}</p>
                    <span
                      className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${roleStyle[role] ?? roleStyle.patient}`}
                    >
                      {role}
                    </span>
                  </div>
                  <Link
                    href={`/dashboard/${role}`}
                    onClick={close}
                    className={item}
                  >
                    <LayoutDashboard size={18} /> Dashboard
                  </Link>
                  {role === "operator" && (
                    <Link
                      href="/dashboard/operator"
                      onClick={close}
                      className={item}
                    >
                      <CalendarCheck size={18} /> Schedule queue
                    </Link>
                  )}
                  {role === "patient" && (
                    <Link href="/appointments" onClick={close} className={item}>
                      <CalendarCheck size={18} /> My appointments
                    </Link>
                  )}
                  <Link href="/profile" onClick={close} className={item}>
                    <UserCog size={18} /> Profile settings
                  </Link>
                  <button
                    onClick={logout}
                    className={`${item} w-full text-cardio`}
                  >
                    <LogOut size={18} /> Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/signin"
                className="btn btn-outline hidden sm:inline-flex"
              >
                Login
              </Link>
              <Link href="/signup" className="btn btn-primary">
                Register
              </Link>
            </>
          )}
          <button
            onClick={() => setMenu(!menu)}
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            className="grid h-9 w-9 place-items-center rounded-field border border-line bg-surface lg:hidden"
          >
            {menu ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {menu && (
        <div className="border-t border-line bg-surface lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 p-3">
            {navLinks}
            {!user && !isPending && (
              <Link
                href="/signin"
                onClick={close}
                className="btn btn-outline mt-2 sm:hidden"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
