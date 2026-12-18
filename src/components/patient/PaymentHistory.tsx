"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/axios";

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
  const [items, setItems] = useState<Payment[]>([]);

  useEffect(() => {
    api
      .get("/api/payments/mine")
      .then((r) => setItems(r.data))
      .catch(() => toast.error("Could not load payments"));
  }, []);

  if (!items.length) return <p>No payments yet.</p>;
  return (
    <ul className="space-y-3">
      {items.map((p) => (
        <li
          key={p._id}
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
        >
          <div>
            <p className="font-semibold">{p.doctorName}</p>
            <p>
              {p.date} · {p.startTime} · ৳{p.amount}
            </p>
            <p className="text-sm">
              Paid on {new Date(p.paidAt).toLocaleDateString()} · {p.tranId}
            </p>
          </div>
          <button
            onClick={() =>
              downloadReceipt(p).catch(() =>
                toast.error("Could not create receipt"),
              )
            }
            className="rounded bg-teal-600 px-4 py-2 text-white"
          >
            Download receipt
          </button>
        </li>
      ))}
    </ul>
  );
}
