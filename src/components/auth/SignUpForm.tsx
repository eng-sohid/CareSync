"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/authClient";
import PasswordField from "./PasswordField";
import SocialLogin from "./SocialLogin";

const roles = [
  { value: "patient", title: "Patient", text: "Book and track visits" },
  {
    value: "operator",
    title: "Doctor or clinic",
    text: "Manage slots and patients",
  },
];

export default function SignUpForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<
      string,
      string
    >;
    if (
      f.password.length < 6 ||
      !/[A-Z]/.test(f.password) ||
      !/[a-z]/.test(f.password)
    )
      return void toast.error(
        "Password needs 6 characters with an uppercase and a lowercase letter",
      );

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: f.name,
      email: f.email,
      password: f.password,
      image: f.image || undefined,
      role: f.role,
    });
    setLoading(false);
    if (error)
      return void toast.error(
        error.message ?? "Registration failed. Please try again.",
      );
    toast.success("Account created");
    router.push(f.role === "operator" ? "/dashboard/operator" : "/");
    router.refresh();
  }

  return (
    <>
      <form onSubmit={onSubmit} className="space-y-4">
        <fieldset>
          <legend className="mb-1.5 font-medium">I am registering as</legend>
          <div className="grid grid-cols-2 gap-3">
            {roles.map((r) => (
              <label key={r.value}>
                <input
                  type="radio"
                  name="role"
                  value={r.value}
                  defaultChecked={r.value === "patient"}
                  className="peer sr-only"
                />
                <span className="block cursor-pointer rounded-card border border-line bg-surface p-3 peer-checked:border-brand peer-checked:bg-brand-soft peer-focus-visible:outline-2 peer-focus-visible:outline-brand">
                  <span className="block font-semibold">{r.title}</span>
                  <span className="block text-sm text-muted">{r.text}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="name" className="mb-1.5 block font-medium">
            Full name
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            className="field"
          />
        </div>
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
        <PasswordField showRules autoComplete="new-password" />
        <div>
          <label htmlFor="image" className="mb-1.5 block font-medium">
            Profile image link{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="image"
            name="image"
            type="url"
            placeholder="https://"
            className="field"
          />
        </div>
        <button disabled={loading} className="btn btn-primary w-full">
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>
      <SocialLogin />
      <p className="mt-6 text-center text-muted">
        Already have an account?{" "}
        <Link
          href="/signin"
          className="font-semibold text-brand hover:underline"
        >
          Login
        </Link>
      </p>
    </>
  );
}
