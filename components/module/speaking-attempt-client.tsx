"use client";

import {
  useActionState,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Mic, Timer, UploadCloud } from "lucide-react";
import { submitSpeakingAttempt } from "@/lib/actions/platform-actions";
import { speakingCriteria, speakingPrompts } from "@/lib/data/content";
import type {
  ModuleAttemptState,
  SpeakingPerformance,
} from "@/lib/types/domain";
import { AdaptiveTipList } from "@/components/module/adaptive-tip-list";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

interface SpeakingAttemptClientProps {
  mode: "practice" | "mock";
}

const initialState: ModuleAttemptState<SpeakingPerformance> = {
  ok: false,
  message: "",
};

const mockParts = ["part1", "part2", "part3"] as const;

export function SpeakingAttemptClient({ mode }: SpeakingAttemptClientProps) {
  const [state, formAction, pending] = useActionState(
    submitSpeakingAttempt,
    initialState,
  );
  const [transcript, setTranscript] = useState("");
  const [prompt, setPrompt] = useState(speakingPrompts.part1[0]);
  const [secondsLeft, setSecondsLeft] = useState(
    mode === "mock" ? 14 * 60 : 2 * 60,
  );
  const [currentPartIndex, setCurrentPartIndex] = useState(0);
  const [isRunningMock, setIsRunningMock] = useState(false);
  const [recording, setRecording] = useState(false);
  const [recordingUrl, setRecordingUrl] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const stopRecording = useCallback(() => {
    if (!recording) {
      return;
    }

    mediaRecorderRef.current?.stop();
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setRecording(false);
  }, [recording]);

  useEffect(() => {
    if (!isRunningMock || mode !== "mock") {
      return;
    }

    const timer = window.setInterval(() => {
      setSecondsLeft((previous) => {
        if (previous <= 1) {
          window.clearInterval(timer);
          return 0;
        }

        const next = previous - 1;
        if (next % (4 * 60) === 0) {
          setCurrentPartIndex((part) =>
            Math.min(part + 1, mockParts.length - 1),
          );
        }

        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunningMock, mode]);

  useEffect(() => {
    if (mode !== "mock") {
      return;
    }

    const part = mockParts[currentPartIndex];

    if (part === "part1") {
      setPrompt(speakingPrompts.part1[0]);
    }

    if (part === "part2") {
      setPrompt(speakingPrompts.part2[0]);
    }

    if (part === "part3") {
      setPrompt(speakingPrompts.part3[0]);
    }
  }, [currentPartIndex, mode]);

  useEffect(() => {
    return () => {
      stopRecording();
    };
  }, [stopRecording]);

  const fillerCount = useMemo(() => {
    const lower = transcript.toLowerCase();
    const words = ["um", "uh", "like", "you know", "actually"];

    return words.reduce((sum, word) => {
      const matches = lower.match(
        new RegExp(`\\b${word.replace(/ /g, "\\s+")}\\b`, "g"),
      );
      return sum + (matches?.length ?? 0);
    }, 0);
  }, [transcript]);

  const adaptiveTips = state.result
    ? [
        {
          id: "speaking-adaptive",
          module: "speaking" as const,
          title:
            state.result.fluency < 6
              ? "Fluency Booster Tips"
              : "Speaking Structure Pack",
          description:
            state.result.fluency < 6
              ? "Use 3-step response templates and practice with timed pauses to reduce fillers."
              : "Upgrade part transitions with stronger opinion framing and evidence examples.",
          pack:
            state.result.fluency < 6
              ? "Fluency Booster Tips"
              : "Speaking Structure Pack",
        },
      ]
    : [];

  async function startRecording() {
    if (recording) {
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setRecordingUrl(url);
      };

      mediaRecorder.start();
      setRecording(true);
    } catch {
      setRecording(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            {mode === "mock" ? "Speaking Mock Mode" : "Speaking Practice Mode"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form action={formAction} className="space-y-4">
            <input type="hidden" name="mode" value={mode} />
            <input type="hidden" name="prompt" value={prompt} />

            <div className="rounded-xl border border-slate-200 p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900">Prompt</p>
                <p className="inline-flex items-center gap-2 text-lg font-semibold text-slate-900">
                  <Timer className="h-5 w-5 text-primary" strokeWidth={1.8} />
                  {Math.floor(secondsLeft / 60)}:
                  {String(secondsLeft % 60).padStart(2, "0")}
                </p>
              </div>
              <p className="text-sm text-slate-700">{prompt}</p>
              {mode === "mock" ? (
                <div className="mt-3 flex items-center gap-2 text-xs text-slate-700">
                  {mockParts.map((part, index) => (
                    <Badge
                      key={part}
                      variant={
                        index === currentPartIndex ? "default" : "secondary"
                      }
                    >
                      {part.toUpperCase()}
                    </Badge>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setIsRunningMock(true)}
                  >
                    Start Timed Transitions
                  </Button>
                </div>
              ) : null}
            </div>

            <div className="rounded-xl border border-slate-200 p-4">
              <p className="mb-2 text-sm font-semibold text-slate-900">
                Record audio
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={startRecording}
                  disabled={recording}
                >
                  <Mic className="mr-1.5 h-4 w-4" strokeWidth={1.8} />
                  Start Recording
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={stopRecording}
                  disabled={!recording}
                >
                  Stop Recording
                </Button>
                {recordingUrl ? (
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-700">
                    <UploadCloud className="h-3.5 w-3.5" strokeWidth={1.8} />
                    Auto upload ready
                  </span>
                ) : null}
              </div>
              {recordingUrl ? (
                <audio controls src={recordingUrl} className="mt-3 w-full" />
              ) : null}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-900">
                Transcript for scoring
              </label>
              <Textarea
                name="transcript"
                value={transcript}
                onChange={(event) => setTranscript(event.target.value)}
                placeholder="Paste or type your spoken response transcript..."
                className="min-h-[180px]"
              />
              <p className="mt-2 text-xs text-slate-700">
                Filler words detected: {fillerCount}
              </p>
            </div>

            <Button type="submit" disabled={pending || transcript.length < 40}>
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
            <CardTitle className="text-lg">Speaking Result</CardTitle>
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
                label={speakingCriteria[0]}
                value={state.result.fluency}
              />
              <ResultMetric
                label={speakingCriteria[1]}
                value={state.result.lexicalResource}
              />
              <ResultMetric
                label={speakingCriteria[2]}
                value={state.result.grammar}
              />
              <ResultMetric
                label={speakingCriteria[3]}
                value={state.result.pronunciation}
              />
            </div>

            <div className="rounded-xl border border-slate-200 p-4 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">
                AI scoring summary (iteration 1)
              </p>
              <p className="mt-1">
                Filler words counted: {state.result.fillerWordCount}
              </p>
              <p className="mt-1">
                Improve transitions and keep idea structure consistent across
                Part 2 and Part 3.
              </p>
            </div>

            <AdaptiveTipList tips={adaptiveTips} />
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
