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
      headline: 'Phased rollout: *Kurnool pilot validated → four states in 24 months*',
      months: 24,
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 },
        { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 5 },
        { doc: 'docs/source/TN-TransitOS-Value-Case.pdf', page: 5 },
      ],
      phases: [
        { name: 'Approvals & Tariff MoU', start: 0, end: 2, detail: 'APSRTC pass tariff sign-off, MeitY host approval, DLT SMS', accent: 'sky', draft: true },
        { name: 'Build Production MVP', start: 2, end: 8, detail: 'PWA app, AIS-140 GPS ingest, optical QR scanner, admin MIS', cost: cr(f.buildAndPilotCr), accent: 'marigold', draft: true },
        { name: 'Kurnool Pilot Certify', start: 7, end: 10, detail: '16 city routes, 134 stops, depot reconciliation sign-off', cost: 'incl.', accent: 'marigold', draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 } },
        { name: 'APSRTC Statewide', start: 10, end: 14, detail: '9,978 buses, 24 lakh Shree Shakti daily riders, depot helpdesks', cost: cr(f.state1RolloutCr), accent: 'teal', draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 1 } },
        { name: 'Karnataka (4 RTCs)', start: 14, end: 19, detail: 'Kannada localization, 26,054 buses, Shakti smart card & NCMC', cost: cr(f.state2Cr), accent: 'teal', draft: false, source: { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 1 } },
        { name: 'Tamil Nadu & Telangana', start: 19, end: 24, detail: 'Tamil localization, 21,527 buses, Chennai One & MTC integration', cost: cr(f.states34Cr), accent: 'rose', draft: false, source: { doc: 'docs/source/TN-TransitOS-Value-Case.pdf', page: 1 } },
      ],
      milestones: [
        { at: 8, label: 'Production core ready' },
        { at: 10, label: 'Kurnool pilot certified' },
        { at: 14, label: 'APSRTC statewide live' },
        { at: 24, label: 'Four states live (57k+ buses)' },
      ],
      notes: `Total estimated 24-month roadmap expenditure is ${cr(f.totalCr)}. Because the core platform is shared, onboarding Karnataka and Tamil Nadu requires primarily configuration and language localization rather than rebuilding.`,
    },
    {
      kind: 'cards',
      id: 'q10-approvals',
      headline: 'Four statutory approval workstreams *for statewide launch*',
      intro: 'Formal administrative, technical, security and telecom authorizations to deploy in state transport operations.',
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 4 },
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 },
      ],
      columns: 4,
      cards: [
        {
          icon: 'rupee',
          title: 'Budget & procurement',
          body: `${cr(f.buildAndPilotCr)} build and pilot allocation. Subsequent state rollouts funded from recurring operational savings and ad yields.`,
          value: cr(f.totalCr),
          valueLabel: '24-month program estimate',
          draft: f.draft,
        },
        {
          icon: 'landmark',
          title: 'Transport Department',
          bullets: [
            'APSRTC board tariff & pass pricing approval',
            'Depot IT & AIS-140 GPS feed access MoU',
            'Conductor optical scanner deployment order',
          ],
          accent: 'teal',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 4 },
        },
        {
          icon: 'cloud',
          title: 'Sovereign hosting & MeitY',
          bullets: [
            'MeitY-empaneled Indian cloud infrastructure',
            'CERT-In accredited cybersecurity vulnerability audit',
            'Disaster recovery in secondary Indian data center',
          ],
          accent: 'sky',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 },
        },
        {
          icon: 'shield',
          title: 'Telecom & compliance',
          bullets: [
            'DLT registration for transactional SMS OTPs',
            'RBI-compliant payment aggregator integration',
            'Department-approved non-intrusive ad policy',
          ],
          accent: 'rose',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 },
        },
      ],
      notes: 'Approval workflows are executed in parallel with technical deployment sprints so statutory clearances never stall the implementation critical path.',
    },
  ],
}

export default q10
