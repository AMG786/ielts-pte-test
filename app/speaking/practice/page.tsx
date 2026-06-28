import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { EmailCaptureForm } from "@/components/marketing/email-capture-form";
import { SpeakingAttemptClient } from "@/components/module/speaking-attempt-client";

export default function SpeakingPracticePage() {
  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="Speaking Practice"
        title="Prompted speaking with recording and transcript scoring"
        description="Run timed responses, capture audio, track filler words, and receive structured improvement suggestions."
      />
      <SpeakingAttemptClient mode="practice" />
      <EmailCaptureForm />
    </PageShell>
  );
}
