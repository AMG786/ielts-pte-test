import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  actions,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-2">
        {eyebrow ? (
          <div
            className="text-xs font-semibold uppercase tracking-[0.14em] text-primary"
            style={{
              animation:
                "fade-in-up 620ms cubic-bezier(0.2, 0.75, 0.25, 1) both",
            }}
          >
            {eyebrow}
          </div>
        ) : null}
        <h1
          className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl"
          style={{
            animation:
              "fade-in-up 620ms cubic-bezier(0.2, 0.75, 0.25, 1) both 100ms",
            animationFillMode: "both",
          }}
        >
          {title}
        </h1>
        {description ? (
          <p
            className="max-w-3xl text-sm text-slate-700 md:text-base"
            style={{
              animation:
                "fade-in-up 620ms cubic-bezier(0.2, 0.75, 0.25, 1) both 200ms",
              animationFillMode: "both",
            }}
          >
            {description}
          </p>
        ) : null}
      </div>
      {actions ? (
        <div
          className="flex items-center gap-3"
          style={{
            animation:
              "fade-in-up 620ms cubic-bezier(0.2, 0.75, 0.25, 1) both 300ms",
            animationFillMode: "both",
          }}
        >
          {actions}
        </div>
      ) : null}
    </div>
  );
}
