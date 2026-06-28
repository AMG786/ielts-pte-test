import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { ListeningAttemptClient } from "@/components/module/listening-attempt-client";

export default function ListeningMockPage() {
  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="Listening Mock"
        title="Strict no-replay listening mock"
        description="Timer is locked, replay is disabled, and submission returns full estimate with weakness breakdown and transcript review."
      />
      <ListeningAttemptClient mode="mock" />
    </PageShell>
  );
}
