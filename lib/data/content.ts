import type { ModuleKey, ReadingQuestion } from "@/lib/types/domain";

export const tagline = "Think Like an Examiner. Score Smarter.";

export const moduleDurations: Record<ModuleKey, string> = {
  writing: "60 minutes",
  reading: "60 minutes",
  listening: "30 minutes + 10 minutes transfer",
  speaking: "11-14 minutes"
};

export const moduleSummaries = [
  {
    module: "writing",
    title: "Writing",
    description:
      "Task-specific writing practice with examiner-style band prediction across all four official criteria.",
    practiceLabel: "Task drills, editor and feedback",
    mockLabel: "1 strict mock with locked timer"
  },
  {
    module: "reading",
    title: "Reading",
    description:
      "Three-passage format with question-type analytics, paragraph references, and adaptive strategy packs.",
    practiceLabel: "Interactive passage practice",
    mockLabel: "1 full 40-question mock"
  },
  {
    module: "listening",
    title: "Listening",
    description:
      "Section-based listening practice with spelling sensitivity and transcript-led review after submission.",
    practiceLabel: "Flexible playback in practice",
    mockLabel: "1 strict no-replay mock"
  },
  {
    module: "speaking",
    title: "Speaking",
    description:
      "Three-part speaking simulations with timing, fluency insights, filler-word tracking, and structured feedback.",
    practiceLabel: "Prompt + recording flow",
    mockLabel: "1 full timed interview simulation"
  }
] as const;

export const writingPrompts = {
  task1: [
    "The chart below shows monthly online retail sales in four countries. Summarize the information by selecting and reporting the main features.",
    "The graph compares average commute times in three cities between 2010 and 2025. Summarize the trends and comparisons.",
    "The table presents energy consumption by source in a region over ten years. Describe the key changes."
  ],
  task2: [
    "Some people believe university education should be free for everyone. To what extent do you agree or disagree?",
    "In many countries, people are living longer. Do the advantages of this trend outweigh the disadvantages?",
    "Some argue that technology reduces real human connection. Discuss both views and give your own opinion."
  ]
};

export const readingPassages = [
  {
    id: "passage-1",
    title: "Urban Micro-Forests",
    body:
      "Urban micro-forests are dense native planting zones created in small city plots. They improve biodiversity, reduce heat island effects, and can mature faster than conventional landscaping. Supporters argue they provide measurable air-quality benefits within two to three years when planned with local ecology in mind."
  },
  {
    id: "passage-2",
    title: "Circular Manufacturing",
    body:
      "Circular manufacturing focuses on reducing waste by redesigning products for reuse, repair, and material recovery. Companies adopting closed-loop systems report lower long-term input costs, although transition expenses in tooling and supplier contracts can be significant."
  },
  {
    id: "passage-3",
    title: "Sleep and Learning Transfer",
    body:
      "Research in cognitive science suggests that memory consolidation during sleep can improve problem-solving and transfer of learned skills to unfamiliar contexts. Studies indicate that strategic revision before sleep may be particularly effective for vocabulary retention in adult learners."
  }
] as const;

export const readingQuestions: ReadingQuestion[] = [
  {
    id: 1,
    prompt: "Micro-forests usually take longer to mature than traditional landscaping.",
    type: "TFNG",
    options: [
      { id: "true", label: "True" },
      { id: "false", label: "False" },
      { id: "not-given", label: "Not Given" }
    ],
    answer: "false",
    explanation: "The passage says micro-forests can mature faster.",
    paragraphRef: "Passage 1"
  },
  {
    id: 2,
    prompt: "Which heading best fits Passage 2?",
    type: "Matching Headings",
    options: [
      { id: "h1", label: "Reducing Waste through Design" },
      { id: "h2", label: "The Rise of Remote Work" },
      { id: "h3", label: "Agricultural Export Trends" }
    ],
    answer: "h1",
    explanation: "Passage 2 is centered on reuse, repair, and recovery by design.",
    paragraphRef: "Passage 2"
  },
  {
    id: 3,
    prompt: "Closed-loop transitions are always inexpensive for manufacturers.",
    type: "TFNG",
    options: [
      { id: "true", label: "True" },
      { id: "false", label: "False" },
      { id: "not-given", label: "Not Given" }
    ],
    answer: "false",
    explanation: "Transition costs are described as significant.",
    paragraphRef: "Passage 2"
  },
  {
    id: 4,
    prompt: "What is a stated benefit of revising before sleep?",
    type: "Multiple Choice",
    options: [
      { id: "a", label: "Improved speaking confidence" },
      { id: "b", label: "Vocabulary retention" },
      { id: "c", label: "Faster typing speed" }
    ],
    answer: "b",
    explanation: "The final passage states vocabulary retention gains.",
    paragraphRef: "Passage 3"
  },
  {
    id: 5,
    prompt: "Strategic revision before sleep may improve ______ retention.",
    type: "Sentence Completion",
    options: [
      { id: "vocabulary", label: "vocabulary" },
      { id: "financial", label: "financial" },
      { id: "traffic", label: "traffic" }
    ],
    answer: "vocabulary",
    explanation: "The passage explicitly references vocabulary retention.",
    paragraphRef: "Passage 3"
  }
];

export const listeningSections = [
  {
    id: 1,
    title: "Section 1: Booking Conversation",
    tip: "Focus on numbers, names, and spelling-sensitive details."
  },
  {
    id: 2,
    title: "Section 2: Local Information Talk",
    tip: "Track signposting words that signal topic shifts."
  },
  {
    id: 3,
    title: "Section 3: Academic Discussion",
    tip: "Expect paraphrases rather than exact keyword repetition."
  },
  {
    id: 4,
    title: "Section 4: Lecture",
    tip: "Predict grammar forms before the next blank appears."
  }
] as const;

export const listeningTranscript =
  "Speaker: Welcome to the program orientation. Please check your registration code and note that room assignments may change after lunch. The technical workshop begins at 2:15 in Hall B, followed by a short Q and A session.";

export const speakingPrompts = {
  part1: [
    "Describe your daily study routine.",
    "What type of books do you enjoy reading?"
  ],
  part2: [
    "Describe a time you learned a useful skill from someone else.",
    "Describe a place you visited that taught you something new."
  ],
  part3: [
    "How should schools balance exams and practical skills?",
    "Do you think online learning can fully replace in-person education?"
  ]
};

export const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/writing", label: "Writing" },
  { href: "/reading", label: "Reading" },
  { href: "/listening", label: "Listening" },
  { href: "/speaking", label: "Speaking" },
  { href: "/study-plan", label: "Study Plan" },
  { href: "/pricing", label: "Pricing" }
] as const;

export const footerItems = [
  { href: "/about-ielts", label: "About IELTS" },
  { href: "/how-scoring-works", label: "How Scoring Works" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/disclaimer", label: "Disclaimer" }
] as const;

export const bandScale = [
  { band: 9, label: "Expert" },
  { band: 8, label: "Very Good" },
  { band: 7, label: "Good" },
  { band: 6, label: "Competent" },
  { band: 5, label: "Modest" },
  { band: 4, label: "Limited" },
  { band: 3, label: "Extremely Limited" },
  { band: 2, label: "Intermittent" },
  { band: 1, label: "Non-User" },
  { band: 0, label: "Did Not Attempt" }
] as const;

export const writingCriteria = [
  "Task Response",
  "Coherence & Cohesion",
  "Lexical Resource",
  "Grammar Range & Accuracy"
] as const;

export const speakingCriteria = [
  "Fluency",
  "Lexical Resource",
  "Grammar",
  "Pronunciation"
] as const;

export const subscriptionMatrix = [
  {
    feature: "Practice attempts",
    free: "Limited",
    pro: "Unlimited"
  },
  {
    feature: "Mock tests",
    free: "1 total",
    pro: "Retakes across all modules"
  },
  {
    feature: "Feedback depth",
    free: "Basic",
    pro: "Full breakdown"
  },
  {
    feature: "Adaptive tips",
    free: "Core tips",
    pro: "Full tip packs"
  },
  {
    feature: "Study plan",
    free: "Not included",
    pro: "Included"
  },
  {
    feature: "Progress tracking",
    free: "Basic overview",
    pro: "Detailed trends"
  }
] as const;
