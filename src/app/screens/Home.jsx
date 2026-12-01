import { CEO, MEET_URL, PROGRAMS, SITE, SOCIALS } from '../../data'
import { logo, photo } from '../../assets'
import { countdown, local, nextGathering, upcomingEvents } from '../../schedule'
import useNow from '../../useNow'
import { ICONS, Video, Heart, CalendarPlus, MessageCircle, Phone, Play, UserPlus, Share2, ChevronRight, MapPin } from '../../components/Icons'
import { addToCalendar, open, share, whatsapp } from '../native'
import { go } from '../ui'

const covers = Object.fromEntries(PROGRAMS.filter((p) => p.photos.length).map((p) => [p.id, photo(p.photos[0]).thumb]))
const ceo = photo('ceo')
const greeting = (h) => (h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening')

export default function Home() {
  const now = useNow(1000, Date.now)
  const g = nextGathering(now)
  const c = countdown(g.start, now)
  const next = upcomingEvents(now)[0]

  const actions = [
    { label: 'Join meet', icon: Video, tone: 'red', run: () => open(MEET_URL) },
    { label: 'Give', icon: Heart, tone: 'red', run: () => go('give') },
    { label: 'Remind me', icon: CalendarPlus, run: () => addToCalendar({ title: 'Gathering of Anchors', start: g.start, end: g.end, venue: MEET_URL, details: `Join: ${MEET_URL}`, weekly: true }) },
    { label: 'WhatsApp', icon: MessageCircle, tone: 'green', run: () => whatsapp('Hello Anchor Foundation,') },
    { label: 'Call us', icon: Phone, run: () => open(SITE.phoneHref) },
    { label: 'Podcast', icon: Play, run: () => open(SOCIALS[3].url) },
    { label: 'Join us', icon: UserPlus, run: () => go('departments') },
    { label: 'Share', icon: Share2, run: () => share(`Join Anchor Foundation: ${SITE.url}\nGathering of Anchors every Thursday 9–10 PM EAT: ${MEET_URL}`) },
  ]

  return (
    <div className="screen">
      <header className="hello">
        <span className="badge"><img src={logo} alt={SITE.name} width="600" height="342" /></span>
        <div><small>{greeting(local(now).getUTCHours())}</small><strong>Anchor family</strong></div>
      </header>

      <section className={`gathering ${g.live ? 'is-live' : ''}`} aria-label="Gathering of Anchors">
        <p className="gathering__tag"><span className="dot" aria-hidden /> {g.live ? 'Live now' : 'Next gathering'}</p>
        <h2>Gathering of Anchors</h2>
        <p>Thursdays · 9:00 – 10:00 PM EAT</p>
        {!g.live && (
          <div className="clock" role="timer">
            {[['days', c.days], ['hrs', c.hours], ['min', c.mins], ['sec', c.secs]].map(([l, v]) => <div key={l}><b>{String(v).padStart(2, '0')}</b><small>{l}</small></div>)}
          </div>
        )}
        <button className="btn btn--red btn--lg" onClick={() => open(MEET_URL)}><Video size={18} aria-hidden /> {g.live ? 'Join now' : 'Open meeting link'}</button>
      </section>

      <h3 className="title">Quick actions</h3>
      <div className="quick">
        {actions.map(({ label, icon: Icon, tone, run }) => (
          <button key={label} onClick={run} className={tone ? `is-${tone}` : ''}>
            <span><Icon size={22} aria-hidden /></span>{label}
          </button>
        ))}
      </div>

      <h3 className="title">Explore <button onClick={() => go('programs')}>See all</button></h3>
      <div className="strip">
        {PROGRAMS.map((p) => {
          const Icon = ICONS[p.icon]
          return (
            <button key={p.id} className="tile" onClick={() => go(`programs/${p.id}`)}>
              {covers[p.id] ? <img src={covers[p.id]} alt="" loading="lazy" /> : <span className="tile__blank"><Play size={30} aria-hidden /></span>}
              <span className="tile__label"><Icon size={14} aria-hidden /> {p.title}</span>
            </button>
          )
        })}
      </div>

      {next && (
        <>
          <h3 className="title">Coming up <button onClick={() => go('events')}>Calendar</button></h3>
          <button className="row card" onClick={() => go('events')}>
            <span className="date"><b>{local(next.start).getUTCDate()}</b><small>{local(next.start).toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' })}</small></span>
            <span className="row__text"><strong>{next.title}</strong><small><MapPin size={12} aria-hidden /> {next.venue}</small></span>
            <ChevronRight size={18} aria-hidden />
          </button>
        </>
      )}
      <h3 className="title">Leadership</h3>
      <button className="row card" onClick={() => go('about')}>
        <img className="face" src={ceo.thumb} alt="" />
        <span className="row__text"><strong>{CEO.name || CEO.title}</strong><small>{CEO.name ? CEO.title : SITE.name}</small></span>
        <ChevronRight size={18} aria-hidden />
      </button>
      <p className="motto">Mindset · Equipping · Empowerment</p>
    </div>
  )
}
