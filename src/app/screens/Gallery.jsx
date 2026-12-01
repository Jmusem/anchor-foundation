import { useState } from 'react'
import { GALLERY } from '../../data'
import { photos } from '../../assets'
import { TopBar } from '../ui'

const sets = GALLERY.map((g) => ({ ...g, shots: photos(g.photos) }))

export default function Gallery({ onPhoto }) {
  const [id, setId] = useState(sets[0].id)
  const set = sets.find((s) => s.id === id)
  return (
    <div className="screen">
      <TopBar title="Gallery" back="home" />
      <div className="chips">{sets.map((s) => <button key={s.id} aria-pressed={id === s.id} onClick={() => setId(s.id)}>{s.label}</button>)}</div>
      <div className={`masonry ${id === 'posters' ? 'masonry--posters' : ''}`}>
        {set.shots.map((s, i) => (
          <button key={s.key} onClick={() => onPhoto(set.label, set.shots, i)} aria-label={`Photo ${i + 1}`}><img src={s.thumb} width={s.w} height={s.h} alt="" loading="lazy" /></button>
        ))}
      </div>
    </div>
  )
}
