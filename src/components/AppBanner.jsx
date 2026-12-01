import { useEffect, useState } from 'react'
import { APP } from '../data'
import { logo } from '../assets'
import { Download, X } from './Icons'

const KEY = 'anchor-app-banner-closed'

// A download prompt for phone visitors. iPhones cannot install the Android app, so they never see it.
export default function AppBanner() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    let closed = false
    try { closed = sessionStorage.getItem(KEY) === '1' } catch { /* private mode */ }
    setShow(!closed && /android/i.test(navigator.userAgent))
  }, [])
  const close = () => {
    setShow(false)
    try { sessionStorage.setItem(KEY, '1') } catch { /* private mode */ }
  }
  if (!show) return null
  return (
    <aside className="appbar" aria-label="Get the Android app">
      <img src={logo} alt="" width="600" height="342" />
      <div><strong>Anchor app</strong><small>Free · {APP.size}</small></div>
      <a className="btn btn--blue btn--sm" href={APP.url} download="Anchor-Foundation.apk" onClick={close}><Download size={15} aria-hidden /> Download</a>
      <button className="icon-btn" aria-label="Close" onClick={close}><X size={16} aria-hidden /></button>
    </aside>
  )
}
