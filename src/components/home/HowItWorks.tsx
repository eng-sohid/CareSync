const steps = [
  "Find Doctor",
  "Pick Slot",
  "Instant Payment",
  "Get Consultation",
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl scroll-mt-20 p-6">
      <h2 className="mb-6 text-2xl font-bold">How CareSync Works</h2>
      <ol className="grid gap-4 md:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s} className="rounded-xl border p-6">
            <span className="text-3xl font-bold text-teal-600">{i + 1}</span>
            <p className="mt-2 font-medium">{s}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
