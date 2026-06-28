import Link from "next/link";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface OverviewMetric {
  label: string;
  value: string;
}

interface OverviewSection {
  title: string;
  points: string[];
}

interface ModuleOverviewProps {
  icon: LucideIcon;
  moduleLabel: string;
  headline: string;
  description: string;
  metrics: OverviewMetric[];
  sections: OverviewSection[];
  tips: string[];
  practiceHref: string;
  mockHref: string;
  imageSrc?: string;
  imageAlt?: string;
}

export function ModuleOverview({
  icon: Icon,
  moduleLabel,
  headline,
  description,
  metrics,
  sections,
  tips,
  practiceHref,
  mockHref,
  imageSrc,
  imageAlt
}: ModuleOverviewProps) {
  const label = moduleLabel.toLowerCase();
  const moduleTone = label.includes("writing")
    ? {
        topCard: "from-indigo-50/75 to-rose-50/55",
        iconWrap: "border-indigo-200 bg-indigo-50/80",
        iconColor: "text-indigo-600",
        metric: "border-indigo-100 bg-white/90"
      }
    : label.includes("reading")
      ? {
          topCard: "from-cyan-50/75 to-sky-50/55",
          iconWrap: "border-cyan-200 bg-cyan-50/80",
          iconColor: "text-cyan-700",
          metric: "border-cyan-100 bg-white/90"
        }
      : label.includes("listening")
        ? {
            topCard: "from-emerald-50/75 to-teal-50/55",
            iconWrap: "border-emerald-200 bg-emerald-50/80",
            iconColor: "text-emerald-700",
            metric: "border-emerald-100 bg-white/90"
          }
        : {
            topCard: "from-amber-50/75 to-orange-50/55",
            iconWrap: "border-amber-200 bg-amber-50/80",
            iconColor: "text-amber-700",
            metric: "border-amber-100 bg-white/90"
          };

  return (
    <div className="space-y-8">
      <Card className={cn("subtle-grid overflow-hidden bg-gradient-to-r", moduleTone.topCard)}>
        <CardHeader>
          <Badge className="w-fit" variant="secondary">
            {moduleLabel}
          </Badge>
          <CardTitle className="flex items-center gap-3 text-2xl">
            <span className={cn("rounded-xl border p-2", moduleTone.iconWrap)}>
              <Icon className={cn("h-5 w-5", moduleTone.iconColor)} strokeWidth={1.8} />
            </span>
            {headline}
          </CardTitle>
          <CardDescription className="max-w-3xl text-sm leading-relaxed">{description}</CardDescription>
        </CardHeader>
        {imageSrc ? (
          <CardContent className="px-6 pb-5 pt-0">
            <div className="overflow-hidden rounded-xl border border-slate-200/90 bg-gradient-to-br from-white via-slate-50 to-indigo-50/40 p-2">
              <Image
                src={imageSrc}
                alt={imageAlt ?? `${moduleLabel} illustration`}
                width={900}
                height={520}
                className="mx-auto h-auto w-full max-h-44 rounded-lg object-contain md:max-h-48"
                priority={false}
              />
            </div>
          </CardContent>
        ) : null}
        <CardContent className="flex flex-wrap items-center gap-3">
          {metrics.map((metric) => (
            <div key={metric.label} className={cn("rounded-xl border px-4 py-3", moduleTone.metric)}>
              <div className="text-xs text-slate-700">{metric.label}</div>
              <div className="text-sm font-semibold text-slate-900">{metric.value}</div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {sections.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <CardTitle className="text-base">{section.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-slate-700">
              {section.points.map((point) => (
                <p key={point}>- {point}</p>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">High Band Tips</CardTitle>
          <CardDescription>Hybrid content combines core strategy with adaptive recommendations.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-slate-700">
          {tips.map((tip) => (
            <p key={tip}>- {tip}</p>
          ))}
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Link href={practiceHref} className={cn(buttonVariants({ size: "lg" }))}>
          Start Practice
          <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.8} />
        </Link>
        <Link href={mockHref} className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
          Take Mock
        </Link>
      </div>
    </div>
  );
}
