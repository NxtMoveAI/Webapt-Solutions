import Link from 'next/link'
import { notFound } from 'next/navigation'
import { InteriorHero } from '@/components/layout/interior-hero'
import { JsonLd } from '@/components/seo/json-ld'
import { Checks } from '@/components/ui/checks'
import { SectionHeading } from '@/components/ui/section-heading'
import { TextLink } from '@/components/ui/text-link'
import { site } from '@/config/site'
import { services } from '@/data/services'
import { enquiriesLinkFor } from '@/lib/enquiries/links'
import { pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() { return services.map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const service = services.find(entry => entry.slug === slug)
  if (!service) notFound()
  return pageMetadata(service.name, service.description, '/services/' + slug)
}
export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = services.find(entry => entry.slug === slug)
  if (!service) notFound()
  return <>
    <InteriorHero label="SERVICES" title={service.name} description={service.description} crumbs={[{ title: 'Services', href: '/services' }, { title: service.name }]}>
      <Link prefetch={false} className="button primary" href={enquiriesLinkFor(service.enquiry)}>Discuss this service</Link>
    </InteriorHero>
    <section className="section"><div className="container split detail-layout">
      <div><SectionHeading title="How We Can Help" /><p>{service.overview}</p><TextLink href="/services">Explore all services</TextLink></div>
      <aside className="detail-aside"><h2>Capabilities</h2><Checks items={service.capabilities} /></aside>
    </div></section>
    <JsonLd value={{ '@context': 'https://schema.org', '@type': 'Service', name: service.name, description: service.description, provider: { '@type': 'Organization', name: site.name, url: site.url } }} />
  </>
}
