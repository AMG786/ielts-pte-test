"use client";

import { useActionState } from "react";
import { Mail } from "lucide-react";
import { captureLeadAction } from "@/lib/actions/platform-actions";
import type { LeadCaptureState } from "@/lib/types/domain";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialState: LeadCaptureState = {
  ok: false,
  message: ""
};

export function EmailCaptureForm() {
  const [state, formAction, pending] = useActionState(captureLeadAction, initialState);

  return (
    <form action={formAction} className="glass-card p-5">
      <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900">
        <Mail className="h-4 w-4 text-primary" strokeWidth={1.8} />
        Get your next-step study prompts
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input name="email" type="email" placeholder="you@example.com" required className="sm:flex-1" />
        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : "Save Email"}
        </Button>
      </div>
      {state.message ? (
        <p className={`mt-3 text-xs ${state.ok ? "text-emerald-700" : "text-rose-700"}`}>{state.message}</p>
      ) : null}
    </form>
  );
}
