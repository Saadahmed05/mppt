import type { Section } from '../types'
import { cr, crRange, pct } from '../format'
import { govContracts as g, projection as p, projectionTotals as totals } from '../model'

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
      headline: 'Multi-stream model: *high-margin advertising + recurring SaaS*',
      intro: 'A diversified revenue architecture serving government undertakings, regional advertisers, and daily commuters.',
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 2 },
        { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 2 },
        { doc: 'docs/source/TN-TransitOS-Value-Case.pdf', page: 2 },
      ],
      columns: 3,
      cards: [
        {
          icon: 'megaphone',
          tag: 'High Yield',
          title: 'Dynamic QR advertising',
          body: 'Guaranteed 2 impressions per trip on ticket/pass QR screens at ₹40–₹150 CPM rate cards.',
          value: '₹31.9 Cr',
          valueLabel: 'across 3 states at 15% adoption',
          accent: 'marigold',
          draft: false,
          source: { doc: 'docs/source/TN-TransitOS-Value-Case.pdf', page: 2 },
        },
        {
          icon: 'handshake',
          tag: 'Sponsorships',
          title: 'Direct brand corridors',
          body: 'Premium corporate & institutional deals: tech park routes, campus corridors, and festival campaigns.',
          value: 'High Margin',
          valueLabel: 'incremental above network CPM',
          accent: 'teal',
          draft: false,
          source: { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 2 },
        },
        {
          icon: 'landmark',
          tag: 'Government',
          title: 'Platform implementation',
          body: 'Milestone-based deployment contracts, depot IT integration, and hardware scanner rollouts.',
          value: crRange(g.dev.low, g.dev.high, 0),
          valueLabel: 'per state (estimate)',
          draft: g.draft,
        },
        {
          icon: 'wrench',
          tag: 'Recurring',
          title: 'Annual maintenance & SaaS',
          body: '18% AMC plus ₹200/bus/month cloud telemetry fees, funded from cash handling & fuel savings.',
          value: cr(g.recurringCr),
          valueLabel: 'per state, per year (estimate)',
          accent: 'sky',
          draft: g.draft,
        },
        {
          icon: 'ticket',
          tag: 'Commuter',
          title: 'Digital pass subscriptions',
          body: 'Upfront monthly and zone passes generate working capital liquidity and lock in rider loyalty.',
          value: 'Working Capital',
          valueLabel: 'paid day 1 of billing cycle',
          accent: 'rose',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 4 },
        },
        {
          icon: 'database',
          tag: 'Governance',
          title: 'Mobility intelligence feeds',
          body: 'Aggregated origin-destination surge telemetry and corridor speed data for municipal transit planners.',
          value: 'Turnkey Feeds',
          valueLabel: 'depot & state HQ dashboards',
          accent: 'teal',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 5 },
        },
      ],
      notes: 'Advertising delivers significant recurring high-margin cash flow once adoption passes 15%, while government SaaS contracts provide steady baseline revenues.',
    },
    {
      kind: 'chart',
      id: 'q06-projection',
      headline: `Five-year projection: *scaling to ${cr(totals[4])} a year* across four states`,
      intro: 'Reflects phased multi-state rollout: AP in Year 1, Karnataka onboarding in Year 2, and Tamil Nadu + Telangana expansion in Years 3–5.',
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 2 },
        { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 2 },
        { doc: 'docs/source/TN-TransitOS-Value-Case.pdf', page: 2 },
      ],
      chart: {
        type: 'stacked-bar',
        unit: '₹ Cr per year',
        draft: p.draft,
        categories: p.years,
        series: [
          { name: 'Government contracts & SaaS', accent: 'marigold', values: p.series.government },
          { name: 'Digital QR advertising', accent: 'teal', values: p.series.ads },
          { name: 'Direct sponsorships & transactions', accent: 'sky', values: p.series.transactions },
          { name: 'Pass convenience & analytics', accent: 'rose', values: p.series.other },
        ],
      },
      takeaways: [
        { value: cr(fiveYear, 0), label: 'cumulative 5-year revenue', accent: 'marigold', draft: p.draft },
        { value: cr(totals[4]), label: 'Year-5 annual revenue', draft: p.draft },
        { value: pct(p.series.ads[4] / totals[4], 0), label: 'of Year 5 from ads', sub: 'Growing independent of public budgets', accent: 'teal', draft: p.draft },
      ],
      footnote: 'Ad revenue ramps from ₹1.13 Cr (AP early adoption) to ₹28.5 Cr as Karnataka and Tamil Nadu mature.',
      notes: 'Advertising assumptions are anchored directly to the p.2 rate cards in the AP, KA, and TN source briefs. Multi-year corporate projections remain model estimates (draft: true).',
    },
  ],
}

export default q06
