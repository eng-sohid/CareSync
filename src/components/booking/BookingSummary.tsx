import { dayLabel, t12 } from "@/lib/format";
import type { Slot } from "./SlotSelector";

export default function BookingSummary({
  doctorName,
  slot,
  canBook,
  submitting,
  symptoms,
  onSymptoms,
  onBook,
}: {
  doctorName?: string;
  slot?: Slot;
  canBook: boolean;
  submitting: boolean;
  symptoms: string;
  onSymptoms: (v: string) => void;
  onBook: () => void;
}) {
  return (
    <div className="card space-y-4 p-6">
      <h2 className="text-xl font-semibold">Your appointment</h2>
      {slot ? (
        <dl className="space-y-2">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Doctor</dt>
            <dd className="text-right font-medium">{doctorName}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">When</dt>
            <dd className="text-right font-medium">
              {dayLabel(slot.date)}, {t12(slot.startTime)} – {t12(slot.endTime)}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Visit type</dt>
            <dd className="font-medium">
              {slot.mode === "online" ? "Online" : "In person"}
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-line pt-3">
            <dt className="font-semibold">Fee</dt>
            <dd className="font-display text-xl font-bold">৳{slot.fee}</dd>
          </div>
        </dl>
      ) : (
        <p className="text-muted">
          Pick a time on the left to see your booking details.
        </p>
      )}

      <div>
        <label htmlFor="symptoms" className="mb-1.5 block font-medium">
          What brings you in?{" "}
          <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="symptoms"
          rows={4}
          maxLength={500}
          value={symptoms}
          onChange={(e) => onSymptoms(e.target.value)}
          disabled={!canBook}
          placeholder="Describe your symptoms and how long you have had them"
          className="field"
        />
        <p className="mt-1 text-sm text-muted">
          Your doctor sees this before the visit. {symptoms.length}/500
        </p>
      </div>

      {!canBook && (
        <p className="rounded-field bg-peds-soft p-3 text-sm text-peds">
          Only patient accounts can book appointments. Log in with a patient
          account to continue.
        </p>
      )}
      <button
        onClick={onBook}
        disabled={!slot || !canBook || submitting}
        className="btn btn-primary w-full"
      >
        {submitting ? "Requesting..." : "Request appointment"}
      </button>
      <p className="text-sm text-muted">
        Next, pay from My appointments to confirm your time.
      </p>
    </div>
  );
}
