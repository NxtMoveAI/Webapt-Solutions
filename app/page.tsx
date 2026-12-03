import Link from 'next/link'
import { site } from '@/config/site'
import { Portfolio } from '@/components/showcase/portfolio-grid'
import { Showcase } from '@/components/showcase/solution-tabs'
import { HeroSection } from '@/components/sections/hero'
import { CapabilityStrip } from '@/components/sections/capability-strip'
import { SectionHeading } from '@/components/ui/section-heading'
import { ServiceCards } from '@/components/sections/service-cards'
import { AboutSection } from '@/components/sections/about'
import { AdvantageSection } from '@/components/sections/advantage'
import { AiSection } from '@/components/sections/ai-spotlight'
import { ArticleCards } from '@/components/sections/article-cards'
import { ContactSection } from '@/components/sections/contact'
import { EngagementSection } from '@/components/sections/engagement'
import { FaqAccordion } from '@/components/sections/faq'
import { IndustryCards } from '@/components/sections/industry-cards'
import { MainCta } from '@/components/sections/main-cta'
import { ProcessSection } from '@/components/sections/process'
import { TechnologySection, TestimonialSection } from '@/components/sections/credibility'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(site.title, site.description, '/')

export default function Home() {
  return <>
    <HeroSection />
    <CapabilityStrip />
    <AboutSection />
    <section className="section soft" id="services"><div className="container">
      <SectionHeading label="WHAT WE DO" title="Technology Solutions Built Around Your Business" description="From powerful websites to intelligent business automation, we deliver solutions designed to solve real challenges and create lasting value." />
      <ServiceCards />
    </div></section>
    <section className="section" id="industries"><div className="container">
      <SectionHeading label="INDUSTRIES" title="Different Industries. Tailored Technology Solutions." />
      <IndustryCards />
    </div></section>
    <section className="section soft" id="solutions"><div className="container">
      <SectionHeading label="SOLUTIONS SHOWCASE" title="See What Technology Can Do for Your Business" centered />
      <Showcase />
    </div></section>
    <AdvantageSection />
    <ProcessSection />
    <section className="section soft" id="work"><div className="container">
      <SectionHeading label="OUR WORK" title="Ideas Transformed into Digital Experiences" description="See how we approach common business challenges through original concept demonstrations." />
      <Portfolio />
    </div></section>
    <AiSection />
    <EngagementSection />
    <TechnologySection />
    <TestimonialSection />
    <section className="section soft" id="insights"><div className="container">
      <div className="section-heading-row"><SectionHeading label="INSIGHTS" title="Ideas, Technology & Business Growth" /><Link prefetch={false} href="/insights" className="button secondary">View all insights</Link></div>
      <ArticleCards limit={3} />
    </div></section>
    <section className="section faq-section"><div className="container faq-layout"><SectionHeading title="Frequently Asked Questions" description="Answers to common questions about working with WebApt Solutions." /><FaqAccordion /></div></section>
    <MainCta />
    <ContactSection />
  </>
}
