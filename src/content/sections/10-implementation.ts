import type { Section } from '../types'
import { cr } from '../format'
import { funding as f } from '../model'

const q10: Section = {
  id: 'q10',
  num: '10',
  title: 'Implementation & funding',
  question:
    'What is the estimated timeline for developing the application, launching it in the first state and expanding it to the remaining three states? What funding and government approvals are required?',
  slides: [
    {
      kind: 'timeline',
      id: 'q10-timeline',
      headline: 'Pilot in 10 months, *four states live in 24*',
      months: 24,
      phases: [
        { name: 'Approvals & MoU', start: 0, end: 2, detail: 'Department approval, data MoU, work order', accent: 'sky', draft: true },
        { name: 'Build MVP', start: 2, end: 8, detail: 'Rider & conductor apps, dashboards, integrations', cost: cr(f.buildAndPilotCr), accent: 'marigold', draft: true },
        { name: 'Pilot', start: 7, end: 10, detail: '2 depots · 1 city · fix and certify', cost: 'incl.', accent: 'marigold', draft: true },
        { name: 'State 1 statewide', start: 10, end: 13, detail: 'All depots, helpdesk live, 4.2M users', cost: cr(f.state1RolloutCr), accent: 'teal', draft: true },
        { name: 'State 2', start: 13, end: 17, detail: 'Configure rules, language, integrations', cost: cr(f.state2Cr), accent: 'teal', draft: true },
        { name: 'States 3 & 4', start: 17, end: 24, detail: 'Parallel onboarding on the shared core', cost: cr(f.states34Cr), accent: 'rose', draft: true },
      ],
      milestones: [
        { at: 8, label: 'MVP ready' },
        { at: 10, label: 'Pilot sign-off' },
        { at: 13, label: 'State 1 live' },
        { at: 24, label: '4 states live' },
      ],
      notes: `Total funding over 24 months: ${cr(f.totalCr)}. The build contract from the launch state can fund most of the first phase.`,
    },
    {
      kind: 'cards',
      id: 'q10-approvals',
      headline: 'Funding and approvals *we need to start*',
      columns: 4,
      cards: [
        {
          icon: 'rupee',
          title: 'Funding',
          body: `${cr(f.buildAndPilotCr)} to build and pilot. Rollout and three more states follow on revenue and contracts.`,
          value: cr(f.totalCr),
          valueLabel: '24-month total, four states',
          draft: f.draft,
        },
        {
          icon: 'landmark',
          title: 'Department',
          bullets: ['Transport Dept & RTC board approval', 'Data-sharing MoU: HRMS, routes, GPS', 'Work order via e-procurement / GeM'],
          accent: 'teal',
          draft: true,
        },
        {
          icon: 'shield',
          title: 'Compliance & security',
          bullets: ['MeitY-empanelled cloud, India hosting', 'CERT-In empanelled security audit', 'DPDP Act 2023 consent & data protection'],
          accent: 'sky',
          draft: true,
        },
        {
          icon: 'fingerprint',
          title: 'Identity, payments, ads',
          bullets: ['Licensed e-KYC partner or DigiLocker', 'RBI-authorised payment aggregator', 'Ad policy approved by department'],
          accent: 'rose',
          draft: true,
        },
      ],
      notes: 'Approvals run in parallel with the build wherever possible so they never sit on the critical path.',
    },
  ],
}

export default q10
