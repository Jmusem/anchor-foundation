import { SITE } from '../data'
import { pictureUrl, useContent } from '../remote'
import { MessageCircle } from './Icons'
import Reveal from './Reveal'

export default function Merch() {
  const { merch } = useContent()
  if (!merch.length) return null
  return (
    <section className="section section--alt" id="merch">
      <div className="container">
        <Reveal className="head">
          <span className="eyebrow">Wear the Anchor</span>
          <h2>Our Merchandise</h2>
          <p>Every purchase supports our work in the community. Order on WhatsApp.</p>
        </Reveal>
        <ul className="merch">
          {merch.map((m) => (
            <li key={m.id} className="card merch__item">
              {m.photo && <img src={pictureUrl(m.photo)} alt={m.name} loading="lazy" />}
              <div>
                <h3>{m.name}</h3>
                {m.price && <strong className="merch__price">{m.price}</strong>}
                {m.description && <p>{m.description}</p>}
                {m.available
                  ? <a className="btn btn--green btn--sm" href={`${SITE.whatsapp}?text=${encodeURIComponent(`Hello Anchor Foundation, I would like to order: ${m.name}`)}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={15} aria-hidden /> Order on WhatsApp</a>
                  : <span className="pill">Sold out</span>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
