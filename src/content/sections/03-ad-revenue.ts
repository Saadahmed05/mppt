import type { Section } from '../types'
import { stateAdYields } from '../model'

const q03: Section = {
  id: 'q03',
  num: '03',
  title: 'Advertising revenue',
  question:
    'How can we generate income through advertisements? What types of advertisements can we display, and how much revenue can we realistically expect?',
  slides: [
    {
      kind: 'cards',
      id: 'q03-formats',
      headline: 'Captive screen attention: *guaranteed 2 opens per journey*',
      intro: 'A premium ad slot sits directly beneath every dynamic QR ticket — opened at boarding activation and conductor inspection.',
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 2 },
        { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 2 },
      ],
      columns: 5,
      cards: [
        {
          icon: 'ticket',
          tag: 'Core slot',
          title: 'QR banner display',
          body: 'Directly beneath dynamic ticket & pass QR code. Near-100% viewability among verified transit commuters.',
          accent: 'marigold',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 2 },
        },
        {
          icon: 'store',
          tag: 'Local',
          title: 'Corridor & stops',
          body: 'Commercial hubs, colleges and malls sponsoring specific terminal stops and transit corridors.',
          accent: 'teal',
          draft: false,
          source: { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 2 },
        },
        {
          icon: 'handshake',
          tag: 'Seasonal',
          title: 'Direct brand deals',
          body: 'High-margin festival campaigns (e.g. Mysuru Dasara, pilgrimage seasons, temple town rushes).',
          accent: 'sky',
          draft: false,
          source: { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 2 },
        },
        {
          icon: 'megaphone',
          tag: 'Welfare',
          title: 'Government PSAs',
          body: 'Public health, women safety and welfare scheme broadcasts delivered at zero media-buying cost.',
          accent: 'rose',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 3 },
        },
        {
          icon: 'ban',
          tag: 'Policy',
          title: 'Strictly prohibited',
          bullets: ['Alcohol & tobacco', 'Betting, lottery & gaming', 'Partisan political campaigns', 'Misleading predatory loans'],
          accent: 'rose',
          draft: false,
          source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 2 },
        },
      ],
      notes: 'Every ticket screen is opened at least twice per trip (activation + conductor inspection). Pass holders scan twice daily, creating regular, high-frequency impressions that command premium regional CPMs.',
    },
    {
      kind: 'chart',
      id: 'q03-revenue',
      headline: `Sourced yield: *₹3.39 Cr (AP), ₹10.51 Cr (KA), ₹17.96 Cr (TN)* at 15% adoption`,
      intro: 'Based on 2 views per digital trip, 365 days/year, and regional Indian mobile banner benchmark rate cards (₹40–₹150 CPM; base ₹80 CPM).',
      sources: [
        { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 2 },
        { doc: 'docs/source/KA-TransitOS-Value-Case.pdf', page: 2 },
        { doc: 'docs/source/TN-TransitOS-Value-Case.pdf', page: 2 },
      ],
      chart: {
        type: 'range',
        unit: '₹ Cr / year',
        draft: false,
        rows: [
          { label: 'Andhra Pradesh (5.8L app trips/day · 15% adoption)', low: stateAdYields.ap.tiers[1].lowCr, base: stateAdYields.ap.tiers[1].baseCr, high: stateAdYields.ap.tiers[1].highCr },
          { label: 'Karnataka (18.0L app trips/day · 15% adoption)', low: stateAdYields.ka.tiers[1].lowCr, base: stateAdYields.ka.tiers[1].baseCr, high: stateAdYields.ka.tiers[1].highCr },
          { label: 'Tamil Nadu (30.8L app trips/day · 15% adoption)', low: stateAdYields.tn.tiers[1].lowCr, base: stateAdYields.tn.tiers[1].baseCr, high: stateAdYields.tn.tiers[1].highCr },
          { label: 'AP at 30% mature scale (11.6L app trips/day)', low: stateAdYields.ap.tiers[2].lowCr, base: stateAdYields.ap.tiers[2].baseCr, high: stateAdYields.ap.tiers[2].highCr },
        ],
      },
      takeaways: [
        { value: '₹80', label: 'eCPM base benchmark', sub: '₹40 to ₹150 CPM published rate range (smartads.in)', draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 2 } },
        { value: '₹31.86 Cr', label: 'combined annual yield (AP+KA+TN)', sub: 'At 15% adoption across three states', accent: 'marigold', draft: false },
        { value: '-60%', label: 'if zero-fare passes kept ad-free', sub: 'Critical policy choice: ads vs welfare PSAs', accent: 'rose', draft: false, source: { doc: 'docs/source/AP_TransitOS_Executive_Value_Case.pdf', page: 3 } },
      ],
      notes: 'Key policy trade-off highlighted in all three source documents: Women traveling under free schemes represent 62% of ridership in AP, 63% in KA, and 35% in TN. If zero-fare tickets are kept strictly ad-free, gross yields fall proportionally, or the inventory can be utilized for state public service announcements.',
    },
  ],
}

export default q03
