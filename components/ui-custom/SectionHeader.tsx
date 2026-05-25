import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  tone?: "default" | "inverse";
}

export function SectionHeader({ eyebrow, title, description, action, tone = "default" }: SectionHeaderProps) {
  const inverse = tone === "inverse";

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className={inverse ? "text-xs font-bold uppercase tracking-[0.18em] text-accent-gold" : "text-xs font-bold uppercase tracking-[0.18em] text-primary"}>
            {eyebrow}
          </p>
        ) : null}
        <h2 className={inverse ? "mt-2 text-2xl font-bold tracking-normal text-white sm:text-3xl" : "mt-2 text-2xl font-bold tracking-normal text-gray-950 sm:text-3xl"}>{title}</h2>
        {description ? (
          <p className={inverse ? "mt-2 text-sm leading-6 text-white/75 sm:text-base" : "mt-2 text-sm leading-6 text-gray-500 sm:text-base"}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
