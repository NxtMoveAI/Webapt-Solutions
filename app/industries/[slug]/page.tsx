import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { InteriorHero } from '@/components/layout/interior-hero'
import { Checks } from '@/components/ui/checks'
import { SectionHeading } from '@/components/ui/section-heading'
import { industries } from '@/data/industries'
import { pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() { return industries.map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const industry = industries.find(entry => entry.slug === slug)
  if (!industry) notFound()
  return pageMetadata(industry.name, industry.description, '/industries/' + slug)
}
export default async function IndustryPage({ params }: Props) {
  const { slug } = await params
  const industry = industries.find(entry => entry.slug === slug)
  if (!industry) notFound()
  return <>
    <InteriorHero label="INDUSTRIES" title={industry.name} description={industry.description} crumbs={[{ title: 'Industries', href: '/industries' }, { title: industry.name }]}>
      <Link prefetch={false} className="button primary" href="/contact">Discuss your project</Link>
    </InteriorHero>
    <section className="section"><div className="container split detail-layout">
      <div><SectionHeading title="What We Could Build" /><p>{industry.example}</p><Checks items={industry.priorities} /></div>
      <div className="interior-photo"><Image src={'/images/' + industry.slug + '.webp'} alt={industry.alt} fill sizes="(max-width: 760px) 92vw, 48vw" /></div>
    </div></section>
  </>
}
