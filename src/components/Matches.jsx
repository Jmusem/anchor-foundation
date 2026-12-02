import { TEAM } from '../data'
import { matchView } from '../schedule'
import { useContent } from '../remote'
import useNow from '../useNow'
import { MapPin, Trophy } from './Icons'
import Reveal from './Reveal'

export function Fixture({ m }) {
  const done = m.status === 'played'
  return (
    <li className={`fixture ${m.outcome ? `is-${m.outcome.toLowerCase()}` : ''}`}>
      <div className="fixture__when"><b>{m.when}</b><span>{m.status === 'postponed' ? 'Postponed' : m.clock}</span></div>
      <div className="fixture__teams">
        <span className={m.home === TEAM ? 'is-us' : ''}>{m.home}</span>
        <span className="fixture__score">{done ? `${m.homeScore} – ${m.awayScore}` : 'vs'}</span>
        <span className={m.away === TEAM ? 'is-us' : ''}>{m.away}</span>
      </div>
      {(m.competition || m.venue) && <small className="fixture__meta">{m.competition}{m.competition && m.venue ? ' · ' : ''}{m.venue}</small>}
      {m.outcome && <span className="pill">{m.outcome}</span>}
    </li>
  )
}

export function Scoreboard({ m }) {
  return (
    <article className={`card scoreboard ${m.outcome ? `is-${m.outcome.toLowerCase()}` : ''}`} aria-label="Latest result">
      <span className="eyebrow"><Trophy size={14} aria-hidden /> Latest result{m.outcome ? ` · ${m.outcome}` : ''}</span>
      <div className="scoreboard__row">
        <strong className={m.home === TEAM ? 'is-us' : ''}>{m.home}</strong>
        <span className="scoreboard__score">{m.homeScore} <i>–</i> {m.awayScore}</span>
        <strong className={m.away === TEAM ? 'is-us' : ''}>{m.away}</strong>
      </div>
      <p>{m.competition}</p>
      <p>{m.when} · {m.clock}{m.venue && <> · <MapPin size={13} aria-hidden /> {m.venue}</>}</p>
    </article>
  )
}

export function Record({ record, played }) {
  return (
    <ul className="record" aria-label="Season so far">
      {[['Played', played], ['Won', record.won], ['Drawn', record.drawn], ['Lost', record.lost]].map(([l, v]) => <li key={l}><b>{v}</b><span>{l}</span></li>)}
    </ul>
  )
}

export default function Matches() {
  const { fixtures } = useContent()
  const now = useNow(60000)
  if (!fixtures.length || now === null) return null
  const { results, upcoming, record, played } = matchView(now, fixtures)
  const comp = (results[0] || upcoming[0])?.competition

  return (
    <section className="section" id="matches">
      <div className="container">
        <Reveal className="head">
          <span className="eyebrow">{TEAM}</span>
          <h2>Matches &amp; Results</h2>
          <p>{comp ? `${comp}. ` : ''}Come and cheer the team on. Fixtures and scores are updated after every game.</p>
        </Reveal>
        <div className="matches">
          <div>
            {results[0] && <Scoreboard m={results[0]} />}
            {played > 0 && <Record record={record} played={played} />}
          </div>
          <div>
            <h3 className="matches__h">Next fixtures</h3>
            {upcoming.length ? <ol className="fixtures">{upcoming.map((m) => <Fixture key={m.id} m={m} />)}</ol> : <p className="matches__none">The next fixture will be posted here soon.</p>}
            {results.length > 1 && (
              <>
                <h3 className="matches__h">Earlier results</h3>
                <ol className="fixtures">{results.slice(1).map((m) => <Fixture key={m.id} m={m} />)}</ol>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
