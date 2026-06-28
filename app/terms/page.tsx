import { FileText } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsPage() {
  return (
    <PageShell className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="Terms"
        title="Terms of use summary"
        description="By using TestReckon, you agree that outputs are preparation guidance and not official certification results."
      />

      <Card>
        <CardHeader>
          <CardTitle className="inline-flex items-center gap-2 text-base">
            <FileText className="h-4 w-4 text-primary" strokeWidth={1.8} />
            Key terms
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-slate-700">
          <p>Predicted bands are educational estimates, not guaranteed outcomes.</p>
          <p>Subscription billing terms apply to paid plans and can be canceled per billing cycle policy.</p>
          <p>Users are responsible for ensuring final submissions are complete before timed lock events.</p>
        </CardContent>
      </Card>
    </PageShell>
  );
}
