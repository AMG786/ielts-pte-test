import { MessagesSquare } from "lucide-react";
import { ModuleOverview } from "@/components/module/module-overview";
import { PageShell } from "@/components/layout/page-shell";

export default function SpeakingOverviewPage() {
  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 md:px-8">
      <ModuleOverview
        icon={MessagesSquare}
        moduleLabel="Speaking Module"
        headline="Simulate examiner interviews with structured feedback"
        description="Practice Part 1, 2, and 3 with countdown flow, recording support, filler-word analysis, and rubric-level scoring."
        metrics={[
          { label: "Parts", value: "Part 1 / 2 / 3" },
          { label: "Duration", value: "11-14 minutes" },
          { label: "Scoring criteria", value: "4 criteria" }
        ]}
        sections={[
          {
            title: "Exam structure",
            points: [
              "Part 1: personal familiar topics.",
              "Part 2: cue card with one-minute preparation.",
              "Part 3: deeper abstract discussion."
            ]
          },
          {
            title: "Scoring criteria",
            points: [
              "Fluency and Coherence",
              "Lexical Resource",
              "Grammar Range and Accuracy",
              "Pronunciation"
            ]
          }
        ]}
        tips={[
          "Use point -> reason -> example structure to extend answers naturally.",
          "Reduce fillers by preparing transition phrases.",
          "Balance lexical variety with clear pronunciation and pacing."
        ]}
        practiceHref="/speaking/practice"
        mockHref="/speaking/mock"
        imageSrc="/images/module-speaking.svg"
        imageAlt="Speaking prompt simulation and scoring breakdown"
      />
    </PageShell>
  );
}
