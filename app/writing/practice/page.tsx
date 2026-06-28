import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { EmailCaptureForm } from "@/components/marketing/email-capture-form";
import { WritingPracticeClient } from "@/components/module/writing-practice-client";

export default function WritingPracticePage() {
  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="Writing Practice"
        title="Distraction-free writing workspace"
        description="Task selection, timer controls, auto-save, and immediate examiner-style scoring in one focused flow."
      />
      <WritingPracticeClient mode="practice" />
      <EmailCaptureForm />
    </PageShell>
  );
}
