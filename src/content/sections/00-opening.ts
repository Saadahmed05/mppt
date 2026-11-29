import type { Section } from '../types'
import { cr, millions } from '../format'
import { usage } from '../model'

const opening: Section = {
  id: 'opening',
  num: '00',
  title: 'Overview',
  question: '',
  slides: [
    {
      kind: 'cover',
      id: 'cover',
      eyebrow: 'Proposal · Transport Department · 2026',
      title: 'Sree Shakthi',
      titleAccent: 'Smart Transit Platform',
      subtitle:
        'One verified app for free and concessional bus travel — built for millions of riders, thousands of buses and four states.',
      meta: [
        { label: 'Prepared for', value: 'Transport Department & RTC leadership' },
        { label: 'Scale', value: '4.2M users · launch state' },
        { label: 'Roadmap', value: '1 state → 4 states in 24 months' },
        { label: 'Version', value: 'Draft v0.1 — pending source docs' },
      ],
      notes:
        'Open with the promise: one platform that verifies every free trip, pays for itself, and scales to four states. We answer the ten questions the department asked, in order.',
    },
    {
      kind: 'statement',
      id: 'opportunity',
      eyebrow: 'The opportunity',
      draft: usage.draft,
      metric: {
        value: '4.2M',
        label: 'people who will use the app',
        count: { to: 4.2, suffix: 'M', decimals: 1 },
        source: { doc: 'docs/brief/client-questions.md', note: 'Q7' },
      },
      statement: 'Every free trip today runs on *paper and trust*. Sree Shakthi makes each one verified, trackable and fundable.',
      support: `At about ${millions(usage.tripsPerDay)} free trips a day, the state reimburses roughly ${cr(usage.reimbursementCr, 0)} a year — with little proof of who actually rode.`,
      notes:
        'The 4.2 million figure comes from the client brief. Trips per day and reimbursement are model estimates (src/content/model.ts) until confirmed from the source documents.',
    },
    {
      kind: 'agenda',
      id: 'agenda',
      headline: 'Ten questions. *Clear answers.*',
      notes: 'Walk through the agenda quickly — every section opens with the department’s own question.',
    },
  ],
}

export default opening
