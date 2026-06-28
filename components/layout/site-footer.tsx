import Link from "next/link";
import { BookCheck, CircleHelp, LockKeyhole, Scale, ShieldCheck } from "lucide-react";
import { footerItems } from "@/lib/data/content";
import { Logo } from "@/components/layout/logo";
import { navItems } from "@/lib/data/content";

const trustPoints = [
  {
    label: "Independent Platform",
    detail: "Non-affiliated with official IELTS bodies",
    icon: ShieldCheck
  },
  {
    label: "Transparent Scoring",
    detail: "Rule-based logic shown in-platform",
    icon: Scale
  },
  {
    label: "Exam-Structured Prep",
    detail: "Practice + mock flow for all 4 modules",
    icon: BookCheck
  }
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-gradient-to-r from-white/80 via-indigo-50/45 to-emerald-50/45">
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 md:px-8 lg:py-9 xl:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="space-y-3">
          <Logo className="w-fit" />
          <p className="max-w-xl text-sm leading-relaxed text-slate-700">
            TestReckon is an independent preparation platform for IELTS-focused training and band prediction workflows.
            It is not affiliated with IELTS official providers.
          </p>
          <div className="space-y-1.5">
            {trustPoints.map((point) => {
              const Icon = point.icon;
              return (
                <div key={point.label} className="rounded-lg border border-slate-200/80 bg-white/80 p-2.5">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 md:text-sm">
                    <Icon className="h-3.5 w-3.5 text-indigo-600" strokeWidth={1.8} />
                    {point.label}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-700 md:text-xs">{point.detail}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-900">Platform</p>
          <div className="space-y-1.5 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-0.5 text-slate-700 transition-colors hover:text-indigo-700"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-900">Knowledge & Policy</p>
          <div className="space-y-1.5 text-sm">
            {footerItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-0.5 text-slate-700 transition-colors hover:text-indigo-700"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-900">Support</p>
          <div className="space-y-2 rounded-xl border border-slate-200/80 bg-white/80 p-3">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
              <CircleHelp className="h-4 w-4 text-cyan-700" strokeWidth={1.8} />
              Need help selecting a plan?
            </p>
            <p className="text-xs leading-relaxed text-slate-700">
              Start with one practice attempt, review your band breakdown, then upgrade only if you need full tracking.
            </p>
            <Link
              href="/pricing"
              className="inline-flex items-center rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100"
            >
              Compare Free vs Pro
            </Link>
            <div className="mt-1 border-t border-slate-200 pt-2 text-xs text-slate-700">
              <p className="inline-flex items-center gap-2 font-semibold text-slate-900">
                <LockKeyhole className="h-3.5 w-3.5 text-emerald-700" strokeWidth={1.8} />
                Trust & Data Note
              </p>
              <p className="mt-1 leading-relaxed">
                Performance data is stored for progress tracking, adaptive recommendations, and study planning workflows.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200/80 bg-white/65">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-1.5 px-4 py-3 text-xs text-slate-700 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} TestReckon. All rights reserved.</p>
          <p>
            Disclaimer: TestReckon is independent and not affiliated with British Council, IDP Education, or Cambridge
            Assessment English.
          </p>
        </div>
      </div>
    </footer>
  );
}
