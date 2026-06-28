import { PenLine } from "lucide-react";
import { ModuleOverview } from "@/components/module/module-overview";
import { PageShell } from "@/components/layout/page-shell";

export default function WritingOverviewPage() {
  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 md:px-8">
      <ModuleOverview
        icon={PenLine}
        moduleLabel="Writing Module"
        headline="Practice IELTS Writing with examiner-style structure"
        description="Master Task 1 and Task 2 with strict requirements, criterion-level scoring, and adaptive packs based on your weakest writing signal."
        metrics={[
          { label: "Task formats", value: "Task 1 + Task 2" },
          { label: "Time limit", value: "60 minutes" },
          { label: "Word requirements", value: "150 / 250 words" },
        ]}
        sections={[
          {
            title: "Task structure",
            points: [
              "Task 1 focuses on summarizing visual data with clear comparisons.",
              "Task 2 requires a clear position supported by arguments and examples.",
              "Manage pacing to reserve final minutes for grammar checks.",
            ],
          },
          {
            title: "Official scoring criteria",
            points: [
              "Task Response",
              "Coherence & Cohesion",
              "Lexical Resource",
              "Grammar Range & Accuracy",
            ],
          },
        ]}
        tips={[
          "Start with a concise outline before writing the full response.",
          "Use precise connectors to control paragraph flow and argument logic.",
          "Review verbs, articles, and agreement in your final 3 minutes.",
        ]}
        practiceHref="/writing/practice"
        mockHref="/writing/mock"
        imageSrc="/images/module-writing.svg"
        imageAlt="Writing practice editor and criteria panel"
      />
    </PageShell>
  );
}
