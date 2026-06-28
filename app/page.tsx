import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Ear,
  MessageSquare,
  PenLine,
  Scale,
  Sparkles,
  Target,
  Timer,
  TrendingUp
} from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { bandScale, moduleDurations, moduleSummaries, tagline } from "@/lib/data/content";
import { cn } from "@/lib/utils";

const sectionIcons = {
  writing: PenLine,
  reading: BookOpen,
  listening: Ear,
  speaking: MessageSquare
};

const moduleVisuals = {
  writing: "/images/module-writing.svg",
  reading: "/images/module-reading.svg",
  listening: "/images/module-listening.svg",
  speaking: "/images/module-speaking.svg"
} as const;

const moduleTone = {
  writing: "from-indigo-50/75 to-rose-50/55",
  reading: "from-cyan-50/75 to-sky-50/55",
  listening: "from-emerald-50/75 to-teal-50/55",
  speaking: "from-amber-50/75 to-orange-50/55"
} as const;

const moduleDetails: Record<keyof typeof sectionIcons, string[]> = {
  writing: [
    "Task 1 and Task 2 structure with controlled timing and word target checks.",
    "Criterion-level scoring: Task Response, Coherence, Lexical Resource, Grammar.",
    "Adaptive recommendation updates after each attempt based on weakest criterion."
  ],
  reading: [
    "Three-passage layout with parallel question pane and flag/review workflow.",
    "Question-type analysis for TFNG, Matching Headings, MCQ, and completion formats.",
    "Paragraph-reference review mode to train evidence-backed answering discipline."
  ],
  listening: [
    "Section-based workflow with word-limit awareness and spelling-sensitive checks.",
    "Practice-only playback speed control plus mock no-replay constraint.",
    "Transcript-enabled post-submission review for error localization and correction."
  ],
  speaking: [
    "Part 1/2/3 simulation flow with timed transitions in mock sessions.",
    "Recording support, transcript scoring, and filler-word count feedback.",
    "Rubric-level breakdown: Fluency, Lexical range, Grammar, Pronunciation."
  ]
};

const trustHighlights = [
  {
    title: "Transparent Scoring Logic",
    description:
      "Every score is produced by visible rule-based logic for this iteration. You can inspect exactly how results are derived.",
    icon: Scale
  },
  {
    title: "Hybrid Practice System",
    description:
      "Static high-quality strategy content is combined with adaptive recommendation packs after each attempt.",
    icon: BrainCircuit
  },
  {
    title: "Conversion-Friendly Flow",
    description:
      "Minimal-friction onboarding, first-attempt feedback, and clear Free vs Pro value separation without aggressive upsell.",
    icon: Target
  }
] as const;

const workflowSteps = [
  {
    title: "Complete an attempt",
    detail: "Start with writing, reading, listening, or speaking in practice mode.",
    icon: CheckCircle2
  },
  {
    title: "Review full breakdown",
    detail: "Get predicted band and criterion-by-criterion or question-type analysis.",
    icon: TrendingUp
  },
  {
    title: "Apply adaptive pack",
    detail: "Use your automatically triggered tip pack based on weakest area.",
    icon: Sparkles
  },
  {
    title: "Schedule progress",
    detail: "Generate a structured weekly plan with module focus and mock timing.",
    icon: Timer
  }
] as const;

export default function HomePage() {
  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-10 px-4 py-10 md:px-8">
      <section className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="IELTS Overview"
            title={<span className="title-gradient">Premium IELTS preparation built for measurable band movement</span>}
            description="TestReckon helps candidates prepare with module-specific practice, strict mock simulation, transparent scoring logic, and adaptive study direction after every attempt."
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-indigo-700">Academic & General</p>
              <p className="mt-2 text-sm text-slate-700">Structured pathways for both IELTS formats with module-level preparation flow.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-cyan-700">Hybrid Content</p>
              <p className="mt-2 text-sm text-slate-700">Exam strategy library + adaptive recommendation packs after each completed attempt.</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/writing/practice" className={cn(buttonVariants({ size: "lg" }))}>
              Start Practice
              <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.8} />
            </Link>
            <Link href="/pricing" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
              View Pricing
            </Link>
          </div>

          <p className="text-sm font-medium text-slate-700">{tagline}</p>
        </div>

        <Card className="overflow-hidden p-0">
          <Image
            src="/images/hero-dashboard.svg"
            alt="TestReckon dashboard preview"
            width={1280}
            height={860}
            className="mx-auto h-auto w-full max-h-[360px] object-contain md:max-h-[430px]"
            priority
          />
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {trustHighlights.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title}>
              <CardHeader>
                <CardTitle className="inline-flex items-center gap-2 text-lg">
                  <Icon className="h-5 w-5 text-indigo-600" strokeWidth={1.8} />
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-slate-700">{item.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="space-y-5">
        <SectionHeading
          eyebrow="Four Modules"
          title="Detailed preparation across Writing, Reading, Listening, and Speaking"
          description="Every module includes guided practice, one strict mock, and post-attempt adaptive strategy suggestions."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {moduleSummaries.map((module) => {
            const Icon = sectionIcons[module.module];
            const details = moduleDetails[module.module];
            return (
              <Card key={module.module} className={cn("bg-gradient-to-br", moduleTone[module.module])}>
                <CardHeader>
                  <CardTitle className="inline-flex items-center gap-2 text-xl">
                    <Icon className="h-5 w-5 text-primary" strokeWidth={1.8} />
                    {module.title}
                  </CardTitle>
                  <CardDescription className="text-sm text-slate-700">Duration: {moduleDurations[module.module]}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-br from-white via-slate-50 to-indigo-50/30 p-2">
                    <Image
                      src={moduleVisuals[module.module]}
                      alt={`${module.title} module visual`}
                      width={900}
                      height={520}
                      className="mx-auto h-auto w-full max-h-36 rounded-lg object-contain md:max-h-40"
                    />
                  </div>

                  <p className="text-sm leading-relaxed text-slate-700">{module.description}</p>

                  <div className="space-y-2 text-sm text-slate-700">
                    {details.map((line) => (
                      <p key={line}>- {line}</p>
                    ))}
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white/75 p-3 text-sm text-slate-700">
                    <p>Practice: {module.practiceLabel}</p>
                    <p className="mt-1">Mock: {module.mockLabel}</p>
                  </div>

                  <Link href={`/${module.module}`} className={cn(buttonVariants({ variant: "outline" }))}>
                    Open {module.title}
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="space-y-5">
        <SectionHeading
          eyebrow="Workflow"
          title="How TestReckon turns attempts into progress"
          description="A consistent end-to-end workflow helps learners identify weak areas quickly and convert insights into focused practice."
        />

        <Card className="overflow-hidden p-0">
          <Image
            src="/images/scoring-flow.svg"
            alt="Attempt to improvement workflow"
            width={1200}
            height={440}
            className="mx-auto h-auto w-full max-h-[220px] object-contain md:max-h-[250px]"
          />
        </Card>

        <div className="grid gap-4 lg:grid-cols-4">
          {workflowSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={step.title}>
                <CardHeader>
                  <Badge className="w-fit" variant="secondary">
                    Step {index + 1}
                  </Badge>
                  <CardTitle className="inline-flex items-center gap-2 text-base">
                    <Icon className="h-4 w-4 text-indigo-600" strokeWidth={1.8} />
                    {step.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-700">{step.detail}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Band scale and scoring confidence</CardTitle>
            <CardDescription className="text-sm text-slate-700">
              TestReckon reports performance on the standard 0-9 IELTS band scale with module-level score context.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {bandScale.map((entry) => (
              <div key={entry.band} className="rounded-lg border border-slate-200 bg-white/75 px-3 py-2 text-sm text-slate-700">
                <span className="font-semibold text-slate-900">Band {entry.band}</span> - {entry.label}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="overflow-hidden p-0">
          <Image
            src="/images/study-plan-preview.svg"
            alt="Study plan generator preview"
            width={1200}
            height={520}
            className="mx-auto h-auto w-full max-h-[250px] object-contain md:max-h-[280px]"
          />
        </Card>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-gradient-to-r from-indigo-600 to-cyan-600 p-6 text-white md:p-8">
        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">Start your first IELTS attempt and get a full score breakdown today</h2>
            <p className="mt-2 max-w-3xl text-sm text-indigo-50">
              Complete one practice attempt, capture your baseline band, and unlock the next-step guidance path for focused improvement.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/writing/practice" className="inline-flex items-center rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50">
              Start Writing Practice
            </Link>
            <Link href="/dashboard" className="inline-flex items-center rounded-xl border border-white/60 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10">
              View Dashboard
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
