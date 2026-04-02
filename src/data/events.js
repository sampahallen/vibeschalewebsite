import dj1 from "../assets/dj1.jpg"
import skate3 from "../assets/skate3.jpg"
import event1 from "../assets/firstevent2.png"
import event2 from "../assets/secondevent1.png"

export const upcomingEvents = [
  {
    id: '1',
    slug: 'night-session',
    title: 'Night Session',
    date: '2026-05-30',
    dateLabel: 'MAY 30',
    dateReadable: 'Saturday, May 30, 2026',
    location: 'Palms Eatery, Ayeduase, Kumasi',
    venueDetail: 'Palms Eatery · Ayeduase',
    time: '17:00 — 23:00',
    description:
      'Open-air energy. A night of good music and fun.',
    longDescription: [
      'Night Session is a night of good music and fun. We are set to bring you the best of the best in Ghanaian music and culture.',
      'Expect a slow simmer in the open air, solid beats and a good time.',
      'Accessibility: Outdoor space, food and drink available to purchase, thrift market and a safe space for all.',
    ],
    lineup: ['Lee The Plugg', 'Thrift Sales',],
    category: 'DJ Pop-Up',
    genre: 'Multi-genre',
    badge: 'POP-UP #003',
    image:
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=80',
    featured: false,
    status: 'upcoming',
  },
  {
    id: '2',
    slug: 'african-vibez',
    title: 'African Vibez',
    date: '2026-06-06',
    dateLabel: 'JUN 06',
    dateReadable: 'Saturday, June 6, 2026',
    location: 'Beehive, KNUST Campus, Kumasi',
    venueDetail: 'Beehive · KNUST Campus',
    time: '19:00 — 22:00',
    description:
      'A night of good music and fun. We are set to bring you the best of the best in Ghanaian music and culture.',
    longDescription: [
      'A night of good music and fun. We are set to bring you the best of the best in Ghanaian music and culture.',
      'Expect a night of good music and fun. We are set to bring you the best of the best in African music and culture.',
      'Accessibility: Indoor space, food and drink available to purchase, and a safe space for all.',
    ],
    lineup: ['DJ Richest',],
    category: 'DJ Pop-Up',
    genre: 'Multi-genre',
    badge: 'POP-UP #004',
    image: dj1,
    featured: false,
    status: 'upcoming',
  },
  {
    id: '3',
    slug: 'go-skate-day-sesh',
    title: 'Go Skate Day Sesh',
    date: '2026-06-21',
    dateLabel: 'JUN 21',
    dateReadable: 'Sunday, June 21, 2026',
    location: 'Katanga Tennis Court, KNUST, Kumasi',
    venueDetail: 'Katanga Tennis Court · KNUST',
    time: '14:00 — 19:00',
    description:
      'Bringing the music vibes to Go Skateboarding Day. Come experience music merged into the skate culture.',
    longDescription: [
      'lorem',
      'lorem',
    ],
    lineup: ['DJ TBA', 'Skateboarding', 'Art', 'Vendors'],
    category: 'Community',
    genre: 'Multi-genre',
    badge: 'POP-UP #005',
    image: skate3  ,
    featured: false,
    status: 'upcoming',
  },
]

/** Short list for home + events preview rows */
export const pastEvents = [
  { id: 'p1', month: 'FEB', year: '2026', title: 'Chill Afrobeat Session', location: 'Cafe Delicioso, Kotei, Kumasi', slug: 'chill-afrobeat-session' },
  { id: 'p2', month: 'MAR', year: '2026', title: 'Late Night Vibes', location: 'Cafe Delicioso, Kotei, Kumasi', slug: 'late-night-vibes' },
]

/** Full archive for `/events/archive` + detail pages */
export const archiveEvents = [
  {
    id: 'a1',
    slug: 'chill-afrobeat-session',
    title: 'Chill Afrobeat Session',
    month: 'FEB',
    year: '2026',
    dateReadable: 'Saturday, February 7, 2026',
    location: 'Cafe Delicioso, Kotei, Kumasi',
    venueDetail: 'Cafe Delicioso · Kotei',
    time: '19:00 — 22:00',
    description: 'Smooth Aftrobeat Rhythms. Late Night Grooves',
    longDescription: [
      'Our very first pop-up: a night of chills and vibes',
      '',
    ],
    lineup: ['DJ Richest'],
    category: 'Archive',
    genre: 'Afrobeat',
    badge: 'ARCHIVE',
    image: event1,
    featured: false,
    status: 'past',
  },
  {
    id: 'a2',
    slug: 'late-night-vibes',
    title: 'Late Night Vibes',
    month: 'MAR',
    year: '2026',
    dateReadable: 'Saturday, March 14, 2026',
    location: 'Cafe Delicioso, Kotei, Kumasi',
    venueDetail: 'Cafe Delicioso · Kotei',
    time: '19:00 — 23:00',
    description: 'Multi-genre tunnel; amapiano, and afrobeat in rotation.',
    longDescription: [
      '',
    ],
    lineup: ['Lee The Plugg'],
    category: 'Archive',
    genre: 'Multi-genre',
    badge: 'ARCHIVE',
    image: event2,
    featured: false,
    status: 'past',
  },
]

export function getEventBySlug(slug) {
  if (!slug) return null
  const all = [...upcomingEvents, ...archiveEvents]
  return all.find((e) => e.slug === slug) ?? null
}
