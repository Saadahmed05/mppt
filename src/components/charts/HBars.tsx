import type { Accent } from '../../content/types'
import { accentBg } from '../accent'
import { Grow, Reveal } from '../Reveal'

/** Horizontal bars in the order given. Use for breakdowns (savings by lever, cost by category). */
export function HBars({
  rows,
  format,
}: {
  rows: { label: string; value: number; accent?: Accent; note?: string }[]
  format: (n: number) => string
}) {
  const max = Math.max(...rows.map((r) => r.value))
  return (
    <div className="flex flex-col gap-8">
      {rows.map((r, i) => (
        <Reveal key={r.label} delay={0.1 + i * 0.07}>
          <div className="flex items-baseline justify-between gap-6">
            <span className="text-body text-paper">
              {r.label}
              {r.note && <span className="ml-3 text-small text-faint">{r.note}</span>}
            </span>
            <span className="font-display text-[44px] leading-none text-paper tnum">{format(r.value)}</span>
          </div>
          <div className="mt-4 h-[14px] rounded-full bg-white/[0.05]">
            <Grow
              delay={0.15 + i * 0.07}
              className={`h-full rounded-full ${accentBg[r.accent ?? 'marigold']}`}
              style={{ width: `${Math.max(1.5, (r.value / max) * 100)}%` }}
            />
          </div>
        </Reveal>
      ))}
    </div>
  )
}
