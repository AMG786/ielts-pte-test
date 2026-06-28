"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Clock3,
  Flag,
  Highlighter,
  ListChecks,
} from "lucide-react";
import { submitReadingAttempt } from "@/lib/actions/platform-actions";
import { readingPassages, readingQuestions } from "@/lib/data/content";
import type {
  ModuleAttemptState,
  ReadingPerformance,
} from "@/lib/types/domain";
import { AdaptiveTipList } from "@/components/module/adaptive-tip-list";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ReadingAttemptClientProps {
  mode: "practice" | "mock";
}

const initialState: ModuleAttemptState<ReadingPerformance> = {
  ok: false,
  message: "",
};

export function ReadingAttemptClient({ mode }: ReadingAttemptClientProps) {
  const [state, formAction, pending] = useActionState(
    submitReadingAttempt,
    initialState,
  );
  const [activePassage, setActivePassage] = useState<
    (typeof readingPassages)[number]["id"]
  >(readingPassages[0].id);
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [timerEnabled, setTimerEnabled] = useState(mode === "mock");
  const [secondsLeft, setSecondsLeft] = useState(60 * 60);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    if (!timerEnabled || locked || pending) {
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
  }, [timerEnabled, locked, pending]);

  useEffect(() => {
    if (state.ok && mode === "mock") {
      setLocked(true);
    }
  }, [state.ok, mode]);

  const toggleFlag = (id: string) => {
    setFlaggedIds((previous) => {
      if (previous.includes(id)) {
        return previous.filter((item) => item !== id);
      }

      return [...previous, id];
    });
  };

  const adaptiveTips = state.result
    ? [
        {
          id: "reading-adaptive",
          module: "reading" as const,
          title:
            state.result.weakestQuestionType === "TFNG"
              ? "T/F/NG Strategy Pack"
              : "Question-Type Precision Pack",
          description:
            state.result.weakestQuestionType === "TFNG"
              ? "Map each statement to one evidence line before deciding true, false, or not given."
              : "Run focused drills for your weakest question type with paragraph mapping.",
          pack:
            state.result.weakestQuestionType === "TFNG"
              ? "T/F/NG Strategy Pack"
              : "Question-Type Precision Pack",
        },
      ]
    : [];

  const mockQuestions = useMemo(() => {
    return Array.from({ length: 40 }, (_, index) => index + 1);
  }, []);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-3">
          <div>
            <CardTitle className="text-lg">
              {mode === "mock" ? "Reading Mock Mode" : "Reading Practice Mode"}
            </CardTitle>
            <p className="mt-1 text-sm text-slate-700">
              {mode === "mock"
                ? "Full 3-passage structure with 40 questions and strict locked timer."
                : "Passage on the left, questions on the right, with optional timer and review explanations."}
            </p>
          </div>
          <div className="text-right">
            <p className="inline-flex items-center gap-2 text-2xl font-semibold text-slate-900">
              <Clock3 className="h-6 w-6 text-primary" strokeWidth={1.8} />
              {Math.floor(secondsLeft / 60)}:
              {String(secondsLeft % 60).padStart(2, "0")}
            </p>
            {mode === "practice" ? (
              <label className="mt-3 flex items-center gap-3 rounded-xl border border-slate-200/60 bg-gradient-to-r from-white/60 to-indigo-50/30 p-3 text-sm font-medium text-slate-700 transition-all hover:border-indigo-200 hover:bg-indigo-50/50">
                <input
                  type="checkbox"
                  checked={timerEnabled}
                  onChange={(event) => setTimerEnabled(event.target.checked)}
                  className="h-4 w-4 cursor-pointer rounded border border-slate-300 accent-indigo-600"
                />
                Optional timer
              </label>
            ) : (
              <p className="mt-3 rounded-lg border border-slate-200 bg-white/50 p-3 text-sm font-medium text-slate-700">
                Timer locked in mock mode
              </p>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <input type="hidden" name="mode" value={mode} />

            {mode === "practice" ? (
              <div className="grid gap-4 xl:grid-cols-[1fr_1fr]">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <Highlighter
                      className="h-4 w-4 text-primary"
                      strokeWidth={1.8}
                    />
                    Passage Pane (click to highlight)
                  </div>
                  {readingPassages.map((passage) => (
                    <button
                      key={passage.id}
                      type="button"
                      onClick={() => setActivePassage(passage.id)}
                      className={`w-full rounded-xl border p-4 text-left transition-colors ${
                        activePassage === passage.id
                          ? "border-primary bg-indigo-50/40"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <p className="text-sm font-semibold text-slate-900">
                        {passage.title}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {passage.body}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <ListChecks
                      className="h-4 w-4 text-primary"
                      strokeWidth={1.8}
                    />
                    Questions
                  </div>
                  {readingQuestions.map((question) => (
                    <div
                      key={question.id}
                      className="rounded-xl border border-slate-200 p-4"
                    >
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-slate-900">
                          Q{question.id}. {question.prompt}
                        </p>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => toggleFlag(String(question.id))}
                        >
                          <Flag
                            className={`h-4 w-4 ${flaggedIds.includes(String(question.id)) ? "text-amber-500" : "text-slate-400"}`}
                            strokeWidth={1.8}
                          />
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {question.options.map((option) => (
                          <label
                            key={option.id}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-all hover:border-indigo-300 hover:bg-indigo-50/50"
                          >
                            <input
                              type="radio"
                              name={`q-${question.id}`}
                              value={option.id}
                              disabled={locked}
                              required
                              className="h-4 w-4 cursor-pointer border-slate-300 accent-indigo-600"
                            />
                            {option.label}
                          </label>
                        ))}
                      </div>
                      <input
                        type="hidden"
                        name={`q-tfng-${question.id}`}
                        value="not-given"
                      />
                    </div>
                  ))}

                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="mb-3 text-sm font-medium text-slate-900">
                      TFNG mini-set (analytics)
                    </p>
                    {Array.from({ length: 4 }, (_, idx) => idx + 1).map(
                      (idx) => (
                        <div
                          key={idx}
                          className="mb-3 flex items-center gap-3 text-sm text-slate-700"
                        >
                          <span className="w-12 font-medium text-slate-900">
                            #{idx}
                          </span>
                          <select
                            name={`q-tfng-${idx}`}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50/50 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
                            required
                          >
                            <option value="" disabled>
                              Select answer
                            </option>
                            <option value="true">True</option>
                            <option value="false">False</option>
                            <option value="not-given">Not Given</option>
                          </select>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                  {readingPassages.map((passage) => (
                    <div
                      key={passage.id}
                      className="rounded-xl border border-slate-200 p-3"
                    >
                      <p className="text-sm font-semibold text-slate-900">
                        {passage.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-700">
                        3 passages active in this mock cycle.
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="mb-3 text-sm font-semibold text-slate-900">
                    40 Questions
                  </p>
                  <div className="grid max-h-[420px] gap-3 overflow-y-auto pr-1 sm:grid-cols-2 xl:grid-cols-4">
                    {mockQuestions.map((number) => (
                      <div
                        key={number}
                        className="rounded-lg border border-slate-200 bg-white p-3"
                      >
                        <label className="block text-sm font-medium text-slate-900">
                          Q{number}
                        </label>
                        <select
                          name={`q-${number}`}
                          className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50/50 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
                          required
                        >
                          <option value="" disabled>
                            Choose
                          </option>
                          <option value="a">A</option>
                          <option value="b">B</option>
                          <option value="c">C</option>
                          <option value="d">D</option>
                        </select>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="mb-3 text-sm font-semibold text-slate-900">
                    TFNG Accuracy Segment (12 items)
                  </p>
                  <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 12 }, (_, idx) => idx + 1).map(
                      (idx) => (
                        <div
                          key={idx}
                          className="rounded-lg border border-slate-200 bg-white p-3"
                        >
                          <label className="block text-sm font-medium text-slate-900">
                            TFNG {idx}
                          </label>
                          <select
                            name={`q-tfng-${idx}`}
                            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50/50 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
                            required
                          >
                            <option value="" disabled>
                              Choose
                            </option>
                            <option value="true">True</option>
                            <option value="false">False</option>
                            <option value="not-given">Not Given</option>
                          </select>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3">
              <Button type="submit" disabled={pending || locked}>
                {pending
                  ? "Scoring..."
                  : mode === "mock"
                    ? "Submit Mock"
                    : "Submit Practice"}
              </Button>
              {locked ? (
                <Badge
                  variant="secondary"
                  className="bg-rose-100 text-rose-700"
                >
                  Submission locked
                </Badge>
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
            <CardTitle className="text-lg">Reading Result</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 md:grid-cols-3">
              <ResultBox
                label="Final score"
                value={`${state.result.score}/${state.result.totalQuestions}`}
              />
              <ResultBox
                label="Estimated band"
                value={state.result.predictedBand.toFixed(1)}
              />
              <ResultBox
                label="TFNG accuracy"
                value={`${state.result.tfngAccuracy}%`}
              />
            </div>

            <div className="rounded-xl border border-slate-200 p-4 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">
                Detailed review mode
              </p>
              <p className="mt-1">
                Weakest question type: {state.result.weakestQuestionType}
              </p>
              <p className="mt-1">
                Paragraph references are shown per question to train
                evidence-based review.
              </p>
            </div>

            {mode === "practice" ? (
              <div className="space-y-3">
                {readingQuestions.map((question) => (
                  <div
                    key={question.id}
                    className="rounded-xl border border-slate-200 p-4 text-sm text-slate-700"
                  >
                    <p className="font-medium text-slate-900">
                      Q{question.id}: {question.prompt}
                    </p>
                    <p className="mt-1">Explanation: {question.explanation}</p>
                    <p className="inline-flex items-center gap-1 text-xs text-slate-700">
                      <AlertCircle className="h-3.5 w-3.5" strokeWidth={1.8} />
                      Reference: {question.paragraphRef}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}

            <AdaptiveTipList tips={adaptiveTips} />
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}

function ResultBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 p-4">
      <p className="text-xs text-slate-700">{label}</p>
      <p className="text-2xl font-semibold text-slate-900">{value}</p>
    </div>
  );
}
