const metrics = [
  { value: "10,000+", label: "Consultations completed" },
  { value: "98.4%", label: "Patient satisfaction" },
  { value: "5 cities", label: "Dhaka, Chattogram, Sylhet, Rajshahi, Khulna" },
];

export default function TrustMetrics() {
  return (
    <section className="mt-8 bg-[#0c1c2c] text-white">
      <dl className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:grid-cols-3">
        {metrics.map((m) => (
          <div key={m.label}>
            <dd className="font-display text-4xl font-bold">{m.value}</dd>
            <dt className="mt-1 text-[#b8c9d6]">{m.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
