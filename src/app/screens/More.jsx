import { CEO, DEPARTMENTS, MISSION, SITE, SOCIALS, VALUES, VISION } from '../../data'
import { logo, photo } from '../../assets'
import { ICONS, SOCIAL_ICONS, Users, Heart, Info, Mail, Phone, MessageCircle, Globe, Share2, UserPlus, Shirt, KeyRound } from '../../components/Icons'
import { open, share, whatsapp } from '../native'
import { Row, TopBar, go } from '../ui'

export function Departments() {
  return (
    <div className="screen">
      <TopBar title="Departments" />
      <p className="lead">Seven areas that shape society. Tap Join to tell us where you want to serve.</p>
      <div className="stack">
        {DEPARTMENTS.map((d, i) => {
          const Icon = ICONS[d.icon]
          return (
            <article className="card dept" key={d.title}>
              <div className="dept__top"><span className="chip"><Icon size={20} aria-hidden /></span><h2>{i + 1}. {d.title}</h2></div>
              <p>{d.text}</p>
              <div className="dept__foot">
                <span><small>Head</small><strong>{d.head}</strong></span>
                <button className="btn btn--blue btn--sm" onClick={() => whatsapp(`Hello Anchor Foundation, I would like to join the ${d.title} department.`)}><UserPlus size={15} aria-hidden /> Join</button>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

const ceo = photo('ceo')

export function About() {
  return (
    <div className="screen">
      <TopBar title="About us" />
      <span className="badge badge--big"><img src={logo} alt={SITE.name} width="600" height="342" /></span>
      <article className="card ceo">
        <img src={ceo.full} width={ceo.w} height={ceo.h} alt={CEO.name || CEO.title} />
        <div><span className="eyebrow">Leadership</span><h2>{CEO.name || CEO.title}</h2>{CEO.name && <strong>{CEO.title}</strong>}<p>{CEO.text}</p></div>
      </article>
      <article className="card text"><span className="eyebrow">Our mission</span><p>{MISSION}</p></article>
      <article className="card text"><span className="eyebrow">Our vision</span><p>{VISION}</p></article>
      <h3 className="title">Our values</h3>
      <div className="stack">{VALUES.map((v) => <article className="card text" key={v.title}><strong>{v.title}</strong><p>{v.text}</p></article>)}</div>
    </div>
  )
}

export default function More() {
  return (
    <div className="screen">
      <TopBar title="More" back="home" />
      <div className="stack">
        <Row icon={Users} title="Departments" note="Our seven departments and their heads" onClick={() => go('departments')} />
        <Row icon={Info} title="About us" note="Mission, vision and values" onClick={() => go('about')} />
        <Row icon={Info} title="Daily quote & articles" note="Words from the Anchor team" onClick={() => go('articles')} />
        <Row icon={Shirt} title="Merchandise" note="Wear the Anchor" onClick={() => go('merch')} />
        <Row icon={Heart} title="Give" note={`M-Pesa till ${SITE.till}`} onClick={() => go('give')} />
      </div>
      <h3 className="title">Anchor team</h3>
      <div className="stack">
        <Row icon={KeyRound} title="Team sign in" note="Post quotes and articles, update matches, events, merchandise and team members" onClick={() => open(`${SITE.url}/admin/`)} />
      </div>
      <h3 className="title">Contact</h3>
      <div className="stack">
        <Row icon={MessageCircle} title="WhatsApp" note={SITE.phone} onClick={() => whatsapp('Hello Anchor Foundation,')} />
        <Row icon={Phone} title="Call" note={SITE.phone} onClick={() => open(SITE.phoneHref)} />
        <Row icon={Mail} title="Email" note={SITE.email} onClick={() => open(`mailto:${SITE.email}`)} />
        <Row icon={Globe} title="Website" note={SITE.url.replace('https://', '')} onClick={() => open(SITE.url)} />
        <Row icon={Share2} title="Share the app" note="Invite a friend" onClick={() => share(`Get the Anchor Foundation app: ${SITE.url}/#app`)} />
      </div>
      <h3 className="title">Follow us</h3>
      <div className="socials">
        {SOCIALS.map((s) => { const Icon = SOCIAL_ICONS[s.key]; return <button key={s.key} onClick={() => open(s.url)}><Icon size={22} aria-hidden /><small>{s.name}</small></button> })}
      </div>
      <p className="motto">{SITE.address}</p>
    </div>
  )
}
