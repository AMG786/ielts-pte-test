import type { ModuleKey, StudyPlanInput, StudyPlanWeek } from "@/lib/types/domain";

const focusRotation: ModuleKey[] = ["writing", "reading", "listening", "speaking"];

export function buildStudyPlan(input: StudyPlanInput): StudyPlanWeek[] {
  const bandGap = Math.max(0.5, input.targetBand - input.currentBand);
  const intensity = Math.min(2.2, Math.max(1, bandGap / 1.5 + input.dailyMinutes / 120));

  return Array.from({ length: input.weeksAvailable }, (_, index) => {
    const week = index + 1;
    const primaryFocus = focusRotation[index % focusRotation.length];
    const baseSessions = Math.max(2, Math.round((input.dailyMinutes / 30) * intensity));

    const writingSessions = primaryFocus === "writing" ? baseSessions + 1 : baseSessions;
    const readingSessions = primaryFocus === "reading" ? baseSessions + 1 : baseSessions;
    const listeningSessions = primaryFocus === "listening" ? baseSessions + 1 : baseSessions;
    const speakingSessions = primaryFocus === "speaking" ? baseSessions + 1 : baseSessions;

    const mockTest = week % 2 === 0 ? "Schedule one full mock this week" : "Complete one half-length timed set";

    return {
      week,
      primaryFocus,
      writingSessions,
      readingSessions,
      listeningSessions,
      speakingSessions,
      mockTest
    };
  });
}
