import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { EmailCaptureForm } from "@/components/marketing/email-capture-form";
import { ReadingAttemptClient } from "@/components/module/reading-attempt-client";

export default function ReadingPracticePage() {
  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="Reading Practice"
        title="Passage + question workspace"
        description="Highlight passages, flag uncertain questions, use optional timer, and review explanations with paragraph references."
      />
      <ReadingAttemptClient mode="practice" />
      <EmailCaptureForm />
    </PageShell>
  );
}
