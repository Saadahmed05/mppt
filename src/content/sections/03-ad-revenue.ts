import type { Section } from '../types'
import { billions, cr, millions, pct } from '../format'
import { ads, usage } from '../model'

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
      headline: 'Ads that *help riders*, not interrupt them',
      intro: 'Formats approved by the department, every ad screened against a published policy.',
      columns: 5,
      cards: [
        { icon: 'phone', tag: 'Top CPM', title: 'Native trip cards', body: 'One sponsored card on the live-tracking screen while riders wait for the bus.', draft: true },
        { icon: 'store', tag: 'Local', title: 'Offers near stops', body: 'Geo-targeted offers from shops, clinics and services around the rider’s stop.', accent: 'teal', draft: true },
        { icon: 'handshake', tag: 'Brand', title: 'Sponsorships', body: 'Route, bus-stand or feature sponsorship — “Safe rides supported by …”.', accent: 'sky', draft: true },
        { icon: 'megaphone', tag: 'Public', title: 'Government PSAs', body: 'Paid awareness campaigns from other departments: health, schemes, safety.', accent: 'rose', draft: true },
        {
          icon: 'ban',
          tag: 'Never',
          title: 'Not allowed',
          bullets: ['Alcohol & tobacco', 'Betting & gaming', 'Political ads', 'Misleading finance'],
          accent: 'marigold',
          draft: true,
        },
      ],
      notes: 'Ads must be approved by the department. No full-screen interruptions while ticketing or during SOS — ads never block a safety or ticket flow.',
    },
    {
      kind: 'chart',
      id: 'q03-revenue',
      headline: `Realistic ad income: *${cr(ads.base)} a year* at 4.2M users`,
      intro: `${millions(usage.dailyActiveUsers, 2)} daily riders × ${ads.sessions} sessions × ${ads.slots} ad slots × ${pct(ads.fillRate, 0)} sold = ${billions(ads.paidImpressions)} paid impressions a year.`,
      chart: {
        type: 'range',
        unit: '₹ Cr / year',
        draft: ads.draft,
        rows: [
          { label: 'Launch state — ad revenue / year', low: ads.low, base: ads.base, high: ads.high },
          { label: `Department’s share (${pct(ads.govShare, 0)})`, low: ads.low * ads.govShare, base: ads.base * ads.govShare, high: ads.high * ads.govShare },
          {
            label: 'Four states at maturity / year',
            low: ads.low * ads.fourStateMultiplier,
            base: ads.base * ads.fourStateMultiplier,
            high: ads.high * ads.fourStateMultiplier,
          },
        ],
      },
      takeaways: [
        { value: `₹${ads.ecpmBase}`, label: 'eCPM, base case', sub: 'Effective earnings per 1,000 impressions', draft: ads.draft },
        { value: billions(ads.paidImpressions), label: 'paid impressions / year', accent: 'teal', draft: ads.draft },
        { value: cr(ads.base * ads.fourStateMultiplier), label: 'yearly at four states', accent: 'marigold', draft: ads.draft },
      ],
      notes: 'Conservative uses ₹20 eCPM, optimistic ₹55. Indian app CPMs are low, so we model conservatively and add direct sponsorships as upside.',
    },
  ],
}

export default q03
