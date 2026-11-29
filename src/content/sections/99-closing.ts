import type { Section } from '../types'
import { cr } from '../format'
import { ads, cost, govBenefits, govContracts, projectionTotals, scale } from '../model'

const closing: Section = {
  id: 'closing',
  num: '',
  title: 'Summary',
  question: '',
  slides: [
    {
      kind: 'summary',
      id: 'summary',
      headline: 'Ten questions, *answered*',
      rows: [
        { num: '01', topic: 'Target users', answer: 'Tailored features for children, students, adults and women', metric: '4 segments' },
        { num: '02', topic: 'Sree Shakthi revenue', answer: 'Build contract, AMC and per-bus platform fee', metric: `${cr(govContracts.dev.base, 0)} + ${cr(govContracts.recurringCr)}/yr`, draft: govContracts.draft },
        { num: '03', topic: 'Advertising', answer: 'Native, local, sponsorship and PSA formats', metric: `${cr(ads.base)}/yr`, draft: ads.draft },
        { num: '04', topic: 'Scalability', answer: 'Multi-tenant, autoscaling, offline-first', metric: `${scale.designUsers / 1_000_000}M users`, draft: scale.draft },
        { num: '05', topic: 'Four states', answer: '80% shared core, 20% configured per state', metric: '4 states', draft: true },
        { num: '06', topic: 'Revenue model', answer: 'Six streams from three paying customers', metric: `${cr(projectionTotals[4])} in Y5`, draft: true },
        { num: '07', topic: 'Government benefits', answer: 'Misuse, fuel and paper savings plus new revenue', metric: `${cr(govBenefits.totalBaseCr, 0)}/yr`, draft: govBenefits.draft },
        { num: '08', topic: 'Development cost', answer: `${cost.teamHeads}-person team for ${cost.buildMonths} months, then ${cr(cost.runCr)} a year to run`, metric: cr(cost.initialCr), draft: cost.draft },
        { num: '09', topic: 'Data accuracy', answer: 'Collect → validate → cross-verify → monitor', metric: '±2 min ETA', draft: true },
        { num: '10', topic: 'Implementation', answer: 'Pilot in 10 months, four states in 24', metric: '24 months', draft: true },
      ],
      notes: 'One-glance recap. Every figure here is pulled from the same model as the detailed slides.',
    },
    {
      kind: 'closing',
      id: 'closing',
      eyebrow: 'Next steps',
      headline: 'What we need to *start the pilot*',
      asks: [
        { title: 'Approve the pilot', detail: '2 depots, 1 city, 3 months' },
        { title: 'Sign the data MoU', detail: 'HRMS, route masters, vehicle GPS feeds' },
        { title: 'Award the build contract', detail: `${cr(govContracts.dev.base, 0)}, milestone-based`, draft: govContracts.draft },
        { title: 'Approve the ad policy', detail: 'Formats, banned categories, revenue share' },
      ],
      contact: [
        { label: 'Contact', value: '[Name · Designation]' },
        { label: 'Email', value: '[name@company.com]' },
        { label: 'Phone', value: '[+91 ····· ·····]' },
      ],
      notes: 'End on a specific, small first step: the pilot. Replace the contact placeholders.',
    },
  ],
}

export default closing
