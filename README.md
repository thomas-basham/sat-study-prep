# SAT Study Prep – Midpoint Dashboard

Mock dashboard for a learner navigating SAT prep. Built with Next.js, React, TypeScript, and Tailwind (Next v15 inline API). Single-page UX facade focused on what a student sees after logging in.

## What’s in the UI

- Snapshot hero with target score, test date, and quick actions (start session, adjust plan).
- Progress overview across Reading, Writing, Math, and strategy work with visual bars and trends.
- Today’s focus blocks that show the next study steps, timing, and interactive completion toggles.
- Practice pulse cards that highlight recent test score, accuracy trend, and streak guidance.
- Weak spot chips plus a coaching tip to prioritize high-impact drills.
- Micro-schedule for the week so the learner knows exactly what to do each day.
- Session controls with sliders for daily minutes and goal score, plus a quick drill logger that captures accuracy and notes.

## Design notes

- Palette: deep navy base with teal and amber glows to separate content zones without heavy borders.
- Typography: Geist for a crisp, product feel; tightened letter spacing for denser data.
- Layout: card grid with clear primary/secondary hierarchy; CTA pill buttons to invite action.
- Copy: written as if the learner is named Maya and targeting 1450+ with a November test date.
- Data: static mocks intended to feel “live” (recent deltas, streak, pacing hints) to show product intent.

## Running locally

```bash
npm install
npm run dev
# visit http://localhost:3000
```

## Files to browse

- `app/page.tsx` – dashboard layout and mocked data.
- `app/globals.css` – global theme (background gradients, font).
- `app/layout.tsx` – metadata and root font wiring.
