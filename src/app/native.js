// Phone features. Inside the Android app `window.AnchorNative` is provided by MainActivity;
// in a normal browser (for testing) each one falls back to a web equivalent.
import { SITE } from '../data'
import { googleCalendarUrl } from '../schedule'

const bridge = () => window.AnchorNative

export const open = (url) => {
  if (/^(mailto|tel):/.test(url)) window.location.href = url
  else window.open(url, '_blank', 'noopener')
}

export const whatsapp = (message) => open(message ? `${SITE.whatsapp}?text=${encodeURIComponent(message)}` : SITE.whatsapp)

export async function share(text) {
  if (bridge()) return bridge().share(text)
  if (navigator.share) return navigator.share({ text }).catch(() => {})
  await copy(text)
}

export async function copy(text) {
  if (bridge()) return bridge().copy(text)
  try { await navigator.clipboard.writeText(text) } catch { /* the value is visible on screen */ }
}

export function addToCalendar({ title, start, end, venue = '', details = '', weekly = false, allDay = false }) {
  if (bridge()) {
    // Android expects all-day events as midnight UTC of the date, so shift from Kenya time.
    const shift = allDay ? 3 * 36e5 : 0
    return bridge().addToCalendar(title, String(start + shift), String(end + shift), venue, details, weekly ? 'FREQ=WEEKLY;BYDAY=TH' : '', allDay)
  }
  open(googleCalendarUrl({ title, start, end, venue, details, weekly, allDay }))
}
