import type { Metric } from '../content/types'
import { Counter } from './Counter'

export function MetricValue({ m, delay = 0 }: { m: Metric; delay?: number }) {
  if (m.count) return <Counter {...m.count} delay={delay} />
  return <span className="tnum">{m.value}</span>
}
