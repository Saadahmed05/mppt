import { motion } from 'motion/react'
import type { Accent } from '../../content/types'
import { useIsStatic } from '../../deck/context'
import { accentHex } from '../accent'
import { Reveal } from '../Reveal'

type Slice = { name: string; value: number; accent: Accent | 'faint' | 'mute' }

/** Donut + legend with values and shares. */
export function Donut({
  slices,
  centerValue,
  centerLabel,
  format,
  size = 500,
}: {
  slices: Slice[]
  centerValue: string
  centerLabel: string
  format: (n: number) => string
  size?: number
}) {
  const isStatic = useIsStatic()
  const total = slices.reduce((s, x) => s + x.value, 0)
  const stroke = 54
  const r = size / 2 - stroke / 2 - 6
  const c = 2 * Math.PI * r
  const gap = 5
  let offset = 0
  return (
    <div className="flex items-center gap-20">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgb(255 255 255 / 0.04)" strokeWidth={stroke} />
          {slices.map((s, i) => {
            const len = (s.value / total) * c
            const dash = `${Math.max(0, len - gap)} ${c}`
            const common = {
              cx: size / 2,
              cy: size / 2,
              r,
              fill: 'none',
              stroke: accentHex[s.accent],
              strokeWidth: stroke,
              strokeDashoffset: -offset,
            }
            offset += len
            return isStatic ? (
              <circle key={s.name} {...common} strokeDasharray={dash} />
            ) : (
              <motion.circle
                key={s.name}
                {...common}
                initial={{ strokeDasharray: `0 ${c}` }}
                animate={{ strokeDasharray: dash }}
                transition={{ duration: 1.2, delay: 0.3 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              />
            )
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="font-display text-[100px] leading-none text-paper tnum">{centerValue}</div>
          <div className="eyebrow mt-4 text-mute">{centerLabel}</div>
        </div>
      </div>
      <ul className="flex min-w-0 flex-1 flex-col">
        {slices.map((s, i) => (
          <Reveal as="li" key={s.name} delay={0.2 + i * 0.07} className="flex items-center gap-5 border-b border-line py-[17px]">
            <span className="h-3.5 w-3.5 shrink-0 rounded-full" style={{ background: accentHex[s.accent] }} />
            <span className="flex-1 text-body text-paper">{s.name}</span>
            <span className="font-mono text-[20px] text-faint tnum">{Math.round((s.value / total) * 100)}%</span>
            <span className="w-[140px] text-right font-mono text-[24px] text-paper tnum">{format(s.value)}</span>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
