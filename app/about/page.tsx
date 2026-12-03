import { AboutSection } from '@/components/sections/about'
import { AdvantageSection } from '@/components/sections/advantage'
import { MainCta } from '@/components/sections/main-cta'
import { ProcessSection } from '@/components/sections/process'
import { InteriorHero } from '@/components/layout/interior-hero'
import { pageMetadata } from '@/lib/seo'

const description = 'Get to know WebApt Solutions and how we work with businesses to design, build and improve digital products.'
export const metadata = pageMetadata('About Us', description, '/about')

export default function AboutPage() {
  return <><InteriorHero label="ABOUT US" title="Technology Built Around Your Business" description={description} crumbs={[{ title: 'About Us' }]} /><AboutSection /><AdvantageSection /><ProcessSection /><MainCta /></>
}
