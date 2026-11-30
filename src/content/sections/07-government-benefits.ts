import type { Section } from '../types'
import { cr, pct } from '../format'
import { ASSUMPTIONS, govBenefits as b } from '../model'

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
      headline: `Every 10% cashless shift removes *₹528 Cr physical cash* from bags`,
      intro: 'Digital verification replaces cash handling risks, eliminates counterfeit tokens, and automates subsidy accounting.',
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 3 },
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 4 },
      ],
      metrics: [
        {
          value: '₹1.45 Cr',
          label: 'daily cash removed from conductor bags (AP)',
          sub: 'Per 10% shift to digital app (₹528 Cr annually)',
          accent: 'teal',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 3 },
        },
        {
          value: '₹5,278 Cr',
          label: 'annual APSRTC farebox collection',
          sub: '₹14.46 Cr collected daily across ~10,000 buses',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 1 },
        },
        {
          value: cr(b.misuse.base, 0),
          label: 'saved annually by ending subsidy leakage',
          sub: `${pct(ASSUMPTIONS.misuseReductionBase.value, 0)} leakage prevented via 3s dynamic QR`,
          accent: 'marigold',
          draft: b.draft,
        },
        {
          value: '500 h',
          label: 'conductor hours freed daily across state',
          sub: 'Per 1L digital tickets (sub-2s scan vs 20s cash)',
          accent: 'rose',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 4 },
        },
      ],
      notes:
        'In Andhra Pradesh, moving just 10% of fares into the app removes ₹1.45 crore daily (₹528 crore yearly) from conductor pouches. In Karnataka the figure is ₹599 Cr/year, and in Tamil Nadu ₹765 Cr/year.',
    },
    {
      kind: 'chart',
      id: 'q07-breakdown',
      headline: 'Quantifiable returns: *cashless safety, fuel efficiency & audit integrity*',
      intro: 'Derived from operational baselines: stop-level crowding data optimizes empty runs while tamper-proof counts secure subsidy claims.',
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 3 },
        { doc: 'docs/source/TN-TransitOS-Value-Case.pdf', page: 4 },
      ],
      chart: {
        type: 'bars',
        unit: '₹ Cr / year',
        draft: b.draft,
        rows: [
          { label: 'Pilferage & misuse prevention', value: b.misuse.base, accent: 'marigold' },
          { label: 'Dead kilometer & route fuel saving', value: b.fuelCr, accent: 'sky' },
          { label: 'Paper ticket & roll elimination', value: b.paperCr, accent: 'rose' },
          { label: 'Paid farebox ridership uplift', value: b.fareUpliftCr, accent: 'teal', note: 'live arrival confidence brings riders' },
          { label: 'State share of digital ad revenue', value: b.adShareCr, accent: 'teal' },
        ],
      },
      takeaways: [
        { value: '₹528 Cr', label: 'cash removed per 10% shift (AP)', sub: '₹599 Cr in KA, ₹765 Cr in TN', accent: 'marigold', draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 3 } },
        { value: cr(b.savingsBaseCr, 0), label: 'annual platform operational savings', accent: 'teal', draft: b.draft },
        { value: 'Zero-variance', label: 'fare settlement integrity', sub: 'Server-calculated fares eliminate loose-change friction', draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 3 } },
      ],
      notes: 'Tamil Nadu corporations lose close to ₹19 crore a day, spending ₹78.81/km against earnings of ₹25.97/km. Cutting underutilized runs and eliminating cash pilferage directly addresses this structural deficit.',
    },
  ],
}

export default q07
