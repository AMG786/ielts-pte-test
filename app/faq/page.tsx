import { HelpCircle } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const faqs = [
  {
    question: "How accurate is band prediction?",
    answer:
      "Predictions are directional and based on rule-based scoring from your submitted performance data. They are not official IELTS scores."
  },
  {
    question: "Do I get all modules on Free?",
    answer:
      "Yes, you can access all module overviews and limited practice. Free includes one mock total with basic feedback."
  },
  {
    question: "How does adaptive guidance work?",
    answer:
      "After each attempt, weakest metrics trigger a matching tip pack such as Grammar Improvement or TFNG Strategy."
  },
  {
    question: "Is this affiliated with IELTS official organizations?",
    answer:
      "No. TestReckon is an independent preparation platform and not affiliated with British Council, IDP Education, or Cambridge Assessment English."
  }
];

export default function FaqPage() {
  return (
    <PageShell className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="FAQ"
        title="Common questions"
        description="Answers focused on scoring confidence, subscription clarity, and platform trust."
      />

      {faqs.map((faq) => (
        <Card key={faq.question}>
          <CardHeader>
            <CardTitle className="inline-flex items-center gap-2 text-base">
              <HelpCircle className="h-4 w-4 text-primary" strokeWidth={1.8} />
              {faq.question}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-700">{faq.answer}</CardContent>
        </Card>
      ))}
    </PageShell>
  );
}
