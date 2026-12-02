import { MEET_URL } from '../data'
import { pictureUrl, useContent } from '../remote'
import { googleCalendarUrl, local, nextGathering, pastEvents, upcomingEvents } from '../schedule'
import useNow from '../useNow'
import { CalendarPlus, Clock, MapPin, Video } from './Icons'
import Reveal from './Reveal'

const month = (ms) => local(ms).toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' })

export default function Events() {
  const now = useNow(30000)
  const { events } = useContent()
  const list = now === null ? [] : upcomingEvents(now, events)
  const past = now === null ? [] : pastEvents(now, events).slice(0, 4)
  const g = now === null ? null : nextGathering(now)

  return (
    <section className="section section--alt" id="events">
      <div className="container">
        <Reveal className="head">
          <span className="eyebrow">Join us</span>
          <h2>Upcoming Events</h2>
          <p>Everyone is welcome. Add a date to your calendar so you don’t miss it.</p>
        </Reveal>

        <div className="events">
          <article className="card weekly">
            <span className="eyebrow">Weekly · Online</span>
            <h3>Gathering of Anchors</h3>
            <p><Clock size={16} aria-hidden /> Every Thursday, 9:00 – 10:00 PM EAT</p>
            <div className="weekly__actions">
              <a className="btn btn--red" href={MEET_URL} target="_blank" rel="noopener noreferrer"><Video size={16} aria-hidden /> Join now</a>
              {g && <a className="btn btn--ghost" href={googleCalendarUrl({ title: 'Gathering of Anchors', start: g.start, end: g.end, venue: MEET_URL, details: MEET_URL, weekly: true })} target="_blank" rel="noopener noreferrer"><CalendarPlus size={16} aria-hidden /> Remind me weekly</a>}
            </div>
          </article>

          <ol className="agenda">
            {list.map((e) => (
              <li key={e.title + e.start} className="card">
                <div className="date"><b>{local(e.start).getUTCDate()}</b><span>{month(e.start)}</span></div>
                <div>
                  <h3>{e.title}</h3>
                  <p><Clock size={14} aria-hidden /> {e.date} · {e.time}</p>
                  <p><MapPin size={14} aria-hidden /> {e.venue}</p>
                  {e.description && <p className="agenda__text">{e.description}</p>}
                </div>
                {e.poster && <a className="agenda__poster" href={pictureUrl(e.poster)} target="_blank" rel="noopener noreferrer"><img src={pictureUrl(e.poster)} alt={`Poster: ${e.title}`} loading="lazy" /></a>}
                <a className="icon-btn" href={googleCalendarUrl(e)} target="_blank" rel="noopener noreferrer" aria-label={`Add ${e.title} to calendar`}><CalendarPlus size={18} aria-hidden /></a>
              </li>
            ))}
          </ol>
        </div>

        {past.length > 0 && (
          <div className="past">
            <h3>Recently held</h3>
            <ul>{past.map((e) => <li key={e.start}><strong>{e.title}</strong><span>{e.displayDate} · {e.venue}</span></li>)}</ul>
          </div>
        )}
      </div>
    </section>
  )
}
