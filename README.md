# Sree Shakthi — Smart Transit Platform · Web Presentation

A premium, PowerPoint-style presentation that runs as a website. It answers the transport
department's 10 questions — target users, revenue, ads, scalability, four-state expansion,
revenue model, government benefits, development cost, data accuracy and implementation.

> **Status:** engine + design + full 35-slide **draft** deck. All figures are placeholders
> (marked DRAFT) until the source documents are added. See [`PROMPT.md`](PROMPT.md).

## Quick start
```bash
npm install
npm run dev          # http://localhost:5173
```
Requires Node 22.12+ (Vite 8). PDF export uses your installed Chrome or Edge.

## Build the final deck from the documents
1. Put the PDFs / sheets in [`docs/source/`](docs/source/).
2. Open Claude Code in this folder and paste the prompt from [`PROMPT.md`](PROMPT.md).
3. Claude extracts cited facts → updates the financial model → rewrites the slides → QA → PDF.

## Scripts
| Command | What it does |
|---------|--------------|
| `npm run dev` | Live deck with hot reload |
| `npm run typecheck` | TypeScript check |
| `npm run audit:content` | Lists draft figures, unsourced slides, draft assumptions |
| `npm run build` | Production build to `dist/` |
| `npm run export:pdf` | 16:9 PDF → `exports/sree-shakthi-deck.pdf` |
| `npm run check` | typecheck + audit + build |

## Presenting
→ / Space next · ← previous · **F** fullscreen · **N** speaker notes · **O** overview ·
**D** toggle DRAFT marks · `#12` deep-links to slide 12 · `?print` print layout.

## Deploy
Live: **https://mppt-six.vercel.app** (add `?review` to show DRAFT marks).
Vercel project `mppt` is connected to this repo — every push to `main` deploys to
production automatically; other branches get preview URLs.

## Project map
| Path | Purpose |
|------|---------|
| `docs/brief/` | Client questions (verbatim), presentation brief, slide map |
| `docs/source/` | Input documents (you add these) |
| `docs/extracted/` | Cited facts, assumptions, gaps (generated) |
| `src/content/model.ts` | Every number: assumptions → derived figures |
| `src/content/sections/` | Slide content per question |
| `src/slides/`, `src/components/` | Layouts, charts, motion primitives |
| `src/deck/` | Presenter: navigation, overview, notes, print mode |
| `.claude/skills/` | Project skills for Claude Code |
| `CLAUDE.md` | Rules for Claude Code in this repo |
