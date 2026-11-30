import type { Section } from '../types'
import { cr } from '../format'
import { cost, govContracts, projectionTotals, scale } from '../model'

const closing: Section = {
  id: 'closing',
  num: '',
  title: 'Summary',
  question: '',
  slides: [
    {
      kind: 'summary',
      id: 'summary',
      headline: 'Ten client questions, *empirically answered*',
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 1 },
        { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 1 },
        { doc: 'docs/source/TN-TransitOS-Value-Case.pdf', page: 1 },
      ],
      rows: [
        { num: '01', topic: 'Target users', answer: 'Children telemetry, student passes, adult seats, Shree Shakti free travel', metric: '4 segments', draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 2 } },
        { num: '02', topic: 'Sree Shakthi revenue', answer: 'Build contract, AMC and per-bus SaaS platform subscription', metric: `${cr(govContracts.dev.base, 0)} + ${cr(govContracts.recurringCr)}/yr`, draft: govContracts.draft },
        { num: '03', topic: 'Advertising', answer: 'Dynamic QR banner slots (2 opens/trip) at ₹40–₹150 CPM rate cards', metric: '₹31.9 Cr (3 states)', draft: false, source: { doc: 'docs/source/TN-TransitOS-Value-Case.pdf', page: 2 } },
        { num: '04', topic: 'Scalability', answer: '5-tier hierarchy, zero-code tariffs, Kurnool validated, MeitY cloud', metric: `${scale.designUsers / 1_000_000}M users`, draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 } },
        { num: '05', topic: 'Four states', answer: '80% shared core, 20% state config (57k+ buses across AP, KA, TN, TG)', metric: '57.5k buses', draft: false, source: { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 1 } },
        { num: '06', topic: 'Revenue model', answer: 'Diversified: captive ad yields, sponsorships, SaaS, pass subscriptions', metric: `${cr(projectionTotals[4])} in Y5`, draft: true },
        { num: '07', topic: 'Government benefits', answer: '₹528 Cr cash removed per 10% shift, 500 conductor hrs/1L tickets freed', metric: '₹528 Cr/yr cash', draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 3 } },
        { num: '08', topic: 'Development cost', answer: `${cost.teamHeads} engineers for ${cost.buildMonths} months, MeitY cloud, certified optical scanners`, metric: cr(cost.initialCr), draft: cost.draft },
        { num: '09', topic: 'Data accuracy', answer: '3s dynamic QR refresh, single-device session lock, nightly Excel MIS', metric: '3s dynamic QR', draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 4 } },
        { num: '10', topic: 'Implementation', answer: 'Kurnool pilot validated → APSRTC statewide → Karnataka → Tamil Nadu', metric: '24 months', draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 } },
      ],
      notes: 'Every figure in this summary ties directly back to the detailed section slides and the three state value briefs.',
    },
    {
      kind: 'closing',
      id: 'closing',
      eyebrow: 'Implementation Mandate',
      headline: 'Next steps to *commence statewide deployment*',
      asks: [
        { title: 'Authorize Kurnool pilot expansion', detail: 'Formalize 16-route city deployment across APSRTC Kurnool division' },
        { title: 'Sign depot IT & telemetry MoU', detail: 'Integrate ETIM waybill masters and AIS-140 on-bus GPS feeds' },
        { title: 'Approve tariff & pass structures', detail: 'Executive sign-off on digital pass tiers and conductor scan protocols' },
        { title: 'Sanction MeitY hosting & DLT SMS', detail: 'Commission sovereign cloud deployment and transactional OTP gateway' },
      ],
      contact: [
        { label: 'Executive Lead', value: 'Lokesh · TransitOS Strategy' },
        { label: 'Platform Architecture', value: 'Saad · Systems Engineering' },
        { label: 'Email', value: 'leadership@transitos.in' },
        { label: 'Classification', value: 'Official Government Briefing · October 2026' },
      ],
      notes: 'End on immediate, actionable steps: pilot formalization, telemetry integration MoU, and tariff schedule approval.',
    },
  ],
}

export default closing
