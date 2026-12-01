import { useEffect, useState } from 'react'
import { APP, DEPARTMENTS, MEET_URL, PROGRAMS } from '../data'
import { photo } from '../assets'
import { countdown, nextGathering } from '../schedule'
import useNow from '../useNow'
import { ArrowRight, Download, Video } from './Icons'

const WORDS = ['Mindset', 'Equipping', 'Empowerment']
const main = photo('programs/sports/anch_sport11')
const side = photo('programs/homevisit/homevisit_9')
const side2 = photo('programs/worship/a')

export default function Hero() {
  const [i, setI] = useState(0)
  const now = useNow()
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((x) => (x + 1) % WORDS.length), 2600)
    return () => clearInterval(t)
  }, [])
  const g = now === null ? null : nextGathering(now)
  const c = g && countdown(g.start, now)

  return (
    <>
      <section className="hero" id="top">
        <div className="orb orb--blue" aria-hidden />
        <div className="orb orb--red" aria-hidden />
        <div className="container hero__grid">
          <div className="hero__text">
            <p className="pill"><span className="dot" aria-hidden /> It’s all about the mindset</p>
            <h1>Empowering communities through <span className="hero__word" key={i}>{WORDS[i]}</span></h1>
            <p className="hero__lead">
              Anchor Foundation lifts lives across Kenya through charity, talent, mentorship, health camps, faith and
              media. Come and be part of the Anchor family.
            </p>
            <div className="hero__cta">
              <a href={APP.url} download="Anchor-Foundation.apk" className="btn btn--blue btn--lg apk-only"><Download size={18} aria-hidden /> Download our app</a>
              <a href="#programs" className="btn btn--ghost btn--lg">Explore our work <ArrowRight size={18} aria-hidden /></a>
            </div>
          </div>
          <div className="hero__art">
            <img className="hero__main" src={main.full} srcSet={`${main.thumb} 640w, ${main.full} 1040w`} sizes="(min-width: 960px) 46vw, 100vw" width={main.w} height={main.h} alt="Members of Anchor Foundation smiling inside an Anchor Foundation photo frame" fetchPriority="high" />
            <img className="hero__float hero__float--a" src={side.thumb} width={side.w} height={side.h} alt="Volunteers serving a meal to children" />
            <img className="hero__float hero__float--b" src={side2.thumb} width={side2.w} height={side2.h} alt="Anchor worship gathering" />
          </div>
        </div>

        <div className="container">
          <div className={`live card ${g?.live ? 'is-live' : ''}`}>
            <div>
              <span className="eyebrow">{g?.live ? 'Live now' : 'Every Thursday · 9:00 – 10:00 PM EAT'}</span>
              <h2>Gathering of Anchors</h2>
            </div>
            <div className="timer" role="timer" aria-label="Time until the next gathering">
              {[['Days', c?.days], ['Hrs', c?.hours], ['Min', c?.mins], ['Sec', c?.secs]].map(([l, v]) => (
                <div key={l}><b>{g?.live ? '00' : v === undefined ? '--' : String(v).padStart(2, '0')}</b><small>{l}</small></div>
              ))}
            </div>
            <a className="btn btn--red btn--lg" href={MEET_URL} target="_blank" rel="noopener noreferrer"><Video size={18} aria-hidden /> Join on Google Meet</a>
          </div>
        </div>
      </section>

      <dl className="stats container">
        {[[DEPARTMENTS.length, 'Departments'], [PROGRAMS.length, 'Programmes'], ['47', 'Counties we can reach'], ['Weekly', 'Thursday gathering']].map(([n, l]) => (
          <div key={l}><dt>{n}</dt><dd>{l}</dd></div>
        ))}
      </dl>
    </>
  )
}
