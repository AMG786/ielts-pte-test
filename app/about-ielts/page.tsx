import { BookCopy } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutIeltsPage() {
  return (
    <PageShell className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="About IELTS"
        title="Exam structure at a glance"
        description="IELTS measures English proficiency through four modules: Writing, Reading, Listening, and Speaking."
      />

      <Card>
        <CardHeader>
          <CardTitle className="inline-flex items-center gap-2 text-base">
            <BookCopy className="h-4 w-4 text-primary" strokeWidth={1.8} />
            Academic vs General Training
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-700">
          <p>Academic is typically required for university admission and regulated professional pathways.</p>
          <p>General Training is commonly used for migration and non-academic workplace contexts.</p>
          <p>Both formats use the same 0-9 band reporting scale.</p>
        </CardContent>
      </Card>
    </PageShell>
  );
}
