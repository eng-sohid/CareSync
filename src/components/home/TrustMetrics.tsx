"use client";
import { useState } from "react";

const reviews = [
  {
    name: "Rafiq, Dhaka",
    text: "Booking a cardiologist took only a few minutes.",
  },
  {
    name: "Sumaiya, Sylhet",
    text: "The online consultation saved me a long trip.",
  },
  { name: "Arif, Khulna", text: "Fees were clear before I paid." },
];

export default function TrustMetrics() {
  const [i, setI] = useState(0);
  const move = (n: number) => setI((i + n + reviews.length) % reviews.length);

  return (
    <section className="mx-auto max-w-3xl p-6 text-center">
      <div className="mb-8 flex justify-center gap-12 text-2xl font-bold text-teal-600">
        <p>10,000+ Consultations</p>
        <p>98.4% Satisfaction</p>
      </div>
      <blockquote className="text-lg">{reviews[i].text}</blockquote>
      <p className="mt-2 opacity-70">{reviews[i].name}</p>
      <div className="mt-4 flex justify-center gap-3">
        <button onClick={() => move(-1)} className="rounded border px-4 py-1">
          Previous
        </button>
        <button onClick={() => move(1)} className="rounded border px-4 py-1">
          Next
        </button>
      </div>
    </section>
  );
}
