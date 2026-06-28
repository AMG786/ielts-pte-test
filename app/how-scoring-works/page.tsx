import { CheckCircle2, Scale } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HowScoringWorksPage() {
  return (
    <PageShell className="mx-auto w-full max-w-5xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="Scoring Transparency"
        title="How TestReckon predicts your band"
        description="Iteration 1 uses rule-based scoring aligned to IELTS criteria and module conventions."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="inline-flex items-center gap-2 text-base">
              <Scale className="h-4 w-4 text-primary" strokeWidth={1.8} />
              Writing and Speaking
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-slate-700">
            <p>We score against criterion groups and average to a predicted module band.</p>
            <p>Writing criteria: Task Response, Coherence, Lexical Resource, Grammar.</p>
            <p>Speaking criteria: Fluency, Lexical Resource, Grammar, Pronunciation.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="inline-flex items-center gap-2 text-base">
              <CheckCircle2 className="h-4 w-4 text-primary" strokeWidth={1.8} />
              Reading and Listening
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-slate-700">
            <p>Raw correct answers map to estimated bands through deterministic conversion bands.</p>
            <p>Question-type metrics drive adaptive recommendations (for example TFNG strategy packs).</p>
            <p>Listening also tracks spelling-sensitive errors as an explicit weakness signal.</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">What this means for trust</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-slate-700">
          <p>Predictions are directional guidance for preparation decisions, not official IELTS results.</p>
          <p>Methodology is visible in-platform and tied to your latest attempt evidence.</p>
          <p>No hidden scoring black box in this iteration.</p>
        </CardContent>
      </Card>
    </PageShell>
  );
}
