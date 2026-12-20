"use client";
import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/authClient";
import { api } from "@/lib/axios";
import { initials } from "@/lib/format";
import { departmentStyle } from "@/lib/departments";
import type { Doctor } from "@/components/doctors/DoctorCard";
import DepartmentBadge from "@/components/shared/DepartmentBadge";
import SlotSelector, { type Slot } from "./SlotSelector";
import BookingSummary from "./BookingSummary";

export default function BookingForm({ doctorId }: { doctorId: string }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const canBook = (session?.user?.role ?? "patient") === "patient";

  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [missing, setMissing] = useState(false);
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [selectedId, setSelectedId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [symptoms, setSymptoms] = useState("");

  const loadSlots = () =>
    api
      .get("/api/slots", { params: { doctorId } })
      .then((r) => setSlots(r.data))
      .catch(() => {
        setSlots([]);
        toast.error("Could not load available times");
      });

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/doctors/${doctorId}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setDoctor)
      .catch(() => setMissing(true));
    loadSlots();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doctorId]);

  async function book() {
    if (!selectedId) return;
    setSubmitting(true);
    try {
      await api.post("/api/appointments", { slotId: selectedId, symptoms });
      toast.success("Appointment requested. Pay to confirm it.");
      router.push("/appointments");
    } catch (err: unknown) {
      toast.error(
        isAxiosError<{ message?: string }>(err)
          ? (err.response?.data?.message ?? "Booking failed. Please try again.")
          : "Booking failed. Please try again.",
      );
      setSelectedId("");
      loadSlots();
    } finally {
      setSubmitting(false);
    }
  }

  if (missing)
    return (
      <div className="card p-8">
        <h2 className="text-xl font-semibold">We could not find this doctor</h2>
        <p className="mt-2 text-muted">
          The profile may have been removed or is not verified.
        </p>
        <Link href="/doctors" className="btn btn-primary mt-5">
          Browse specialists
        </Link>
      </div>
    );

  const slot = slots?.find((s) => s._id === selectedId);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-8">
        {doctor ? (
          <div className="card flex flex-wrap items-center gap-5 p-6">
            <span
              className={`grid h-20 w-20 place-items-center rounded-card font-display text-3xl font-bold ${departmentStyle(doctor.department).chip}`}
            >
              {initials(doctor.name)}
            </span>
            <div className="min-w-0 flex-1">
              <h1 className="text-3xl font-bold">{doctor.name}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <DepartmentBadge name={doctor.department} />
                <span className="text-muted">{doctor.location}</span>
                <span className="flex items-center gap-1 font-medium">
                  <Star size={16} className="fill-peds text-peds" />
                  {doctor.rating ? doctor.rating : "New"}
                </span>
              </div>
            </div>
            <p>
              <span className="font-display text-2xl font-bold">
                ৳{doctor.fee}
              </span>{" "}
              <span className="text-muted">per visit</span>
            </p>
          </div>
        ) : (
          <div className="h-32 animate-pulse rounded-card bg-line" />
        )}

        <section>
          <h2 className="mb-4 text-2xl font-semibold">Choose a time</h2>
          {slots === null ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="h-24 animate-pulse rounded-card bg-line"
                />
              ))}
            </div>
          ) : slots.length === 0 ? (
            <div className="card p-8">
              <h3 className="text-lg font-semibold">No open times right now</h3>
              <p className="mt-2 text-muted">
                This doctor has not added new slots yet. Try another specialist
                in the same department.
              </p>
              <Link
                href={
                  doctor
                    ? `/doctors?department=${encodeURIComponent(doctor.department)}`
                    : "/doctors"
                }
                className="btn btn-primary mt-5"
              >
                See similar specialists
              </Link>
            </div>
          ) : (
            <SlotSelector
              slots={slots}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          )}
        </section>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <BookingSummary
          doctorName={doctor?.name}
          slot={slot}
          canBook={canBook}
          submitting={submitting}
          symptoms={symptoms}
          onSymptoms={setSymptoms}
          onBook={book}
        />
      </aside>
    </div>
  );
}
