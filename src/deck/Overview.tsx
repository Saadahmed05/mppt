import { slides } from '../content'
import { DeckContext } from './context'
import { SlideRenderer } from './SlideRenderer'
import { H, W } from './Stage'

const T = 0.16

/** Grid of every slide (press O). Click to jump. */
export function Overview({
  current,
  showDraft,
  onPick,
  onClose,
}: {
  current: number
  showDraft: boolean
  onPick: (i: number) => void
  onClose: () => void
}) {
  return (
    <div className="fixed inset-0 z-30 overflow-y-auto bg-[#050608]/95 p-10 backdrop-blur" onClick={onClose}>
      <div className="mx-auto grid max-w-[1700px] grid-cols-[repeat(auto-fill,minmax(310px,1fr))] gap-6">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={(e) => {
              e.stopPropagation()
              onPick(i)
            }}
            className={`overflow-hidden rounded-xl text-left ${i === current ? 'ring-2 ring-marigold' : 'ring-1 ring-line hover:ring-line-strong'}`}
          >
            <div className="relative overflow-hidden" style={{ width: W * T, height: H * T }}>
              <div className="pointer-events-none absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${T})` }}>
                <DeckContext.Provider value={{ mode: 'thumb', showDraft, index: i, total: slides.length }}>
                  <SlideRenderer slide={s} page={i + 1} total={slides.length} />
                </DeckContext.Provider>
              </div>
            </div>
            <div className="flex justify-between bg-ink-2 px-3 py-2 font-mono text-[12px] text-faint">
              <span>{String(i + 1).padStart(2, '0')}</span>
              <span className="truncate pl-3">{s.sectionTitle}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
