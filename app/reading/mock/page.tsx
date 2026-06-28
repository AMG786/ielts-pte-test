import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { ReadingAttemptClient } from "@/components/module/reading-attempt-client";

export default function ReadingMockPage() {
  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="Reading Mock"
        title="Full 40-question timed simulation"
        description="Strict timer and final locked submission with band estimate, question-type breakdown, and adaptive guidance."
      />
      <ReadingAttemptClient mode="mock" />
    </PageShell>
  );
}
