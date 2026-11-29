---
name: deck-content
description: Write or rewrite the slide content in src/content/sections/*.ts for the Sree Shakthi deck — answer-first headlines, tight copy, correct slide kinds, speaker notes, source citations and draft flags — using docs/extracted/facts.md. Use when filling the deck from the source PDFs, changing what a slide says, or adding/reordering slides within a question.
---

# Deck content

Content is **data**: `src/content/sections/NN-*.ts` export a `Section` with `slides: SlideSpec[]`
(schema in `src/content/types.ts`). Layout components render it — never put copy in components.

## Map
- Question → file: see `docs/brief/slide-map.md`.
- Section dividers are generated automatically from `num`, `title`, `question`.
- Deck order: `src/content/index.ts` → `sections`.
- Numbers: import from `src/content/model.ts` and format with `src/content/format.ts`.

## Slide kinds (pick the one that fits the message)
| kind | Use for | Notes |
|------|---------|-------|
| `statement` | one big number + one sentence | opening hook |
| `audiences` | 4 user segments with features + benefit | Q01 |
| `kpis` | 3–6 headline numbers | auto-sizes numerals |
| `cards` | 3–6 options/streams/principles | `value` = hero figure; ≤ 6 cards |
| `chart` | `range` / `stacked-bar` / `donut` / `bars` + 2–3 takeaways | takeaways are Metrics |
| `architecture` | layered system diagram + capacity column | Q04 |
| `split` | shared vs specific (with %) | Q05 |
| `table` | comparisons, ≤ 6 rows, ≤ 5 columns | `highlight` one row max |
| `process` | 3–5 steps + metric strip | Q09 |
| `timeline` | Gantt phases + milestones + cost column | Q10 |
| `summary` | 10-row recap | closing |
| `closing` | the ask + contact | last slide |
Need something else? Use the `add-slide-layout` skill.

## Writing rules
1. **Headline = the answer**, not the topic. "Digital verification saves *₹105 Cr* a year",
   not "Government savings". Wrap the key phrase in `*…*` for the italic marigold accent.
   ≤ 12 words; must fit two lines at 84px (~70 characters).
2. **Body ≤ 40 words per slide.** Card body ≤ 25 words. Bullets ≤ 7 words each, ≤ 4 per card.
3. Every number has a unit and a label. Use `cr()`, `crRange()`, `money()`, `pct()`, `millions()`.
4. Use the client's vocabulary (Sree Shakthi, transport department, RTC, depot, conductor).
5. Put explanation, assumptions and caveats in `notes` (press N while presenting).
6. Keep the client's question text on the divider verbatim (from `docs/brief/client-questions.md`).

## Traceability (mandatory)
- Facts from `docs/extracted/facts.md` → add `sources: [{ doc: 'docs/source/<file>', page: N }]`
  on the slide, and/or `source` on the specific metric/card/row.
- Remove `draft: true` **only** when the figure/claim is backed by a cited fact.
- Anything not covered by the sources stays `draft: true` — the DRAFT pill shows in review mode
  and `npm run audit:content` lists it. Never delete a draft flag to make the audit pass.
- Replace placeholders: contact details on the closing slide, state list in Q05, scheme names.

## Done when
- All 10 questions answer every sub-question in `docs/brief/slide-map.md` (acceptance criteria).
- `npm run typecheck` passes and `npm run audit:content` shows only genuine gaps.
- You have run the `deck-qa` skill.
