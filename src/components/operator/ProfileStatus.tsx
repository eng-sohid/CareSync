"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/axios";

export default function ProfileStatus() {
  const [state, setState] = useState<
    "loading" | "none" | "pending" | "verified"
  >("loading");

  useEffect(() => {
    api
      .get("/api/operator/profile")
      .then((r) =>
        setState(
          !r.data || !r.data.licenseUrl
            ? "none"
            : r.data.verified
              ? "verified"
              : "pending",
        ),
      )
      .catch(() => setState("verified"));
  }, []);

  if (state === "loading" || state === "verified") return null;
  return (
    <div className="mb-6 rounded-card bg-peds-soft p-5 text-peds">
      {state === "none" ? (
        <>
          <p className="font-semibold">
            Complete your profile to start receiving patients
          </p>
          <p className="mt-1">
            Add your department, city, clinic, fee and medical license. An admin
            will then review it.
          </p>
          <Link
            href="/dashboard/operator?tab=schedule"
            className="btn btn-primary mt-3"
          >
            Complete profile
          </Link>
        </>
      ) : (
        <>
          <p className="font-semibold">
            Your profile is waiting for admin review
          </p>
          <p className="mt-1">
            Patients cannot find you until it is approved. You can add slots in
            the meantime.
          </p>
        </>
      )}
    </div>
  );
}
