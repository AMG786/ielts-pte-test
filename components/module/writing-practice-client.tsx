"use client";

import Link from "next/link";
import { useActionState, useEffect, useMemo, useState } from "react";
import { Clock3, FileText, Save } from "lucide-react";
import { submitWritingAttempt } from "@/lib/actions/platform-actions";
import { writingPrompts } from "@/lib/data/content";
import type {
  ModuleAttemptState,
  WritingPerformance,
} from "@/lib/types/domain";
import { AdaptiveTipList } from "@/components/module/adaptive-tip-list";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import Image from "next/image";
interface WritingPracticeClientProps {
  mode: "practice" | "mock";
}

const initialState: ModuleAttemptState<WritingPerformance> = {
  ok: false,
  message: "",
};

const TASK1_MIN_WORDS = 150;
const TASK2_MIN_WORDS = 250;

function getInitialTimer(mode: "practice" | "mock") {
  return mode === "mock" ? 60 * 60 : 60 * 60;
}

export function WritingPracticeClient({ mode }: WritingPracticeClientProps) {
  const [state, setState] = useState<ModuleAttemptState<WritingPerformance>>(initialState);
  const [pending, setPending] = useState(false);
  const [taskType, setTaskType] = useState<"task-1" | "task-2">("task-2");
  const [essay, setEssay] = useState("");
  const [timerEnabled, setTimerEnabled] = useState(mode === "mock");
  const [secondsLeft, setSecondsLeft] = useState(getInitialTimer(mode));
  const [locked, setLocked] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (locked || words < minWords) return;

    try {
      setLocked(true);
      setPending(true);

      const response = await fetch("http://127.0.0.1:8000/writing/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          task: taskType === "task-1" ? 1 : 2,
          content: essay,
          letterType: taskType === "task-1" ? "formal" : undefined,
          essayType: taskType === "task-2" ? "argumentative" : undefined,
        }),
      });

      if (!response.ok) throw new Error("Submission failed");

      const data = await response.json();
      console.log("AI Feedback:", data);

      setState({
        ok: true,
        message: "AI scored your writing!",
        result: data,
      });
    } catch (err) {
      console.error("Submission failed:", err);
      setState({
        ok: false,
        message: "Failed to submit writing. Try again later.",
      });
    } finally {
      setPending(false);
      setLocked(false);
    }
  };

  useEffect(() => {
    if (mode === "practice") {
      const cached = window.localStorage.getItem("testreckon-writing-draft");
      if (cached) {
        setEssay(cached);
      }
    }
  }, [mode]);

  useEffect(() => {
    if (mode === "practice") {
      window.localStorage.setItem("testreckon-writing-draft", essay);
    }
  }, [essay, mode]);

  useEffect(() => {
    if (!timerEnabled || pending || locked) {
      return;
    }

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setLocked(true);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [timerEnabled, pending, locked]);

  useEffect(() => {
    if (state.ok && mode === "mock") {
      setLocked(true);
    }
  }, [state.ok, mode]);

  const activePrompt =
    taskType === "task-1" ? writingPrompts.task1[0] : writingPrompts.task2[0];

  const words = useMemo(() => {
    return essay.trim().split(/\s+/).filter(Boolean).length;
  }, [essay]);

  const characters = essay.length;
  const minWords = taskType === "task-1" ? TASK1_MIN_WORDS : TASK2_MIN_WORDS;

  const adaptiveTips = state.result
    ? [
      {
        id: "writing-adaptive",
        module: "writing" as const,
        title:
          state.result.grammarAccuracy < 6
            ? "Grammar Improvement Pack"
            : "Coherence Upgrade Pack",
        description:
          state.result.grammarAccuracy < 6
            ? "Prioritize error-free complex clauses and run a final tense agreement sweep."
            : "Strengthen paragraph topic sentences and transitions for clearer progression.",
        pack:
          state.result.grammarAccuracy < 6
            ? "Grammar Improvement Pack"
            : "Coherence Upgrade Pack",
      },
    ]
    : [];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileText className="h-5 w-5 text-primary" strokeWidth={1.8} />
            {mode === "mock" ? "Writing Mock Mode" : "Writing Practice Mode"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="hidden" name="mode" value={mode} />
            <input type="hidden" name="taskType" value={taskType} />

            <div className="grid gap-4 lg:grid-cols-[1fr_auto_auto] lg:items-center">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-700">
                {activePrompt}

              </div>
              <div className="flex items-center gap-2 justify-end">
                <Button
                  type="button"
                  variant={taskType === "task-1" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTaskType("task-1")}
                >
                  Task 1
                </Button>
                <Button
                  type="button"
                  variant={taskType === "task-2" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTaskType("task-2")}
                >
                  Task 2
                </Button>
              </div>

              <label className="inline-flex items-center gap-3 rounded-xl border border-slate-200/60 bg-gradient-to-r from-white/60 to-indigo-50/30 px-3 py-2 text-sm font-medium text-slate-700 transition-all hover:border-indigo-200 hover:bg-indigo-50/50">
                <input
                  type="checkbox"
                  checked={timerEnabled}
                  onChange={(event) => setTimerEnabled(event.target.checked)}
                  disabled={mode === "mock"}
                  className="h-4 w-4 cursor-pointer rounded border border-slate-300 accent-indigo-600"
                />
                Timer {mode === "mock" ? "(strict)" : "(optional)"}
              </label>
            </div>
            {taskType === "task-1" && (
              <div className="mt-4">
                <Image
                  src="/images/chart.png"   // path from public folder
                  alt="Task 1 Chart"
                  width={600}        // adjust width
                  height={400}       // adjust height
                  className="rounded"
                />
              </div>
            )}

            <div className="grid gap-3 lg:grid-cols-[1fr_auto]">
              <Textarea
                name="essay"
                value={essay}
                onChange={(event) => setEssay(event.target.value)}
                placeholder="Write your response here..."
                className="min-h-[360px] bg-white"
                disabled={locked}
              />
              <div className="space-y-3">
                <div className="rounded-xl border border-slate-200 p-3 text-sm text-slate-700">
                  <p>Words: {words}</p>
                  <p>Characters: {characters}</p>
                  <p>
                    Requirement: {minWords}+ words
                    {words >= minWords ? " (met)" : " (pending)"}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-indigo-50/40 p-4">
                  <p className="inline-flex items-center gap-2 text-xl font-semibold text-slate-900">
                    <Clock3
                      className="h-6 w-6 text-primary"
                      strokeWidth={1.8}
                    />
                    {Math.floor(secondsLeft / 60)}:
                    {String(secondsLeft % 60).padStart(2, "0")}
                  </p>
                  {locked ? (
                    <p className="mt-2 text-sm font-medium text-rose-700">
                      Submission locked.
                    </p>
                  ) : null}
                </div>
                <div className="rounded-xl border border-slate-200 p-3 text-xs text-slate-700">
                  <p className="inline-flex items-center gap-1">
                    <Save className="h-3.5 w-3.5" strokeWidth={1.8} />
                    {mode === "practice"
                      ? "Auto-save enabled"
                      : "Auto-save disabled in mock mode"}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                type="submit"
                disabled={pending || locked || words < minWords}
              >
                {pending
                  ? "Scoring..."
                  : mode === "mock"
                    ? "Submit Mock"
                    : "Submit Practice"}
              </Button>
              {mode === "mock" ? (
                <Badge variant="secondary">No edits after submission</Badge>
              ) : null}
            </div>

            {state.message ? (
              <p
                className={`text-sm ${state.ok ? "text-emerald-700" : "text-rose-700"}`}
              >
                {state.message}
              </p>
            ) : null}
          </form>
        </CardContent>
      </Card>

      {state.result ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Writing Result</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-700">
                Predicted Band
              </p>
              <p className="mt-2 text-5xl font-semibold text-slate-900">
                {state.result.predictedBand.toFixed(1)}
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              <ResultMetric
                label="Task Response"
                value={state.result.taskResponse}
              />
              <ResultMetric
                label="Coherence & Cohesion"
                value={state.result.coherenceCohesion}
              />
              <ResultMetric
                label="Lexical Resource"
                value={state.result.lexicalResource}
              />
              <ResultMetric
                label="Grammar"
                value={state.result.grammarAccuracy}
              />
            </div>

            <div className="rounded-xl border border-slate-200 p-4 text-sm text-slate-700">
              <p className="font-medium text-slate-900">
                Inline highlighted feedback
              </p>
              <p className="mt-2 leading-relaxed">
                <mark className="rounded bg-amber-100 px-1">
                  Paragraph cohesion could be tighter
                </mark>{" "}
                in mid-body.
                <mark className="ml-1 rounded bg-emerald-100 px-1">
                  Task stance is clear and consistent
                </mark>
                .
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-4">
                <p className="mb-2 text-sm font-semibold text-slate-900">
                  Top strengths
                </p>
                {state.result.strengths.map((item) => (
                  <p key={item} className="text-sm text-slate-700">
                    - {item}
                  </p>
                ))}
              </div>
              <div className="rounded-xl border border-slate-200 p-4">
                <p className="mb-2 text-sm font-semibold text-slate-900">
                  Improvement areas
                </p>
                {state.result.improvements.map((item) => (
                  <p key={item} className="text-sm text-slate-700">
                    - {item}
                  </p>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <p className="text-sm font-semibold text-slate-900">
                Suggested improved paragraph
              </p>
              <p className="mt-2 text-sm text-slate-700">
                {state.result.suggestedParagraph}
              </p>
            </div>

            <AdaptiveTipList tips={adaptiveTips} />

            <Link
              href="/writing/result"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              Open Full Result View
            </Link>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}

function ResultMetric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-slate-200 p-4">
      <p className="text-xs text-slate-700">{label}</p>
      <p className="text-2xl font-semibold text-slate-900">
        {value.toFixed(1)}
      </p>
    </div>
  );
}
