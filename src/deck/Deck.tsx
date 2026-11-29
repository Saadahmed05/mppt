import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { slides } from '../content'
import { DeckContext, defaultShowDraft } from './context'
import { NotesPanel } from './NotesPanel'
import { Overview } from './Overview'
import { SlideRenderer } from './SlideRenderer'
import { Stage } from './Stage'

const readHash = (total: number) => {
  const n = parseInt(window.location.hash.replace('#', ''), 10)
  return Number.isFinite(n) ? Math.min(Math.max(n - 1, 0), total - 1) : 0
}

const SHORTCUTS: [string, string][] = [
  ['→ / Space / PgDn', 'Next slide'],
  ['← / PgUp', 'Previous slide'],
  ['Home / End', 'First / last'],
  ['O', 'Overview grid'],
  ['N', 'Speaker notes'],
  ['F', 'Fullscreen'],
  ['D', 'Toggle DRAFT marks'],
  ['?print', 'Print / PDF layout (URL)'],
]

/** Interactive presenter: keyboard / touch navigation, overview, notes, fullscreen. */
export function Deck() {
  const total = slides.length
  const [index, setIndex] = useState(() => readHash(total))
  const [overview, setOverview] = useState(false)
  const [notes, setNotes] = useState(false)
  const [help, setHelp] = useState(false)
  const [showDraft, setShowDraft] = useState(defaultShowDraft)
  const touchX = useRef<number | null>(null)

  const go = useCallback((i: number) => setIndex(Math.min(Math.max(i, 0), total - 1)), [total])

  useEffect(() => {
    window.history.replaceState(null, '', `${window.location.search}#${index + 1}`)
  }, [index])

  useEffect(() => {
    const onHash = () => setIndex(readHash(total))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [total])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
        case ' ':
          e.preventDefault()
          go(index + 1)
          break
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
        case 'Backspace':
          e.preventDefault()
          go(index - 1)
          break
        case 'Home':
          go(0)
          break
        case 'End':
          go(total - 1)
          break
        case 'f':
        case 'F':
          if (document.fullscreenElement) void document.exitFullscreen()
          else void document.documentElement.requestFullscreen()
          break
        case 'o':
        case 'O':
          setOverview((v) => !v)
          break
        case 'Escape':
          setOverview(false)
          setHelp(false)
          break
        case 'n':
        case 'N':
          setNotes((v) => !v)
          break
        case 'd':
        case 'D':
          setShowDraft((v) => !v)
          break
        case '?':
          setHelp((v) => !v)
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, index, total])

  const slide = slides[index]
  const controls = [
    { label: '←', title: 'Previous (←)', on: () => go(index - 1) },
    { label: '→', title: 'Next (→ / Space)', on: () => go(index + 1) },
    { label: '▦', title: 'Overview (O)', on: () => setOverview(true) },
    { label: '✎', title: 'Speaker notes (N)', on: () => setNotes((v) => !v) },
    { label: '⛶', title: 'Fullscreen (F)', on: () => void document.documentElement.requestFullscreen() },
    { label: '?', title: 'Shortcuts (?)', on: () => setHelp((v) => !v) },
  ]

  return (
    <DeckContext.Provider value={{ mode: 'present', showDraft, index, total }}>
      <div
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1))
          touchX.current = null
        }}
      >
        <Stage>
          <AnimatePresence initial={false}>
            <motion.div
              key={slide.id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <SlideRenderer slide={slide} page={index + 1} total={total} />
            </motion.div>
          </AnimatePresence>
        </Stage>
      </div>

      <div className="fixed inset-x-0 top-0 z-20 h-[3px] bg-white/[0.04]">
        <div className="h-full bg-marigold transition-[width] duration-500 ease-out" style={{ width: `${((index + 1) / total) * 100}%` }} />
      </div>

      <div className="group fixed bottom-0 right-0 z-20 p-5">
        <div className="flex items-center gap-2 rounded-full border border-line bg-ink-2/80 p-1.5 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 focus-within:opacity-100">
          {controls.map((b) => (
            <button
              key={b.title}
              title={b.title}
              aria-label={b.title}
              onClick={b.on}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[17px] text-mute transition-colors hover:bg-white/10 hover:text-paper"
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {notes && <NotesPanel index={index} onClose={() => setNotes(false)} />}
      {overview && (
        <Overview
          current={index}
          showDraft={showDraft}
          onPick={(i) => {
            go(i)
            setOverview(false)
          }}
          onClose={() => setOverview(false)}
        />
      )}
      {help && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setHelp(false)}>
          <div className="card w-[440px] bg-ink-2 p-8 text-[15px] text-mute">
            <div className="eyebrow mb-5 text-marigold">Shortcuts</div>
            {SHORTCUTS.map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-line py-2.5">
                <span className="font-mono text-paper">{k}</span>
                <span>{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </DeckContext.Provider>
  )
}
