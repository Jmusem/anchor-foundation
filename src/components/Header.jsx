import { useEffect, useState } from 'react'
import { APP, NAV, SITE } from '../data'
import { logo } from '../assets'
import { useInstall, useScrollSpy } from '../hooks'
import { useContent } from '../remote'
import { Download, Heart, Menu, X } from './Icons'

export default function Header({ onIosHint }) {
  const active = useScrollSpy()
  const { fixtures, merch } = useContent()
  const nav = NAV.filter((n) => (n.href !== '#matches' || fixtures.length) && (n.href !== '#merch' || merch.length))
  const { showIosHint } = useInstall()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey) }
  }, [])

  return (
    <header className={`header ${solid || open ? 'is-solid' : ''}`}>
      <div className="header__bar container">
        <a href="#top" className="brand" aria-label={`${SITE.name} – home`} onClick={() => setOpen(false)}>
          <img src={logo} alt={SITE.name} width="600" height="342" />
        </a>

        <nav id="menu" className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className={active === n.href.slice(1) ? 'is-active' : ''} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
        </nav>

        <div className="header__tools">
          {showIosHint ? (
            <button className="btn btn--blue btn--sm" onClick={onIosHint} aria-label="Install the Anchor Foundation app"><Download size={15} aria-hidden /> App</button>
          ) : (
            <a className="btn btn--blue btn--sm apk-only" href={APP.url} download="Anchor-Foundation.apk" aria-label="Download the Anchor Foundation app"><Download size={15} aria-hidden /> <span>Get app</span></a>
          )}
          <a href="#give" className="btn btn--red btn--sm"><Heart size={15} aria-hidden /> Give</a>
          <button className="icon-btn menu-btn" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>
    </header>
  )
}
