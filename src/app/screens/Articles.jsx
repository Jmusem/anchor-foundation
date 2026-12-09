import { useContent } from '../../remote'
import { ArticleList, DailyQuote, publishedArticles } from '../../components/Words'
import { TopBar } from '../ui'

export default function Articles() {
  const { articles, quotes } = useContent()
  const list = publishedArticles(articles)
  return (
    <div className="screen">
      <TopBar title="Quote & articles" back="more" />
      <DailyQuote quotes={quotes} />
      {!list.length && <p className="matches__none">Articles will be posted here soon.</p>}
      <ArticleList articles={list} />
    </div>
  )
}
