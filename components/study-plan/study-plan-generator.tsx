"use client";

import { useActionState } from "react";
import { Calendar, Printer } from "lucide-react";
import { generateStudyPlanAction } from "@/lib/actions/platform-actions";
import type { ModuleAttemptState, StudyPlan } from "@/lib/types/domain";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const initialState: ModuleAttemptState<StudyPlan> = {
  ok: false,
  message: ""
};

export function StudyPlanGenerator() {
  const [state, formAction, pending] = useActionState(generateStudyPlanAction, initialState);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.25fr]">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Study Plan Generator</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-slate-700">Current band</label>
                <Input name="currentBand" type="number" min={0} max={9} step={0.5} defaultValue={6} required />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-700">Target band</label>
                <Input name="targetBand" type="number" min={0} max={9} step={0.5} defaultValue={7.5} required />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-700">Weeks available</label>
                <Input name="weeksAvailable" type="number" min={1} max={24} defaultValue={8} required />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-700">Daily study time (minutes)</label>
                <Input name="dailyMinutes" type="number" min={20} max={360} defaultValue={90} required />
              </div>
            </div>
            <Button type="submit" disabled={pending}>
              {pending ? "Generating..." : "Generate Plan"}
            </Button>
          </form>
          {state.message ? (
            <p className={`mt-3 text-xs ${state.ok ? "text-emerald-700" : "text-rose-700"}`}>{state.message}</p>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Printable Weekly Breakdown</CardTitle>
          <Button type="button" variant="outline" size="sm" onClick={() => window.print()} className="no-print">
            <Printer className="mr-1.5 h-4 w-4" strokeWidth={1.8} />
            Print
          </Button>
        </CardHeader>
        <CardContent>
          {state.result ? (
            <div className="space-y-3">
              {state.result.weeks.map((week) => (
                <div key={week.week} className="rounded-xl border border-slate-200 p-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-slate-900">Week {week.week}</h4>
                    <Badge>{week.primaryFocus}</Badge>
                  </div>
                  <div className="grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                    <p>Writing sessions: {week.writingSessions}</p>
                    <p>Reading sessions: {week.readingSessions}</p>
                    <p>Listening sessions: {week.listeningSessions}</p>
                    <p>Speaking sessions: {week.speakingSessions}</p>
                  </div>
                  <p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-700">
                    <Calendar className="h-3.5 w-3.5" strokeWidth={1.8} />
                    {week.mockTest}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-700">Generate your plan to see weekly structure and mock scheduling.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
