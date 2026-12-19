"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import DepartmentBadge from "@/components/shared/DepartmentBadge";
import SectionHeading from "@/components/shared/SectionHeading";

const reviews = [
  {
    name: "Rafiq Uddin",
    city: "Dhaka",
    department: "Cardiology",
    text: "I found a cardiologist, saw the fee up front and had a slot the same evening.",
  },
  {
    name: "Sumaiya Akter",
    city: "Sylhet",
    department: "Dermatology",
    text: "The online visit saved me a long trip. My prescription was in my account right after.",
  },
  {
    name: "Arif Hossain",
    city: "Khulna",
    department: "General Medicine",
    text: "Booking and paying took a few minutes, and the time I picked was the time I got.",
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const move = (n: number) => setI((i + n + reviews.length) % reviews.length);
  const r = reviews[i];

  return (
    <section className="mx-auto max-w-3xl px-6 py-14">
      <SectionHeading title="What patients say" />
      <figure aria-live="polite" className="card p-8">
        <blockquote className="font-display text-2xl font-semibold leading-snug">
          {r.text}
        </blockquote>
        <figcaption className="mt-5 flex flex-wrap items-center gap-3">
          <span className="font-semibold">{r.name}</span>
          <span className="text-muted">{r.city}</span>
          <DepartmentBadge name={r.department} />
        </figcaption>
      </figure>
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          onClick={() => move(-1)}
          aria-label="Previous review"
          className="btn btn-outline px-3"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="text-sm text-muted">
          {i + 1} of {reviews.length}
        </span>
        <button
          onClick={() => move(1)}
          aria-label="Next review"
          className="btn btn-outline px-3"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
