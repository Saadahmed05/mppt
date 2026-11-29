import { useDeck } from '../deck/context'

/** Amber "DRAFT" pill on figures not yet confirmed by a source document. Hidden in clean/print mode. */
export function DraftMark({ draft, className = '' }: { draft?: boolean; className?: string }) {
  const { showDraft } = useDeck()
  if (!draft || !showDraft) return null
  return (
    <span
      title="Not yet confirmed by a source document in docs/source/"
      className={`inline-flex items-center rounded-full border border-dashed border-marigold/60 px-2.5 py-0.5 align-middle font-mono text-[13px] tracking-[0.14em] text-marigold/90 ${className}`}
    >
      DRAFT
    </span>
  )
}
