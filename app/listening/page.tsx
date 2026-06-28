import { Headphones } from "lucide-react";
import { ModuleOverview } from "@/components/module/module-overview";
import { PageShell } from "@/components/layout/page-shell";

export default function ListeningOverviewPage() {
  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 md:px-8">
      <ModuleOverview
        icon={Headphones}
        moduleLabel="Listening Module"
        headline="Sharpen listening accuracy with section-based drills"
        description="Train across all four IELTS listening sections with word-limit awareness, spelling validation, transcript review, and adaptive strategy packs."
        metrics={[
          { label: "Sections", value: "4" },
          { label: "Question load", value: "40" },
          { label: "Duration", value: "30 minutes + transfer" }
        ]}
        sections={[
          {
            title: "Listening format",
            points: [
              "Section 1 and 2 focus on everyday contexts.",
              "Section 3 and 4 move into academic-style discussions and lectures.",
              "Answer forms are spelling-sensitive and often paraphrased."
            ]
          },
          {
            title: "Scoring essentials",
            points: [
              "Respect word limits in each blank.",
              "Watch singular/plural endings and numbers.",
              "Use final review window for spelling precision."
            ]
          }
        ]}
        tips={[
          "Write partial answers fast, then normalize spelling at review stage.",
          "Predict grammar forms before each blank appears.",
          "Track signposting words to avoid distractor traps."
        ]}
        practiceHref="/listening/practice"
        mockHref="/listening/mock"
        imageSrc="/images/module-listening.svg"
        imageAlt="Listening practice player and transcript review panel"
      />
    </PageShell>
  );
}
