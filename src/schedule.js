// Works out upcoming dates. All times are Kenya time (EAT, UTC+3, no daylight saving).
import { EVENTS, MEET_URL } from './data'

const HOUR = 36e5
const DAY = 864e5
const EAT = 3 * HOUR
const at = (y, m, d, h = 0) => Date.UTC(y, m, d, h) - EAT
export const local = (ms) => new Date(ms + EAT) // read it with the getUTC* methods

// Gathering of Anchors: every Thursday, 9:00 – 10:00 PM EAT.
export function nextGathering(now) {
  const d = local(now)
  const ahead = (4 - d.getUTCDay() + 7) % 7
  let start = at(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + ahead, 21)
  if (start + HOUR <= now) start += 7 * DAY
  return { start, end: start + HOUR, live: now >= start && now < start + HOUR, url: MEET_URL }
}

const lastFridayOfApril = (y) => 30 - ((new Date(Date.UTC(y, 3, 30)).getUTCDay() - 5 + 7) % 7)
const secondSundayOfDecember = (y) => 1 + ((7 - new Date(Date.UTC(y, 11, 1)).getUTCDay()) % 7) + 7

const ANNUAL = [
  { title: 'Annual Worship Event', date: (y) => [y, 3, lastFridayOfApril(y)] },
  { title: 'Anchor Ride Day', date: (y) => [y, 9, 10] },
  { title: 'Anchor Thanksgiving Day', date: (y) => [y, 11, secondSundayOfDecember(y)] },
]

const dayKey = (ms) => local(ms).toISOString().slice(0, 10)
const fmt = (ms) => local(ms).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

// The next occurrence of each yearly event, merged with the confirmed details in data.js when we have them.
export function upcomingEvents(now) {
  const year = local(now).getUTCFullYear()
  const confirmed = EVENTS.map((e) => ({ title: e.title, venue: e.venue, time: e.time, start: Date.parse(e.start), end: Date.parse(e.end) }))
  const list = confirmed.filter((e) => e.end > now)
  for (const a of ANNUAL) {
    for (const y of [year, year + 1]) {
      const start = at(...a.date(y))
      if (start + DAY <= now) continue
      if (!confirmed.some((c) => dayKey(c.start) === dayKey(start))) {
        list.push({ title: a.title, venue: 'Venue to be announced', time: 'Time to be announced', start, end: start + DAY, allDay: true })
      }
      break
    }
  }
  return list.sort((x, y) => x.start - y.start).map((e) => ({ ...e, date: fmt(e.start), live: now >= e.start && now < e.end }))
}

export const pastEvents = (now) =>
  EVENTS.filter((e) => Date.parse(e.end) <= now).sort((a, b) => b.start.localeCompare(a.start))

export function countdown(target, now) {
  const d = Math.max(0, target - now)
  return { days: Math.floor(d / DAY), hours: Math.floor(d / HOUR) % 24, mins: Math.floor(d / 6e4) % 60, secs: Math.floor(d / 1e3) % 60 }
}

// Opens a pre-filled calendar entry (used by the website; the Android app uses the phone's calendar).
export function googleCalendarUrl({ title, start, end, venue, details, weekly, allDay }) {
  const stamp = (ms) => (allDay ? dayKey(ms).replaceAll('-', '') : new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, ''))
  const q = new URLSearchParams({ action: 'TEMPLATE', text: title, dates: `${stamp(start)}/${stamp(end)}`, location: venue || '', details: details || '' })
  if (weekly) q.set('recur', 'RRULE:FREQ=WEEKLY;BYDAY=TH')
  return `https://calendar.google.com/calendar/render?${q}`
}
