# Gaps & Missing Sources

The following questions and model assumptions are NOT covered by the provided documents (`AP_TransitOS_Executive_Value_Case.pdf`, `KA-TransitOS-Value-Case.pdf`, `TN-TransitOS-Value-Case.pdf`). In accordance with the project instructions, these remain flagged as `draft: true` in the presentation and model.

## Gaps by Client Question

### Q01: Target Users
- **Status:** **Fully Answered by Sources**.
- Sourced: Features and concrete benefits for children, students, adults/families, and women across all three states (e.g. child boarding telemetry alerts, group dynamic QR, zero-fare Shree Shakti / Shakti / Vettri Payanam logging, long-distance seat reservation hold, live tracking, grievance tracking).

### Q02: Revenue from Sree Shakthi (Government Payments)
- **Gap:** Exact commercial terms and pricing for government software contracts (development fee, annual maintenance rate, per-bus SaaS fee, or per-ticket verification fee) are NOT provided in the source documents.
- **Current Placeholder:** Dev contract ₹4–₹6 Cr, AMC 18%, SaaS ₹200/bus/month, ₹0.05/ticket. Kept `draft: true`.
- **Recommendation:** Obtain RTC tender specifications, RFP guidelines, or vendor rate contract benchmarks from the commercial/finance lead.

### Q03: Advertising Revenue
- **Status:** **Fully Answered by Sources**.
- Sourced: Inventory placement (banner below dynamic QR), captive attention metrics (2 opens/trip), CPM benchmarks (₹40–₹150 CPM; base ₹80 CPM), gross revenue projections for AP, KA, TN across 5%, 15%, 30% adoption tiers, direct sponsorship categories, and the critical policy impact of free-travel ad exclusions.

### Q04: Scalability
- **Status:** **Substantially Answered by Sources**.
- Sourced: Hierarchical 5-tier architecture (State → District → Depot → Route → Trip), multi-tenant data isolation, validation on Kurnool city network (16 lines, 134 stops), zero-code tariff engine, externalized localization, and production roadmap (auto-scaling cloud, load testing at 1.2Cr–2.05Cr daily boardings, AIS-140 GPS, MeitY data center).
- **Minor Gap:** Exact hardware specifications (vCPU counts, RAM, database cluster nodes) and synthetic stress-test TPS limits (kept as reasonable architectural targets).

### Q05: Four-State Expansion
- **Status:** **Fully Answered by Sources for 3 States (AP, KA, TN) + Benchmark (TG)**.
- Sourced:
  - AP: APSRTC, 9,978 buses, 38.7L trips, Shree Shakti (24L free riders, 62%), Telugu.
  - KA: 4 RTCs (KSRTC, BMTC, NWKRTC, KKRTC), 26,054 buses, 1.20 Cr trips, Shakti (75.7L free riders, 63%), Kannada.
  - TN: 8 Corporations (MTC, SETC, 6 TNSTC regions, 317 depots), 21,527 buses, 2.05 Cr trips, Vettri Payanam (71.7L free riders, 35%), Tamil.
  - TG: TGSRTC, Mahalakshmi scheme, ~₹2.5 Cr daily UPI collection.
- Sourced: Shared core (~80%) vs State-specific layer (~20%).

### Q06: Consolidated Revenue Model & 5-Year Projections
- **Gap:** Multi-year consolidated financial statements and 5-year multi-state revenue projections are not provided as a unified table in the documents.
- **Handling:** Projections are modeled programmatically in `model.ts` by combining sourced ad yields (AP, KA, TN) with conservative government contract recurring fees, flagged with `draft: true` where inputs are unconfirmed.

### Q07: Government Benefits & Savings at 4.2M Users
- **Status:** **Substantially Answered by Sources**.
- Sourced: Cashless handling reduction (AP: ₹1.45 Cr/day per 10% shift; KA: ₹1.64 Cr/day; TN: ₹2.10 Cr/day), conductor productivity gains (~500 hours/day per 1 lakh digital tickets), fleet optimization and subsidy audit verification.
- **Gap:** Specific fleet fuel spend figures (₹1,200 Cr baseline) and precise % misuse reduction rates (2%–6%) are analytical models; kept `draft: true`.

### Q08: Application Development Cost & Team
- **Gap:** Complete engineering team salary roster, specific line-item development costs, and exact server hosting bills are NOT in the source documents.
- **Handling:** Retained transparent, standard industry estimates in `team` and `oneTime` in `model.ts`, explicitly marked as `draft: true`.
- **Recommendation:** Supply internal budget sheet or HR compensation bands.

### Q09: Data Accuracy & Verification
- **Status:** **Fully Answered by Sources**.
- Sourced: 3-second refreshing cryptographic QR tokens bound to single-device sessions, AIS-140 vehicle tracking telemetry, centralized web admin for instantaneous fare/route updates, automated nightly MIS reports.

### Q10: Implementation Timeline & Approvals
- **Status:** **Substantially Answered by Sources**.
- Sourced: State progression sequence (AP Kurnool pilot → AP statewide → KA expansion → TN expansion), MeitY sovereign hosting requirement, DLT SMS registration, RTC depot integrations, tariff approvals.
- **Minor Gap:** Exact month-by-month sprint Gantt schedule and capital expenditure per phase (kept as 24-month roadmap with draft phase budgets).

---

## Conflicts Detected in Source Documents
- **None**: The documents for AP, KA, and TN were authored consistently by the team (Lokesh & Saad, Oct/Nov 2026), share identical methodological parameters (₹40–₹150 CPM, 2 opens/trip, 5-tier architecture, ~500 conductor hours/1L scans), and cross-reference each other smoothly.
