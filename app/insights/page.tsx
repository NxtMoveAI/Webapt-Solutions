import { ArticleCards } from '@/components/sections/article-cards'
import { MainCta } from '@/components/sections/main-cta'
import { InteriorHero } from '@/components/layout/interior-hero'
import { pageMetadata } from '@/lib/seo'

const description = 'Practical guides to digital strategy, effective websites and business automation.'
export const metadata = pageMetadata('Insights', description, '/insights')
export default function InsightsPage() {
  return <><InteriorHero label="INSIGHTS" title="Ideas, Technology & Business Growth" description={description} crumbs={[{ title: 'Insights' }]} /><section className="section soft"><div className="container"><ArticleCards /></div></section><MainCta /></>
}
