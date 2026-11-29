import type { Section } from '../types'
import { cr, crRange, pct } from '../format'
import { ASSUMPTIONS, cost, govBenefits as b, usage } from '../model'

const roi = Math.round(b.totalBaseCr / (cost.initialCr + cost.runCr))

const q07: Section = {
  id: 'q07',
  num: '07',
  title: 'Government benefits',
  question:
    'If 4.2 million people use the application, how will it benefit the government financially? How much revenue can the government generate, and how much money can it save through better transport management and reduced misuse of benefits?',
  slides: [
    {
      kind: 'kpis',
      id: 'q07-headline',
      headline: `At 4.2M users, the state gains *~${cr(b.totalBaseCr, 0)} a year*`,
      metrics: [
        {
          value: '2.4M',
          count: { to: usage.tripsPerDay / 1_000_000, suffix: 'M', decimals: 1 },
          label: 'free trips a day, each verified',
          sub: `${ASSUMPTIONS.freeTripsPerUserPerWeek.value} trips per user per week`,
          draft: usage.draft,
        },
        {
          value: cr(usage.reimbursementCr, 0),
          label: 'reimbursed yearly for free travel',
          sub: `At ₹${ASSUMPTIONS.avgFareInr.value} average fare per trip`,
          draft: usage.draft,
        },
        {
          value: cr(b.misuse.base, 0),
          label: 'saved by stopping misreported trips',
          sub: `${pct(ASSUMPTIONS.misuseReductionBase.value, 0)} leakage removed — base case`,
          accent: 'marigold',
          draft: b.draft,
        },
        {
          value: cr(b.totalBaseCr, 0),
          label: 'total yearly benefit to government',
          sub: 'Savings + new revenue, base case',
          accent: 'teal',
          draft: b.draft,
        },
      ],
      notes:
        'Today reimbursement is based on conductor-issued zero tickets. Digital verification ties every claim to a real rider and a real GPS trip, which is where the misuse saving comes from.',
    },
    {
      kind: 'chart',
      id: 'q07-breakdown',
      headline: 'Where the *savings and new revenue* come from',
      chart: {
        type: 'bars',
        unit: '₹ Cr / year',
        draft: b.draft,
        rows: [
          { label: 'Reduced misuse of free travel', value: b.misuse.base, accent: 'marigold' },
          { label: 'Paid-ridership growth', value: b.fareUpliftCr, accent: 'teal', note: 'live info brings riders back' },
          { label: 'Fuel & route optimisation', value: b.fuelCr, accent: 'sky' },
          { label: 'Paper tickets eliminated', value: b.paperCr, accent: 'rose' },
          { label: 'Share of ad revenue', value: b.adShareCr, accent: 'teal' },
        ],
      },
      takeaways: [
        { value: crRange(b.misuse.low, b.misuse.high, 0), label: 'misuse savings range', sub: '2% – 6% of reimbursement', draft: b.draft },
        { value: cr(b.savingsBaseCr, 0), label: 'cost savings / year', accent: 'marigold', draft: b.draft },
        { value: `${roi}×`, label: 'return on year-1 platform cost', sub: `${cr(b.totalBaseCr, 0)} benefit vs ${cr(cost.initialCr + cost.runCr)} cost`, accent: 'teal', draft: b.draft },
      ],
      notes: 'Every bar is derived from stated assumptions in model.ts, so the department can challenge any input and see the result change.',
    },
  ],
}

export default q07
