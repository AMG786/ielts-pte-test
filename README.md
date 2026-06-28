# TestReckon

Think Like an Examiner. Score Smarter.

Iteration 1 of a premium IELTS preparation platform built with Next.js App Router, React 19, TypeScript, Tailwind, and server actions.

## Features

- IELTS Overview page with Academic vs General, band scale, section durations, and scoring summary
- Writing, Reading, Listening, Speaking modules
- Practice + Mock mode for each module
- Rule-based adaptive tips after each attempt
- Dashboard with overall band, module cards, line graph, radar chart, recent activity, and daily focus
- Study plan generator (printable)
- Subscription flow (Free vs Pro) with Stripe-ready stub
- Trust pages: scoring transparency, FAQ, privacy, terms, disclaimer

## Stack

- Next.js 15 (App Router design target)
- React 19
- TypeScript
- Tailwind CSS
- shadcn-style component primitives
- Lucide icons
- Prisma schema for PostgreSQL
- Server Actions for scoring and workflows

## Project Structure

- `app/`: App Router pages
- `components/`: UI and feature modules
- `lib/actions/`: server actions
- `lib/services/`: scoring, dashboard, subscription, study plan logic
- `lib/adaptive/`: rule-based tip engine
- `lib/data/`: static content + repository layer
- `lib/types/`: typed domain models
- `prisma/`: PostgreSQL schema

## Run

```bash
npm install
npm run dev
```

## Notes

- Iteration 1 repository layer is in-memory for speed; Prisma schema is production-ready scaffold.
- Stripe checkout is a stub endpoint flow and can be replaced with live Checkout session creation.
- TestReckon is independent and not affiliated with British Council, IDP Education, or Cambridge Assessment English.
