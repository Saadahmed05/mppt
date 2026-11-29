import { animate, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { useIsStatic } from '../deck/context'

type Props = { to: number; prefix?: string; suffix?: string; decimals?: number; delay?: number }

const fmt = (n: number, decimals: number) =>
  n.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/** Count-up number. Final value in print / thumbnail / reduced-motion. */
export function Counter({ to, prefix = '', suffix = '', decimals = 0, delay = 0 }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const isStatic = useIsStatic()
  const reduce = useReducedMotion()
  const final = `${prefix}${fmt(to, decimals)}${suffix}`

  useEffect(() => {
    if (isStatic || reduce || !ref.current) return
    const el = ref.current
    const controls = animate(0, to, {
      duration: 1.6,
      delay: 0.35 + delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        el.textContent = `${prefix}${fmt(n, decimals)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [to, prefix, suffix, decimals, delay, isStatic, reduce])

  return (
    <span ref={ref} className="tnum">
      {final}
    </span>
  )
}
