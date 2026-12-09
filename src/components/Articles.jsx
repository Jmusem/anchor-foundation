import { useContent } from '../remote'
import { ArticleList, DailyQuote, publishedArticles } from './Words'
import Reveal from './Reveal'

export default function Articles() {
  const { articles, quotes } = useContent()
  const list = publishedArticles(articles)
  if (!list.length && !quotes.length) return null
  return (
    <section className="section" id="articles">
      <div className="container">
        <Reveal className="head">
          <span className="eyebrow">From the Anchor team</span>
          <h2>Daily Quote &amp; Articles</h2>
        </Reveal>
        <DailyQuote quotes={quotes} />
        <ArticleList articles={list} />
      </div>
    </section>
  )
}
