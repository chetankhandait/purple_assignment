export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const
export type Day = (typeof DAYS)[number]
export type Block = [number, number] // minutes from midnight
export type Week = Record<Day, { on: boolean; blocks: Block[] }>

export const fmt = (m: number, withMeridiem = true) => {
  const h = Math.floor(m / 60) % 24
  const mm = String(m % 60).padStart(2, '0')
  const h12 = h % 12 === 0 ? 12 : h % 12
  return withMeridiem ? `${h12}:${mm} ${h < 12 ? 'AM' : 'PM'}` : `${h12}:${mm}`
}
/** "10:00 AM – 1:00 PM" or "3:00 – 6:00 PM" when both ends share AM/PM (as in Figma). */
export const fmtBlock = ([a, b]: Block) => {
  const same = a < 720 === b < 720 || (b === 720 && a >= 720)
  return same ? `${fmt(a, false)} – ${fmt(b)}` : `${fmt(a)} – ${fmt(b)}`
}
export const blocksEqual = (x: Block[], y: Block[]) => x.length === y.length && x.every((b, i) => b[0] === y[i][0] && b[1] === y[i][1])
export const overlaps = (blocks: Block[], [a, b]: Block, ignore = -1) => blocks.some(([s, e], i) => i !== ignore && a < e && b > s)

export const INITIAL_WEEK: Week = {
  Monday: { on: true, blocks: [[600, 780], [900, 1080]] },
  Tuesday: { on: true, blocks: [[600, 780], [840, 1080]] },
  Wednesday: { on: true, blocks: [[600, 1080]] },
  Thursday: { on: true, blocks: [[660, 780], [840, 1080]] },
  Friday: { on: true, blocks: [[600, 960]] },
  Saturday: { on: true, blocks: [[660, 840]] },
  Sunday: { on: false, blocks: [] },
}

/* Dates (local, no timezone maths needed for a single month view). */
export type DateKey = string // YYYY-MM-DD
export const key = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
export const parse = (k: DateKey) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d) }
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const SHORT_DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export const fmtDate = (k: DateKey) => { const d = parse(k); return `${SHORT_DOW[d.getDay()]}, ${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}` }
export const daysBetween = (a: DateKey, b: DateKey) => Math.round((parse(b).getTime() - parse(a).getTime()) / 86400000) + 1
/** The design's "today": Mon, Oct 5 2026. */
export const TODAY: DateKey = '2026-10-05'
