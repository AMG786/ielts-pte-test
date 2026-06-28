import Link from "next/link";
import { ArrowUpRight, Gauge, Lock, Sparkles, Target } from "lucide-react";
import { getDashboardSnapshot } from "@/lib/services/dashboard";
import { getActiveTier, isProTier } from "@/lib/services/subscription";
import { AdaptiveTipList } from "@/components/module/adaptive-tip-list";
import { PerformanceCharts } from "@/components/dashboard/performance-charts";
import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { LockedSection } from "@/components/subscription/locked-section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default async function DashboardPage() {
  const [snapshot, tier] = await Promise.all([
    getDashboardSnapshot(),
    getActiveTier(),
  ]);
  const isPro = isProTier(tier);

  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="Dashboard"
        title="Your IELTS progress cockpit"
        description="Track predicted band movement, module performance, adaptive priorities, and recent attempt history in one clean view."
        actions={<Badge>{tier.toUpperCase()}</Badge>}
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
        <Card className="subtle-grid">
          <CardHeader>
            <CardTitle className="inline-flex items-center gap-2 text-base">
              <Gauge className="h-4 w-4 text-primary" strokeWidth={1.8} />
              Overall predicted band
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-semibold text-slate-900">
              {snapshot.overallBand.toFixed(1)}
            </p>
            <p className="mt-2 text-sm text-slate-700">
              Updated after each module attempt.
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <ModuleCard
            label="Writing"
            value={snapshot.moduleBands.writing}
            href="/writing"
          />
          <ModuleCard
            label="Reading"
            value={snapshot.moduleBands.reading}
            href="/reading"
          />
          <ModuleCard
            label="Listening"
            value={snapshot.moduleBands.listening}
            href="/listening"
          />
          <ModuleCard
            label="Speaking"
            value={snapshot.moduleBands.speaking}
            href="/speaking"
          />
        </div>
      </div>

      <LockedSection
        isLocked={!isPro}
        title="Advanced performance charts"
        description="Unlock full trend + radar analytics with Pro tracking."
      >
        <PerformanceCharts trend={snapshot.trend} radar={snapshot.radar} />
      </LockedSection>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle className="inline-flex items-center gap-2 text-base">
              <Target className="h-4 w-4 text-primary" strokeWidth={1.8} />
              Recent activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {snapshot.recentActivity.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-3"
              >
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-700">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>
                <p className="text-sm text-slate-700">{item.scoreLabel}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="inline-flex items-center gap-2 text-base">
              <Sparkles className="h-4 w-4 text-primary" strokeWidth={1.8} />
              Today&apos;s Focus Recommendation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-slate-700">{snapshot.todayFocus}</p>
            {!isPro ? (
              <p className="inline-flex items-center gap-1 text-xs text-slate-700">
                <Lock className="h-3.5 w-3.5" strokeWidth={1.8} />
                Pro unlocks deeper adaptive sequencing and longer trend history.
              </p>
            ) : null}
            <Link
              href="/study-plan"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              Open Study Plan
              <ArrowUpRight className="ml-2 h-4 w-4" strokeWidth={1.8} />
            </Link>
          </CardContent>
        </Card>
      </div>

      <AdaptiveTipList tips={snapshot.adaptiveTips} />
    </PageShell>
  );
}

function ModuleCard({
  label,
  value,
  href,
}: {
  label: string;
  value: number;
  href: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-semibold text-slate-900">
          {value.toFixed(1)}
        </p>
        <Link
          href={href}
          className="mt-2 inline-flex items-center text-xs text-primary"
        >
          View module
          <ArrowUpRight className="ml-1 h-3.5 w-3.5" strokeWidth={1.8} />
        </Link>
      </CardContent>
    </Card>
  );
}
