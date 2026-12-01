import { useState } from 'react'
import { PROGRAMS } from '../data'
import { photos } from '../assets'
import { ICONS, Images, ArrowUpRight, Play } from './Icons'
import Reveal from './Reveal'

const programs = PROGRAMS.map((p) => ({ ...p, shots: photos(p.photos) }))

export default function Programs({ onOpen }) {
  const [id, setId] = useState(programs[0].id)
  return (
    <section className="section section--alt" id="programs">
      <div className="container">
        <Reveal className="head">
          <span className="eyebrow">What we do</span>
          <h2>Our Programmes</h2>
          <p>From the football pitch to the children’s home, every programme is built to lift people up.</p>
        </Reveal>

        <div className="tabs" role="tablist" aria-label="Programmes">
          {programs.map((p) => {
            const Icon = ICONS[p.icon]
            return (
              <button key={p.id} id={`tab-${p.id}`} role="tab" aria-selected={id === p.id} aria-controls={`panel-${p.id}`} onClick={() => setId(p.id)}>
                <Icon size={18} aria-hidden /> {p.title}
              </button>
            )
          })}
        </div>

        {/* every panel stays in the page (good for search engines); only the chosen one is shown */}
        {programs.map((p) => (
          <article key={p.id} id={`panel-${p.id}`} role="tabpanel" aria-labelledby={`tab-${p.id}`} className="card program" hidden={id !== p.id}>
            <div className="program__body">
              <span className="eyebrow">{p.tagline}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              {p.items && <ul className="ticks">{p.items.map((x) => <li key={x}>{x}</li>)}</ul>}
              {p.groups && (
                <div className="groups">
                  {p.groups.map((g) => (
                    <div key={g.name}><h4>{g.name}</h4><ul className="tags">{g.items.map((x) => <li key={x}>{x}</li>)}</ul></div>
                  ))}
                </div>
              )}
              <div className="program__actions">
                {p.link && <a className="btn btn--blue" href={p.link.url} target="_blank" rel="noopener noreferrer">{p.link.label} <ArrowUpRight size={16} aria-hidden /></a>}
                {p.link2 && <a className="btn btn--ghost" href={p.link2.url} target="_blank" rel="noopener noreferrer">{p.link2.label}</a>}
                {p.shots.length > 0 && <button className="btn btn--ghost" onClick={() => onOpen(p.title, p.shots, 0)}><Images size={16} aria-hidden /> View photos ({p.shots.length})</button>}
              </div>
            </div>
            {p.shots.length > 0 ? (
              <div className={`mosaic mosaic--${Math.min(3, p.shots.length)}`}>
                {p.shots.slice(0, 3).map((s, i) => (
                  <button key={s.key} onClick={() => onOpen(p.title, p.shots, i)} aria-label={`Open ${p.title} photo ${i + 1}`}>
                    <img src={i === 0 ? s.full : s.thumb} width={s.w} height={s.h} alt={`${p.title} – Anchor Foundation`} loading="lazy" />
                  </button>
                ))}
              </div>
            ) : (
              <a className="podcast" href={p.link.url} target="_blank" rel="noopener noreferrer" aria-label="Watch the Anchor Podcast">
                <span><Play size={34} aria-hidden /></span><strong>Anchor Podcast</strong><small>YouTube · Facebook</small>
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
