import type { Section } from '../types'
import { usage } from '../model'

const q01: Section = {
  id: 'q01',
  num: '01',
  title: 'Target users',
  question:
    'How will the application serve children, students, adults and women? What specific features and benefits will each category receive?',
  slides: [
    {
      kind: 'audiences',
      id: 'q01-audiences',
      draft: true,
      headline: 'One app, *four journeys* — each with its own benefits',
      audiences: [
        {
          icon: 'backpack',
          name: 'Children',
          tagline: 'Safe journeys parents can see',
          accent: 'sky',
          draft: true,
          features: [
            'Digital school pass linked to school ID',
            'Live bus location shared with parents',
            'Boarding & drop-off alerts on QR scan',
            'Verified driver & conductor details',
          ],
          benefit: 'Parents track every school trip in real time.',
        },
        {
          icon: 'graduation',
          name: 'Students',
          tagline: 'Pass, plan, ride',
          accent: 'teal',
          draft: true,
          features: [
            'Digital concession pass with online renewal',
            'Route planner and last-bus alerts',
            'Exam-day & special-service notices',
            'Crowd level on college routes',
          ],
          benefit: 'Pass renewal in minutes, not a day in a depot queue.',
        },
        {
          icon: 'briefcase',
          name: 'Adults',
          tagline: 'Every bus, live',
          accent: 'marigold',
          draft: true,
          features: [
            'Live tracking and ETA for every bus',
            'UPI / QR tickets and monthly passes',
            'Crowd level & seat availability',
            'Photo grievances with status tracking',
          ],
          benefit: 'Less time waiting at stops, cashless travel.',
        },
        {
          icon: 'shield',
          name: 'Women',
          tagline: 'Sree Shakthi — free, verified, safe',
          accent: 'rose',
          draft: true,
          features: [
            'One-time e-KYC → digital Sree Shakthi card',
            'One-tap zero-fare QR ticket',
            'SOS + live trip sharing with family & police',
            'Women-safety ratings for routes and stops',
          ],
          benefit: 'Free travel with proof of every trip — and help one tap away.',
        },
      ],
      notes:
        'Each segment gets features matched to its biggest pain. Women lead the scheme, so their card shows the full Sree Shakthi flow: verify once, ride free, stay safe.',
    },
    {
      kind: 'kpis',
      id: 'q01-impact',
      headline: 'What changes for riders *on day one*',
      metrics: [
        {
          value: '2.4M',
          count: { to: usage.tripsPerDay / 1_000_000, suffix: 'M', decimals: 1 },
          label: 'free trips verified daily',
          sub: 'Every zero-fare ticket becomes a digital record',
          draft: usage.draft,
        },
        { value: '1 tap', label: 'to get a zero-fare ticket', sub: 'Replaces the paper token issued by the conductor', accent: 'marigold', draft: true },
        { value: '5 min', label: 'to renew a student pass', sub: 'Online, instead of a depot queue', draft: true },
        { value: '24×7', label: 'SOS to the control room', sub: 'Live location shared with police & family', accent: 'rose', draft: true },
      ],
      notes: 'Translate features into outcomes the department can measure from launch.',
    },
  ],
}

export default q01
