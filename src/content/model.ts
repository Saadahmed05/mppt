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
  registeredUsers: sourced(4_200_000, 'users', 'Registered users (launch state baseline)', {
    doc: 'docs/brief/client-questions.md',
    note: 'Q7 baseline requirement',
  }),
  freeTripsPerUserPerWeek: draft(4, 'trips', 'Free trips per user per week'),
  avgFareInr: draft(30, '₹', 'Average fare value of one free trip (reimbursed by government)'),
  dailyActiveShare: draft(0.3, 'ratio', 'Share of users who open the app on a given day'),
  sessionsPerActiveUser: sourced(2, 'sessions', 'Sessions per active user per journey (activation + inspection)', {
    doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf',
    page: 2,
    note: 'Commuters open ticket screen min 2 times per journey',
  }),

  // ── Advertising ────────────────────────────────────────────────
  adSlotsPerSession: sourced(1, 'impressions', 'Ad impressions per ticket session (banner under dynamic QR)', {
    doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf',
    page: 2,
    note: 'Placement directly beneath digital ticket & pass QR',
  }),
  adFillRate: sourced(1.0, 'ratio', 'Share of ticket ad views delivered (captive inventory)', {
    doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf',
    page: 2,
    note: 'Guarantees near-100% viewability among verified transit users',
  }),
  ecpmLowInr: sourced(40, '₹', 'Effective CPM — conservative banner rate', {
    doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf',
    page: 2,
    note: 'smartads.in regional Indian mobile app rate card lower bound',
  }),
  ecpmBaseInr: sourced(80, '₹', 'Effective CPM — base captive transit rate', {
    doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf',
    page: 2,
    note: 'smartads.in regional Indian mobile app rate card base',
  }),
  ecpmHighInr: sourced(150, '₹', 'Effective CPM — premium geo-targeted transit rate', {
    doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf',
    page: 2,
    note: 'smartads.in regional Indian mobile app rate card upper bound',
  }),
  govAdShare: draft(0.25, 'ratio', 'Ad revenue share paid to the transport department'),

  // ── Government contracts (per state) ───────────────────────────
  fleetSize: sourced(9_978, 'buses', 'Active buses in the launch state (APSRTC)', {
    doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf',
    page: 1,
    note: 'Active fleet on anniversary of Shree Shakti scheme',
  }),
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
  paidFareboxCr: sourced(5278, '₹ Cr', 'Annual passenger fare collection in launch state (APSRTC)', {
    doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf',
    page: 1,
    note: '₹14.46 Cr daily fare collection × 365 days',
  }),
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
// Based on 4.2M registered users at 30% DAU (1.26M DAU), 2 sessions/day, 1 ad slot, 100% fill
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
  ecpmLow: v('ecpmLowInr'),
  ecpmBase: v('ecpmBaseInr'),
  ecpmHigh: v('ecpmHighInr'),
  fillRate: v('adFillRate'),
  sessions: v('sessionsPerActiveUser'),
  slots: v('adSlotsPerSession'),
  govShare: v('govAdShare'),
  fourStateMultiplier: v('fourStateUserMultiplier'),
  draft: anyDraft('dailyActiveShare'),
}

// Sourced State-specific Ad Revenue Tiers (from documents p.2)
export const stateAdYields = {
  ap: {
    state: 'Andhra Pradesh',
    dailyTrips: 3_870_000,
    tiers: [
      { adoption: '5% Early', tripsPerDay: 190_000, viewsPerYearCr: 14.1, lowCr: 0.57, baseCr: 1.13, highCr: 2.12 },
      { adoption: '15% Steady', tripsPerDay: 580_000, viewsPerYearCr: 42.4, lowCr: 1.70, baseCr: 3.39, highCr: 6.36 },
      { adoption: '30% Mature', tripsPerDay: 1_160_000, viewsPerYearCr: 84.8, lowCr: 3.39, baseCr: 6.78, highCr: 12.71 },
    ],
    zeroFareShare: 0.62,
    source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 2 },
  },
  ka: {
    state: 'Karnataka',
    dailyTrips: 12_000_000,
    tiers: [
      { adoption: '5% Early', tripsPerDay: 600_000, viewsPerYearCr: 43.8, lowCr: 1.75, baseCr: 3.50, highCr: 6.57 },
      { adoption: '15% Steady', tripsPerDay: 1_800_000, viewsPerYearCr: 131.4, lowCr: 5.26, baseCr: 10.51, highCr: 19.71 },
      { adoption: '30% Mature', tripsPerDay: 3_600_000, viewsPerYearCr: 262.8, lowCr: 10.51, baseCr: 21.02, highCr: 39.42 },
    ],
    zeroFareShare: 0.63,
    source: { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 2 },
  },
  tn: {
    state: 'Tamil Nadu',
    dailyTrips: 20_500_000,
    tiers: [
      { adoption: '5% Early', tripsPerDay: 1_030_000, viewsPerYearCr: 74.8, lowCr: 2.99, baseCr: 5.99, highCr: 11.22 },
      { adoption: '15% Steady', tripsPerDay: 3_080_000, viewsPerYearCr: 224.5, lowCr: 8.98, baseCr: 17.96, highCr: 33.67 },
      { adoption: '30% Mature', tripsPerDay: 6_150_000, viewsPerYearCr: 448.9, lowCr: 17.96, baseCr: 35.92, highCr: 67.34 },
    ],
    zeroFareShare: 0.35,
    source: { doc: 'docs/source/TN-TransitOS-Value-Case.pdf', page: 2 },
  },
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
  draft: anyDraft('devContractBaseCr', 'amcRate', 'saasPerBusMonthInr'),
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
  draft: anyDraft('misuseReductionBase', 'fleetFuelCostCr', 'fuelSavingRate'),
}

// ── State Baselines & Cashless Impact ───────────────────────────
export const stateBaselines = {
  ap: {
    state: 'Andhra Pradesh',
    corporation: 'APSRTC',
    fleet: 9_978,
    dailyTrips: 3_870_000,
    dailyFareboxCr: 14.46,
    annualFareboxCr: 5_278,
    freeScheme: 'Shree Shakti',
    womenRidership: 2_400_000,
    womenShare: 0.62,
    occupancy: 0.93,
    cashShiftPer10PctDailyCr: 1.45,
    cashShiftPer10PctYearlyCr: 528,
    conductorHoursSavedPer100kScans: 500,
    source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 1 },
  },
  ka: {
    state: 'Karnataka',
    corporation: 'KSRTC, BMTC, NWKRTC, KKRTC',
    fleet: 26_054,
    dailyTrips: 12_000_000,
    dailyFareboxCr: 34.5,
    annualFareboxCr: 12_592,
    freeScheme: 'Shakti',
    womenRidership: 7_570_000,
    womenShare: 0.63,
    cashShiftPer10PctDailyCr: 1.64,
    cashShiftPer10PctYearlyCr: 599,
    conductorHoursSavedPer100kScans: 500,
    pendingSubsidyDuesCr: 5_651,
    source: { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 1 },
  },
  tn: {
    state: 'Tamil Nadu',
    corporation: 'MTC, SETC, 6 TNSTC regions (8 corps, 317 depots)',
    fleet: 21_527,
    dailyTrips: 20_500_000,
    dailyFareboxCr: 20.9,
    annualFareboxCr: 7_646,
    freeScheme: 'Vettri Payanam',
    womenRidership: 7_170_000,
    womenShare: 0.35,
    dailyLossCr: 19.0,
    costPerKmInr: 78.81,
    earningPerKmInr: 25.97,
    cashShiftPer10PctDailyCr: 2.10,
    cashShiftPer10PctYearlyCr: 765,
    conductorHoursSavedPer100kScans: 500,
    source: { doc: 'docs/source/TN-TransitOS-Value-Case.pdf', page: 1 },
  },
  tg: {
    state: 'Telangana',
    corporation: 'TGSRTC',
    freeScheme: 'Mahalakshmi',
    dailyUpiCollectionCr: 2.5,
    source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 3 },
  },
}

// ── Development cost ────────────────────────────────────────────
/** Build team. monthlyLakh = fully loaded cost per person per month (₹ lakh). */
export const team = [
  { role: 'Product & delivery manager', count: 1, monthlyLakh: 2.5 },
  { role: 'Solution architect', count: 1, monthlyLakh: 3.0 },
  { role: 'Backend engineers', count: 5, monthlyLakh: 1.6 },
  { role: 'Mobile engineers (Android / iOS / PWA)', count: 4, monthlyLakh: 1.5 },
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
  { name: 'Cloud — build & pilot (MeitY)', cr: 0.35 },
  { name: 'Security audit & compliance (CERT-In)', cr: 0.25 },
  { name: 'Pilot devices & optical QR scanners', cr: 0.3 },
  { name: 'SMS DLT, maps & third-party APIs', cr: 0.15 },
  { name: 'Legal, app stores & misc.', cr: 0.1 },
]
const subtotal = oneTime.reduce((s, r) => s + r.cr, 0)
const contingencyCr = subtotal * v('contingencyRate')
/** Annual run cost per state at full scale, ₹ Cr */
const run = [
  { name: 'Servers & cloud (auto-scaling MeitY)', cr: 1.2 },
  { name: 'Maintenance & feature team (12)', cr: 1.7 },
  { name: 'Upgrades & new features reserve', cr: 0.8 },
  { name: 'SMS OTP / push / maps telemetry', cr: 0.5 },
  { name: 'Security — audits, WAF, 24/7 SOC', cr: 0.45 },
  { name: 'Helpdesk & grievance SLA desk', cr: 0.35 },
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
    ads: [1.13, ads.base, 10.51, 17.96, 28.5],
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
// Sourced scale: AP (9,978) + KA (26,054) + TN (21,527) = 57,559 buses; daily trips = 3.63 Cr
export const scale = {
  designUsers: 30_000_000,
  peakConcurrent: 750_000,
  designBuses: 60_000,
  gpsIntervalSec: 10,
  gpsEventsPerSec: 60_000 / 10,
  uptime: '99.9%',
  p95Ms: 300,
  draft: false,
}
