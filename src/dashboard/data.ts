/** Demo data for the Bookings flow. "Today" in the design is Mon, Oct 5 2026. */
export type CallKind = 'video' | 'voice'
export type Request = {
  id: string
  name: string
  first: string
  handle: string
  context: string
  avatar: string
  kind: CallKind
  minutes: number
  price: number
  when: string
  whenShort: string
  respondIn: string
  conflict?: string
  message: string
  fanSince: string
  /** Possessive used in refund copy; Priya's comes from the Figma text. */
  possessive: string
}
export type Upcoming = {
  id: string
  name: string
  avatar: string
  dow: string
  day: number
  today?: boolean
  time: string
  kind: CallKind
  minutes: number
  price: number
}

export const rupees = (n: number) => '₹' + n.toLocaleString('en-IN')
export const kindLabel = (k: CallKind) => (k === 'video' ? 'Video' : 'Voice')

export const REQUESTS: Request[] = [
  {
    id: 'priya',
    name: 'Priya Sharma',
    first: 'Priya',
    handle: '@priya.wellness',
    context: 'First-time booking',
    avatar: '/img/av-priya.png',
    kind: 'video',
    minutes: 30,
    price: 1500,
    when: 'Thu, Oct 8 · 4:00 – 4:30 PM',
    whenShort: 'Thu, Oct 8 · 4:00 PM',
    respondIn: 'Respond in 22h',
    conflict: '1 other request for this time · the first one you accept gets the slot',
    message: '“Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.”',
    fanSince: 'Fan since Aug 2026',
    possessive: 'her',
  },
  {
    id: 'rohan',
    name: 'Rohan Mehta',
    first: 'Rohan',
    handle: '@rohan.lifts',
    context: 'Booked 2 calls before',
    avatar: '/img/av-rohan.png',
    kind: 'voice',
    minutes: 15,
    price: 800,
    when: 'Fri, Oct 9 · 11:00 – 11:15 AM',
    whenShort: 'Fri, Oct 9 · 11:00 AM',
    respondIn: 'Respond in 40h',
    message: '“Quick fitness Q&A, following up on your last reel.”',
    fanSince: 'Fan since Mar 2026',
    possessive: 'their',
  },
]

export const UPCOMING: Upcoming[] = [
  { id: 'kabir', name: 'Kabir Singh', avatar: '/img/av-kabir.png', dow: 'TODAY', day: 5, today: true, time: '4:00 – 4:30 PM', kind: 'video', minutes: 30, price: 1500 },
  { id: 'ananya', name: 'Ananya Rao', avatar: '/img/av-ananya.png', dow: 'WED', day: 7, time: '6:00 – 6:15 PM', kind: 'voice', minutes: 15, price: 800 },
  { id: 'meera', name: 'Meera Iyer', avatar: '/img/av-meera.png', dow: 'SAT', day: 10, time: '12:00 – 12:30 PM', kind: 'video', minutes: 30, price: 1500 },
]

/** Calls already booked later in the month; used by "Add unavailable days" to warn about clashes. */
export const BOOKED_LATER = [
  { name: 'Kabir Singh', date: '2026-10-05', label: 'Mon, Oct 5 · 4:00 PM · Video' },
  { name: 'Ananya Rao', date: '2026-10-07', label: 'Wed, Oct 7 · 6:00 PM · Voice' },
  { name: 'Meera Iyer', date: '2026-10-10', label: 'Sat, Oct 10 · 12:00 PM · Video' },
  { name: 'Ananya Rao', date: '2026-10-21', label: 'Wed, Oct 21 · 6:00 PM · Voice' },
  { name: 'Mamaearth', date: '2026-10-22', label: 'Thu, Oct 22 · 2:00 PM · Video' },
]
