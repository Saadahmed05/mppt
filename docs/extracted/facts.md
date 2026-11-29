# Extracted Facts & Ground Truth

## Sources

1. **AP_TransitOS_Executive_Value_Case.pdf** (`docs/source/AP_TransitOS_Executive_Value_Case.pdf`) — 6 pages. Prepared by Lokesh, October 2026. Official Government Briefing: Strategic Assessment & Fiscal Impact Briefing for APSRTC (Andhra Pradesh).
2. **KA-TransitOS-Value-Case.pdf** (`docs/source/KA-TransitOS-Value-Case.pdf`) — 5 pages. Prepared by Saad, November 2026. Value Case for Karnataka (KSRTC, BMTC, NWKRTC, KKRTC).
3. **TN-TransitOS-Value-Case.pdf** (`docs/source/TN-TransitOS-Value-Case.pdf`) — 5 pages. Prepared by Saad, November 2026. Value Case for Tamil Nadu (8 State Transport Corporations: MTC, SETC, 6 TNSTC regions).

---

## 01 Target users
- **Four Segments Served**:
  - **Children & Students**: Dedicated student and child transit cards trigger instant arrival/boarding alerts to parents' mobile devices the moment a child scans onto the bus [AP_TransitOS_Executive_Value_Case.pdf p.2]. School passes tied to specific routes [KA-TransitOS-Value-Case.pdf p.4, TN-TransitOS-Value-Case.pdf p.4].
  - **Families & Groups**: Unified household & concession travel with a single dynamic QR code accommodating an entire traveling family (up to 4 board on one trip), automatically applying age-appropriate concessions for children and seniors [AP_TransitOS_Executive_Value_Case.pdf p.2, KA-TransitOS-Value-Case.pdf p.4, TN-TransitOS-Value-Case.pdf p.4]. Linking family passes and child cards anchors the household to public transit [AP_TransitOS_Executive_Value_Case.pdf p.4].
  - **Women (Zero-Fare / Welfare Schemes)**: Zero-fare travel logged digitally via instant QR validation against passenger account, replacing paper slip wastage and manual ID inspection with auditable records:
    - AP: Shree Shakti scheme accounts for 24 lakh daily women passengers (62% of total ridership) [AP_TransitOS_Executive_Value_Case.pdf p.1, p.2].
    - KA: Shakti scheme accounts for 75.7 lakh daily women passengers (63% of boardings, 1.20 crore total trips) [KA-TransitOS-Value-Case.pdf p.1, p.2]. Shakti smart card approved in Feb 2026 but not yet in women's hands [KA-TransitOS-Value-Case.pdf p.1].
    - TN: Vettri Payanam scheme (renamed from Vidiyal Payanam in Oct 2026) accounts for 71.7 lakh daily women passengers (35% of all trips; 63–70% on ordinary town buses) [TN-TransitOS-Value-Case.pdf p.1, p.2]. Free travel automatically applied by bus type (town buses only) [TN-TransitOS-Value-Case.pdf p.1].
  - **Adult Commuters & Long-Distance Travelers**: Frictionless smartphone booking prior to boarding, exact fare integrity, guaranteed seat allocation on long-distance/express routes with a 10-minute payment hold window, rapid unreserved boarding on city/short-haul services [AP_TransitOS_Executive_Value_Case.pdf p.1, KA-TransitOS-Value-Case.pdf p.1, TN-TransitOS-Value-Case.pdf p.1].
- **Commuter Benefits**:
  - Live bus tracking and accurate arrival estimates eliminate waiting anxiety, returning ~5 minutes per trip (~48,000 citizen hours/day in AP at 15% adoption; ~1.5 lakh hours/day in KA; ~2.56 lakh hours/day in TN) [AP_TransitOS_Executive_Value_Case.pdf p.2, KA-TransitOS-Value-Case.pdf p.1, TN-TransitOS-Value-Case.pdf p.1].
  - Automated disruption/delay notifications and vehicle substitution alerts [AP_TransitOS_Executive_Value_Case.pdf p.1, KA-TransitOS-Value-Case.pdf p.1, TN-TransitOS-Value-Case.pdf p.1].
  - Closed-loop grievance redressal: unique reference tracking code per complaint, real-time status monitoring, SLA tracking [AP_TransitOS_Executive_Value_Case.pdf p.2, p.4, KA-TransitOS-Value-Case.pdf p.1, TN-TransitOS-Value-Case.pdf p.1].
  - Vernacular-first interface (Telugu, Kannada, Tamil, English) engineered as a lightweight Progressive Web App (PWA) requiring no app store download [AP_TransitOS_Executive_Value_Case.pdf p.2, KA-TransitOS-Value-Case.pdf p.1, TN-TransitOS-Value-Case.pdf p.1].

---

## 02 Revenue from Sree Shakthi / Government Contracts
- **Procurement & Government Funding Context**:
  - State governments owe transport corporations substantial reimbursement dues (e.g. Karnataka owed ₹5,651 crore in Shakti dues as of July 2026 out of ₹20,956 crore scheme spend from June 2023 to July 2026) [KA-TransitOS-Value-Case.pdf p.3, p.4].
  - AP TransitOS and state sister platforms provide exact, auditable trip-by-trip digital validation to justify state finance subsidy claims [AP_TransitOS_Executive_Value_Case.pdf p.2, p.5, KA-TransitOS-Value-Case.pdf p.4, TN-TransitOS-Value-Case.pdf p.4].
- **Payment Models Identified**:
  - Sourced documents do NOT specify a contracted software license price, SaaS fee, or AMC percentage paid by the government to the platform vendor (kept draft in model as per guidelines).
  - Documents note the shared core platform can be onboarded across states with "minimal incremental engineering cost" [AP_TransitOS_Executive_Value_Case.pdf p.6].

---

## 03 Revenue from Advertisements
- **Inventory Format & Placement**:
  - Non-intrusive banner placement directly beneath every digital ticket and pass dynamic QR code [AP_TransitOS_Executive_Value_Case.pdf p.2, KA-TransitOS-Value-Case.pdf p.2, TN-TransitOS-Value-Case.pdf p.2].
  - Captive attention: opened minimum 2 times per journey (once at activation, once at conductor inspection) [AP_TransitOS_Executive_Value_Case.pdf p.2, KA-TransitOS-Value-Case.pdf p.2, TN-TransitOS-Value-Case.pdf p.2].
  - Daily pass holders scan QR twice every workday, generating predictable, high-frequency captive impressions [AP_TransitOS_Executive_Value_Case.pdf p.5, KA-TransitOS-Value-Case.pdf p.4, TN-TransitOS-Value-Case.pdf p.4].
- **Pricing & CPM Benchmark**:
  - Regional Indian mobile app banner benchmark: ₹40 to ₹150 CPM (from published rate cards on smartads.in) [AP_TransitOS_Executive_Value_Case.pdf p.2, KA-TransitOS-Value-Case.pdf p.2, TN-TransitOS-Value-Case.pdf p.2].
  - Hyper-local transit inventory commands mid-to-upper band (base case: ₹80 CPM).
- **Direct Sponsorships & Premium Deals (Incremental upside)**:
  - Route/corridor sponsorships (e.g. colleges/tech parks in Bengaluru, Chennai, Coimbatore) [KA-TransitOS-Value-Case.pdf p.2, TN-TransitOS-Value-Case.pdf p.2].
  - Terminal/stop sponsorships (commercial hubs, malls) [AP_TransitOS_Executive_Value_Case.pdf p.2, KA-TransitOS-Value-Case.pdf p.2].
  - Seasonal/festival campaigns (Mysuru Dasara, pilgrimage rush, temple towns) [KA-TransitOS-Value-Case.pdf p.2, TN-TransitOS-Value-Case.pdf p.2].
  - Public welfare announcements & government communication reach [AP_TransitOS_Executive_Value_Case.pdf p.3].
- **Annual Ad Revenue Projections by State (at ₹40 / ₹80 / ₹150 CPM)**:
  - **Andhra Pradesh (38.7 lakh daily trips)** [AP_TransitOS_Executive_Value_Case.pdf p.2]:
    - 5% Adoption (1.9 lakh trips/day, 14.1 cr ad views/yr): ₹0.57 Cr (conservative) | ₹1.13 Cr (base) | ₹2.12 Cr (optimistic)
    - 15% Adoption (5.8 lakh trips/day, 42.4 cr ad views/yr): ₹1.70 Cr | ₹3.39 Cr | ₹6.36 Cr
    - 30% Adoption (11.6 lakh trips/day, 84.8 cr ad views/yr): ₹3.39 Cr | ₹6.78 Cr | ₹12.71 Cr
  - **Karnataka (1.20 crore daily trips)** [KA-TransitOS-Value-Case.pdf p.2]:
    - 5% Adoption (6.0 lakh trips/day, 43.8 cr ad views/yr): ₹1.75 Cr | ₹3.50 Cr | ₹6.57 Cr
    - 15% Adoption (18.0 lakh trips/day, 131.4 cr ad views/yr): ₹5.26 Cr | ₹10.51 Cr | ₹19.71 Cr
    - 30% Adoption (36.0 lakh trips/day, 262.8 cr ad views/yr): ₹10.51 Cr | ₹21.02 Cr | ₹39.42 Cr
  - **Tamil Nadu (2.05 crore daily trips)** [TN-TransitOS-Value-Case.pdf p.2]:
    - 5% Adoption (10.3 lakh trips/day, 74.8 cr ad views/yr): ₹2.99 Cr | ₹5.99 Cr | ₹11.22 Cr
    - 15% Adoption (30.8 lakh trips/day, 224.5 cr ad views/yr): ₹8.98 Cr | ₹17.96 Cr | ₹33.67 Cr
    - 30% Adoption (61.5 lakh trips/day, 448.9 cr ad views/yr): ₹17.96 Cr | ₹35.92 Cr | ₹67.34 Cr
- **Critical Policy Decision on Free-Travel Ad Displays**:
  - If zero-fare tickets are kept strictly ad-free, gross ad yields reduce by:
    - AP: ~60% to 62% reduction [AP_TransitOS_Executive_Value_Case.pdf p.3].
    - KA: ~63% reduction (75.7 lakh free women trips out of 1.20 cr) [KA-TransitOS-Value-Case.pdf p.2].
    - TN: ~35% overall reduction across network (and 63–70% on ordinary town buses) [TN-TransitOS-Value-Case.pdf p.2].
  - Alternative: utilize zero-fare inventory exclusively for government welfare campaigns at zero media cost [AP_TransitOS_Executive_Value_Case.pdf p.3].

---

## 04 Scalability & Enterprise Architecture
- **Hierarchical Multi-Tenant Data Model**:
  - Structured natively across State → District → Depot → Route → Trip [AP_TransitOS_Executive_Value_Case.pdf p.5, p.6, KA-TransitOS-Value-Case.pdf p.4, p.5, TN-TransitOS-Value-Case.pdf p.4, p.5].
  - Multi-state tenancy validated in test environments with strict role-based data isolation.
  - Granular administrative permissions: Depot managers and District Public Transport Officers (DPTOs) see only their operational jurisdiction; State Headquarters views unified statewide command [AP_TransitOS_Executive_Value_Case.pdf p.5].
  - Multi-operator support: 4 RTCs in KA and 8 corporations in TN fit as distinct tenant operators under one state platform [KA-TransitOS-Value-Case.pdf p.5, TN-TransitOS-Value-Case.pdf p.5].
- **High-Frequency Urban Transit Support**:
  - Supports unreserved, high-frequency city bus operations with 15-minute headways and zone passes.
  - Validated across 16 city routes and 134 stops in Kurnool (AP), proving readiness for large metropolitan networks like BMTC (7,067 buses in Bengaluru) and MTC (Chennai) [AP_TransitOS_Executive_Value_Case.pdf p.6, KA-TransitOS-Value-Case.pdf p.5, TN-TransitOS-Value-Case.pdf p.5].
- **Zero-Code Policy & Tariff Engine**:
  - Fare slabs, concession percentages, refund rules, and pass tiers managed via administrative web portal without code deployments or app updates [AP_TransitOS_Executive_Value_Case.pdf p.6, KA-TransitOS-Value-Case.pdf p.5, TN-TransitOS-Value-Case.pdf p.5].
- **Localization Framework**:
  - Externalized language files: Telugu, Kannada, Tamil, Hindi, English deployable purely via translation tables [AP_TransitOS_Executive_Value_Case.pdf p.6, KA-TransitOS-Value-Case.pdf p.5, TN-TransitOS-Value-Case.pdf p.5].
- **Standardized National Timekeeping**:
  - Built natively on Indian Standard Time (IST) synchronization across scheduling, ticketing, and telemetry [AP_TransitOS_Executive_Value_Case.pdf p.6].
- **Production Scale Roadmap**:
  - Provisioning auto-scaling cloud infrastructure and load testing for statewide peak concurrency (AP ~38.7L trips, KA ~1.20 Cr trips, TN ~2.05 Cr trips) [AP_TransitOS_Executive_Value_Case.pdf p.6, KA-TransitOS-Value-Case.pdf p.5, TN-TransitOS-Value-Case.pdf p.5].
  - Intermodal & NCMC integration: unified bus-metro ticketing and NCMC tap-and-pay support [AP_TransitOS_Executive_Value_Case.pdf p.6, KA-TransitOS-Value-Case.pdf p.5, TN-TransitOS-Value-Case.pdf p.5].
  - Direct telematics integration: ingesting AIS-140 compliant vehicle tracking feeds directly from bus tracking units rather than relying on driver mobile devices [AP_TransitOS_Executive_Value_Case.pdf p.6, KA-TransitOS-Value-Case.pdf p.5, TN-TransitOS-Value-Case.pdf p.5].
  - Sovereign cloud hosting in MeitY-empaneled Indian data centers with SMS OTP authentication [AP_TransitOS_Executive_Value_Case.pdf p.6, KA-TransitOS-Value-Case.pdf p.5, TN-TransitOS-Value-Case.pdf p.5].

---

## 05 Expansion to Four States
- **State Operating Baselines & Corporation Profiles**:
  1. **Andhra Pradesh (Launch State)**:
     - Corporation: APSRTC (~10,000 buses; 9,978 active) [AP_TransitOS_Executive_Value_Case.pdf p.1].
     - Daily Trips: ~38.7 lakh trips [AP_TransitOS_Executive_Value_Case.pdf p.1].
     - Free Scheme: Shree Shakti (24 lakh daily women boardings, 62% share, 93% occupancy) [AP_TransitOS_Executive_Value_Case.pdf p.1].
     - Daily Farebox: ₹14.46 crore (~₹12,580/bus/day) [AP_TransitOS_Executive_Value_Case.pdf p.1].
     - Language: Telugu.
     - Testbed: Kurnool city (16 routes, 134 stops) [AP_TransitOS_Executive_Value_Case.pdf p.6].
  2. **Karnataka**:
     - Corporations: 4 RTCs — KSRTC, BMTC (Bengaluru, 7,067 buses), NWKRTC (North West), KKRTC (Kalyana Karnataka) [KA-TransitOS-Value-Case.pdf p.1, p.5].
     - Fleet Strength: 26,054 buses (largest fleet in South India) [KA-TransitOS-Value-Case.pdf p.1].
     - Daily Trips: 1.20 crore boardings [KA-TransitOS-Value-Case.pdf p.1].
     - Free Scheme: Shakti (75.7 lakh daily women boardings, 63% share; ₹20,956 cr spent June 2023–July 2026; ₹5,651 cr pending dues) [KA-TransitOS-Value-Case.pdf p.1, p.3, p.4].
     - Daily Revenue: ~₹34.5 crore (~₹13,200/bus/day; ₹18 cr Shakti subsidy + ₹16.4 cr paid fares) [KA-TransitOS-Value-Case.pdf p.1, p.3].
     - Language: Kannada.
  3. **Tamil Nadu**:
     - Corporations: 8 Corporations — MTC (Chennai), SETC (long distance), and 6 regional TNSTCs (317 depots) [TN-TransitOS-Value-Case.pdf p.1].
     - Fleet Strength: 21,527 buses (June 2026) [TN-TransitOS-Value-Case.pdf p.1].
     - Daily Trips: 2.05 crore passengers (2025–26) [TN-TransitOS-Value-Case.pdf p.1].
     - Free Scheme: Vettri Payanam (renamed from Vidiyal Payanam in Oct 2026; 71.7 lakh daily women boardings, 35% overall, 63–70% on ordinary town buses) [TN-TransitOS-Value-Case.pdf p.1, p.2].
     - Daily Revenue: ₹20.9 crore (₹7,646 cr in 2025–26; ~₹9,700/bus/day; operating cost ₹78.81/km vs revenue ₹25.97/km; daily loss close to ₹19 crore) [TN-TransitOS-Value-Case.pdf p.1].
     - Language: Tamil.
  4. **Telangana (Neighboring Benchmark / Expansion State)**:
     - Corporation: TGSRTC.
     - Free Scheme: Mahalakshmi.
     - Sourced Metric: TGSRTC already collects ~₹2.5 crore daily via digital UPI payments [AP_TransitOS_Executive_Value_Case.pdf p.3, p.6].
- **Shared Core vs State-Configurable Split**:
  - Shared Core (~80%): Data models (State/District/Depot/Route/Trip), QR generation/validation, cryptographic token refresh, pass management, GPS tracking feeds, analytics aggregation, ad engine, admin control pane.
  - State Layer (~20%): Concession eligibility rules, local language strings, fare tables/zone definitions, corporation tenancy mapping, multi-modal integration (Namma Metro, Chennai One, NCMC).

---

## 06 Revenue Model & Multi-Stream Monetization
- **Primary Platform Revenue Streams**:
  1. Captive mobile transit advertising (guaranteed 2 ad views per trip on ticket/pass QR screens at ₹40–₹150 CPM).
  2. Direct brand/institutional sponsorships (corridors, stops, festival campaigns).
  3. Government software contracts / AMC / SaaS platform subscriptions (reimbursed via savings and leakage reductions).
  4. Pass convenience / corporate transit tie-ups.
- Sourced figures provide complete ad yield tables across AP, KA, TN across 5%, 15%, 30% adoption.

---

## 07 Government Revenue, Savings & Operational Efficiency
- **Cashless Operations & Leakage Elimination**:
  - AP: Every 10% shift of fares to digital app removes ₹1.45 crore/day (₹528 crore/year) from physical cash in conductor bags [AP_TransitOS_Executive_Value_Case.pdf p.3].
  - KA: Every 10% shift of paid fares removes ₹1.64 crore/day (~₹599 crore/year) from conductor cash handling [KA-TransitOS-Value-Case.pdf p.3].
  - TN: Every 10% shift removes ₹2.10 crore/day (~₹765 crore/year) from physical cash circulation [TN-TransitOS-Value-Case.pdf p.3].
- **Conductor Productivity**:
  - Cash ticket issuance takes ~20 seconds vs sub-2-second optical QR scan.
  - Shifting 1 lakh daily tickets to digital validation frees ~500 conductor hours/day across each state network for passenger assistance and crowd control [AP_TransitOS_Executive_Value_Case.pdf p.4, KA-TransitOS-Value-Case.pdf p.3, TN-TransitOS-Value-Case.pdf p.4].
- **Fleet Optimization & Subsidy Audit Integrity**:
  - Real-time load factor and occupancy analytics identify chronic bottlenecks and empty runs. In TN, where corporations spend ₹78.81/km and earn ₹25.97/km (losing ~₹19 Cr/day), eliminating underutilized kilometers directly curbs fiscal bleeding [TN-TransitOS-Value-Case.pdf p.1, p.4].
  - Audited, tamper-proof zero-fare counts prevent dispute in multi-thousand-crore subsidy claims (e.g. ₹5,651 Cr pending Shakti dues in KA) [KA-TransitOS-Value-Case.pdf p.4].

---

## 08 Development Cost & Operational Budget
- **Sourced Coverage**:
  - The documents describe infrastructure requirements: auto-scaling cloud servers, MeitY-empaneled sovereign hosting, SMS OTP authentication, load testing, and AIS-140 GPS integrations [AP_TransitOS_Executive_Value_Case.pdf p.6, KA-TransitOS-Value-Case.pdf p.5, TN-TransitOS-Value-Case.pdf p.5].
  - Explicit budget breakdowns (salaries, monthly line items, exact hosting cost in rupees) are NOT in the source documents. These remain flagged as `draft: true` with realistic industry estimates anchored to model assumptions.

---

## 09 Data Accuracy, Verification & Field Telemetry
- **Cryptographic Fraud Prevention**:
  - QR tokens refresh dynamically every 3 seconds, bound to single-device sessions [AP_TransitOS_Executive_Value_Case.pdf p.4, KA-TransitOS-Value-Case.pdf p.3, TN-TransitOS-Value-Case.pdf p.4].
  - Single-device login prevents ticket sharing; duplicate scans trigger instant visual/auditory red alerts on conductor scanners, blocking reused or counterfeit tickets [AP_TransitOS_Executive_Value_Case.pdf p.4, KA-TransitOS-Value-Case.pdf p.3, TN-TransitOS-Value-Case.pdf p.4].
- **Vehicle Telemetry & Tracking**:
  - AIS-140 compliant on-bus GPS units directly feed transit telemetry, removing reliance on driver smartphones [AP_TransitOS_Executive_Value_Case.pdf p.6, KA-TransitOS-Value-Case.pdf p.5, TN-TransitOS-Value-Case.pdf p.5].
  - Driver one-tap breakdown alerts trigger immediate depot relief dispatch and push automated alerts to passengers [AP_TransitOS_Executive_Value_Case.pdf p.4, KA-TransitOS-Value-Case.pdf p.3, TN-TransitOS-Value-Case.pdf p.4].
- **Schedule, Route & Fare Maintenance**:
  - Centralized administrative console updates routes, timetables, and tariffs instantly across all depots with full audit logging [AP_TransitOS_Executive_Value_Case.pdf p.4, KA-TransitOS-Value-Case.pdf p.3, TN-TransitOS-Value-Case.pdf p.4].
- **Nightly Financial MIS**:
  - Automated nightly aggregation of route-level, depot-level, and statewide collections exportable directly to Excel [AP_TransitOS_Executive_Value_Case.pdf p.4, KA-TransitOS-Value-Case.pdf p.3, TN-TransitOS-Value-Case.pdf p.4].

---

## 10 Implementation Timeline, Approvals & Rollout
- **State-by-State Implementation Sequence**:
  - Phase 1: Andhra Pradesh (APSRTC) launch — Kurnool pilot validated (16 routes, 134 stops), scaling statewide across 9,978 buses [AP_TransitOS_Executive_Value_Case.pdf p.6].
  - Phase 2: Karnataka expansion — 4 RTCs, 26,054 buses, Kannada localization, Shakti smart card & BMTC/Metro NCMC integration [KA-TransitOS-Value-Case.pdf p.1, p.5].
  - Phase 3: Tamil Nadu expansion — 8 corporations, 21,527 buses, Tamil localization, integration with Chennai One & NCMC [TN-TransitOS-Value-Case.pdf p.1, p.5].
  - Phase 4: Telangana (TGSRTC) — Mahalakshmi scheme integration.
- **Required Technical & Government Approvals**:
  - APSRTC / Transport Department tariff and pass pricing approval [AP_TransitOS_Executive_Value_Case.pdf p.4].
  - MeitY-empaneled sovereign data center hosting approval [AP_TransitOS_Executive_Value_Case.pdf p.6].
  - State telecom / DLT registration for carrier-grade SMS OTP routing [AP_TransitOS_Executive_Value_Case.pdf p.6].
  - RTC depot IT integration & AIS-140 GPS feed access permission [AP_TransitOS_Executive_Value_Case.pdf p.6].
