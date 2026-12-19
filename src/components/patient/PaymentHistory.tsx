"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/axios";
import { dayLabel, t12 } from "@/lib/format";

type Payment = {
  _id: string;
  tranId: string;
  amount: number;
  amountCents: number;
  paidAt: string;
  patientName: string;
  doctorName: string;
  date: string;
  startTime: string;
  mode: string;
};

async function downloadReceipt(p: Payment) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  doc.setFontSize(20);
  doc.text("CareSync - Payment Receipt", 20, 25);
  doc.setFontSize(12);
  const lines = [
    `Transaction ID: ${p.tranId}`,
    `Patient: ${p.patientName}`,
    `Doctor: ${p.doctorName}`,
    `Appointment: ${p.date} at ${p.startTime} (${p.mode})`,
    `Consultation fee: BDT ${p.amount}`,
    `Card charged: USD ${(p.amountCents / 100).toFixed(2)}`,
    `Payment status: Paid`,
    `Paid on: ${new Date(p.paidAt).toLocaleString()}`,
  ];
  lines.forEach((line, i) => doc.text(line, 20, 45 + i * 10));
  doc.setFontSize(9);
  doc.text(
    "System generated receipt. CareSync does not replace professional medical advice.",
    20,
    45 + lines.length * 10 + 10,
  );
  doc.save(`caresync-receipt-${p.tranId.slice(-6)}.pdf`);
}

export default function PaymentHistory() {
  const [items, setItems] = useState<Payment[] | null>(null);

  useEffect(() => {
    api
      .get("/api/payments/mine")
      .then((r) => setItems(r.data))
      .catch(() => {
        setItems([]);
        toast.error("Could not load your payments");
      });
  }, []);

  if (items === null)
    return (
      <div className="space-y-3">
        {[0, 1].map((i) => (
          <div key={i} className="h-24 animate-pulse rounded-card bg-line" />
        ))}
      </div>
    );

  if (!items.length)
    return (
      <div className="card p-8">
        <h2 className="text-xl font-semibold">No payments yet</h2>
        <p className="mt-2 text-muted">
          Receipts appear here after you pay for a visit.
        </p>
        <Link
          href="/dashboard/patient?tab=appointments"
          className="btn btn-primary mt-5"
        >
          Go to appointments
        </Link>
      </div>
    );

  return (
    <ul className="space-y-3">
      {items.map((p) => (
        <li
          key={p._id}
          className="card flex flex-wrap items-center justify-between gap-4 p-5"
        >
          <div>
            <p className="text-lg font-semibold">{p.doctorName}</p>
            <p className="text-muted">
              {dayLabel(p.date)}, {t12(p.startTime)}
            </p>
            <p className="mt-1 text-sm text-muted">
              Paid {new Date(p.paidAt).toLocaleDateString("en-GB")} · {p.tranId}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <p className="font-display text-xl font-bold">৳{p.amount}</p>
            <button
              onClick={() =>
                downloadReceipt(p).catch(() =>
                  toast.error("Could not create the receipt"),
                )
              }
              className="btn btn-outline"
            >
              <Download size={16} /> Receipt
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
