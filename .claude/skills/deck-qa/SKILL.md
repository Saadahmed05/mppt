---
name: deck-qa
description: Quality gate for the Sree Shakthi deck — typecheck, content audit, build, visual review of every slide at 1920x1080 and in print mode, number consistency, and PDF export. Use before every commit that changes the deck, and before presenting or sending it.
---

# Deck QA

Run all of it. Report real command output; never claim a check you did not run.

## 1. Commands
```bash
npm run typecheck          # TypeScript
npm run audit:content      # lists draft figures, unsourced slides, draft assumptions
npm run build              # production build
```
Before the final client version: `npm run audit:content -- --strict` must pass, or the user
must explicitly accept the remaining drafts listed in `docs/extracted/gaps.md`.

## 2. Visual review — every slide
Start the dev server (`npm run dev`), set the viewport to **1920×1080**, and step through
`http://localhost:5173/#1` … `#N` (wait ~2.5s per slide for animations). For each slide check:
- Nothing overflows the frame or collides with the footer; no text clipped or wrapped badly.
- Headline ≤ 2 lines and states the answer; the key phrase is in italic marigold.
- Numbers have units; DRAFT pills appear only where the audit says they should.
- Charts: totals add up; base case highlighted; legend matches colours.
Then check:
- `O` overview grid — rhythm across the deck, no visually identical consecutive slides.
- `?print&clean` — final-state rendering (no half-animated elements).
- A phone-sized viewport still shows a letterboxed, legible deck (navigation by swipe).

## 3. Number consistency
Search the content for each headline figure and confirm it is imported from `model.ts`
(no hand-typed derived numbers). Cross-check:
- Q02 recurring × states vs Q06 government line · Q03 ads vs Q06 ads line vs Q07 ad share
- Q08 initial funding = Q10 build cost · Summary slide = detail slides

## 4. Export
```bash
npm run export:pdf             # exports/sree-shakthi-deck.pdf — clean, for the client
npm run export:pdf -- --review # with DRAFT marks, for internal review
```
Check the PDF has one 16:9 page per slide and a sensible size (≈2–5 MB).

## 5. Report
Summarise: commands + results, slides fixed, remaining drafts/gaps, PDF path.
