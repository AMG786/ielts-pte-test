import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { EmailCaptureForm } from "@/components/marketing/email-capture-form";
import { ListeningAttemptClient } from "@/components/module/listening-attempt-client";

export default function ListeningPracticePage() {
  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="Listening Practice"
        title="Flexible playback and post-attempt transcript review"
        description="Use controlled playback speed in practice mode with auto-scroll transcript support and spelling-aware validation."
      />
      <ListeningAttemptClient mode="practice" />
      <EmailCaptureForm />
    </PageShell>
  );
}
