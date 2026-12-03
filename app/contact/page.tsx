import { ContactSection } from '@/components/sections/contact'
import { InteriorHero } from '@/components/layout/interior-hero'
import { pageMetadata } from '@/lib/seo'

const description = 'Tell WebApt Solutions about your goals and the website, application or workflow you want to build.'
export const metadata = pageMetadata('Contact', description, '/contact')

export default function ContactPage() {
  return <><InteriorHero label="LET’S CONNECT" title="Tell Us What You Want to Build" description={description} crumbs={[{ title: 'Contact' }]} /><ContactSection showHeading={false} /></>
}
