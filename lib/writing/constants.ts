/**
 * IELTS General Training Writing: letter categories, essay types, and sample prompts.
 */

export const LETTER_CATEGORIES = ["Formal", "Semi-formal", "Informal"] as const;
export type LetterCategory = (typeof LETTER_CATEGORIES)[number];

export const ESSAY_TYPES = [
  "Opinion",
  "Discussion",
  "Problem-Solution",
  "Advantages/Disadvantages"
] as const;
export type EssayType = (typeof ESSAY_TYPES)[number];

export const TASK1_SAMPLE_PROMPT = `You are planning to take a short holiday. Your local travel agent has been very helpful.

Write a letter to the travel agent. In your letter:
• thank the agent for their help
• describe what you enjoyed most about the holiday you booked
• suggest how they could improve their service

Write at least 150 words. You do NOT need to write any addresses.

Begin your letter as follows:

Dear Sir or Madam,`;

export const TASK2_SAMPLE_PROMPT = `Some people believe that technology has made our lives more complicated and that we would be better off with simpler lifestyles.

To what extent do you agree or disagree?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.

Write at least 250 words.`;

export const TASK1_MIN_WORDS = 150;
export const TASK2_MIN_WORDS = 250;
export const WRITING_PRACTICE_TIME_SEC = 60 * 60; // 60 minutes
