"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/authClient";
import SocialLogin from "./SocialLogin";

export default function SignUpForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<
      string,
      string
    >;
    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: f.name,
      email: f.email,
      password: f.password,
      image: f.image || undefined,
      role: f.role,
    });
    setLoading(false);
    if (error) return void toast.error(error.message ?? "Registration failed");
    toast.success("Account created");
    router.push("/");
  }

  const input = "w-full rounded-lg border bg-transparent p-3";

  return (
    <div className="mx-auto max-w-md space-y-4 p-6">
      <h1 className="text-2xl font-bold">Create your CareSync account</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input name="name" placeholder="Full name" required className={input} />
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
          minLength={6}
          required
          className={input}
        />
        <input
          name="image"
          type="url"
          placeholder="Profile image URL"
          className={input}
        />
        <select name="role" className={input}>
          <option value="patient">Patient</option>
          <option value="operator">Doctor / Clinic</option>
        </select>
        <button
          disabled={loading}
          className="w-full rounded-lg bg-teal-600 p-3 text-white"
        >
          {loading ? "Please wait..." : "Register"}
        </button>
      </form>
      <SocialLogin />
      <p>
        Already have an account?{" "}
        <Link href="/signin" className="text-teal-600">
          Login
        </Link>
      </p>
    </div>
  );
}
