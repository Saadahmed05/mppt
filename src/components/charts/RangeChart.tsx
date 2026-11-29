import { Grow, Reveal } from '../Reveal'

type Row = { label: string; low: number; base: number; high: number; note?: string }

/**
 * Conservative ← base → optimistic, one row per item. Each row has its own scale
 * (rows are different quantities), so compare rows by the numbers, not bar length.
 */
export function RangeChart({ rows, format }: { rows: Row[]; format: (n: number) => string }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-8 font-mono text-[15px] uppercase tracking-[0.14em] text-faint">
        <span className="flex items-center gap-3">
          <span className="h-2.5 w-10 rounded-full bg-marigold/35" /> Conservative → optimistic
        </span>
        <span className="flex items-center gap-3">
          <span className="h-4 w-4 rounded-full bg-marigold" /> Base case
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-evenly">
        {rows.map((r, i) => {
          const top = r.high * 1.18
          const pct = (n: number) => (n / top) * 100
          return (
            <Reveal key={r.label} delay={0.1 + i * 0.08}>
              <div className="flex items-end justify-between gap-8">
                <div className="min-w-0">
                  <div className="text-[28px] leading-tight text-paper">{r.label}</div>
                  {r.note && <div className="mt-1 text-[18px] text-faint">{r.note}</div>}
                </div>
                <div className="shrink-0 text-right">
                  <div className="font-display text-[48px] leading-none text-marigold tnum">{format(r.base)}</div>
                  <div className="mt-1.5 font-mono text-[16px] text-faint tnum">
                    {format(r.low)} – {format(r.high)}
                  </div>
                </div>
              </div>
              <div className="relative mt-4 h-2.5 rounded-full bg-white/[0.05]">
                <Grow
                  delay={0.15 + i * 0.08}
                  className="absolute top-0 h-2.5 rounded-full bg-gradient-to-r from-marigold/25 to-marigold/55"
                  style={{ left: `${pct(r.low)}%`, width: `${pct(r.high) - pct(r.low)}%` }}
                />
                <div
                  className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-marigold shadow-[0_0_0_7px_rgb(244_169_59_/_0.18)]"
                  style={{ left: `${pct(r.base)}%` }}
                />
              </div>
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}
