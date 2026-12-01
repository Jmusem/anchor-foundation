import { ChevronLeft, ChevronRight } from '../components/Icons'

export function TopBar({ title, back }) {
  return (
    <header className="bar">
      <button className="icon-btn" aria-label="Back" onClick={() => (window.history.length > 1 && back !== 'home' ? window.history.back() : (window.location.hash = 'home'))}><ChevronLeft size={22} aria-hidden /></button>
      <h1>{title}</h1>
    </header>
  )
}

export function Row({ icon: Icon, title, note, onClick }) {
  return (
    <button className="row card" onClick={onClick}>
      <span className="chip"><Icon size={20} aria-hidden /></span>
      <span className="row__text"><strong>{title}</strong>{note && <small>{note}</small>}</span>
      <ChevronRight size={18} aria-hidden />
    </button>
  )
}

export const go = (path) => { window.location.hash = path }
