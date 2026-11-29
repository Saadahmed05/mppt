import { slides } from '../content'

const titleOf = (i: number) => {
  const s = slides[i]
  if (!s) return '— end —'
  if ('headline' in s) return s.headline.replaceAll('*', '')
  if ('title' in s) return s.title
  return s.kind
}

/** Speaker notes for the current slide + what comes next (press N). */
export function NotesPanel({ index, onClose }: { index: number; onClose: () => void }) {
  const s = slides[index]
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ink-2/95 px-10 py-7 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] gap-12">
        <div className="min-w-0 flex-1">
          <div className="eyebrow text-marigold">
            Notes · {index + 1}/{slides.length} · {s.sectionTitle}
          </div>
          <p className="mt-3 text-[18px] leading-relaxed text-paper">{s.notes ?? 'No notes for this slide.'}</p>
        </div>
        <div className="w-[340px] shrink-0 border-l border-line pl-8">
          <div className="eyebrow text-faint">Next</div>
          <p className="mt-3 text-[15px] leading-snug text-mute">{titleOf(index + 1)}</p>
        </div>
        <button onClick={onClose} aria-label="Close notes" className="self-start text-[22px] text-faint hover:text-paper">
          ×
        </button>
      </div>
    </div>
  )
}
