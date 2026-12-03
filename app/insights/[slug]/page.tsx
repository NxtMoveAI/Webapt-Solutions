import { notFound } from 'next/navigation'
import Link from 'next/link'
import { InteriorHero } from '@/components/layout/interior-hero'
import { articles } from '@/data/articles'
import { pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() { return articles.map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const article = articles.find(entry => entry.slug === slug)
  if (!article) notFound()
  const metadata = pageMetadata(article.title, article.summary, '/insights/' + slug)
  return { ...metadata, openGraph: { ...metadata.openGraph, type: 'article' } }
}
export default async function InsightPage({ params }: Props) {
  const { slug } = await params
  const article = articles.find(entry => entry.slug === slug)
  if (!article) notFound()
  const related = articles.filter(entry => entry.slug !== slug).sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category)).slice(0, 3)
  return <article><InteriorHero label={article.category.toUpperCase()} title={article.title} description={article.summary} crumbs={[{ title: 'Insights', href: '/insights' }, { title: article.title }]} />
    <section className="section"><div className="container"><div className="prose">
      {article.sections.map(section => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}
      <h2>Related articles</h2>{related.map(entry => <Link prefetch={false} className="article-link" href={'/insights/' + entry.slug} key={entry.slug}>{entry.title}</Link>)}
    </div></div></section>
  </article>
}
