"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogIn, Menu } from "lucide-react";
import { navItems } from "@/lib/data/content";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/layout/logo";

export function SiteNavbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-gradient-to-r from-white/90 via-indigo-50/65 to-cyan-50/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-4 py-3 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-all hover:bg-indigo-50 hover:text-indigo-700",
                  isActive &&
                    "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-[0_10px_26px_-16px_rgba(56,88,211,0.9)] hover:text-white hover:shadow-[0_12px_30px_-16px_rgba(56,88,211,1)]",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/auth"
            className={cn(
              "hidden rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-200 hover:text-indigo-700 lg:inline-flex",
              pathname.startsWith("/auth") &&
                "border-indigo-300 bg-indigo-50 text-indigo-700",
            )}
          >
            Sign In
          </Link>
          <Link
            href="/auth"
            className={cn(
              "rounded-lg border border-slate-200 p-2 lg:hidden",
              pathname.startsWith("/auth") && "border-indigo-300 bg-indigo-50",
            )}
            aria-label="Open auth"
          >
            <LogIn className="h-4 w-4 text-slate-700" strokeWidth={1.8} />
          </Link>
          <button
            className="rounded-lg border border-slate-200 p-2 transition-colors hover:border-slate-300 hover:bg-slate-50 lg:hidden"
            aria-label="Menu"
            type="button"
          >
            <Menu className="h-4 w-4 text-slate-700" strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </header>
  );
}
