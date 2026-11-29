import type { Section } from '../types'
import { cr, lakh, money } from '../format'
import { cost } from '../model'

const oneTimeSlices = [
  { name: 'Engineering salaries', value: cost.oneTime[0].cr, accent: 'marigold' as const },
  { name: 'Cloud — build & pilot (MeitY)', value: cost.oneTime[1].cr, accent: 'teal' as const },
  { name: 'Optical QR validators', value: cost.oneTime[3].cr, accent: 'sky' as const },
  { name: 'Security audit & CERT-In', value: cost.oneTime[2].cr, accent: 'rose' as const },
  { name: 'SMS DLT, maps & APIs', value: cost.oneTime[4].cr + cost.oneTime[5].cr, accent: 'mute' as const },
  { name: 'Contingency (12%)', value: cost.contingencyCr, accent: 'faint' as const },
]

const runDetail: Record<string, string> = {
  'Servers & cloud (auto-scaling MeitY)': 'Auto-scaling compute, MeitY Indian data residency, Redis caching, DR replication',
  'Maintenance & feature team (12)': 'Continuous software releases, ETIM integration, depot bug fixes',
  'Upgrades & new features reserve': 'Intermodal Namma Metro/Chennai One integrations & NCMC card upgrades',
  'SMS OTP / push / maps telemetry': 'Carrier-grade SMS login, push alerts, geospatial mapping APIs',
  'Security — audits, WAF, 24/7 SOC': 'CERT-In re-audits, web application firewalls, encrypted token vaults',
  'Helpdesk & grievance SLA desk': 'Depot ticketing grievance desk and automated SLA tracking',
}

const q08: Section = {
  id: 'q08',
  num: '08',
  title: 'Development cost',
  question:
    'How much initial funding is required to develop the application? What will be the estimated cost of servers, maintenance, security, employee salaries and future upgrades?',
  slides: [
    {
      kind: 'chart',
      id: 'q08-initial',
      headline: `*${cr(cost.initialCr)}* to build, pilot and certify statewide launch`,
      intro: `A dedicated ${cost.teamHeads}-person engineering team over ${cost.buildMonths} months, including MeitY cloud, CERT-In audit, optical scanners and contingency.`,
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 },
      ],
      chart: { type: 'donut', unit: '₹ Cr', centerLabel: 'Initial build', slices: oneTimeSlices, draft: cost.draft },
      takeaways: [
        { value: lakh(cost.teamMonthlyCr), label: `team cost / month (${cost.teamHeads} engineers)`, draft: cost.draft },
        { value: cr(cost.runCr), label: 'annual run cost at statewide scale', accent: 'teal', draft: cost.draft },
        { value: cr(cost.extraStateRunCr), label: 'incremental run cost per new state', accent: 'marigold', draft: cost.draft },
      ],
      notes: 'Engineering composition and monthly salary estimates are standard Indian tech benchmarks; line-item costs remain flagged draft: true as per instructions.',
    },
    {
      kind: 'table',
      id: 'q08-run',
      headline: `Annual run cost: *${cr(cost.runCr)} a year* for statewide operations`,
      intro: 'Fully covers servers, maintenance, 24/7 security, SMS OTP gateways, and future intermodal upgrades.',
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 },
      ],
      columns: ['Cost Category', 'Operational Scope & Specifications', '₹ / year'],
      widths: [1.4, 2.1, 0.6],
      rows: [
        ...cost.run.map((r) => ({ cells: [r.name, runDetail[r.name] ?? '', money(r.cr)], draft: cost.draft })),
        { cells: ['Total Annual Run Cost', 'Shared core architecture lowers incremental cost for subsequent states', cr(cost.runCr)], highlight: true, draft: cost.draft },
      ],
      notes: 'Answers the client’s explicit requirement on servers, maintenance, security, employee salaries and future upgrades. All infrastructure is hosted in MeitY-empaneled data centers in India.',
    },
  ],
}

export default q08
