import { Portfolio } from '@/components/showcase/portfolio-grid'
import { MainCta } from '@/components/sections/main-cta'
import { InteriorHero } from '@/components/layout/interior-hero'
import { pageMetadata } from '@/lib/seo'

const description = 'Explore original concepts for business websites, applications and automation workflows.'
export const metadata = pageMetadata('Our Work', description, '/portfolio')
export default function PortfolioPage() {
  return <><InteriorHero label="OUR WORK" title="Ideas Transformed into Digital Experiences" description={description} crumbs={[{ title: 'Our Work' }]} /><section className="section soft"><div className="container"><Portfolio /></div></section><MainCta /></>
}
