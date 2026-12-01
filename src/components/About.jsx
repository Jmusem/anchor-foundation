import { MISSION, PILLARS, VALUES, VISION } from '../data'
import { photo } from '../assets'
import { VALUE_ICONS } from './Icons'
import Reveal from './Reveal'

const img = photo('anchor_5')

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about">
          <Reveal className="about__media">
            <img src={img.full} srcSet={`${img.thumb} 640w, ${img.full} 1600w`} sizes="(min-width: 900px) 45vw, 100vw" width={img.w} height={img.h} alt="Anchor Foundation volunteers preparing a community meal" loading="lazy" />
            <figure className="quote card"><blockquote>“Faith opens eyes that fear tries to blind.”</blockquote><figcaption>Anchor Daily</figcaption></figure>
          </Reveal>
          <div>
            <Reveal className="head head--left">
              <span className="eyebrow">Who we are</span>
              <h2>An anchor for our community</h2>
              <p>We bring people together to care for the vulnerable, mentor the young, grow talent and strengthen faith.</p>
            </Reveal>
            <Reveal className="card statement"><h3>Our Mission</h3><p>{MISSION}</p></Reveal>
            <Reveal className="card statement statement--red" delay={90}><h3>Our Vision</h3><p>{VISION}</p></Reveal>
          </div>
        </div>

        <ol className="pillars">
          {PILLARS.map((p, i) => (
            <Reveal as="li" className="card pillar" key={p.title} delay={i * 80}>
              <span className="pillar__n">0{i + 1}</span><h3>{p.title}</h3><p>{p.text}</p>
            </Reveal>
          ))}
        </ol>

        <ul className="values">
          {VALUES.map((v, i) => {
            const Icon = VALUE_ICONS[i]
            return (
              <Reveal as="li" key={v.title} delay={i * 60}>
                <span className="chip"><Icon size={20} aria-hidden /></span>
                <div><strong>{v.title}</strong><span>{v.text}</span></div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
