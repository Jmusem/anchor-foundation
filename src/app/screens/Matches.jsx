import { TEAM } from '../../data'
import { matchView } from '../../schedule'
import { useContent } from '../../remote'
import useNow from '../../useNow'
import { Fixture, Record, Scoreboard } from '../../components/Matches'
import { TopBar } from '../ui'

export default function Matches() {
  const { fixtures } = useContent()
  const now = useNow(60000, Date.now)
  const { results, upcoming, record, played } = matchView(now, fixtures)
  return (
    <div className="screen">
      <TopBar title={`${TEAM} matches`} back="events" />
      {results[0] && <Scoreboard m={results[0]} />}
      {played > 0 && <Record record={record} played={played} />}
      <h3 className="title">Next fixtures</h3>
      {upcoming.length ? <ol className="fixtures">{upcoming.map((m) => <Fixture key={m.id} m={m} />)}</ol> : <p className="matches__none">The next fixture will be posted here soon.</p>}
      {results.length > 1 && (<><h3 className="title">Earlier results</h3><ol className="fixtures">{results.slice(1).map((m) => <Fixture key={m.id} m={m} />)}</ol></>)}
    </div>
  )
}
