const blocks = [
  ["Our Vision", "Specialist care within reach of every family in Bangladesh."],
  [
    "Our Mission",
    "Make booking simple, with clear schedules and transparent fees.",
  ],
  [
    "Advisory Team",
    "Senior clinicians in cardiology, pediatrics and general medicine guide our standards.",
  ],
  [
    "Partner Centers",
    "Green Life Care (Dhaka), Port City Clinic (Chattogram), Surma Diagnostics (Sylhet).",
  ],
  [
    "Clinical Standards",
    "Doctor licences are reviewed before listing, and patient data is kept private.",
  ],
];

export default function Page() {
  return (
    <section className="mx-auto max-w-5xl p-6">
      <h1 className="mb-6 text-3xl font-bold">About CareSync</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {blocks.map(([title, text]) => (
          <div key={title} className="rounded-xl border p-5">
            <h2 className="mb-2 font-semibold text-teal-600">{title}</h2>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
