import { Info } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DisclaimerPage() {
  return (
    <PageShell className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="Disclaimer"
        title="Independent platform notice"
        description="TestReckon is an independent IELTS preparation platform."
      />

      <Card>
        <CardHeader>
          <CardTitle className="inline-flex items-center gap-2 text-base">
            <Info className="h-4 w-4 text-primary" strokeWidth={1.8} />
            Non-affiliation statement
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-slate-700">
          <p>TestReckon is not affiliated with British Council.</p>
          <p>TestReckon is not affiliated with IDP Education.</p>
          <p>TestReckon is not affiliated with Cambridge Assessment English.</p>
          <p>All references to IELTS are for educational preparation context only.</p>
        </CardContent>
      </Card>
    </PageShell>
  );
}
