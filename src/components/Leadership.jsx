import { CEO, SITE } from '../data'
import { photo } from '../assets'
import { MessageCircle } from './Icons'
import Reveal from './Reveal'

const img = photo('ceo')

export default function Leadership() {
  return (
    <section className="section section--alt" id="leadership">
      <div className="container leader">
        <Reveal className="leader__photo">
          <img src={img.full} srcSet={`${img.thumb} 640w, ${img.full} 1024w`} sizes="(min-width: 800px) 380px, 90vw" width={img.w} height={img.h} alt={`${CEO.name || 'The Chief Executive Officer'} of Anchor Foundation`} loading="lazy" />
        </Reveal>
        <Reveal className="leader__text" delay={90}>
          <span className="eyebrow">Leadership</span>
          <h2>{CEO.name || CEO.title}</h2>
          {CEO.name && <p className="leader__role">{CEO.title}, {SITE.name}</p>}
          <p>{CEO.text}</p>
          <a className="btn btn--blue btn--lg" href={`${SITE.whatsapp}?text=${encodeURIComponent('Hello Anchor Foundation, I would like to reach the CEO.')}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden /> Reach the CEO’s office</a>
        </Reveal>
      </div>
    </section>
  )
}
