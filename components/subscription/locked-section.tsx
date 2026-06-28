import type { ReactNode } from "react";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LockedSectionProps {
  title: string;
  description: string;
  isLocked: boolean;
  children: ReactNode;
}

export function LockedSection({ title, description, isLocked, children }: LockedSectionProps) {
  return (
    <section className="relative">
      {children}
      {isLocked ? (
        <div className="locked-overlay flex flex-col items-center justify-center gap-3 text-center">
          <div className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700">
            <Lock className="h-3.5 w-3.5" strokeWidth={1.8} />
            Pro feature
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
            <p className="max-w-xs text-xs text-slate-700">{description}</p>
          </div>
          <Button variant="outline" size="sm" type="button">
            Upgrade to unlock
          </Button>
        </div>
      ) : null}
    </section>
  );
}
