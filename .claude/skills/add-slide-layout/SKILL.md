---
name: add-slide-layout
description: Add a new slide kind (layout) to the deck engine — schema type, React layout component, renderer case, static/print support and audit coverage. Use only when none of the existing kinds in src/content/types.ts can express a slide (e.g. a map, a comparison matrix, a phone mockup).
---

# Add a slide layout

Prefer existing kinds. Add a new one only when the message truly needs a new visual form.

## Steps
1. **Schema** — `src/content/types.ts`: add a member to the `SlideSpec` union
   ```ts
   | (Base & { kind: 'matrix'; headline: string; rows: (Traceable & { ... })[] })
   ```
   Put `Traceable` on every item that can carry a figure so `draft`/`source` work.
2. **Component** — add `export function Matrix({ s }: { s: Of<'matrix'> })` to the most
   related file in `src/slides/` (`Content.tsx`, `Diagrams.tsx` or `Opening.tsx`).
   - Wrap in `<SlideFrame headline={s.headline} intro={s.intro}>` for standard chrome.
   - Animate with `Reveal` / `Grow` / `Counter` only — they handle print mode.
   - Any custom `motion.*` element must branch on `useIsStatic()` and render final state.
   - Show `<DraftMark draft={item.draft} />` next to every figure-bearing item.
   - Follow `.claude/skills/deck-design-system/SKILL.md` (tokens, type scale, no overflow).
3. **Renderer** — `src/deck/SlideRenderer.tsx`: add the `case 'matrix'`. TypeScript's
   exhaustive switch will error until you do.
4. **Content** — use it in a section file; add speaker `notes`.
5. **Verify** — `npm run typecheck`, view it in the dev server at 1920×1080 and in `?print`,
   check the overview grid (O) thumbnail, then run the `deck-qa` skill.
