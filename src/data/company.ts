export const company = {
  name: 'Tiger Security',
  legal: 'Tiger Security, PPO',
  license: '120993',
  licenseUrl:
    'https://search.dca.ca.gov/details/1204/PPO/120993/a167db88dae590b1d56ab0e79d439f12',
  tagline: 'Integrity. Protection. Professionalism.',
  email: 'Bryan@tiger-security.org',
  office: '916.720.1693',
  officeTel: '+19167201693',
  emergency: '916.720.1229',
  emergencyTel: '+19167201229',
  street: '1600 Sacramento Inn Way, Ste #236',
  city: 'Sacramento, CA 95815',
  mailing: 'PO Box 580404, Elk Grove, CA 95758',
}

export const services = [
  {
    slug: 'standing-officers',
    title: 'Standing Officers',
    index: '01',
    image: '/images/officers.jpg',
    summary: 'Uniformed officers on post — visible, trained, and accountable to the client.',
    body: 'Only people we would put our name on wear a Tiger uniform. Standing coverage for gates, lobbies, lots, and sites that need a human presence, not a camera that files a report tomorrow.',
    points: [
      'Licensed California security officers',
      'Post orders written to your site, not a template',
      'Shift coverage that shows up when the schedule says it will',
      'Incident reporting you can actually use',
    ],
  },
  {
    slug: 'mobile-patrol',
    title: 'Mobile Patrol',
    index: '02',
    image: '/images/patrol.jpg',
    summary: 'Randomized checks in hybrid patrol cars — visible deterrence without a full-time post.',
    body: 'We run hybrid patrol vehicles because the work happens at night, and the world those cars drive through still has a morning. Randomized routes, lock checks, and a radio that answers when something is wrong.',
    points: [
      'Hybrid patrol fleet',
      'Randomized, documented checks',
      'Lock, light, and lot inspections',
      'After-hours response for contracted sites',
    ],
  },
  {
    slug: 'residential',
    title: 'Residential',
    index: '03',
    image: '/images/residential.jpg',
    summary: 'Neighborhoods, HOAs, and private homes that need a quiet, reliable presence.',
    body: 'Residential work is mostly about being there before a problem becomes a story. Patrols, gate coverage, and officers who treat a street of houses like it belongs to someone.',
    points: [
      'HOA and community patrol',
      'Private residence coverage',
      'Gate and amenity posts',
      'Vacation and vacancy checks',
    ],
  },
  {
    slug: 'commercial',
    title: 'Commercial',
    index: '04',
    image: '/images/commercial.jpg',
    summary: 'Lots, offices, retail, and industrial sites across the Sacramento area.',
    body: 'No job is too big or too small when the standard is the same. We cover commercial property the way a good neighbor would — present, insured, and unwilling to treat the work as filler.',
    points: [
      'Retail and office complexes',
      'Industrial and warehouse lots',
      'Construction and vacant buildings',
      'Short-term and event coverage',
    ],
  },
]

export const team = [
  {
    name: 'Bryan Martin',
    role: 'Founder / Company Commander',
    initials: 'BM',
    note: 'Owns the operation. Every post, every car, every client conversation.',
  },
  {
    name: 'Theresa Novello',
    role: 'Deputy Commander',
    initials: 'TN',
    note: 'Keeps the schedule and the field aligned when the night gets busy.',
  },
  {
    name: 'Arthur Battle',
    role: 'Qualified Manager',
    initials: 'AB',
    note: 'California PPO qualified manager. The license sits on this desk.',
  },
  {
    name: 'Matthew Silver',
    role: 'Asst. Deputy Commander',
    initials: 'MS',
    note: 'Field leadership. The person officers call when the post order is not enough.',
  },
]

export function getService(slug: string) {
  return services.find((service) => service.slug === slug)
}
