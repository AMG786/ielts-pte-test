import { ShieldCheck, Sparkles } from "lucide-react";
import { getCurrentUser } from "@/lib/data/repository";
import { AuthPanel } from "@/components/auth/auth-panel";
import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default async function AuthPage() {
  const user = await getCurrentUser();

  return (
    <PageShell className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 md:px-8 md:py-12">
      <SectionHeading
        eyebrow="Authentication & Access"
        title="Secure preparation workspace"
        description="Sign in to continue your IELTS training with personalized performance tracking, or create an account to start your guided preparation journey."
        actions={
          <Badge variant="secondary" className="bg-indigo-100 text-indigo-700 font-medium">
            Secure Form Flow
          </Badge>
        }
      />

      <Card className="border-slate-200/50 bg-gradient-to-r from-indigo-50/50 via-white to-cyan-50/50 shadow-sm">
        <CardContent className="space-y-3 p-4 md:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-3 text-sm font-medium text-slate-700">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100/80">
                <ShieldCheck
                  className="h-4 w-4 text-indigo-700"
                  strokeWidth={2}
                />
              </span>
              <span>
                Current local profile:{" "}
                <span className="font-semibold text-slate-900">
                  {user.fullName}
                </span>
              </span>
            </p>
            <p className="inline-flex items-center gap-2 text-xs text-slate-600">
              <Sparkles className="h-3.5 w-3.5 text-cyan-600" strokeWidth={2} />
              Iteration 1 auth uses server actions + in-memory repository
            </p>
          </div>
        </CardContent>
      </Card>

      <AuthPanel />
    </PageShell>
  );
}
