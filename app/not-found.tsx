import Link from "next/link";
import { Compass } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <PageShell className="mx-auto flex min-h-[50vh] w-full max-w-3xl flex-col items-center justify-center gap-4 px-4 py-10 text-center">
      <Compass className="h-8 w-8 text-primary" strokeWidth={1.8} />
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Page not found</h1>
      <p className="text-sm text-slate-700">Return to the IELTS overview and continue your preparation flow.</p>
      <Link href="/" className={cn(buttonVariants())}>
        Back to overview
      </Link>
    </PageShell>
  );
}
