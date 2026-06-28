import { Shield } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPage() {
  return (
    <PageShell className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="Privacy"
        title="Privacy policy summary"
        description="We store attempt performance data to deliver scoring history, adaptive recommendations, and study planning."
      />

      <Card>
        <CardHeader>
          <CardTitle className="inline-flex items-center gap-2 text-base">
            <Shield className="h-4 w-4 text-primary" strokeWidth={1.8} />
            Data usage
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-slate-700">
          <p>Performance metrics are stored to show trends and personalized recommendations.</p>
          <p>Email capture is used for study reminders and product communications.</p>
          <p>You can request deletion of your account data by contacting support.</p>
        </CardContent>
      </Card>
    </PageShell>
  );
}
