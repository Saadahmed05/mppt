/**
 * Financial & capacity model — the ONLY place numbers are calculated.
 *
 * Slides import derived values from here so every figure stays consistent across the deck
 * (e.g. the ad revenue on Q3, Q6 and Q7 can never disagree).
 *
 * To update from the source PDFs:
 *   1. Change the assumption `value`
 *   2. Set `draft: false` and add `source: { doc, page }`
 *   3. Log it in docs/extracted/assumptions.md
 * Derived figures automatically drop their DRAFT mark once all their inputs are sourced.
 *
 * ALL VALUES BELOW ARE PLACEHOLDER ESTIMATES until replaced from docs/source/.
 */
import type { Source } from './types'
import { toCr } from './format'

export type Assumption = { value: number; unit: string; label: string; draft: boolean; source?: Source }

const draft = (value: number, unit: string, label: string): Assumption => ({ value, unit, label, draft: true })
const sourced = (value: number, unit: string, label: string, source: Source): Assumption => ({
  value,
  unit,
  label,
  draft: false,
  source,
})

export const ASSUMPTIONS = {
  // ── Users & usage ──────────────────────────────────────────────
  registeredUsers: sourced(4_200_000, 'users', 'Registered users (launch state)', {
    doc: 'docs/brief/client-questions.md',
    note: 'Q7',
  }),
  freeTripsPerUserPerWeek: draft(4, 'trips', 'Free trips per user per week'),
  avgFareInr: draft(30, '₹', 'Average fare value of one free trip (reimbursed by government)'),
  dailyActiveShare: draft(0.3, 'ratio', 'Share of users who open the app on a given day'),
  sessionsPerActiveUser: draft(2, 'sessions', 'Sessions per active user per day'),

  // ── Advertising ────────────────────────────────────────────────
  adSlotsPerSession: draft(3, 'impressions', 'Ad impressions per session'),
  adFillRate: draft(0.6, 'ratio', 'Share of ad slots sold'),
  ecpmLowInr: draft(20, '₹', 'Effective CPM — conservative'),
  ecpmBaseInr: draft(35, '₹', 'Effective CPM — base'),
  ecpmHighInr: draft(55, '₹', 'Effective CPM — optimistic'),
  govAdShare: draft(0.25, 'ratio', 'Ad revenue share paid to the transport department'),

  // ── Government contracts (per state) ───────────────────────────
  fleetSize: draft(10_000, 'buses', 'Buses in the launch state'),
  devContractLowCr: draft(4, '₹ Cr', 'Development contract — conservative'),
  devContractBaseCr: draft(5, '₹ Cr', 'Development contract — base'),
  devContractHighCr: draft(6, '₹ Cr', 'Development contract — optimistic'),
  amcRate: draft(0.18, 'ratio', 'Annual maintenance (AMC) as share of development contract'),
  saasPerBusMonthInr: draft(200, '₹', 'Platform fee per bus per month'),
  perTicketFeeInr: draft(0.05, '₹', 'Alternative pricing: fee per verified zero-fare ticket'),

  // ── Government benefits ────────────────────────────────────────
  misuseReductionLow: draft(0.02, 'ratio', 'Reduction in misreported free trips — conservative'),
  misuseReductionBase: draft(0.04, 'ratio', 'Reduction in misreported free trips — base'),
  misuseReductionHigh: draft(0.06, 'ratio', 'Reduction in misreported free trips — optimistic'),
  fleetFuelCostCr: draft(1200, '₹ Cr', 'Annual fuel spend of the launch-state fleet'),
  fuelSavingRate: draft(0.025, 'ratio', 'Fuel saved through route & schedule optimisation'),
  paperCostPerTicketInr: draft(0.04, '₹', 'Printing cost of one paper ticket'),
  paidFareboxCr: draft(4000, '₹ Cr', 'Annual paid-ticket fare revenue'),
  paidRidershipUplift: draft(0.01, 'ratio', 'Paid-ridership growth from live tracking & better info'),

  // ── Development cost ───────────────────────────────────────────
  buildMonths: draft(8, 'months', 'Build + pilot duration'),
  contingencyRate: draft(0.12, 'ratio', 'Contingency on initial budget'),

  // ── Expansion ──────────────────────────────────────────────────
  fourStateUserMultiplier: draft(3.2, 'x', 'Users across four states vs launch state'),
  state1RolloutCr: draft(1.5, '₹ Cr', 'Statewide rollout cost after pilot (devices, helpdesk, outreach)'),
  state2OnboardCr: draft(2.5, '₹ Cr', 'Onboarding cost of the second state'),
  states34OnboardCr: draft(4.5, '₹ Cr', 'Onboarding cost of states three and four together'),
} satisfies Record<string, Assumption>

export type AssumptionKey = keyof typeof ASSUMPTIONS
const v = (k: AssumptionKey) => ASSUMPTIONS[k].value

/** true if any listed input is still a draft — use for `draft:` on derived figures. */
export const anyDraft = (...keys: AssumptionKey[]) => keys.some((k) => ASSUMPTIONS[k].draft)

// ── Usage ────────────────────────────────────────────────────────
const tripsPerDay = (v('registeredUsers') * v('freeTripsPerUserPerWeek')) / 7
const tripsPerYear = tripsPerDay * 365
export const usage = {
  users: v('registeredUsers'),
  dailyActiveUsers: v('registeredUsers') * v('dailyActiveShare'),
  tripsPerDay,
  tripsPerYear,
  /** Government reimbursement for free trips per year, ₹ Cr */
  reimbursementCr: toCr(tripsPerYear * v('avgFareInr')),
  draft: anyDraft('freeTripsPerUserPerWeek', 'avgFareInr'),
}

// ── Advertising ──────────────────────────────────────────────────
const impressionsPerYear =
  usage.dailyActiveUsers * v('sessionsPerActiveUser') * v('adSlotsPerSession') * 365
const paidImpressions = impressionsPerYear * v('adFillRate')
const adRevenueCr = (ecpm: number) => toCr((paidImpressions / 1000) * ecpm)
export const ads = {
  impressionsPerYear,
  paidImpressions,
  low: adRevenueCr(v('ecpmLowInr')),
  base: adRevenueCr(v('ecpmBaseInr')),
  high: adRevenueCr(v('ecpmHighInr')),
  ecpmBase: v('ecpmBaseInr'),
  fillRate: v('adFillRate'),
  sessions: v('sessionsPerActiveUser'),
  slots: v('adSlotsPerSession'),
  govShare: v('govAdShare'),
  fourStateMultiplier: v('fourStateUserMultiplier'),
  draft: anyDraft('dailyActiveShare', 'sessionsPerActiveUser', 'adSlotsPerSession', 'adFillRate', 'ecpmBaseInr'),
}

// ── Government contracts (launch state) ──────────────────────────
const amcCr = v('devContractBaseCr') * v('amcRate')
const saasCr = toCr(v('fleetSize') * v('saasPerBusMonthInr') * 12)
export const govContracts = {
  dev: { low: v('devContractLowCr'), base: v('devContractBaseCr'), high: v('devContractHighCr') },
  amc: { low: v('devContractLowCr') * v('amcRate'), base: amcCr, high: v('devContractHighCr') * v('amcRate') },
  saas: { low: saasCr * 0.75, base: saasCr, high: saasCr * 1.25 },
  perTicket: { low: toCr(tripsPerYear * v('perTicketFeeInr') * 0.7), base: toCr(tripsPerYear * v('perTicketFeeInr')), high: toCr(tripsPerYear * v('perTicketFeeInr') * 1.3) },
  /** Recurring revenue per state per year (AMC + per-bus SaaS) */
  recurringCr: amcCr + saasCr,
  draft: anyDraft('devContractBaseCr', 'amcRate', 'fleetSize', 'saasPerBusMonthInr'),
}

// ── Government benefits at 4.2M users ───────────────────────────
const misuse = {
  low: usage.reimbursementCr * v('misuseReductionLow'),
  base: usage.reimbursementCr * v('misuseReductionBase'),
  high: usage.reimbursementCr * v('misuseReductionHigh'),
}
const fuelCr = v('fleetFuelCostCr') * v('fuelSavingRate')
const paperCr = toCr(tripsPerYear * v('paperCostPerTicketInr'))
const adShareCr = ads.base * v('govAdShare')
const fareUpliftCr = v('paidFareboxCr') * v('paidRidershipUplift')
export const govBenefits = {
  misuse,
  fuelCr,
  paperCr,
  adShareCr,
  fareUpliftCr,
  savingsBaseCr: misuse.base + fuelCr + paperCr,
  revenueBaseCr: adShareCr + fareUpliftCr,
  totalBaseCr: misuse.base + fuelCr + paperCr + adShareCr + fareUpliftCr,
  draft: anyDraft('misuseReductionBase', 'fleetFuelCostCr', 'fuelSavingRate', 'paidFareboxCr'),
}

// ── Development cost ────────────────────────────────────────────
/** Build team. monthlyLakh = fully loaded cost per person per month (₹ lakh). */
export const team = [
  { role: 'Product & delivery manager', count: 1, monthlyLakh: 2.5 },
  { role: 'Solution architect', count: 1, monthlyLakh: 3.0 },
  { role: 'Backend engineers', count: 5, monthlyLakh: 1.6 },
  { role: 'Mobile engineers (Android / iOS)', count: 4, monthlyLakh: 1.5 },
  { role: 'Web / admin portal engineers', count: 2, monthlyLakh: 1.3 },
  { role: 'QA & test automation', count: 3, monthlyLakh: 1.0 },
  { role: 'DevOps / SRE', count: 2, monthlyLakh: 1.8 },
  { role: 'Security engineer', count: 1, monthlyLakh: 2.0 },
  { role: 'UI/UX designer', count: 1, monthlyLakh: 1.4 },
  { role: 'Data & GIS analyst', count: 1, monthlyLakh: 1.2 },
]
const teamMonthlyCr = team.reduce((s, r) => s + r.count * r.monthlyLakh, 0) / 100
const teamCr = teamMonthlyCr * v('buildMonths')
const oneTime = [
  { name: 'Build team salaries', cr: teamCr },
  { name: 'Cloud — build & pilot', cr: 0.35 },
  { name: 'Security audit & compliance', cr: 0.25 },
  { name: 'Pilot devices (QR validators)', cr: 0.3 },
  { name: 'SMS, maps & third-party APIs', cr: 0.15 },
  { name: 'Legal, app stores & misc.', cr: 0.1 },
]
const subtotal = oneTime.reduce((s, r) => s + r.cr, 0)
const contingencyCr = subtotal * v('contingencyRate')
/** Annual run cost per state at full scale, ₹ Cr */
const run = [
  { name: 'Servers & cloud (4.2M users)', cr: 1.2 },
  { name: 'Maintenance & feature team (12)', cr: 1.7 },
  { name: 'Upgrades & new features reserve', cr: 0.8 },
  { name: 'SMS / OTP / push / maps', cr: 0.5 },
  { name: 'Security — audits, WAF, SOC', cr: 0.45 },
  { name: 'Helpdesk & grievance desk', cr: 0.35 },
]
export const cost = {
  teamHeads: team.reduce((s, r) => s + r.count, 0),
  buildMonths: v('buildMonths'),
  teamMonthlyCr,
  oneTime,
  contingencyCr,
  initialCr: subtotal + contingencyCr,
  run,
  runCr: run.reduce((s, r) => s + r.cr, 0),
  /** Incremental run cost of each additional state on the shared core */
  extraStateRunCr: 2.5,
  draft: true,
}

// ── 5-year projection (₹ Cr) — launch state Y1, +1 state Y2, +2 states Y3 ─────────
export const projection = {
  years: ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
  series: {
    government: [5.0, 6.3, 11.6, 13.2, 13.9],
    ads: [1.2, ads.base, 9.4, 13.1, 16.8],
    transactions: [0.4, 1.5, 3.0, 4.5, 6.0],
    other: [0, 0.5, 1.2, 2.2, 3.0],
  },
  draft: true,
}
export const projectionTotals = projection.years.map(
  (_, i) =>
    projection.series.government[i] + projection.series.ads[i] + projection.series.transactions[i] + projection.series.other[i],
)

// ── Funding over 24 months (₹ Cr) ──────────────────────────────
export const funding = {
  buildAndPilotCr: cost.initialCr,
  state1RolloutCr: v('state1RolloutCr'),
  state2Cr: v('state2OnboardCr'),
  states34Cr: v('states34OnboardCr'),
  totalCr: cost.initialCr + v('state1RolloutCr') + v('state2OnboardCr') + v('states34OnboardCr'),
  draft: true,
}

// ── Capacity targets ───────────────────────────────────────────
export const scale = {
  designUsers: 20_000_000,
  peakConcurrent: 500_000,
  designBuses: 40_000,
  gpsIntervalSec: 10,
  gpsEventsPerSec: 40_000 / 10,
  uptime: '99.9%',
  p95Ms: 300,
  draft: true,
}
