"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import {
  getCurrentUser,
  saveLead,
  saveListeningPerformance,
  saveReadingPerformance,
  saveSpeakingPerformance,
  saveStudyPlan,
  saveWritingPerformance,
  setSubscriptionForUser
} from "@/lib/data/repository";
import { scoreListening, scoreReading, scoreSpeaking, scoreWriting } from "@/lib/services/scoring";
import { createStripeCheckoutStub } from "@/lib/services/stripe";
import { buildStudyPlan } from "@/lib/services/study-plan";
import type {
  CheckoutState,
  LeadCaptureState,
  ListeningPerformance,
  ModuleAttemptState,
  ReadingPerformance,
  SpeakingPerformance,
  StudyPlan,
  WritingPerformance
} from "@/lib/types/domain";

const writingSchema = z.object({
  essay: z.string().min(50, "Write at least 50 characters to score this draft."),
  taskType: z.enum(["task-1", "task-2"]),
  mode: z.enum(["practice", "mock"])
});

const readingModeSchema = z.enum(["practice", "mock"]);
const listeningModeSchema = z.enum(["practice", "mock"]);
const speakingModeSchema = z.enum(["practice", "mock"]);

const studyPlanSchema = z.object({
  currentBand: z.coerce.number().min(0).max(9),
  targetBand: z.coerce.number().min(0).max(9),
  weeksAvailable: z.coerce.number().int().min(1).max(24),
  dailyMinutes: z.coerce.number().int().min(20).max(360)
});

const leadSchema = z.object({
  email: z.string().email("Enter a valid email address.")
});

const checkoutSchema = z.object({
  tier: z.enum(["free", "pro"])
});

export async function submitWritingAttempt(
  _previous: ModuleAttemptState<WritingPerformance>,
  formData: FormData
): Promise<ModuleAttemptState<WritingPerformance>> {
  const parsed = writingSchema.safeParse({
    essay: formData.get("essay"),
    taskType: formData.get("taskType"),
    mode: formData.get("mode")
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Invalid writing submission."
    };
  }

  const user = await getCurrentUser();
  const scoring = scoreWriting(parsed.data);

  const saved = await saveWritingPerformance({
    userId: user.id,
    mode: parsed.data.mode,
    taskType: parsed.data.taskType,
    essay: parsed.data.essay,
    ...scoring
  });

  revalidatePath("/dashboard");
  revalidatePath("/writing");
  revalidatePath("/writing/result");

  return {
    ok: true,
    message: "Writing attempt scored successfully.",
    result: saved
  };
}

export async function submitReadingAttempt(
  _previous: ModuleAttemptState<ReadingPerformance>,
  formData: FormData
): Promise<ModuleAttemptState<ReadingPerformance>> {
  const modeParsed = readingModeSchema.safeParse(formData.get("mode"));

  if (!modeParsed.success) {
    return {
      ok: false,
      message: "Invalid reading mode."
    };
  }

  const answerKey = buildReadingAnswerKey(modeParsed.data);
  const answers = extractAnswers(formData, "q-");
  const user = await getCurrentUser();
  const scoring = scoreReading({
    answers,
    answerKey,
    isMock: modeParsed.data === "mock"
  });

  const saved = await saveReadingPerformance({
    userId: user.id,
    mode: modeParsed.data,
    ...scoring
  });

  revalidatePath("/dashboard");
  revalidatePath("/reading");

  return {
    ok: true,
    message: "Reading attempt scored successfully.",
    result: saved
  };
}

export async function submitListeningAttempt(
  _previous: ModuleAttemptState<ListeningPerformance>,
  formData: FormData
): Promise<ModuleAttemptState<ListeningPerformance>> {
  const modeParsed = listeningModeSchema.safeParse(formData.get("mode"));

  if (!modeParsed.success) {
    return {
      ok: false,
      message: "Invalid listening mode."
    };
  }

  const answerKey = buildListeningAnswerKey(modeParsed.data);
  const answers = extractAnswers(formData, "q-");
  const transcript = String(formData.get("transcript") ?? "");

  const user = await getCurrentUser();
  const scoring = scoreListening({
    answers,
    answerKey,
    transcript,
    isMock: modeParsed.data === "mock"
  });

  const saved = await saveListeningPerformance({
    userId: user.id,
    mode: modeParsed.data,
    ...scoring
  });

  revalidatePath("/dashboard");
  revalidatePath("/listening");

  return {
    ok: true,
    message: "Listening attempt scored successfully.",
    result: saved
  };
}

export async function submitSpeakingAttempt(
  _previous: ModuleAttemptState<SpeakingPerformance>,
  formData: FormData
): Promise<ModuleAttemptState<SpeakingPerformance>> {
  const prompt = String(formData.get("prompt") ?? "");
  const transcript = String(formData.get("transcript") ?? "");

  const modeParsed = speakingModeSchema.safeParse(formData.get("mode"));

  if (!modeParsed.success) {
    return {
      ok: false,
      message: "Invalid speaking mode."
    };
  }

  if (prompt.length === 0 || transcript.length < 40) {
    return {
      ok: false,
      message: "Add a full transcript (minimum 40 characters) to score speaking."
    };
  }

  const user = await getCurrentUser();
  const scoring = scoreSpeaking({
    prompt,
    transcript,
    isMock: modeParsed.data === "mock"
  });

  const saved = await saveSpeakingPerformance({
    userId: user.id,
    mode: modeParsed.data,
    ...scoring
  });

  revalidatePath("/dashboard");
  revalidatePath("/speaking");

  return {
    ok: true,
    message: "Speaking attempt scored successfully.",
    result: saved
  };
}

export async function generateStudyPlanAction(
  _previous: ModuleAttemptState<StudyPlan>,
  formData: FormData
): Promise<ModuleAttemptState<StudyPlan>> {
  const parsed = studyPlanSchema.safeParse({
    currentBand: formData.get("currentBand"),
    targetBand: formData.get("targetBand"),
    weeksAvailable: formData.get("weeksAvailable"),
    dailyMinutes: formData.get("dailyMinutes")
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Invalid study plan input."
    };
  }

  if (parsed.data.targetBand <= parsed.data.currentBand) {
    return {
      ok: false,
      message: "Target band must be greater than current band."
    };
  }

  const user = await getCurrentUser();
  const weeks = buildStudyPlan(parsed.data);

  const saved = await saveStudyPlan({
    userId: user.id,
    input: parsed.data,
    weeks
  });

  revalidatePath("/study-plan");
  revalidatePath("/dashboard");

  return {
    ok: true,
    message: "Study plan generated.",
    result: saved
  };
}

export async function captureLeadAction(
  _previous: LeadCaptureState,
  formData: FormData
): Promise<LeadCaptureState> {
  const parsed = leadSchema.safeParse({
    email: formData.get("email")
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Invalid email."
    };
  }

  const user = await getCurrentUser();
  await saveLead(user.id, parsed.data.email);

  return {
    ok: true,
    message: "Email captured. We will send your next-step study prompts."
  };
}

export async function beginCheckoutAction(
  _previous: CheckoutState,
  formData: FormData
): Promise<CheckoutState> {
  const parsed = checkoutSchema.safeParse({
    tier: formData.get("tier")
  });

  if (!parsed.success) {
    return {
      ok: false,
      tier: "free",
      message: "Invalid subscription tier."
    };
  }

  if (parsed.data.tier === "free") {
    const user = await getCurrentUser();
    await setSubscriptionForUser(user.id, "free");

    revalidatePath("/pricing");

    return {
      ok: true,
      tier: "free",
      message: "Current tier remains Free."
    };
  }

  const checkout = await createStripeCheckoutStub(parsed.data.tier);

  return {
    ok: true,
    tier: checkout.tier,
    checkoutUrl: checkout.checkoutUrl,
    message: "Stripe integration stub is active. Replace this URL with live Checkout session creation."
  };
}

export async function upgradeToProDirectAction() {
  const user = await getCurrentUser();
  await setSubscriptionForUser(user.id, "pro");
  revalidatePath("/dashboard");
  revalidatePath("/pricing");
}

function extractAnswers(formData: FormData, prefix: string) {
  const answers: Record<string, string> = {};

  Array.from(formData.entries()).forEach(([key, value]) => {
    if (!key.startsWith(prefix)) {
      return;
    }

    answers[key.slice(prefix.length)] = String(value);
  });

  return answers;
}

function buildReadingAnswerKey(mode: "practice" | "mock") {
  if (mode === "practice") {
    return {
      "1": "false",
      "2": "h1",
      "3": "false",
      "4": "b",
      "5": "vocabulary",
      "tfng-1": "false",
      "tfng-2": "not-given",
      "tfng-3": "true",
      "tfng-4": "false"
    };
  }

  const key: Record<string, string> = {};
  const pool = ["a", "b", "c", "d"];

  for (let index = 1; index <= 40; index += 1) {
    const value = pool[index % pool.length];
    key[String(index)] = value;

    if (index <= 12) {
      key[`tfng-${index}`] = index % 3 === 0 ? "not-given" : index % 2 === 0 ? "false" : "true";
    }
  }

  return key;
}

function buildListeningAnswerKey(mode: "practice" | "mock") {
  if (mode === "practice") {
    return {
      "1": "hall b",
      "2": "2:15",
      "3": "registration code",
      "4": "orientation",
      "5": "lunch"
    };
  }

  const key: Record<string, string> = {};

  for (let index = 1; index <= 40; index += 1) {
    key[String(index)] = `ans${index}`;
  }

  return key;
}
