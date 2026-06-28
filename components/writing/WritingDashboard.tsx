"use client";

import { motion } from "framer-motion";
import { FileText, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ESSAY_TYPES,
  LETTER_CATEGORIES,
  TASK1_SAMPLE_PROMPT,
  TASK2_SAMPLE_PROMPT,
  type EssayType,
  type LetterCategory
} from "@/lib/writing/constants";
import { cn } from "@/lib/utils";

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: smoothEase }
  }
};

export type PracticeStartPayload =
  | { task: 1; letterType: LetterCategory }
  | { task: 2; essayType: EssayType };

interface WritingDashboardProps {
  onStartPractice: (payload: PracticeStartPayload) => void;
}

export function WritingDashboard({ onStartPractice }: WritingDashboardProps) {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={sectionVariants}
      className="space-y-8"
    >
      {/* Task 1: Letter Writing */}
      <motion.section variants={sectionVariants}>
        <Card className="glass-surface overflow-hidden rounded-2xl border-border/60">
          <CardHeader className="space-y-2 p-4 sm:p-6">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/20">
                <Mail className="h-4 w-4 text-cyan-500 dark:text-cyan-300" />
              </div>
              <CardTitle className="font-sans text-xl font-semibold tracking-tight text-foreground">
                Task 1: Letter Writing
              </CardTitle>
            </div>
            <CardDescription className="text-sm text-muted-foreground">
              General Training — at least 150 words. Choose a letter tone and start practice.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 px-4 pb-4 sm:px-6 sm:pb-6">
            <div className="flex flex-wrap gap-2">
              {LETTER_CATEGORIES.map((category) => (
                <span
                  key={category}
                  className={cn(
                    "rounded-full border border-border/60 bg-muted/50 px-3 py-1 text-xs font-medium text-foreground"
                  )}
                >
                  {category}
                </span>
              ))}
            </div>
            <div className="rounded-xl border border-border/60 bg-muted/30 p-4 text-sm text-foreground">
              <p className="whitespace-pre-wrap font-medium leading-relaxed">
                {TASK1_SAMPLE_PROMPT}
              </p>
            </div>
            <Button
              onClick={() => onStartPractice({ task: 1, letterType: "Formal" })}
              className="aurora-button h-10 rounded-xl px-5 text-sm font-semibold hover:brightness-110"
            >
              Start Task 1 Practice
            </Button>
          </CardContent>
        </Card>
      </motion.section>

      {/* Task 2: Essay Writing */}
      <motion.section variants={sectionVariants}>
        <Card className="glass-surface overflow-hidden rounded-2xl border-border/60">
          <CardHeader className="space-y-2 p-4 sm:p-6">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/20">
                <FileText className="h-4 w-4 text-cyan-500 dark:text-cyan-300" />
              </div>
              <CardTitle className="font-sans text-xl font-semibold tracking-tight text-foreground">
                Task 2: Essay Writing
              </CardTitle>
            </div>
            <CardDescription className="text-sm text-muted-foreground">
              At least 250 words. Choose an essay type and practice under timed conditions.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 px-4 pb-4 sm:px-6 sm:pb-6">
            <div className="flex flex-wrap gap-2">
              {ESSAY_TYPES.map((type) => (
                <span
                  key={type}
                  className={cn(
                    "rounded-full border border-border/60 bg-muted/50 px-3 py-1 text-xs font-medium text-foreground"
                  )}
                >
                  {type}
                </span>
              ))}
            </div>
            <div className="rounded-xl border border-border/60 bg-muted/30 p-4 text-sm text-foreground">
              <p className="whitespace-pre-wrap font-medium leading-relaxed">
                {TASK2_SAMPLE_PROMPT}
              </p>
            </div>
            <Button
              onClick={() => onStartPractice({ task: 2, essayType: "Opinion" })}
              className="aurora-button h-10 rounded-xl px-5 text-sm font-semibold hover:brightness-110"
            >
              Start Task 2 Practice
            </Button>
          </CardContent>
        </Card>
      </motion.section>
    </motion.div>
  );
}
