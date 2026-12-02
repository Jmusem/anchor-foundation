import { SITE } from '../../data'
import { pictureUrl, useContent } from '../../remote'
import { MessageCircle } from '../../components/Icons'
import { whatsapp } from '../native'
import { TopBar } from '../ui'

export default function Merch() {
  const { merch } = useContent()
  return (
    <div className="screen">
      <TopBar title="Merchandise" back="more" />
      {!merch.length && <p className="matches__none">Merchandise is coming soon.</p>}
      <ul className="merch">
        {merch.map((m) => (
          <li key={m.id} className="card merch__item">
            {m.photo && <img src={pictureUrl(m.photo)} alt={m.name} loading="lazy" />}
            <div>
              <h3>{m.name}</h3>
              {m.price && <strong className="merch__price">{m.price}</strong>}
              {m.description && <p>{m.description}</p>}
              {m.available
                ? <button className="btn btn--green btn--sm" onClick={() => whatsapp(`Hello ${SITE.name}, I would like to order: ${m.name}`)}><MessageCircle size={15} aria-hidden /> Order on WhatsApp</button>
                : <span className="pill">Sold out</span>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
