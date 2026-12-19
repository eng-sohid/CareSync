"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/authClient";
import PasswordField from "./PasswordField";
import SocialLogin from "./SocialLogin";

export default function SignInForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setLoading(true);
    const { data, error } = await authClient.signIn.email({
      email: String(f.get("email")),
      password: String(f.get("password")),
    });
    setLoading(false);
    if (error)
      return void toast.error(
        error.message ?? "Login failed. Check your email and password.",
      );
    toast.success("Welcome back");
    const role = (data?.user as { role?: string } | undefined)?.role;
    router.push(
      role === "operator" || role === "admin" ? `/dashboard/${role}` : "/",
    );
    router.refresh();
  }

  return (
    <>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="mb-1.5 block font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="field"
          />
        </div>
        <PasswordField autoComplete="current-password" />
        <button disabled={loading} className="btn btn-primary w-full">
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      <SocialLogin />
      <p className="mt-6 text-center text-muted">
        New to CareSync?{" "}
        <Link
          href="/signup"
          className="font-semibold text-brand hover:underline"
        >
          Create an account
        </Link>
      </p>
    </>
  );
}
