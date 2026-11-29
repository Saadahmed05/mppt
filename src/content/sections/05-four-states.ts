import type { Section } from '../types'

const q05: Section = {
  id: 'q05',
  num: '05',
  title: 'Four-state expansion',
  question:
    "How will the application benefit each of the four states? What features can be shared across states, and what changes are required to meet each state's transport policies and requirements?",
  slides: [
    {
      kind: 'split',
      id: 'q05-shared-core',
      draft: false,
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 6 },
        { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 5 },
      ],
      headline: '80% shared core: *identical operational primitives across states*',
      intro: 'State transport undertakings share depots, schedules, passes, crews, and subsidy reporting. New states launch in weeks, not years.',
      left: {
        title: 'Shared core (~80%)',
        share: 80,
        caption: 'Built once, leveraged across all four states',
        items: [
          '5-tier State → Depot → Trip data architecture',
          'Dynamic cryptographic QR engine (3s refresh)',
          'Sub-2-second optical scanner validation',
          'Zero-code tariff, pass & concession engine',
          'Direct AIS-140 GPS telematics ingestion',
          'Automated nightly financial & route MIS',
          'Turnkey captive advertising banner network',
          'MeitY-empaneled Indian cloud hosting & IST sync',
        ],
      },
      right: {
        title: 'State configuration (~20%)',
        share: 20,
        caption: 'Configured in admin, not rebuilt in code',
        items: [
          'Welfare rules (e.g. town-bus only in TN vs statewide in AP/KA)',
          'Externalized vernacular translation (Telugu, Kannada, Tamil)',
          'Corporation multi-tenancy (1 in AP, 4 in KA, 8 in TN)',
          'Intermodal API links (Namma Metro, Chennai One, NCMC cards)',
          'Local fare stages, pass pricing tiers & depot rosters',
        ],
      },
      notes: 'Because operational primitives are identical across RTCs, expanding to Karnataka and Tamil Nadu requires zero changes to the underlying code engine—only local language translation tables and admin tariff rules.',
    },
    {
      kind: 'table',
      id: 'q05-states',
      headline: 'Operating baselines: *57,500+ buses across Southern India*',
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 1 },
        { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 1 },
        { doc: 'docs/source/TN-TransitOS-Value-Case.pdf', page: 1 },
      ],
      columns: ['State', 'Fleet & Ridership', 'Welfare Scheme', 'Corporations & Depots', 'Strategic Value & Specifics'],
      widths: [1.0, 1.25, 1.15, 1.4, 2.0],
      rows: [
        {
          cells: [
            'Andhra Pradesh',
            '9,978 buses · 38.7L daily trips',
            'Shree Shakti (24L free/day · 62%)',
            'APSRTC (Statewide network)',
            'Launch state: validated in Kurnool; ₹1.45 Cr/day cash removed per 10% digital shift.',
          ],
          highlight: true,
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 1 },
        },
        {
          cells: [
            'Karnataka',
            '26,054 buses · 1.20 Cr daily boardings',
            'Shakti (75.7L free/day · 63%)',
            '4 RTCs (KSRTC, BMTC, NWKRTC, KKRTC)',
            'Largest fleet in South India; exact ride logs resolve ₹5,651 Cr in pending state subsidy dues.',
          ],
          draft: false,
          source: { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 1 },
        },
        {
          cells: [
            'Tamil Nadu',
            '21,527 buses · 2.05 Cr daily passengers',
            'Vettri Payanam (71.7L free/day · 35%)',
            '8 Corps (MTC, SETC, 6 TNSTC; 317 depots)',
            'Highest trip volume; town-bus eligibility logic; helps curb ₹19 Cr daily operating deficit.',
          ],
          draft: false,
          source: { doc: 'docs/source/TN-TransitOS-Value-Case.pdf', page: 1 },
        },
        {
          cells: [
            'Telangana',
            'Benchmark: ~₹2.5 Cr daily UPI collected',
            'Mahalakshmi (Free women travel)',
            'TGSRTC (Statewide network)',
            'Reuses Telugu language UI; binds standalone UPI payments to verified seat/trip QR tokens.',
          ],
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 3 },
        },
      ],
      footnote: 'All metrics sourced directly from published official transit disclosures and state value briefs (October/November 2026).',
      notes: 'Every figure in this table is sourced from published department records in the value cases. Together, AP, KA, and TN account for 57,559 state buses and over 3.63 crore daily trips.',
    },
  ],
}

export default q05
