# IELTS Coach AI - Copilot Instructions

## Project Overview

IELTS Coach AI is a Next.js 15 full-stack educational app that provides personalized IELTS preparation with two distinct modes: **Coach Mode** (technique-first training) and **Examiner Mode** (mock testing). Built with React 19, shadcn/ui components, TypeScript, and Tailwind CSS. No database—all logic is client-side state management.

## Architecture & Data Flow

### Core Application Structure

- **[lib/coach.ts](lib/coach.ts)**: 750-line business logic hub containing all coaching workflows, task generation, feedback algorithms, and scoring
- **[app/page.tsx](app/page.tsx)**: Client component managing UI state, message threading, and skill tab routing
- **[components/ui/](components/ui/)**: Reusable shadcn-style components (Badge, Button, Card, Tabs, Textarea, etc.)

### Key Data Models

```typescript
StudentProfile {
  targetBand: string;      // e.g., "7.0"
  testDate: string;        // formatted date
  currentLevel: string;    // baseline skill
  weakSkills: string;      // comma-separated weak areas
  minutesPerDay: string;   // study capacity
}

PracticeTask {
  skill: Skill;            // "speaking" | "writing" | "reading" | "listening"
  title: string;
  goal: string;
  technique: string[];     // actionable steps
  prompt: string[];        // task content
  answerKey?: AnswerKeyItem[];  // for reading/listening
  upgradedSample: string;  // high-band model answer
  drills: string[];        // 5-10 min focused drills
  homework: string[];      // next-session tasks
}
```

### State Machine & Conversation Flow

1. **User onboads** with profile (band, date, level, weaknesses)
2. **Mode detection**: Coach (technique → practice → feedback) or Examiner (mock test)
3. **Skill routing**: Input triggers `detectSkill()` to switch tasks (e.g., "speaking part 3" → advanced discussion)
4. **Task generation**: `buildTask()` → `buildSpeakingTask()`, `buildWritingTask()`, etc. create structured practice
5. **Response evaluation**: When `waitingForResponse=true`, next input triggers `buildFeedback()` instead of new task
6. **Scoring**: `estimateBand()` uses word count, syntax markers, and error detection to estimate 4.5–8.0 IELTS band

## Critical Patterns & Developer Conventions

### Mode & Skill Detection

Functions `detectMode()` and `detectSkill()` use **keyword matching** on lowercased input:

- "coach mode", "examiner mode", "mock test" → swap modes
- "speaking", "part 1/2/3", "cue card" → speaking skill
- "writing", "task 1/2", "essay", "graph" → writing skill
- "reading", "true false", "passage" → reading skill
- "listening", "transcript", "gap-fill" → listening skill

**Gotcha**: These are deterministic keyword scans—no fuzzy matching. New skill variants must be added to the maps in `detectSkill()`.

### Four-Step Response Structure

Every task and feedback follows **Goal & Plan → Technique → Practice → Feedback → Drills → Homework**:

```
formatWelcomeMessage()    // Onboarding template
formatPractice()          // Task + technique + prompt
buildFeedback()           // Band estimate + fixes + model + drills
```

This templating ensures consistency and guides student focus progressively.

### Speaking Task Routing

- **Part 1** (warm-up): Simple personal Q&A, 2–3 sentence answers with one reason/example
- **Part 2** (cue card): 2-minute monologue with 1-minute planning framework
- **Part 3** (discussion): Abstract discussion using PREP (Point → Reason → Example → Point)

Each sub-task hardcodes distinct techniques and practice drills. New Part variations require adding `if (lower.includes("part N"))` branches in `buildSpeakingTask()`.

### Writing Task Routing

- **Task 1** (graph/chart): Overview → 2-detail paragraph structure; avoids data dumping
- **Task 2** (essay): Thesis → body paragraphs → conclusion; focus on TR/TA, CC, LR, GRA criteria

`buildWritingCriteria(band)` maps estimated band to IELTS marking rubric (Task Achievement, Coherence, Lexical Range, Grammar). Must update if criteria definitions change.

### Objective Task Evaluation (Reading/Listening)

`evaluateObjectiveTask()` parses answer keys (`AnswerKeyItem[]`) and compares normalized student responses:

- Uses `parseNumberedAnswers()` to extract answer maps from input (both "1. answer" and comma-separated formats)
- `normalizeAnswer()` lowercases and collapses whitespace for comparison
- Returns score count + distractor explanations + paraphrase bank for remediation

**Key limitation**: Answers must be short and exact; no fuzzy matching on paraphrases.

### Band Estimation Algorithm

`estimateBand()` (lines 133–158) uses heuristic scoring:

- **Base**: 5.0
- **Word count bonuses**: +0.5 per threshold (45, 90, 140 words)
- **Complexity markers**: +0.5 for punctuation (;,:), discourse markers (however, therefore, etc.), lexical variety
- **Error penalties**: –0.5 for subject-verb disagreement, articles, insufficient length for skill
- **Range**: Always clamped to 4.5–8.0

This is a simplified model—not a true IELTS rubric. Useful for guidance; warn students it's an estimate.

## Development Workflow

### Build & Run

```bash
pnpm install    # Install dependencies (uses pnpm)
pnpm run dev    # Start dev server at http://localhost:3000
pnpm run build  # Prod build
pnpm run lint   # ESLint check
```

### Adding New Features

1. **New skill variant** (e.g., "Speaking Part 2B"): Add keyword to `detectSkill()` map, then create new task builder function.
2. **New feedback criterion**: Add to `buildWritingCriteria()` or `evaluateObjectiveTask()` logic.
3. **New UI component**: Use shadcn pattern—copy a component from [components/ui/](components/ui/), adapt, import in [app/page.tsx](app/page.tsx).
4. **Profile field** (e.g., "study method"): Extend `StudentProfile` interface, add input field in [app/page.tsx](app/page.tsx), handle in `patchProfile()`.

### Debugging Tips

- **State not updating**: Check `setMode()`, `setActiveSkill()`, `setWaitingForResponse()` order in `submitMessage()` callback
- **Task not appearing**: Verify keyword match in `detectSkill()` or `buildTask()` routing logic
- **Band estimate wrong**: Trace `estimateBand()` word count and error pattern matching
- **Message scrolling**: Auto-scroll relies on `useEffect` with `bottomRef`; check DOM mutations

## External Dependencies & Key Imports

- **Next.js 15**: App Router, client components (`"use client"`)
- **React 19**: Hooks (useState, useRef, useEffect, useMemo), server/client boundary
- **Radix UI** (@radix-ui/react-tabs): Unstyled, accessible tab primitives
- **Tailwind CSS + clsx + tailwind-merge**: Utility-first styling + class merging
- **Lucide React**: Icons (Mic, PenSquare, BookOpenCheck, Headphones, SendHorizontal)
- **class-variance-authority (CVA)**: Component variant management in UI components

## Testing & Validation Considerations

- No automated test suite; manual testing via dev server
- Test mode switching: Type "coach mode" or "examiner mode" to toggle
- Test skill routing: Try "speaking part 3", "writing task 2", "reading", "listening"
- Test profile updates: Edit Session Setup fields and verify feedback uses updated target band
- Mock test flow: Type "mock test" to switch to Examiner Mode; verify timer/scoring logic if added

## Common Gotchas & Anti-Patterns

1. **Skill detection is case-insensitive but exact keyword-based**: Typos or variant wordings may not trigger routing.
2. **No database persistence**: Session resets on page reload. For persistence, would need Prisma + backend API.
3. **Band estimation is heuristic, not empirical**: Use for student guidance only; clarify "estimate" vs. official IELTS.
4. **Writing criteria are simplified**: Real IELTS rubric has nuanced band boundaries; this is a teaching approximation.
5. **No rate limiting or backend validation**: Assume trusted user input.

## Key Entry Points for AI Agents

- **To understand coach workflow**: Read [lib/coach.ts](lib/coach.ts) start with `generateCoachReply()` and trace `buildTask()` and `buildFeedback()`.
- **To add a skill feature**: Find the relevant `buildXxxTask()` function and extend its `technique`, `prompt`, `upgradedSample`, `drills`, `homework`.
- **To modify feedback**: Update `buildFeedback()` sections array or `buildWritingCriteria()` mapping.
- **To add profile fields**: Extend `StudentProfile` interface, UI form, and `patchProfile()` validation.
- **To debug state**: Instrument `generateCoachReply()` return values and [app/page.tsx](app/page.tsx) `submitMessage()` callback.
