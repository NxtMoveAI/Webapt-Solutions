import { InteriorHero } from '@/components/layout/interior-hero'
import { ServiceCards } from '@/components/sections/service-cards'
import { MainCta } from '@/components/sections/main-cta'
import { pageMetadata } from '@/lib/seo'

const description = 'Explore website development, AI automation, custom software, design and business integrations from WebApt Solutions.'
export const metadata = pageMetadata('Services', description, '/services')
export default function ServicesPage() {
  return <><InteriorHero label="WHAT WE DO" title="Technology Solutions Built Around Your Business" description={description} crumbs={[{ title: 'Services' }]} /><section className="section soft"><div className="container"><ServiceCards /></div></section><MainCta /></>
}
