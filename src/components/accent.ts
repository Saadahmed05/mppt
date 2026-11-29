import type { Accent } from '../content/types'

/** Literal class strings so Tailwind can see them. */
export const accentText: Record<Accent, string> = {
  marigold: 'text-marigold',
  teal: 'text-teal',
  sky: 'text-sky',
  rose: 'text-rose',
}
export const accentBg: Record<Accent, string> = {
  marigold: 'bg-marigold',
  teal: 'bg-teal',
  sky: 'bg-sky',
  rose: 'bg-rose',
}
export const accentTint: Record<Accent, string> = {
  marigold: 'bg-marigold/12 text-marigold',
  teal: 'bg-teal/12 text-teal',
  sky: 'bg-sky/12 text-sky',
  rose: 'bg-rose/12 text-rose',
}
export const accentHex: Record<Accent | 'faint' | 'mute', string> = {
  marigold: '#f4a93b',
  teal: '#3cc8b4',
  sky: '#7aa7ff',
  rose: '#ec7a93',
  mute: '#6b6962',
  faint: '#3a3d45',
}
