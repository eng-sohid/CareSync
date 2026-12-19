"use client";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/authClient";

export default function SocialLogin() {
  return (
    <>
      <div className="my-5 flex items-center gap-3 text-sm text-muted">
        <span className="h-px flex-1 bg-line" />
        or
        <span className="h-px flex-1 bg-line" />
      </div>
      <button
        type="button"
        onClick={() =>
          authClient.signIn.social({ provider: "google", callbackURL: "/" })
        }
        className="btn btn-outline w-full"
      >
        <FcGoogle size={20} /> Continue with Google
      </button>
    </>
  );
}
