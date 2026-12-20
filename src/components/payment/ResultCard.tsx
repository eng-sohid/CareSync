import type { ReactNode } from "react";
import { CircleCheck, CircleX, Info } from "lucide-react";

const tones = {
  success: { Icon: CircleCheck, box: "bg-general-soft text-general" },
  error: { Icon: CircleX, box: "bg-cardio-soft text-cardio" },
  info: { Icon: Info, box: "bg-peds-soft text-peds" },
};

export default function ResultCard({
  tone,
  title,
  children,
  actions,
}: {
  tone: keyof typeof tones;
  title: string;
  children: ReactNode;
  actions: ReactNode;
}) {
  const { Icon, box } = tones[tone];
  return (
    <div className="mx-auto max-w-lg px-6 py-16">
      <div className="card p-8 text-center">
        <span
          className={`mx-auto grid h-16 w-16 place-items-center rounded-full ${box}`}
        >
          <Icon size={32} />
        </span>
        <h1 className="mt-5 text-3xl font-bold">{title}</h1>
        <div className="mt-2 text-muted">{children}</div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {actions}
        </div>
      </div>
    </div>
  );
}
