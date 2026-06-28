import type { ReactNode } from "react";

interface PageShellProps {
  children: ReactNode;
  className?: string;
}

export function PageShell({ children, className }: PageShellProps) {
  return <main className={className ?? "animate-in mx-auto w-full max-w-7xl px-4 py-10 md:px-8"}>{children}</main>;
}
