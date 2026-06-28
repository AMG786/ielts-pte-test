"use client";

import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import { AudioLines, Clock3, ScrollText } from "lucide-react";
import { submitListeningAttempt } from "@/lib/actions/platform-actions";
import { listeningSections, listeningTranscript } from "@/lib/data/content";
import type {
  ListeningPerformance,
  ModuleAttemptState,
} from "@/lib/types/domain";
import { AdaptiveTipList } from "@/components/module/adaptive-tip-list";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ListeningAttemptClientProps {
  mode: "practice" | "mock";
}

const initialState: ModuleAttemptState<ListeningPerformance> = {
  ok: false,
  message: "",
};

export function ListeningAttemptClient({ mode }: ListeningAttemptClientProps) {
  const [state, formAction, pending] = useActionState(
    submitListeningAttempt,
    initialState,
  );
  const [timerEnabled, setTimerEnabled] = useState(mode === "mock");
  const [secondsLeft, setSecondsLeft] = useState(40 * 60);
  const [locked, setLocked] = useState(false);

  const [speed, setSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playhead, setPlayhead] = useState(0);
  const [alreadyPlayedMock, setAlreadyPlayedMock] = useState(false);

  const transcriptRef = useRef<HTMLDivElement>(null);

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
    if (!isPlaying || locked) {
      return;
    }

    const interval = window.setInterval(() => {
      setPlayhead((previous) => {
        const nextValue = previous + speed;

        if (nextValue >= 100) {
          setIsPlaying(false);
          if (mode === "mock") {
            setAlreadyPlayedMock(true);
          }

          return 100;
        }

        return nextValue;
      });

      if (transcriptRef.current) {
        transcriptRef.current.scrollTop =
          (transcriptRef.current.scrollHeight * playhead) / 100;
      }
    }, 600);

    return () => window.clearInterval(interval);
  }, [isPlaying, mode, playhead, speed, locked]);

  useEffect(() => {
    if (state.ok && mode === "mock") {
      setLocked(true);
    }
  }, [state.ok, mode]);

  const canPlay = mode === "practice" ? true : !alreadyPlayedMock;

  const adaptiveTips = state.result
    ? [
        {
          id: "listening-adaptive",
          module: "listening" as const,
          title:
            state.result.spellingErrors > 5
              ? "Spelling Precision Tips"
              : "Detail Capture Tips",
          description:
            state.result.spellingErrors > 5
              ? "Use final review time to check plurals, hyphenation, and vowel swaps in proper nouns."
              : "Track signposting transitions and note qualifiers to avoid distractors.",
          pack:
            state.result.spellingErrors > 5
              ? "Spelling Precision Tips"
              : "Listening Detail Pack",
        },
      ]
    : [];

  const mockQuestions = useMemo(
    () => Array.from({ length: 40 }, (_, idx) => idx + 1),
    [],
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            {mode === "mock"
              ? "Listening Mock Mode"
              : "Listening Practice Mode"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form action={formAction} className="space-y-4">
            <input type="hidden" name="mode" value={mode} />
            <input
              type="hidden"
              name="transcript"
              value={listeningTranscript}
            />

            <div className="rounded-xl border border-slate-200 p-4">
              <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                <AudioLines
                  className="h-4 w-4 text-primary"
                  strokeWidth={1.8}
                />
                Audio player
              </p>
              <div className="mb-3 h-2 w-full rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${playhead}%` }}
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsPlaying((previous) => !previous)}
                  disabled={!canPlay || locked}
                >
                  {isPlaying ? "Pause" : "Play"}
                </Button>
                {mode === "practice" ? (
                  <label className="inline-flex items-center gap-2 text-xs text-slate-700">
                    Speed
                    <select
                      value={speed}
                      onChange={(event) => setSpeed(Number(event.target.value))}
                      className="rounded border border-slate-200 p-1"
                    >
                      <option value={0.75}>0.75x</option>
                      <option value={1}>1.0x</option>
                      <option value={1.25}>1.25x</option>
                    </select>
                  </label>
                ) : (
                  <Badge variant="secondary">No replay in mock mode</Badge>
                )}
                <div className="ml-auto">
                  <p className="inline-flex items-center gap-2 text-lg font-semibold text-slate-900">
                    <Clock3
                      className="h-5 w-5 text-primary"
                      strokeWidth={1.8}
                    />
                    {Math.floor(secondsLeft / 60)}:
                    {String(secondsLeft % 60).padStart(2, "0")}
                  </p>
                  {mode === "practice" ? (
                    <label className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200/60 bg-gradient-to-r from-white/60 to-indigo-50/30 p-2 text-sm font-medium text-slate-700 transition-all hover:border-indigo-200 hover:bg-indigo-50/50">
                      <input
                        type="checkbox"
                        checked={timerEnabled}
                        onChange={(event) =>
                          setTimerEnabled(event.target.checked)
                        }
                        className="h-4 w-4 cursor-pointer rounded border border-slate-300 accent-indigo-600"
                      />
                      Optional timer
                    </label>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
              <div className="space-y-3">
                {listeningSections.map((section) => (
                  <div
                    key={section.id}
                    className="rounded-xl border border-slate-200 p-3"
                  >
                    <p className="text-sm font-medium text-slate-900">
                      {section.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-700">{section.tip}</p>
                  </div>
                ))}

                {mode === "practice" ? (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {Array.from({ length: 5 }, (_, idx) => idx + 1).map(
                      (question) => (
                        <label
                          key={question}
                          className="rounded-xl border border-slate-200 p-3 text-xs text-slate-700"
                        >
                          Q{question} (max 2 words)
                          <input
                            name={`q-${question}`}
                            className="mt-1 w-full rounded border border-slate-200 p-1"
                            maxLength={20}
                            required
                            disabled={locked}
                          />
                        </label>
                      ),
                    )}
                  </div>
                ) : (
                  <div className="grid max-h-[430px] gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
                    {mockQuestions.map((question) => (
                      <label
                        key={question}
                        className="rounded-xl border border-slate-200 p-2 text-xs text-slate-700"
                      >
                        Q{question}
                        <input
                          name={`q-${question}`}
                          className="mt-1 w-full rounded border border-slate-200 p-1"
                          maxLength={24}
                          required
                          disabled={locked}
                        />
                      </label>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 p-3">
                <p className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <ScrollText
                    className="h-4 w-4 text-primary"
                    strokeWidth={1.8}
                  />
                  Transcript
                </p>
                <div
                  ref={transcriptRef}
                  className="h-64 overflow-y-auto rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700"
                >
                  {mode === "practice" || state.result
                    ? listeningTranscript
                    : "Transcript unlocks after mock submission."}
                </div>
              </div>
            </div>

            <Button type="submit" disabled={pending || locked}>
              {pending
                ? "Scoring..."
                : mode === "mock"
                  ? "Submit Mock"
                  : "Submit Practice"}
            </Button>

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
            <CardTitle className="text-lg">Listening Result</CardTitle>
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
                label="Spelling errors"
                value={String(state.result.spellingErrors)}
              />
            </div>

            <div className="rounded-xl border border-slate-200 p-4 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">Weakness breakdown</p>
              <p className="mt-1">{state.result.weaknessArea}</p>
              <p className="mt-1">
                Transcript review is unlocked for post-attempt analysis.
              </p>
            </div>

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
