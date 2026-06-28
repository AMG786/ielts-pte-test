import { AlertTriangle } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { WritingPracticeClient } from "@/components/module/writing-practice-client";

export default function WritingMockPage() {
  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="Writing Mock"
        title="Strict timed mock"
        description="Timer is locked, submission is final, and editing is disabled after submission."
      />
      <Card>
        <CardContent className="p-4 text-sm text-slate-700">
          <p className="inline-flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-primary" strokeWidth={1.8} />
            Mock rules: strict timer, locked submission, and full criterion breakdown on completion.
          </p>
        </CardContent>
      </Card>
      <WritingPracticeClient mode="mock" />
    </PageShell>
  );
}
