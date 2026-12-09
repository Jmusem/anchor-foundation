import { pictureUrl } from '../remote'

const nairobiToday = (now) => new Date(now + 3 * 3600e3).toISOString().slice(0, 10)
const fmt = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })

/** Today's quote, or the latest earlier one (no quote on rest days such as Sunday). */
export const quoteFor = (quotes, now = Date.now()) => {
  const today = nairobiToday(now)
  return [...quotes].filter((q) => q.date <= today).sort((a, b) => b.date.localeCompare(a.date))[0] || null
}

export function DailyQuote({ quotes }) {
  const q = quoteFor(quotes)
  if (!q) return null
  return (
    <figure className="card dquote">
      <span className="eyebrow">Daily quote · {fmt(q.date)}</span>
      <blockquote>“{q.text}”</blockquote>
      {q.author && <figcaption>{q.author}</figcaption>}
    </figure>
  )
}

export const publishedArticles = (articles, now = Date.now()) =>
  [...articles].filter((a) => a.date <= nairobiToday(now)).sort((a, b) => b.date.localeCompare(a.date))

export function ArticleList({ articles }) {
  return (
    <div className="articles">
      {articles.map((a) => (
        <article key={a.id} className="card article">
          {a.image && <img src={pictureUrl(a.image)} alt="" loading="lazy" />}
          <h3>{a.title}</h3>
          <small>{fmt(a.date)}{a.author ? ` · ${a.author}` : ''}</small>
          {a.body.split(/\n{2,}/).filter(Boolean).map((para, i) => <p key={i}>{para}</p>)}
        </article>
      ))}
    </div>
  )
}
