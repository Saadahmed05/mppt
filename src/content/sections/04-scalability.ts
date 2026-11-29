import type { Section } from '../types'
import { inr } from '../format'
import { scale } from '../model'

const q04: Section = {
  id: 'q04',
  num: '04',
  title: 'Scalability',
  question:
    'How can we develop the application to support millions of users, thousands of buses and multiple transport corporations without performance issues?',
  slides: [
    {
      kind: 'architecture',
      id: 'q04-architecture',
      headline: 'Built to scale *10× beyond day one*',
      layers: [
        { name: 'Apps & devices', caption: 'Riders, conductors, depots', accent: 'marigold', items: ['Rider app', 'Conductor app', 'Depot & HQ dashboards', 'QR validators'] },
        { name: 'Edge', caption: 'CDN · API gateway · WAF', accent: 'sky', items: ['CDN caching', 'Rate limiting', 'OTP / e-KYC auth', 'Bot protection'] },
        { name: 'Services', caption: 'Stateless, autoscaling on Kubernetes', accent: 'teal', items: ['Ticketing', 'Live tracking & ETA', 'Eligibility', 'SOS', 'Ads', 'Payments'] },
        { name: 'Data', caption: 'Partitioned per corporation', accent: 'sky', items: ['PostgreSQL + replicas', 'Redis cache', 'Kafka event stream', 'GPS time-series', 'Analytics warehouse'] },
        { name: 'Integrations', caption: 'Existing government systems', accent: 'rose', items: ['RTC ETIM & HRMS', 'Vehicle GPS (VTS)', 'DigiLocker / e-KYC', 'UPI gateway', 'Police control room'] },
      ],
      side: [
        { value: '20M', count: { to: scale.designUsers / 1_000_000, suffix: 'M' }, label: 'users designed for', draft: scale.draft },
        { value: '5 lakh', label: 'concurrent sessions', draft: scale.draft },
        { value: inr(scale.designBuses), label: 'buses tracked live', accent: 'teal', draft: scale.draft },
        { value: inr(scale.gpsEventsPerSec), label: `GPS events / sec (every ${scale.gpsIntervalSec}s)`, draft: scale.draft },
        { value: scale.uptime, label: 'uptime target', accent: 'marigold', draft: scale.draft },
        { value: `<${scale.p95Ms}ms`, label: 'p95 API response', draft: scale.draft },
      ],
      notes:
        'Day-one load is ~4.2M users and ~10k buses. Every layer scales horizontally; GPS goes through a stream (Kafka) so traffic spikes never slow ticketing.',
    },
    {
      kind: 'cards',
      id: 'q04-principles',
      headline: 'Many corporations, *one platform*, no shared risk',
      columns: 4,
      cards: [
        { icon: 'layers', title: 'Multi-tenant by design', body: 'Each transport corporation is an isolated tenant — own data, rules, dashboards and branding.', draft: true },
        { icon: 'trending', title: 'Autoscaling', body: 'Services add capacity automatically at peak hours and festivals, then scale down to save cost.', accent: 'teal', draft: true },
        { icon: 'ticket', title: 'Offline-first ticketing', body: 'QR tickets validate without network; conductor devices sync when back online.', accent: 'sky', draft: true },
        { icon: 'cloud', title: 'India-hosted, load-tested', body: 'MeitY-empanelled cloud in India, disaster recovery in a second region, tested at 5× peak.', accent: 'rose', draft: true },
      ],
      notes: 'These four principles answer "without performance issues": isolation, elasticity, offline resilience and proven load tests.',
    },
  ],
}

export default q04
