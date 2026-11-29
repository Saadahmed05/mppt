import type { Section } from '../types'
import { cr, crRange, inr } from '../format'
import { ASSUMPTIONS, govContracts as g } from '../model'

const q02: Section = {
  id: 'q02',
  num: '02',
  title: 'Revenue from Sree Shakthi',
  question:
    'How can we generate revenue through the application? Can we receive government funding, development contracts or maintenance payments for providing services to the transport department?',
  slides: [
    {
      kind: 'cards',
      id: 'q02-streams',
      headline: 'The department pays for a *service it already needs*',
      intro: 'Four ways the government funds the platform — usually one build contract plus recurring fees.',
      columns: 4,
      cards: [
        {
          icon: 'landmark',
          tag: 'One-time',
          title: 'Development contract',
          body: 'Milestone-based build of apps, dashboards and integrations, awarded via state e-procurement or GeM.',
          value: crRange(g.dev.low, g.dev.high, 0),
          valueLabel: 'per state',
          draft: g.draft,
        },
        {
          icon: 'wrench',
          tag: 'Yearly',
          title: 'Annual maintenance (AMC)',
          body: `About ${Math.round(ASSUMPTIONS.amcRate.value * 100)}% of the build cost a year — hosting, updates, SLA-backed support.`,
          value: crRange(g.amc.low, g.amc.high),
          valueLabel: 'per state, per year',
          accent: 'teal',
          draft: g.draft,
        },
        {
          icon: 'bus',
          tag: 'Yearly',
          title: 'Per-bus platform fee',
          body: `₹${ASSUMPTIONS.saasPerBusMonthInr.value} per bus per month for tracking, e-ticketing and analytics across ${inr(ASSUMPTIONS.fleetSize.value)} buses.`,
          value: crRange(g.saas.low, g.saas.high),
          valueLabel: 'per state, per year',
          accent: 'sky',
          draft: g.draft,
        },
        {
          icon: 'handCoins',
          tag: 'Co-funding',
          title: 'Central & state schemes',
          body: 'Women-safety funds (e.g. Nirbhaya Fund), e-governance budgets and Smart City SPVs can co-fund the build and devices.',
          value: 'Grants',
          valueLabel: 'reduce upfront cost',
          accent: 'rose',
          draft: true,
        },
      ],
      notes:
        'Government is the anchor customer. Procurement is via tender / work order. Scheme eligibility (e.g. Nirbhaya Fund) must be confirmed with the department — keep as draft until a source confirms.',
    },
    {
      kind: 'chart',
      id: 'q02-base-case',
      headline: `Base case: *${cr(g.dev.base, 0)} to build, ${cr(g.recurringCr)} a year* per state`,
      chart: {
        type: 'range',
        unit: '₹ Cr',
        draft: g.draft,
        rows: [
          { label: 'Development contract (one-time)', ...g.dev },
          { label: 'Annual maintenance', ...g.amc },
          { label: 'Per-bus platform fee / year', ...g.saas },
          { label: 'Alternative: fee per verified free ticket', ...g.perTicket, note: '₹0.05 per ticket instead of the per-bus fee' },
        ],
      },
      takeaways: [
        { value: cr(g.dev.base, 0), label: 'Build contract, one-time', draft: g.draft },
        { value: cr(g.recurringCr), label: 'Recurring revenue per state / year', accent: 'teal', draft: g.draft },
        { value: cr(g.recurringCr * 4), label: 'Recurring at four states / year', accent: 'marigold', draft: g.draft },
      ],
      notes: 'Present the range, land on the base case. The per-ticket model is an alternative the department may prefer because cost tracks usage.',
    },
  ],
}

export default q02
