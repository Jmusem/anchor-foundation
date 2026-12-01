import { DEPARTMENTS, SITE } from '../data'
import { ICONS, ArrowRight } from './Icons'
import Reveal from './Reveal'

const join = (d) => `${SITE.whatsapp}?text=${encodeURIComponent(`Hello Anchor Foundation, I would like to join the ${d} department.`)}`

export default function Departments() {
  return (
    <section className="section" id="departments">
      <div className="container">
        <Reveal className="head">
          <span className="eyebrow">How we are organised</span>
          <h2>Our Seven Departments</h2>
          <p>Seven areas that shape society, each with a head to lead it.</p>
        </Reveal>
        <ol className="departments">
          {DEPARTMENTS.map((d, i) => {
            const Icon = ICONS[d.icon]
            return (
              <Reveal as="li" className="card dept" key={d.title} delay={(i % 4) * 70}>
                <span className="dept__n" aria-hidden>{i + 1}</span>
                <span className="chip"><Icon size={22} aria-hidden /></span>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
                <div className="dept__head"><small>Head</small><strong>{d.head}</strong></div>
                <a href={join(d.title)} target="_blank" rel="noopener noreferrer">Join this department <ArrowRight size={14} aria-hidden /></a>
              </Reveal>
            )
          })}
          <Reveal as="li" className="card dept dept--cta" delay={210}>
            <h3>Find your place</h3>
            <p>Not sure where you fit? Talk to us and we will help you serve where your gift is.</p>
            <a className="btn btn--red" href="#contact">Talk to us</a>
          </Reveal>
        </ol>
      </div>
    </section>
  )
}
