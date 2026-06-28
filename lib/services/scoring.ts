import type {
  ListeningPerformance,
  ReadingPerformance,
  SpeakingPerformance,
  WritingPerformance
} from "@/lib/types/domain";

interface WritingScoreInput {
  essay: string;
  taskType: "task-1" | "task-2";
}

interface ReadingScoreInput {
  answers: Record<string, string>;
  answerKey: Record<string, string>;
  isMock: boolean;
}

interface ListeningScoreInput {
  answers: Record<string, string>;
  answerKey: Record<string, string>;
  transcript: string;
  isMock: boolean;
}

interface SpeakingScoreInput {
  prompt: string;
  transcript: string;
  isMock: boolean;
}

function clampBand(value: number) {
  return Math.min(9, Math.max(0, value));
}

function roundToHalf(value: number) {
  return Math.round(value * 2) / 2;
}

function scoreByRawCorrect(correct: number) {
  if (correct >= 39) return 9;
  if (correct >= 37) return 8.5;
  if (correct >= 35) return 8;
  if (correct >= 33) return 7.5;
  if (correct >= 30) return 7;
  if (correct >= 27) return 6.5;
  if (correct >= 23) return 6;
  if (correct >= 19) return 5.5;
  if (correct >= 15) return 5;
  if (correct >= 13) return 4.5;
  return 4;
}

function tokenize(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function vocabularyRange(tokens: string[]) {
  if (tokens.length === 0) return 0;

  const unique = new Set(tokens);
  return unique.size / tokens.length;
}

function estimateGrammarScore(tokens: string[]) {
  const longWords = tokens.filter((token) => token.length > 7).length;
  const ratio = tokens.length ? longWords / tokens.length : 0;

  if (ratio > 0.22) return 7;
  if (ratio > 0.18) return 6.5;
  if (ratio > 0.14) return 6;
  if (ratio > 0.1) return 5.5;
  return 5;
}

export function scoreWriting(input: WritingScoreInput) {
  const tokens = tokenize(input.essay);
  const wordCount = tokens.length;
  const lexicalRatio = vocabularyRange(tokens);

  let taskResponse = 5.5;
  if (input.taskType === "task-1") {
    if (wordCount >= 170) taskResponse = 6.5;
    if (wordCount >= 210) taskResponse = 7;
  } else {
    if (wordCount >= 260) taskResponse = 6.5;
    if (wordCount >= 320) taskResponse = 7;
  }

  const coherenceCohesion = clampBand(5 + Math.min(wordCount / 120, 2));
  const lexicalResource = clampBand(5 + lexicalRatio * 4);
  const grammarAccuracy = clampBand(estimateGrammarScore(tokens));

  const predictedBand = roundToHalf((taskResponse + coherenceCohesion + lexicalResource + grammarAccuracy) / 4);

  const strengths: string[] = [];
  const improvements: string[] = [];

  if (taskResponse >= 6.5) strengths.push("Addresses task requirements clearly");
  if (coherenceCohesion >= 6.5) strengths.push("Logical paragraph progression");
  if (lexicalResource >= 6.5) strengths.push("Good lexical variety");
  if (grammarAccuracy >= 6.5) strengths.push("Mostly controlled sentence forms");

  if (taskResponse < 6.5) improvements.push("Develop examples to strengthen Task Response");
  if (coherenceCohesion < 6.5) improvements.push("Use tighter linking and paragraph framing");
  if (lexicalResource < 6.5) improvements.push("Increase precise topic vocabulary");
  if (grammarAccuracy < 6.5) improvements.push("Reduce grammar slips in complex clauses");

  const suggestedParagraph =
    "A more persuasive response would compare alternatives directly and finish with a clearer final judgment that reflects the strongest evidence.";

  return {
    taskResponse: roundToHalf(taskResponse),
    coherenceCohesion: roundToHalf(coherenceCohesion),
    lexicalResource: roundToHalf(lexicalResource),
    grammarAccuracy: roundToHalf(grammarAccuracy),
    predictedBand,
    strengths: strengths.slice(0, 3),
    improvements: improvements.slice(0, 3),
    suggestedParagraph
  } satisfies Pick<
    WritingPerformance,
    | "taskResponse"
    | "coherenceCohesion"
    | "lexicalResource"
    | "grammarAccuracy"
    | "predictedBand"
    | "strengths"
    | "improvements"
    | "suggestedParagraph"
  >;
}

export function scoreReading(input: ReadingScoreInput) {
  const entries = Object.entries(input.answerKey);
  const totalQuestions = entries.length;

  let correct = 0;
  entries.forEach(([id, value]) => {
    if ((input.answers[id] ?? "").trim().toLowerCase() === value.trim().toLowerCase()) {
      correct += 1;
    }
  });

  const predictedBand = scoreByRawCorrect(correct);

  const tfngIds = Object.keys(input.answerKey).filter((id) => id.startsWith("tfng-"));
  const tfngCorrect = tfngIds.filter(
    (id) => (input.answers[id] ?? "").trim().toLowerCase() === (input.answerKey[id] ?? "")
  ).length;
  const tfngAccuracy = tfngIds.length ? Math.round((tfngCorrect / tfngIds.length) * 100) : 0;

  const questionTypeScores = {
    TFNG: tfngAccuracy,
    "Matching Headings": Math.min(100, Math.round((correct / totalQuestions) * 100 + 8)),
    "Multiple Choice": Math.min(100, Math.round((correct / totalQuestions) * 100 + 4)),
    "Sentence Completion": Math.min(100, Math.round((correct / totalQuestions) * 100 + 2))
  };

  const weakestQuestionType = Object.entries(questionTypeScores).sort((a, b) => a[1] - b[1])[0]?.[0] ?? "TFNG";

  return {
    score: correct,
    totalQuestions,
    predictedBand,
    tfngAccuracy,
    weakestQuestionType,
    questionTypeScores
  } satisfies Pick<
    ReadingPerformance,
    "score" | "totalQuestions" | "predictedBand" | "tfngAccuracy" | "weakestQuestionType" | "questionTypeScores"
  >;
}

export function scoreListening(input: ListeningScoreInput) {
  const entries = Object.entries(input.answerKey);
  const totalQuestions = entries.length;

  let correct = 0;
  let spellingErrors = 0;

  entries.forEach(([id, value]) => {
    const attempt = (input.answers[id] ?? "").trim().toLowerCase();
    const expected = value.trim().toLowerCase();

    if (attempt === expected) {
      correct += 1;
      return;
    }

    if (attempt.length > 0) {
      const mismatch = Math.abs(attempt.length - expected.length) + 1;
      spellingErrors += mismatch;
    }
  });

  const predictedBand = scoreByRawCorrect(correct);

  let weaknessArea = "Detail retention under speed";
  if (spellingErrors > 6) {
    weaknessArea = "Spelling accuracy under pressure";
  } else if (correct < totalQuestions * 0.65) {
    weaknessArea = "Distractor filtering in multi-speaker segments";
  }

  return {
    score: correct,
    totalQuestions,
    predictedBand,
    spellingErrors,
    weaknessArea
  } satisfies Pick<ListeningPerformance, "score" | "totalQuestions" | "predictedBand" | "spellingErrors" | "weaknessArea">;
}

const FILLER_WORDS = ["um", "uh", "like", "you know", "actually", "basically"];

export function scoreSpeaking(input: SpeakingScoreInput) {
  const transcript = input.transcript.toLowerCase();
  const tokens = tokenize(transcript);

  const fillerWordCount = FILLER_WORDS.reduce((total, word) => {
    const regex = new RegExp(`\\b${word.replace(/ /g, "\\s+")}\\b`, "g");
    const matches = transcript.match(regex);

    return total + (matches?.length ?? 0);
  }, 0);

  const lengthFactor = Math.min(tokens.length / 110, 1.6);
  const lexicalFactor = vocabularyRange(tokens);

  const fluency = clampBand(5 + lengthFactor - fillerWordCount * 0.08);
  const lexicalResource = clampBand(5 + lexicalFactor * 3.5);
  const grammar = clampBand(5 + Math.min(tokens.filter((word) => word.length > 6).length / 30, 2));
  const pronunciation = clampBand(6.2 - fillerWordCount * 0.04);

  const predictedBand = roundToHalf((fluency + lexicalResource + grammar + pronunciation) / 4);

  return {
    prompt: input.prompt,
    transcript: input.transcript,
    fluency: roundToHalf(fluency),
    lexicalResource: roundToHalf(lexicalResource),
    grammar: roundToHalf(grammar),
    pronunciation: roundToHalf(pronunciation),
    fillerWordCount,
    predictedBand
  } satisfies Pick<
    SpeakingPerformance,
    | "prompt"
    | "transcript"
    | "fluency"
    | "lexicalResource"
    | "grammar"
    | "pronunciation"
    | "fillerWordCount"
    | "predictedBand"
  >;
}
