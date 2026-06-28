import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { SpeakingAttemptClient } from "@/components/module/speaking-attempt-client";

export default function SpeakingMockPage() {
  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="Speaking Mock"
        title="Full 3-part speaking simulation"
        description="Timed transitions replicate interview flow and final score returns criterion-by-criterion breakdown with adaptive recommendations."
      />
      <SpeakingAttemptClient mode="mock" />
    </PageShell>
  );
}
