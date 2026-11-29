import type { Section } from '../types'
import { cr, crRange, money, pct } from '../format'
import { ads, govContracts as g, projection as p, projectionTotals as totals } from '../model'

const fiveYear = totals.reduce((a, b) => a + b, 0)

const q06: Section = {
  id: 'q06',
  num: '06',
  title: 'Revenue model',
  question:
    'What are the different sources of revenue for the application? How much can we potentially earn through government contracts, advertisements and other services?',
  slides: [
    {
      kind: 'cards',
      id: 'q06-streams',
      headline: 'Six revenue streams, *three paying customers*',
      intro: 'Government, advertisers and riders / partners — no single point of dependency.',
      columns: 3,
      cards: [
        { icon: 'landmark', tag: 'Government', title: 'Development contracts', value: crRange(g.dev.low, g.dev.high, 0), valueLabel: 'per state, one-time', draft: g.draft },
        { icon: 'wrench', tag: 'Government', title: 'AMC + per-bus fees', value: cr(g.recurringCr), valueLabel: 'per state, per year', accent: 'teal', draft: g.draft },
        { icon: 'megaphone', tag: 'Advertisers', title: 'Advertising', value: cr(ads.base), valueLabel: 'per year, launch state', accent: 'sky', draft: ads.draft },
        { icon: 'ticket', tag: 'Riders', title: 'Convenience fees', body: '₹1–2 on paid online tickets & passes', value: money(p.series.transactions[1]), valueLabel: 'Year 2', accent: 'rose', draft: true },
        { icon: 'handshake', tag: 'Partners', title: 'Partnerships', body: 'Trip insurance, fintech & telecom bundles', value: money(p.series.other[1]), valueLabel: 'Year 2', draft: true },
        { icon: 'database', tag: 'Government', title: 'Planning analytics', body: 'Anonymised mobility insights for other departments', value: 'Add-on', valueLabel: 'bundled or licensed', accent: 'teal', draft: true },
      ],
      notes: 'Government contracts give certainty; ads and transactions give upside that grows with users.',
    },
    {
      kind: 'chart',
      id: 'q06-projection',
      headline: `From ${cr(totals[0])} to *${cr(totals[4])} a year* in five years`,
      chart: {
        type: 'stacked-bar',
        unit: '₹ Cr per year',
        draft: p.draft,
        categories: p.years,
        series: [
          { name: 'Government contracts', accent: 'marigold', values: p.series.government },
          { name: 'Advertising', accent: 'teal', values: p.series.ads },
          { name: 'Transactions', accent: 'sky', values: p.series.transactions },
          { name: 'Partnerships & other', accent: 'rose', values: p.series.other },
        ],
      },
      takeaways: [
        { value: cr(fiveYear, 0), label: 'cumulative 5-year revenue', accent: 'marigold', draft: p.draft },
        { value: cr(totals[4]), label: 'Year-5 annual revenue', draft: p.draft },
        { value: pct(p.series.ads[4] / totals[4], 0), label: 'of Year 5 from ads', sub: 'Dependence on government falls each year', accent: 'teal', draft: p.draft },
      ],
      footnote: 'Year 1: launch state. Year 2: + second state. Year 3 onwards: all four states.',
      notes: 'Projection values live in src/content/model.ts → projection. Replace with the source financials.',
    },
  ],
}

export default q06
