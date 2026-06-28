"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, FileText, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  TASK1_SAMPLE_PROMPT,
  TASK2_SAMPLE_PROMPT,
  WRITING_PRACTICE_TIME_SEC,
  type EssayType,
  type LetterCategory
} from "@/lib/writing/constants";
import { cn } from "@/lib/utils";

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

type PracticePayload =
  | { task: 1; letterType: LetterCategory }
  | { task: 2; essayType: EssayType };

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (safe % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function countWords(text: string): number {
  if (!text.trim()) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

interface WritingPracticeEditorProps {
  payload: PracticePayload;
  onBack: () => void;
}

export function WritingPracticeEditor({ payload, onBack }: WritingPracticeEditorProps) {
  const isTask1 = payload.task === 1;
  const prompt = isTask1 ? TASK1_SAMPLE_PROMPT : TASK2_SAMPLE_PROMPT;
  const minWords = isTask1 ? 150 : 250;
  const taskLabel = isTask1
    ? `Task 1: Letter (${payload.letterType})`
    : `Task 2: Essay (${(payload as { essayType: EssayType }).essayType})`;

  const [content, setContent] = useState("");
  const [remainingSec, setRemainingSec] = useState(WRITING_PRACTICE_TIME_SEC);
  const [isRunning, setIsRunning] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const wordCount = countWords(content);
  const meetsMinWords = wordCount >= minWords;

  useEffect(() => {
    if (!isRunning || remainingSec <= 0) return;
    const id = setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning, remainingSec]);

  const handleStart = useCallback(() => {
    setIsRunning(true);
  }, []);

  // const handleSubmit = useCallback(() => {
  //   setSubmitted(true);
  //   // UI only — no backend
  // }, []);
const handleSubmit = useCallback(async () => {
  if (!content.trim()) return; // Prevent empty submissions
  setIsRunning(false);
  
  try {
    const response = await fetch("http://127.0.0.1:8000/writing/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        task: payload.task,
        content: content,
        letterType: payload.task === 1 ? payload.letterType : undefined,
        essayType: payload.task === 2 ? (payload as { essayType: EssayType }).essayType : undefined
      })
    });

    const data = await response.json();
    console.log("AI Feedback:", data);

    setSubmitted(true);
  } catch (err) {
    console.error("Submission failed:", err);
  }
}, [content, payload]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: smoothEase }}
      className="space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Writing
        </Button>
        <span className="text-sm font-medium text-foreground">{taskLabel}</span>
      </div>

      <Card className="glass-surface overflow-hidden rounded-2xl border-border/60">
        <CardHeader className="space-y-2 border-b border-border/40 p-4 sm:p-5">
          <CardTitle className="flex items-center gap-2 font-sans text-lg font-semibold text-foreground">
            <FileText className="h-4 w-4 text-cyan-500 dark:text-cyan-300" />
            Prompt
          </CardTitle>
          <p className="whitespace-pre-wrap text-sm text-muted-foreground">
            {prompt}
          </p>
        </CardHeader>
        <CardContent className="p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <div
                className={cn(
                  "flex items-center gap-2 rounded-lg border border-border/60 bg-muted/40 px-3 py-2 text-sm",
                  meetsMinWords
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-muted-foreground"
                )}
              >
                <span className="font-medium">{wordCount}</span>
                <span>words</span>
                <span className="text-muted-foreground">(min {minWords})</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-muted/40 px-3 py-2 text-sm text-foreground">
                <Clock className="h-4 w-4 text-cyan-500 dark:text-cyan-300" />
                <span className="font-mono font-medium">
                  {formatTime(remainingSec)}
                </span>
                {!isRunning && remainingSec === WRITING_PRACTICE_TIME_SEC && (
                  <Button
                    size="sm"
                    variant="secondary"
                    className="h-7 rounded-md px-2 text-xs"
                    onClick={handleStart}
                  >
                    Start timer
                  </Button>
                )}
              </div>
            </div>
          </div>

          <Textarea
            placeholder="Type your response here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className={cn(
              "glass-input min-h-[320px] w-full resize-y rounded-xl border-border/60 px-4 py-3 text-sm leading-relaxed focus-visible:ring-2 sm:min-h-[380px]"
            )}
            disabled={submitted}
          />

          <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
            <Button
              variant="outline"
              onClick={onBack}
              className="rounded-xl"
            >
              Exit
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={submitted}
              className="aurora-button gap-2 rounded-xl px-5 hover:brightness-110"
            >
              <Send className="h-4 w-4" />
              {submitted ? "Submitted" : "Submit"}
            </Button>
          </div>
          {submitted && (
            <p className="mt-3 text-center text-sm text-muted-foreground">
              Response submitted (UI only — no backend).
            </p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
