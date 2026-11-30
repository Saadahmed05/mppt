import type { Section } from '../types'
import { millions } from '../format'
import { stateBaselines } from '../model'

const opening: Section = {
  id: 'opening',
  num: '00',
  title: 'Overview',
  question: '',
  slides: [
    {
      kind: 'cover',
      id: 'cover',
      eyebrow: 'Proposal · Transport Department · October 2026',
      title: 'Sree Shakthi',
      titleAccent: 'Smart Transit Platform',
      subtitle:
        'One verified operating system for free and concessional bus travel — engineered for 60,000 buses and four states.',
      meta: [
        { label: 'Prepared for', value: 'APSRTC & State Transport Leadership' },
        { label: 'Scale', value: '4.2M users · APSRTC launch' },
        { label: 'Roadmap', value: 'APSRTC (10k) → KA (26k) → TN (21.5k)' },
        { label: 'Version', value: 'Official Release v1.0 (Value Case cited)' },
      ],
      notes:
        'Open with the promise: one platform that verifies every free trip, pays for itself, and scales across four states. We answer the ten questions the department asked, anchored in operational data.',
    },
    {
      kind: 'statement',
      id: 'opportunity',
      eyebrow: 'The opportunity',
      draft: false,
      sources: [{ doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 1 }],
      metric: {
        value: '4.2M',
        label: 'registered commuters at scale',
        count: { to: 4.2, suffix: 'M', decimals: 1 },
        source: { doc: 'docs/brief/client-questions.md', note: 'Q7' },
      },
      statement: 'Every free trip today runs on *paper slips and manual trust*. Sree Shakthi makes each one cryptographically verified, auditable and fundable.',
      support: `APSRTC operates ${stateBaselines.ap.fleet.toLocaleString('en-IN')} buses carrying ${millions(stateBaselines.ap.dailyTrips)} daily riders, including 24 lakh women under Shree Shakti at 93% occupancy.`,
      notes:
        'In Andhra Pradesh alone, women under Shree Shakti represent 62% of ridership (24 lakh daily trips). Transitioning from paper slips to digital QR turns subsidy claims into verifiable records.',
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
