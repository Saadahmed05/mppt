---
name: financial-model
description: Update src/content/model.ts — the single source of every number in the deck (users, trips, ad revenue, government contracts, savings, costs, funding, 5-year projection, capacity) — from docs/extracted/assumptions.md, keep derived figures consistent, and show conservative/base/optimistic ranges. Use after ingesting source documents or whenever any financial figure changes.
---

# Financial model

All figures on slides are **computed in `src/content/model.ts`** and imported by the section
files. Never type a derived number directly into a slide — change the input and let it flow.

## Structure of model.ts
| Block | What it holds | Used on |
|-------|---------------|---------|
| `ASSUMPTIONS` | Every raw input `{ value, unit, label, draft, source }` | everywhere |
| `usage` | trips/day, trips/year, reimbursement ₹ Cr | Q01, Q07, opening |
| `ads` | impressions, paid impressions, low/base/high ₹ Cr | Q03, Q06, Q07 |
| `govContracts` | dev contract, AMC, per-bus fee, per-ticket fee, recurring | Q02, Q06, close |
| `govBenefits` | misuse savings (range), fuel, paper, ad share, fare uplift, totals | Q07 |
| `team`, `cost` | build team, one-time items, contingency, run cost per state | Q08 |
| `projection` | 5-year revenue by stream (explicit arrays) | Q06 |
| `funding` | phase costs over 24 months | Q10 |
| `scale` | capacity targets | Q04 |

## Procedure
1. Open `docs/extracted/assumptions.md`. For each row with a sourced value:
   ```ts
   avgFareInr: sourced(32, '₹', 'Average fare value of one free trip', { doc: 'docs/source/01-answers-v1.pdf', page: 14 }),
   ```
   (`sourced()` sets `draft: false`; leave `draft()` for anything still unsourced.)
2. New inputs from the sources → add to `ASSUMPTIONS`, then derive in the right block.
3. If the sources give a **final figure directly** (e.g. "ad revenue ₹7.2 Cr/yr"), prefer
   making the model reproduce it from its inputs. If it can't, override the derived value
   with the sourced figure and add a comment explaining why.
4. Replace `team`, `oneTime`, `run`, `projection.series` arrays with sourced numbers when
   available; set `cost.draft` / `projection.draft` / `funding.draft` / `scale.draft` to
   `false` only when **every** value in that block is sourced.
5. Run `npm run audit:content` and `npm run typecheck`.

## Rules for presenting money
- Units: **₹ crore** for totals (`cr()`), **₹ lakh** under ₹1 Cr (`money()` switches automatically),
  Indian digit grouping via `inr()` (12,34,567). Helpers live in `src/content/format.ts`.
- Every estimate shown as a **range** (conservative / base / optimistic) where the source
  allows; the base case is the hero number.
- State the 1–3 assumptions that drive each headline figure on the slide (intro or `sub`).
- Round for display, not in the model: 1 decimal under ₹100 Cr, whole numbers above.

## Sanity checks before finishing (write results in chat)
- Q06 Year-1/Year-2 ad revenue ≈ `ads.base` ramp; Q02 recurring × states ≈ projection government line.
- Initial funding (Q08) = Build MVP cost on the timeline (Q10).
- Government benefit (Q07) is plausible vs. reimbursement (savings ≤ ~10% of reimbursement).
- Running cost (Q08) is covered by recurring revenue + ads by Year 2 — if not, say so on the slide;
  never massage numbers to make the story work.
- Totals add up: donut slices = initial funding; table rows = run total; stacked bars = totals.

If a number looks wrong or the sources conflict, **stop and ask the user** rather than guessing.
