import { InteriorHero } from '@/components/layout/interior-hero'
import { IndustryCards } from '@/components/sections/industry-cards'
import { MainCta } from '@/components/sections/main-cta'
import { pageMetadata } from '@/lib/seo'

const description = 'Explore ways websites, software and automation could support your industry.'
export const metadata = pageMetadata('Industries', description, '/industries')
export default function IndustriesPage() {
  return <><InteriorHero label="INDUSTRIES" title="Different Industries. Tailored Technology Solutions." description={description} crumbs={[{ title: 'Industries' }]} /><section className="section"><div className="container"><IndustryCards /></div></section><MainCta /></>
}
