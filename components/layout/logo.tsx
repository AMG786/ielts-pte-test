import Link from "next/link";
import { Circle, Goal } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-3 transition-transform duration-300 hover:scale-[1.02]", className)}>
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-indigo-200/70 bg-gradient-to-br from-white via-indigo-50 to-cyan-50 shadow-sm">
        <Circle className="h-7 w-7 text-indigo-300" strokeWidth={1.5} />
        <Goal className="absolute h-4 w-4 text-indigo-600" strokeWidth={1.8} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="title-gradient text-[1rem] font-semibold tracking-tight">TestReckon</span>
        <span className="text-[0.7rem] text-slate-700">Think Like an Examiner. Score Smarter.</span>
      </span>
    </Link>
  );
}
