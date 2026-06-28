import { notFound } from "next/navigation";
import { getAdaptiveTips } from "@/lib/adaptive/rules";
import { getCurrentUser, getLatestListening, getLatestReading, getLatestSpeaking, getLatestWriting } from "@/lib/data/repository";
import { AdaptiveTipList } from "@/components/module/adaptive-tip-list";
import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function WritingResultPage() {
  const user = await getCurrentUser();
  const [writing, reading, listening, speaking] = await Promise.all([
    getLatestWriting(user.id),
    getLatestReading(user.id),
    getLatestListening(user.id),
    getLatestSpeaking(user.id)
  ]);

  if (!writing) {
    notFound();
  }

  const moduleBands = {
    writing: writing.predictedBand,
    reading: reading?.predictedBand ?? 6,
    listening: listening?.predictedBand ?? 6,
    speaking: speaking?.predictedBand ?? 6
  };

  const tips = getAdaptiveTips({
    writingGrammar: writing.grammarAccuracy,
    readingTfngAccuracy: reading?.tfngAccuracy ?? 70,
    listeningSpellingErrors: listening?.spellingErrors ?? 3,
    speakingFluency: speaking?.fluency ?? 6,
    moduleBands
  });

  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="Writing Result"
        title="Full writing band breakdown"
        description="Result summary includes criterion bands, strengths, weaknesses, and adaptive recommendations from latest attempt data."
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Overall predicted band: {writing.predictedBand.toFixed(1)}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          <Metric label="Task Response" value={writing.taskResponse} />
          <Metric label="Coherence & Cohesion" value={writing.coherenceCohesion} />
          <Metric label="Lexical Resource" value={writing.lexicalResource} />
          <Metric label="Grammar" value={writing.grammarAccuracy} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Strengths and improvements</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-semibold text-slate-900">Top strengths</p>
            {writing.strengths.map((item) => (
              <p key={item} className="text-sm text-slate-700">
                - {item}
              </p>
            ))}
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold text-slate-900">Improvement areas</p>
            {writing.improvements.map((item) => (
              <p key={item} className="text-sm text-slate-700">
                - {item}
              </p>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdaptiveTipList tips={tips.filter((tip) => tip.module === "writing")} />
    </PageShell>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-slate-200 p-4">
      <p className="text-xs text-slate-700">{label}</p>
      <p className="text-2xl font-semibold text-slate-900">{value.toFixed(1)}</p>
    </div>
  );
}
