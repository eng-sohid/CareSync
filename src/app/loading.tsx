export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="mx-auto max-w-7xl px-6 py-10"
    >
      <div className="h-10 w-72 animate-pulse rounded-field bg-line" />
      <div className="mt-3 h-5 w-96 max-w-full animate-pulse rounded-field bg-line" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-48 animate-pulse rounded-card bg-line" />
        ))}
      </div>
    </div>
  );
}
