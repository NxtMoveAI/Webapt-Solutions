import Image from 'next/image'
import Link from 'next/link'
import { CodeXml, Layers3, ScanLine, Sparkles } from 'lucide-react'
import { principles } from '@/data/company'
import { Checks } from '@/components/ui/checks'
import { SectionHeading } from '@/components/ui/section-heading'

function AboutArtwork() {
  return (
    <div className="about-art" aria-hidden="true">
      <div className="about-grid" />
      <div className="orbit orbit-a" />
      <div className="orbit orbit-b" />
      <div className="orbit orbit-c" />
      <div className="about-node node-a">
        <CodeXml size={23} />
      </div>
      <div className="about-node node-b">
        <Sparkles size={23} />
      </div>
      <div className="about-node node-c">
        <ScanLine size={23} />
      </div>
      <div className="about-node node-d">
        <Layers3 size={23} />
      </div>
      <div className="about-core">
        <Image src="/logos/webapt-logo.svg" width={70} height={77} alt="" unoptimized />
      </div>
    </div>
  )
}

export function AboutSection() {
  return (
    <section className="section about-section" id="about">
      <div className="container split about-split">
        <AboutArtwork />
        <div>
          <SectionHeading
            label="WHO WE ARE?"
            title="Your Technology Partner for a Digital-First World"
          />
          <p>
            At WebApt Solutions, we combine thoughtful design, modern engineering and intelligent
            automation to solve practical business challenges.
          </p>
          <p>
            From establishing your digital presence to automating complex workflows, we build
            technology around how your organisation works.
          </p>
          <Checks items={principles} />
          <Link prefetch={false} className="button secondary" href="/about">
            Discover Our Approach
          </Link>
        </div>
      </div>
    </section>
  )
}
