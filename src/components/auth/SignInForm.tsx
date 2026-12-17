"use client";
import { type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/authClient";
import SocialLogin from "./SocialLogin";

export default function SignInForm() {
  const router = useRouter();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const { error } = await authClient.signIn.email({
      email: String(f.get("email")),
      password: String(f.get("password")),
    });
    if (error) return void toast.error(error.message ?? "Login failed");
    toast.success("Welcome back");
    router.push("/");
  }

  const input = "w-full rounded-lg border bg-transparent p-3";

  return (
    <div className="mx-auto max-w-md space-y-4 p-6">
      <h1 className="text-2xl font-bold">Login to CareSync</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className={input}
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          className={input}
        />
        <button className="w-full rounded-lg bg-teal-600 p-3 text-white">
          Login
        </button>
      </form>
      <SocialLogin />
      <p>
        New here?{" "}
        <Link href="/signup" className="text-teal-600">
          Register
        </Link>
      </p>
    </div>
  );
}
