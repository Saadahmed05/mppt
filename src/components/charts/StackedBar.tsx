import { motion } from 'motion/react'
import type { Accent } from '../../content/types'
import { useIsStatic } from '../../deck/context'
import { accentHex } from '../accent'

type Props = {
  unit: string
  categories: string[]
  series: { name: string; accent: Accent; values: number[] }[]
  width?: number
  height?: number
  format?: (n: number) => string
}

const niceMax = (n: number) => {
  const pow = 10 ** Math.floor(Math.log10(n))
  const steps = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]
  return (steps.find((s) => s * pow >= n) ?? 10) * pow
}

const EASE = [0.16, 1, 0.3, 1] as const

/** Vertical stacked bars with totals on top. */
export function StackedBar({ unit, categories, series, width = 1040, height = 600, format = (n) => n.toLocaleString('en-IN', { maximumFractionDigits: 1 }) }: Props) {
  const isStatic = useIsStatic()
  const padL = 72
  const padB = 64
  const padT = 56
  const totals = categories.map((_, i) => series.reduce((s, x) => s + x.values[i], 0))
  const max = niceMax(Math.max(...totals) * 1.08)
  const plotH = height - padB - padT
  const plotW = width - padL
  const slot = plotW / categories.length
  const barW = Math.min(112, slot * 0.52)
  const y = (v: number) => (v / max) * plotH
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max)

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={padL} x2={width} y1={padT + plotH - y(t)} y2={padT + plotH - y(t)} stroke="rgb(238 234 226 / 0.08)" />
          <text x={padL - 18} y={padT + plotH - y(t) + 6} textAnchor="end" className="fill-faint font-mono text-[16px] tnum">
            {format(t)}
          </text>
        </g>
      ))}
      <text x={0} y={padT - 30} className="fill-faint font-mono text-[15px] uppercase tracking-[0.14em]">
        {unit}
      </text>
      {categories.map((cat, i) => {
        const cx = padL + slot * i + slot / 2
        let acc = 0
        const segs = series.map((s) => {
          const h = y(s.values[i])
          const seg = { y: padT + plotH - y(acc) - h, h, color: accentHex[s.accent], key: s.name }
          acc += s.values[i]
          return seg
        })
        const rects = segs.map((s, j) => (
          <rect
            key={s.key}
            x={cx - barW / 2}
            y={s.y}
            width={barW}
            height={Math.max(0, s.h - (j < segs.length - 1 ? 2 : 0))}
            rx={j === segs.length - 1 ? 10 : 2}
            fill={s.color}
            opacity={0.92}
          />
        ))
        return (
          <g key={cat}>
            {isStatic ? (
              <g>{rects}</g>
            ) : (
              <motion.g
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 1.1, delay: 0.35 + i * 0.09, ease: EASE }}
                style={{ transformBox: 'fill-box', transformOrigin: 'bottom' }}
              >
                {rects}
              </motion.g>
            )}
            <text x={cx} y={padT + plotH - y(totals[i]) - 18} textAnchor="middle" className="fill-paper font-mono text-[22px] tnum">
              {format(totals[i])}
            </text>
            <text x={cx} y={height - padB + 40} textAnchor="middle" className="fill-mute font-sans text-[20px]">
              {cat}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function Legend({ items }: { items: { name: string; color: string }[] }) {
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-3">
      {items.map((it) => (
        <span key={it.name} className="flex items-center gap-3 text-small text-mute">
          <span className="h-3 w-3 rounded-full" style={{ background: it.color }} />
          {it.name}
        </span>
      ))}
    </div>
  )
}
