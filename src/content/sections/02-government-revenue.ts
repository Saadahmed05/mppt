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
      headline: 'The department pays for *auditability, data and operational savings*',
      intro: 'Four procurement mechanisms to fund the platform — anchored on verifiable subsidy audits and operational gains.',
      sources: [{ doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 }],
      columns: 4,
      cards: [
        {
          icon: 'landmark',
          tag: 'One-time',
          title: 'Development contract',
          body: 'Milestone-based build of apps, dashboards and integrations, awarded via state e-procurement or GeM tender.',
          value: crRange(g.dev.low, g.dev.high, 0),
          valueLabel: 'per state (estimate)',
          draft: g.draft,
        },
        {
          icon: 'wrench',
          tag: 'Yearly',
          title: 'Annual maintenance (AMC)',
          body: `Standard ${Math.round(ASSUMPTIONS.amcRate.value * 100)}% annual software support, security patching, and SLA-backed cloud hosting.`,
          value: crRange(g.amc.low, g.amc.high),
          valueLabel: 'per state, per year (estimate)',
          accent: 'teal',
          draft: g.draft,
        },
        {
          icon: 'bus',
          tag: 'Yearly',
          title: 'Per-bus SaaS fee',
          body: `₹${ASSUMPTIONS.saasPerBusMonthInr.value}/bus/month for live GPS telemetry, ETIM integration, and MIS dashboards across ${inr(ASSUMPTIONS.fleetSize.value)} active buses.`,
          value: crRange(g.saas.low, g.saas.high),
          valueLabel: 'per state, per year (estimate)',
          accent: 'sky',
          draft: g.draft,
        },
        {
          icon: 'handCoins',
          tag: 'Audit fee',
          title: 'Per-verified-ticket fee',
          body: 'Alternative performance model: ₹0.05 per cryptographically audited zero-fare boarding, funded directly out of subsidy leakage savings.',
          value: crRange(g.perTicket.low, g.perTicket.high),
          valueLabel: 'per state, per year (estimate)',
          accent: 'rose',
          draft: true,
        },
      ],
      notes:
        'State transport undertakings have large outstanding subsidy dues (e.g. Karnataka RTCs had ₹5,651 Cr pending dues in July 2026). Digital verification turns dispute-prone survey estimates into auditable claims.',
    },
    {
      kind: 'chart',
      id: 'q02-base-case',
      headline: `Base case: *${cr(g.dev.base, 0)} build, ${cr(g.recurringCr)} annual recurring* per state`,
      intro: 'A conservative contract model where upfront development is recovered rapidly through leak prevention.',
      sources: [{ doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 }],
      chart: {
        type: 'range',
        unit: '₹ Cr',
        draft: g.draft,
        rows: [
          { label: 'Development contract (one-time)', ...g.dev },
          { label: 'Annual maintenance (AMC at 18%)', ...g.amc },
          { label: 'Per-bus platform fee / year (~10k fleet)', ...g.saas },
          { label: 'Alternative: fee per verified free ticket', ...g.perTicket, note: '₹0.05 per ticket instead of the per-bus fee' },
        ],
      },
      takeaways: [
        { value: cr(g.dev.base, 0), label: 'Build contract, one-time (est.)', draft: g.draft },
        { value: cr(g.recurringCr), label: 'Recurring revenue per state / year', accent: 'teal', draft: g.draft },
        { value: cr(g.recurringCr * 4), label: 'Recurring at four states / year', accent: 'marigold', draft: g.draft },
      ],
      notes: 'Commercial pricing figures are transparent placeholders (draft: true) until negotiated with the respective state transport undertakings.',
    },
  ],
}

export default q02
