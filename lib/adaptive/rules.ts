import type { AdaptiveTip, ModuleKey } from "@/lib/types/domain";

interface AdaptiveInput {
  writingGrammar: number;
  readingTfngAccuracy: number;
  listeningSpellingErrors: number;
  speakingFluency: number;
  moduleBands: Record<ModuleKey, number>;
}

const defaultTips: AdaptiveTip[] = [
  {
    id: "tip-default-writing",
    module: "writing",
    title: "Examiner Lens Check",
    description: "Draft an outline in 90 seconds before writing to improve structure and task focus.",
    pack: "Writing Foundation Pack"
  },
  {
    id: "tip-default-reading",
    module: "reading",
    title: "Question-Type Rotation",
    description: "Rotate through question types to avoid overtraining only one format.",
    pack: "Reading Consistency Pack"
  }
];

export function getAdaptiveTips(input: AdaptiveInput): AdaptiveTip[] {
  const tips: AdaptiveTip[] = [];

  if (input.writingGrammar < 6) {
    tips.push({
      id: "tip-writing-grammar",
      module: "writing",
      title: "Grammar Improvement Pack",
      description:
        "Use sentence-pattern drills (complex + compound) and check verb agreement in every paragraph.",
      pack: "Grammar Improvement Pack"
    });
  }

  if (input.readingTfngAccuracy < 60) {
    tips.push({
      id: "tip-reading-tfng",
      module: "reading",
      title: "T/F/NG Strategy Pack",
      description:
        "Anchor each statement to a specific line range and mark language that confirms, contradicts, or is absent.",
      pack: "T/F/NG Strategy Pack"
    });
  }

  if (input.listeningSpellingErrors > 5) {
    tips.push({
      id: "tip-listening-spelling",
      module: "listening",
      title: "Spelling Precision Tips",
      description: "Reserve the final 90 seconds for spelling review on names, numbers, and plural endings.",
      pack: "Spelling Precision Tips"
    });
  }

  if (input.speakingFluency < 6) {
    tips.push({
      id: "tip-speaking-fluency",
      module: "speaking",
      title: "Fluency Booster Tips",
      description:
        "Use idea templates (point -> reason -> example) to reduce pauses and filler words in long answers.",
      pack: "Fluency Booster Tips"
    });
  }

  if (tips.length === 0) {
    return defaultTips;
  }

  return tips;
}

export function getTodayFocusRecommendation(moduleBands: Record<ModuleKey, number>) {
  const sorted = Object.entries(moduleBands).sort((a, b) => a[1] - b[1]);
  const [module] = sorted[0] ?? ["writing", 6];

  if (module === "writing") {
    return "Today focus: Writing clarity sprint. Complete one Task 2 draft and run a grammar cleanup pass.";
  }

  if (module === "reading") {
    return "Today focus: Reading TFNG precision. Solve 15 statements with evidence-line mapping.";
  }

  if (module === "listening") {
    return "Today focus: Listening detail retention. Train spelling and number capture under timed playback.";
  }

  return "Today focus: Speaking fluency drills. Do 3 cue-card responses with structured transitions.";
}
