import { getActiveTier, isProTier } from "@/lib/services/subscription";
import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { StudyPlanGenerator } from "@/components/study-plan/study-plan-generator";
import { LockedSection } from "@/components/subscription/locked-section";

export default async function StudyPlanPage() {
  const tier = await getActiveTier();
  const isPro = isProTier(tier);

  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-6 px-4 py-10 md:px-8">
      <SectionHeading
        eyebrow="Study Plan"
        title="Generate a structured weekly IELTS plan"
        description="Input your current band, target band, available weeks, and daily study time to get a printable plan with module focus and mock schedule."
      />

      <LockedSection
        isLocked={!isPro}
        title="Study Plan is a Pro feature"
        description="Upgrade to unlock full plan generation, printing, and progress-linked scheduling."
      >
        <StudyPlanGenerator />
      </LockedSection>
    </PageShell>
  );
}
