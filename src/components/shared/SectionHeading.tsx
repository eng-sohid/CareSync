import Link from "next/link";

export default function SectionHeading({
  title,
  description,
  href,
  linkLabel = "View all",
}: {
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-3xl font-bold">{title}</h2>
        {description && (
          <p className="mt-1 max-w-prose text-muted">{description}</p>
        )}
      </div>
      {href && (
        <Link href={href} className="font-semibold text-brand hover:underline">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
