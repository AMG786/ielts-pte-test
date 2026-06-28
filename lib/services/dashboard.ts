import { getAdaptiveTips, getTodayFocusRecommendation } from "@/lib/adaptive/rules";
import {
  getAllPerformances,
  getCurrentUser,
  getLatestListening,
  getLatestReading,
  getLatestSpeaking,
  getLatestWriting,
  getTrendSeries,
  listRecentActivity
} from "@/lib/data/repository";
import type { DashboardSnapshot, ModuleKey } from "@/lib/types/domain";

export async function getDashboardSnapshot(): Promise<DashboardSnapshot> {
  const user = await getCurrentUser();
  const [latestWriting, latestReading, latestListening, latestSpeaking, recentActivity, trend] = await Promise.all([
    getLatestWriting(user.id),
    getLatestReading(user.id),
    getLatestListening(user.id),
    getLatestSpeaking(user.id),
    listRecentActivity(user.id),
    getTrendSeries(user.id)
  ]);

  const moduleBands: Record<ModuleKey, number> = {
    writing: latestWriting?.predictedBand ?? user.currentBand,
    reading: latestReading?.predictedBand ?? user.currentBand,
    listening: latestListening?.predictedBand ?? user.currentBand,
    speaking: latestSpeaking?.predictedBand ?? user.currentBand
  };

  const overallBand = Number(
    (
      (moduleBands.writing + moduleBands.reading + moduleBands.listening + moduleBands.speaking) /
      4
    ).toFixed(1)
  );

  const adaptiveTips = getAdaptiveTips({
    writingGrammar: latestWriting?.grammarAccuracy ?? 6,
    readingTfngAccuracy: latestReading?.tfngAccuracy ?? 70,
    listeningSpellingErrors: latestListening?.spellingErrors ?? 3,
    speakingFluency: latestSpeaking?.fluency ?? 6,
    moduleBands
  });

  const todayFocus = getTodayFocusRecommendation(moduleBands);

  const all = await getAllPerformances(user.id);
  const radar = [
    {
      skill: "Writing",
      score: averageBand(all.writing.map((item) => item.predictedBand))
    },
    {
      skill: "Reading",
      score: averageBand(all.reading.map((item) => item.predictedBand))
    },
    {
      skill: "Listening",
      score: averageBand(all.listening.map((item) => item.predictedBand))
    },
    {
      skill: "Speaking",
      score: averageBand(all.speaking.map((item) => item.predictedBand))
    }
  ];

  return {
    overallBand,
    moduleBands,
    trend,
    radar,
    recentActivity,
    todayFocus,
    adaptiveTips
  };
}

function averageBand(values: number[]) {
  if (values.length === 0) {
    return 6;
  }

  return Number((values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1));
}
