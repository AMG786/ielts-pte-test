import { ShieldCheck } from "lucide-react";
import { getActiveTier } from "@/lib/services/subscription";
import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { PricingCards } from "@/components/subscription/pricing-cards";
import { Card, CardContent } from "@/components/ui/card";

export default async function PricingPage() {
  const tier = await getActiveTier();

  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="Pricing"
        title="Clear plans, no aggressive upsell"
        description="Choose Free for core practice or Pro for unlimited attempts, full adaptive strategy packs, and progress-driven planning."
      />

      <Card>
        <CardContent className="p-4 text-sm text-slate-700">
          <p className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-primary" strokeWidth={1.8} />
            Transparent terms: you can start on Free, complete your first attempt, then decide whether to upgrade.
          </p>
          <p className="mt-2 text-xs text-slate-700">Current plan: {tier.toUpperCase()}</p>
        </CardContent>
      </Card>

      <PricingCards activeTier={tier} />
    </PageShell>
  );
}
