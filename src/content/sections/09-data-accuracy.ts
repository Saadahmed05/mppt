import type { Section } from '../types'

const q09: Section = {
  id: 'q09',
  num: '09',
  title: 'Data accuracy',
  question:
    'How accurate will our data be regarding bus drivers, conductors, routes, timings and passenger eligibility? How will we collect, verify and regularly update this information to ensure reliability?',
  slides: [
    {
      kind: 'process',
      id: 'q09-pipeline',
      headline: 'Every record is *collected, checked and re-checked*',
      steps: [
        { icon: 'database', title: 'Collect', body: 'Pull from RTC HRMS, route masters, vehicle GPS and e-KYC — no manual re-typing.' },
        { icon: 'fileCheck', title: 'Validate', body: 'Automatic checks for duplicates, missing fields, licence validity and GPS gaps.' },
        { icon: 'scale', title: 'Cross-verify', body: 'Match tickets ↔ GPS trips ↔ conductor logs; depot managers sign off changes.' },
        { icon: 'radio', title: 'Publish', body: 'Only verified data reaches riders. Every change is versioned and audited.' },
        { icon: 'refresh', title: 'Monitor & fix', body: 'Riders and conductors flag errors; fixes go live within 24 hours.' },
      ],
      metrics: [
        { value: '±2 min', label: 'ETA accuracy, 90% of trips', accent: 'marigold', draft: true },
        { value: '99%', label: 'route & stop accuracy', draft: true },
        { value: '<0.5%', label: 'false eligibility approvals', accent: 'teal', draft: true },
        { value: '24 h', label: 'to fix a reported error', draft: true },
      ],
      notes: 'Data quality is a process, not a one-time upload. Targets are drafts until agreed with the department.',
    },
    {
      kind: 'table',
      id: 'q09-by-type',
      headline: 'Accuracy targets *by data type*',
      columns: ['Data', 'Source', 'How we verify', 'Refresh', 'Target'],
      widths: [1.1, 1.3, 1.9, 1, 0.9],
      rows: [
        { cells: ['Drivers & conductors', 'RTC HRMS, depot rosters', 'Employee ID + licence check (Sarathi), depot sign-off', 'Every shift', '100% ID-matched'], draft: true },
        { cells: ['Routes & stops', 'Depot route master → GTFS', 'GPS traces vs stop geofences; field survey for new routes', 'Weekly + on change', '99% stops'], draft: true },
        { cells: ['Timings & live ETA', 'Schedules + vehicle GPS (VTS)', 'Schedule adherence; ETA model vs actual arrival', 'GPS every 10 s', '±2 min, 90%'], draft: true },
        { cells: ['Passenger eligibility', 'e-KYC / DigiLocker, school records', 'Age, gender & domicile check; photo pass; conductor QR scan', 'Sign-up + yearly', '<0.5% false accept'], highlight: true, draft: true },
        { cells: ['Ridership counts', 'QR / ETIM ticket scans', 'Scans vs conductor counts vs GPS trip', 'Real time', '98% reconciled'], draft: true },
      ],
      notes: 'Eligibility is the highest-stakes row because it drives reimbursement — hence the highlight.',
    },
  ],
}

export default q09
