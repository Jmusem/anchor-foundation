import { PROGRAMS } from '../../data'
import { photos } from '../../assets'
import { ICONS, Play, ArrowUpRight, MessageCircle } from '../../components/Icons'
import { open, whatsapp } from '../native'
import { Row, TopBar, go } from '../ui'

export default function Programs({ id, onPhoto }) {
  const p = PROGRAMS.find((x) => x.id === id)

  if (!p) {
    return (
      <div className="screen">
        <TopBar title="Programmes" back="home" />
        <div className="stack">
          {PROGRAMS.map((x) => <Row key={x.id} icon={ICONS[x.icon]} title={x.title} note={x.tagline} onClick={() => go(`programs/${x.id}`)} />)}
        </div>
      </div>
    )
  }

  const shots = photos(p.photos)
  return (
    <div className="screen">
      <TopBar title={p.title} />
      {shots[0] ? (
        <button className={`cover ${shots.length === 1 ? 'cover--whole' : ''}`} onClick={() => onPhoto(p.title, shots, 0)}><img src={shots[0].full} alt={p.title} /></button>
      ) : (
        <div className="cover cover--blank"><Play size={40} aria-hidden /><strong>Anchor Podcast</strong></div>
      )}
      <span className="eyebrow">{p.tagline}</span>
      <p className="lead">{p.description}</p>
      {p.items && <ul className="ticks">{p.items.map((x) => <li key={x}>{x}</li>)}</ul>}
      {p.groups?.map((g) => (
        <div key={g.name} className="group card"><h4>{g.name}</h4><ul className="tags">{g.items.map((x) => <li key={x}>{x}</li>)}</ul></div>
      ))}
      <div className="stack">
        {p.link && <button className="btn btn--blue btn--lg" onClick={() => open(p.link.url)}>{p.link.label} <ArrowUpRight size={16} aria-hidden /></button>}
        {p.link2 && <button className="btn btn--ghost btn--lg" onClick={() => open(p.link2.url)}>{p.link2.label} <ArrowUpRight size={16} aria-hidden /></button>}
        <button className="btn btn--ghost btn--lg" onClick={() => whatsapp(`Hello Anchor Foundation, I am interested in ${p.title}.`)}><MessageCircle size={18} aria-hidden /> I’m interested</button>
      </div>
      {shots.length > 1 && (
        <>
          <h3 className="title">Photos</h3>
          <div className="grid">{shots.map((s, i) => <button key={s.key} onClick={() => onPhoto(p.title, shots, i)} aria-label={`Photo ${i + 1}`}><img src={s.thumb} alt="" loading="lazy" /></button>)}</div>
        </>
      )}
    </div>
  )
}
