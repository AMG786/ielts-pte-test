export type ModuleKey = "writing" | "reading" | "listening" | "speaking";

export type SubscriptionTier = "free" | "pro";

export interface UserProfile {
  id: string;
  fullName: string;
  email?: string;
  currentBand: number;
  targetBand: number;
}

export interface WritingPerformance {
  id: string;
  userId: string;
  mode: "practice" | "mock";
  taskType: "task-1" | "task-2";
  essay: string;
  taskResponse: number;
  coherenceCohesion: number;
  lexicalResource: number;
  grammarAccuracy: number;
  predictedBand: number;
  strengths: string[];
  improvements: string[];
  suggestedParagraph: string;
  createdAt: string;
}

export interface ReadingPerformance {
  id: string;
  userId: string;
  mode: "practice" | "mock";
  score: number;
  totalQuestions: number;
  predictedBand: number;
  tfngAccuracy: number;
  weakestQuestionType: string;
  questionTypeScores: Record<string, number>;
  createdAt: string;
}

export interface ListeningPerformance {
  id: string;
  userId: string;
  mode: "practice" | "mock";
  score: number;
  totalQuestions: number;
  predictedBand: number;
  spellingErrors: number;
  weaknessArea: string;
  createdAt: string;
}

export interface SpeakingPerformance {
  id: string;
  userId: string;
  mode: "practice" | "mock";
  prompt: string;
  transcript: string;
  fluency: number;
  lexicalResource: number;
  grammar: number;
  pronunciation: number;
  fillerWordCount: number;
  predictedBand: number;
  createdAt: string;
}

export interface AdaptiveTip {
  id: string;
  module: ModuleKey;
  title: string;
  description: string;
  pack: string;
}

export interface DashboardSnapshot {
  overallBand: number;
  moduleBands: Record<ModuleKey, number>;
  trend: Array<{ date: string; band: number }>;
  radar: Array<{ skill: string; score: number }>;
  recentActivity: ActivityItem[];
  todayFocus: string;
  adaptiveTips: AdaptiveTip[];
}

export interface StudyPlanInput {
  currentBand: number;
  targetBand: number;
  weeksAvailable: number;
  dailyMinutes: number;
}

export interface StudyPlanWeek {
  week: number;
  primaryFocus: ModuleKey;
  writingSessions: number;
  readingSessions: number;
  listeningSessions: number;
  speakingSessions: number;
  mockTest: string;
}

export interface StudyPlan {
  id: string;
  userId: string;
  input: StudyPlanInput;
  weeks: StudyPlanWeek[];
  createdAt: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  module: ModuleKey;
  scoreLabel: string;
  createdAt: string;
}

export interface ModuleAttemptState<T> {
  ok: boolean;
  message: string;
  result?: T;
}

export interface CheckoutState {
  ok: boolean;
  tier: SubscriptionTier;
  checkoutUrl?: string;
  message: string;
}

export interface LeadCaptureState {
  ok: boolean;
  message: string;
}

export interface AuthFormState {
  ok: boolean;
  message: string;
}

export interface QuestionOption {
  id: string;
  label: string;
}

export interface ReadingQuestion {
  id: number;
  prompt: string;
  type: "TFNG" | "Matching Headings" | "Multiple Choice" | "Sentence Completion";
  options: QuestionOption[];
  answer: string;
  explanation: string;
  paragraphRef: string;
}
