import type { Section } from '../types'
import { cr, lakh, money } from '../format'
import { cost } from '../model'

const oneTimeSlices = [
  { name: 'Build team salaries', value: cost.oneTime[0].cr, accent: 'marigold' as const },
  { name: 'Cloud — build & pilot', value: cost.oneTime[1].cr, accent: 'teal' as const },
  { name: 'Pilot devices', value: cost.oneTime[3].cr, accent: 'sky' as const },
  { name: 'Security & compliance', value: cost.oneTime[2].cr, accent: 'rose' as const },
  { name: 'APIs, legal & misc.', value: cost.oneTime[4].cr + cost.oneTime[5].cr, accent: 'mute' as const },
  { name: 'Contingency (12%)', value: cost.contingencyCr, accent: 'faint' as const },
]

const runDetail: Record<string, string> = {
  'Servers & cloud (4.2M users)': 'Autoscaling compute, databases, CDN, backups, DR in India',
  'Maintenance & feature team (12)': 'Bug fixes, OS updates, integrations, new features',
  'Upgrades & new features reserve': 'Major releases, tech refresh, state-specific features',
  'SMS / OTP / push / maps': 'OTP SMS, push notifications, maps & geocoding APIs',
  'Security — audits, WAF, SOC': 'CERT-In audits, web firewall, 24×7 monitoring, pen tests',
  'Helpdesk & grievance desk': 'Rider grievance desk and depot support',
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
      headline: `*${cr(cost.initialCr)}* to build, pilot and launch`,
      intro: `A ${cost.teamHeads}-person team for ${cost.buildMonths} months, plus cloud, security, pilot devices and contingency.`,
      chart: { type: 'donut', unit: '₹ Cr', centerLabel: 'Initial funding', slices: oneTimeSlices, draft: cost.draft },
      takeaways: [
        { value: lakh(cost.teamMonthlyCr), label: `team cost / month (${cost.teamHeads} people)`, draft: cost.draft },
        { value: cr(cost.runCr), label: 'running cost / year at full scale', accent: 'teal', draft: cost.draft },
        { value: cr(cost.extraStateRunCr), label: 'extra running cost per new state', accent: 'marigold', draft: cost.draft },
      ],
      notes: 'Salaries are fully loaded monthly costs at Indian market rates; the team breakdown is in model.ts → team.',
    },
    {
      kind: 'table',
      id: 'q08-run',
      headline: `Running cost: *${cr(cost.runCr)} a year* per state`,
      columns: ['Category', 'What it covers', '₹ / year'],
      widths: [1.3, 2.2, 0.6],
      rows: [
        ...cost.run.map((r) => ({ cells: [r.name, runDetail[r.name] ?? '', money(r.cr)], draft: cost.draft })),
        { cells: ['Total per state', 'Falls for each additional state on the shared core', cr(cost.runCr)], highlight: true, draft: cost.draft },
      ],
      notes: 'Servers, maintenance, security, salaries and upgrades — the five cost lines the department asked about — are all on this slide.',
    },
  ],
}

export default q08
