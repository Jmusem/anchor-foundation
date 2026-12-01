import { MEET_URL } from '../../data'
import { local, nextGathering, pastEvents, upcomingEvents } from '../../schedule'
import useNow from '../../useNow'
import { CalendarPlus, Share2, Video, MapPin, Clock } from '../../components/Icons'
import { addToCalendar, open, share } from '../native'
import { TopBar } from '../ui'

export default function Events() {
  const now = useNow(30000, Date.now)
  const g = nextGathering(now)
  return (
    <div className="screen">
      <TopBar title="Events" back="home" />
      <article className="card event event--weekly">
        <span className="eyebrow">Every week · Online</span>
        <h2>Gathering of Anchors</h2>
        <p><Clock size={14} aria-hidden /> Thursdays, 9:00 – 10:00 PM EAT</p>
        <div className="event__actions">
          <button className="btn btn--red" onClick={() => open(MEET_URL)}><Video size={16} aria-hidden /> Join</button>
          <button className="btn btn--ghost" onClick={() => addToCalendar({ title: 'Gathering of Anchors', start: g.start, end: g.end, venue: MEET_URL, details: `Join: ${MEET_URL}`, weekly: true })}><CalendarPlus size={16} aria-hidden /> Remind weekly</button>
        </div>
      </article>

      <h3 className="title">Upcoming</h3>
      <div className="stack">
        {upcomingEvents(now).map((e) => (
          <article className="card event" key={e.title + e.start}>
            <div className="event__top">
              <span className="date"><b>{local(e.start).getUTCDate()}</b><small>{local(e.start).toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' })}</small></span>
              <div><h2>{e.title}</h2><p>{e.date}</p></div>
            </div>
            <p><Clock size={14} aria-hidden /> {e.time}</p>
            <p><MapPin size={14} aria-hidden /> {e.venue}</p>
            <div className="event__actions">
              <button className="btn btn--blue" onClick={() => addToCalendar(e)}><CalendarPlus size={16} aria-hidden /> Add to calendar</button>
              <button className="btn btn--ghost" onClick={() => share(`${e.title}\n${e.date}\n${e.venue}\nAnchor Foundation`)}><Share2 size={16} aria-hidden /> Share</button>
            </div>
          </article>
        ))}
      </div>

      {pastEvents(now).length > 0 && (
        <>
          <h3 className="title">Recently held</h3>
          <ul className="past">{pastEvents(now).map((e) => <li key={e.start}><strong>{e.title}</strong><small>{e.displayDate} · {e.venue}</small></li>)}</ul>
        </>
      )}
    </div>
  )
}
