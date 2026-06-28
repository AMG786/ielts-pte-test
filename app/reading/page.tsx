import { BookOpenCheck } from "lucide-react";
import { ModuleOverview } from "@/components/module/module-overview";
import { PageShell } from "@/components/layout/page-shell";

export default function ReadingOverviewPage() {
  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 md:px-8">
      <ModuleOverview
        icon={BookOpenCheck}
        moduleLabel="Reading Module"
        headline="Train speed and evidence precision across all reading question types"
        description="Practice with passage-question split layout, text highlighting, and type-specific analytics that trigger adaptive strategy packs."
        metrics={[
          { label: "Passages", value: "3" },
          { label: "Questions", value: "40" },
          { label: "Time limit", value: "60 minutes" }
        ]}
        sections={[
          {
            title: "Question types",
            points: [
              "True / False / Not Given",
              "Matching Headings",
              "Multiple Choice",
              "Sentence Completion"
            ]
          },
          {
            title: "Practice workflow",
            points: [
              "Passage pane left, questions right",
              "Highlight text and flag uncertain items",
              "Review explanations with paragraph references"
            ]
          }
        ]}
        tips={[
          "Anchor each answer to a line range before finalizing.",
          "Track distractor words in multiple-choice stems.",
          "Time-box harder sets and return with a clean second pass."
        ]}
        practiceHref="/reading/practice"
        mockHref="/reading/mock"
        imageSrc="/images/module-reading.svg"
        imageAlt="Reading passage and question type overview"
      />
    </PageShell>
  );
}
