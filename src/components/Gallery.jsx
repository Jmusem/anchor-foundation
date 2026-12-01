import { useState } from 'react'
import { GALLERY } from '../data'
import { photos } from '../assets'
import Reveal from './Reveal'

const sets = GALLERY.map((g) => ({ ...g, shots: photos(g.photos) }))
const everything = sets.flatMap((s) => s.shots.slice(0, 3))

export default function Gallery({ onOpen }) {
  const [id, setId] = useState('all')
  const [more, setMore] = useState(false)
  const current = sets.find((s) => s.id === id)
  const list = current ? current.shots : everything
  const shown = more ? list : list.slice(0, 12)
  const pick = (x) => { setId(x); setMore(false) }

  return (
    <section className="section" id="gallery">
      <div className="container">
        <Reveal className="head">
          <span className="eyebrow">Gallery</span>
          <h2>Moments That Matter</h2>
          <p>A look at life with the Anchor family.</p>
        </Reveal>
        <div className="tabs tabs--center" aria-label="Filter photos">
          {[{ id: 'all', label: 'All' }, ...sets].map((s) => <button key={s.id} aria-pressed={id === s.id} onClick={() => pick(s.id)}>{s.label}</button>)}
        </div>
        <div className={`gallery ${id === 'posters' ? 'gallery--posters' : ''}`}>
          {shown.map((p, i) => (
            <button key={p.key} onClick={() => onOpen(current?.label || 'Anchor moments', list, i)} aria-label={`Open photo ${i + 1}`}>
              <img src={p.thumb} width={p.w} height={p.h} alt={`Anchor Foundation ${current?.label.toLowerCase() || 'community'} moment`} loading="lazy" />
            </button>
          ))}
        </div>
        {shown.length < list.length && <div className="center"><button className="btn btn--ghost btn--lg" onClick={() => setMore(true)}>Show all {list.length} photos</button></div>}
      </div>
    </section>
  )
}
