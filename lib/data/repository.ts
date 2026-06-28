import type {
  ActivityItem,
  ListeningPerformance,
  ReadingPerformance,
  SpeakingPerformance,
  StudyPlan,
  SubscriptionTier,
  UserProfile,
  WritingPerformance
} from "@/lib/types/domain";

interface LeadRecord {
  id: string;
  userId: string;
  email: string;
  createdAt: string;
}

interface RepositoryState {
  users: UserProfile[];
  subscriptionByUser: Record<string, SubscriptionTier>;
  authCredential: {
    email: string;
    password: string;
  };
  writing: WritingPerformance[];
  reading: ReadingPerformance[];
  listening: ListeningPerformance[];
  speaking: SpeakingPerformance[];
  studyPlans: StudyPlan[];
  activity: ActivityItem[];
  leads: LeadRecord[];
}

const defaultUser: UserProfile = {
  id: "user-demo",
  fullName: "Learner",
  email: "learner@testreckon.dev",
  currentBand: 6,
  targetBand: 7.5
};

const state: RepositoryState = {
  users: [defaultUser],
  subscriptionByUser: {
    [defaultUser.id]: "free"
  },
  authCredential: {
    email: "learner@testreckon.dev",
    password: "Demo@1234"
  },
  writing: [
    {
      id: "w-seed-1",
      userId: defaultUser.id,
      mode: "practice",
      taskType: "task-2",
      essay:
        "Many people believe university should be free. While this policy improves access, targeted support may be more sustainable.",
      taskResponse: 6.5,
      coherenceCohesion: 6,
      lexicalResource: 6.5,
      grammarAccuracy: 5.5,
      predictedBand: 6,
      strengths: ["Clear position", "Relevant examples", "Logical introduction"],
      improvements: ["Grammar precision", "More complex linking", "Stronger conclusion"],
      suggestedParagraph:
        "A balanced policy can combine reduced tuition with need-based scholarships, ensuring access while protecting long-term funding quality.",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString()
    }
  ],
  reading: [
    {
      id: "r-seed-1",
      userId: defaultUser.id,
      mode: "practice",
      score: 29,
      totalQuestions: 40,
      predictedBand: 6.5,
      tfngAccuracy: 58,
      weakestQuestionType: "True/False/Not Given",
      questionTypeScores: {
        TFNG: 58,
        "Matching Headings": 72,
        "Multiple Choice": 75,
        "Sentence Completion": 68
      },
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString()
    }
  ],
  listening: [
    {
      id: "l-seed-1",
      userId: defaultUser.id,
      mode: "practice",
      score: 31,
      totalQuestions: 40,
      predictedBand: 7,
      spellingErrors: 6,
      weaknessArea: "Spelling accuracy under time pressure",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString()
    }
  ],
  speaking: [
    {
      id: "s-seed-1",
      userId: defaultUser.id,
      mode: "practice",
      prompt: "Describe your daily study routine.",
      transcript:
        "I usually study early in the morning because it helps me focus, but sometimes I lose flow when I cannot plan transitions clearly.",
      fluency: 5.5,
      lexicalResource: 6,
      grammar: 6,
      pronunciation: 6.5,
      fillerWordCount: 8,
      predictedBand: 6,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString()
    }
  ],
  studyPlans: [],
  activity: [
    {
      id: "a-seed-1",
      title: "Completed Writing Practice",
      module: "writing",
      scoreLabel: "Band 6.0",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString()
    },
    {
      id: "a-seed-2",
      title: "Completed Reading Practice",
      module: "reading",
      scoreLabel: "Band 6.5",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString()
    },
    {
      id: "a-seed-3",
      title: "Completed Listening Practice",
      module: "listening",
      scoreLabel: "Band 7.0",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString()
    },
    {
      id: "a-seed-4",
      title: "Completed Speaking Practice",
      module: "speaking",
      scoreLabel: "Band 6.0",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString()
    }
  ],
  leads: []
};

const MAX_ACTIVITY_ITEMS = 20;

function createId(prefix: string) {
  return `${prefix}-${crypto.randomUUID()}`;
}

function appendActivity(item: Omit<ActivityItem, "id" | "createdAt">) {
  const activityItem: ActivityItem = {
    id: createId("activity"),
    createdAt: new Date().toISOString(),
    ...item
  };

  state.activity.unshift(activityItem);
  state.activity = state.activity.slice(0, MAX_ACTIVITY_ITEMS);
}

export async function getCurrentUser(): Promise<UserProfile> {
  return state.users[0];
}

export async function authenticateCurrentUser(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  return normalizedEmail === state.authCredential.email && password === state.authCredential.password;
}

export async function updateCurrentUserAuth(fullName: string, email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = state.users[0];

  user.fullName = fullName;
  user.email = normalizedEmail;

  state.authCredential = {
    email: normalizedEmail,
    password
  };

  return user;
}

export async function getSubscriptionForUser(userId: string): Promise<SubscriptionTier> {
  return state.subscriptionByUser[userId] ?? "free";
}

export async function setSubscriptionForUser(userId: string, tier: SubscriptionTier): Promise<void> {
  state.subscriptionByUser[userId] = tier;
}

export async function saveWritingPerformance(input: Omit<WritingPerformance, "id" | "createdAt">) {
  const record: WritingPerformance = {
    ...input,
    id: createId("writing"),
    createdAt: new Date().toISOString()
  };

  state.writing.unshift(record);

  appendActivity({
    title: `${record.mode === "mock" ? "Completed Writing Mock" : "Completed Writing Practice"}`,
    module: "writing",
    scoreLabel: `Band ${record.predictedBand.toFixed(1)}`
  });

  return record;
}

export async function saveReadingPerformance(input: Omit<ReadingPerformance, "id" | "createdAt">) {
  const record: ReadingPerformance = {
    ...input,
    id: createId("reading"),
    createdAt: new Date().toISOString()
  };

  state.reading.unshift(record);

  appendActivity({
    title: `${record.mode === "mock" ? "Completed Reading Mock" : "Completed Reading Practice"}`,
    module: "reading",
    scoreLabel: `Band ${record.predictedBand.toFixed(1)}`
  });

  return record;
}

export async function saveListeningPerformance(input: Omit<ListeningPerformance, "id" | "createdAt">) {
  const record: ListeningPerformance = {
    ...input,
    id: createId("listening"),
    createdAt: new Date().toISOString()
  };

  state.listening.unshift(record);

  appendActivity({
    title: `${record.mode === "mock" ? "Completed Listening Mock" : "Completed Listening Practice"}`,
    module: "listening",
    scoreLabel: `Band ${record.predictedBand.toFixed(1)}`
  });

  return record;
}

export async function saveSpeakingPerformance(input: Omit<SpeakingPerformance, "id" | "createdAt">) {
  const record: SpeakingPerformance = {
    ...input,
    id: createId("speaking"),
    createdAt: new Date().toISOString()
  };

  state.speaking.unshift(record);

  appendActivity({
    title: `${record.mode === "mock" ? "Completed Speaking Mock" : "Completed Speaking Practice"}`,
    module: "speaking",
    scoreLabel: `Band ${record.predictedBand.toFixed(1)}`
  });

  return record;
}

export async function saveStudyPlan(plan: Omit<StudyPlan, "id" | "createdAt">) {
  const record: StudyPlan = {
    ...plan,
    id: createId("plan"),
    createdAt: new Date().toISOString()
  };

  state.studyPlans.unshift(record);
  appendActivity({
    title: "Generated Study Plan",
    module: "writing",
    scoreLabel: `${record.input.weeksAvailable} weeks`
  });

  return record;
}

export async function saveLead(userId: string, email: string) {
  state.leads.unshift({
    id: createId("lead"),
    userId,
    email,
    createdAt: new Date().toISOString()
  });

  return true;
}

export async function getLatestWriting(userId: string) {
  return state.writing.find((record) => record.userId === userId);
}

export async function getLatestReading(userId: string) {
  return state.reading.find((record) => record.userId === userId);
}

export async function getLatestListening(userId: string) {
  return state.listening.find((record) => record.userId === userId);
}

export async function getLatestSpeaking(userId: string) {
  return state.speaking.find((record) => record.userId === userId);
}

export async function listRecentActivity(userId: string) {
  if (userId === defaultUser.id) {
    return state.activity;
  }

  return [];
}

export async function getTrendSeries(userId: string) {
  const recentActivity = await listRecentActivity(userId);

  return recentActivity
    .slice()
    .reverse()
    .map((item, index) => {
      const numeric = Number.parseFloat(item.scoreLabel.replace(/[^\d.]/g, ""));
      return {
        date: new Date(Date.now() - (6 - index) * 1000 * 60 * 60 * 24).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric"
        }),
        band: Number.isNaN(numeric) ? 6 : numeric
      };
    })
    .slice(-7);
}

export async function getLatestStudyPlan(userId: string) {
  return state.studyPlans.find((plan) => plan.userId === userId);
}

export async function getAllPerformances(userId: string) {
  return {
    writing: state.writing.filter((item) => item.userId === userId),
    reading: state.reading.filter((item) => item.userId === userId),
    listening: state.listening.filter((item) => item.userId === userId),
    speaking: state.speaking.filter((item) => item.userId === userId)
  };
}
