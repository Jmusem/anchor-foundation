// Live events, match fixtures and merchandise. Starts from the copy bundled with the site (so the page is
// complete at once and works offline), then swaps in what the team last saved in /admin/.
import { useSyncExternalStore } from 'react'
import seed from '../public/api/seed.json'

const BASE = typeof __API_BASE__ !== 'undefined' ? __API_BASE__ : ''
const ENDPOINT = `${BASE}/api/updates.php`
const CACHE = 'anchor.content'
const EVERY = 5 * 60 * 1000

let content = { articles: [], quotes: [], ...seed }
const listeners = new Set()
let timer = null

const valid = (d) => d && Array.isArray(d.events) && Array.isArray(d.fixtures) && Array.isArray(d.merch)
const withLists = (d) => ({ articles: [], quotes: [], ...d })
function set(next) { content = next; listeners.forEach((l) => l()) }

async function refresh() {
  try {
    const res = await fetch(ENDPOINT, { cache: 'no-store' })
    if (!res.ok) return
    const data = await res.json()
    if (!valid(data)) return
    try { localStorage.setItem(CACHE, JSON.stringify(data)) } catch { /* not remembered */ }
    set(withLists(data))
  } catch { /* offline: keep what is showing */ }
}

function start() {
  try { const saved = JSON.parse(localStorage.getItem(CACHE)); if (valid(saved)) set(withLists(saved)) } catch { /* nothing saved */ }
  refresh()
  timer = setInterval(refresh, EVERY)
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh() })
}

function subscribe(l) {
  listeners.add(l)
  if (!timer && typeof window !== 'undefined') start()
  return () => listeners.delete(l)
}

/** { events, fixtures, merch, updated } */
export const useContent = () => useSyncExternalStore(subscribe, () => content, () => content)

/** Pictures saved by the team are stored on the website; the app needs the full address. */
export const pictureUrl = (path) => (path && path.startsWith('/') ? BASE + path : path || '')
