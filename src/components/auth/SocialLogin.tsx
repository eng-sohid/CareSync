"use client";
import { authClient } from "@/lib/authClient";

export default function SocialLogin() {
  return (
    <button
      type="button"
      onClick={() =>
        authClient.signIn.social({ provider: "google", callbackURL: "/" })
      }
      className="w-full rounded-lg border p-3 font-medium"
    >
      Continue with Google
    </button>
  );
}
