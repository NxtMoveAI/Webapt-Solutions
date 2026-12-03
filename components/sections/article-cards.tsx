import { Braces, Flag, Handshake, Layers3, ScanLine, Sparkles } from 'lucide-react'
import { articles } from '@/data/articles'
import { TextLink } from '@/components/ui/text-link'

const articleIcons = [ScanLine, Sparkles, Braces, Handshake, Layers3, Flag]

export function ArticleCards({ limit }: { limit?: number }) {
  return (
    <div className="grid three article-grid">
      {articles.slice(0, limit).map((article, index) => {
        const Icon = articleIcons[index]
        return (
          <article className="article-card" key={article.slug}>
            <div className={'article-art article-art-' + (index % 3)} aria-hidden="true">
              <div />
              <span>
                <Icon size={43} strokeWidth={1.35} />
              </span>
            </div>
            <div className="card-body">
              <p className="content-tag">{article.category}</p>
              <h3>{article.title}</h3>
              <p>{article.summary}</p>
              <TextLink href={'/insights/' + article.slug} label={'Read article, ' + article.title}>
                Read article
              </TextLink>
            </div>
          </article>
        )
      })}
    </div>
  )
}
