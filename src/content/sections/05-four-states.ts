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
      draft: true,
      headline: '80% shared core. *20% configured per state.*',
      intro: 'Each new state goes live in months, not years — and every improvement ships to all four.',
      left: {
        title: 'Shared core',
        share: 80,
        caption: 'Built once, deployed to every state',
        items: [
          'Ticketing & QR engine',
          'Live tracking & ETA',
          'Eligibility & e-KYC engine',
          'SOS & safety stack',
          'Ads platform',
          'Analytics & dashboards',
          'UPI payments',
          'Security & audit logs',
        ],
      },
      right: {
        title: 'State layer',
        share: 20,
        caption: 'Configured, not rebuilt',
        items: ['Eligibility rules & bus classes', 'Language & branding', 'Fares & concessions', 'RTC system integrations', 'State data & policy rules'],
      },
      notes: 'The split is what makes four states affordable: the second state costs about half the first.',
    },
    {
      kind: 'table',
      id: 'q05-states',
      headline: 'Every state benefits — *on its own terms*',
      columns: ['State', 'Free-travel scheme', 'Corporations', 'Language', 'What we configure'],
      widths: [1.15, 1.1, 1.25, 0.8, 1.7],
      rows: [
        { cells: ['Andhra Pradesh', 'Stree Shakti', 'APSRTC', 'Telugu', 'Launch state — full build, pilot and statewide rollout'], highlight: true, draft: true },
        { cells: ['Telangana', 'Mahalakshmi', 'TGSRTC', 'Telugu, Urdu', 'Reuse Telugu UI; city vs district bus eligibility'], draft: true },
        { cells: ['Karnataka', 'Shakti', 'KSRTC, BMTC, NWKRTC, KKRTC', 'Kannada', 'Four corporations → four tenants on one platform'], draft: true },
        { cells: ['Tamil Nadu', 'Vidiyal Payanam', 'TNSTC, MTC', 'Tamil', 'Town-bus-only eligibility; Chennai metro-feeder data'], draft: true },
      ],
      footnote: 'States, schemes and corporations are placeholders until confirmed by the source documents.',
      notes: 'Confirm the four target states and their scheme rules from the source PDFs before presenting.',
    },
  ],
}

export default q05
