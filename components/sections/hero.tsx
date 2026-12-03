import Link from 'next/link'
import { HeroArtwork } from '@/components/showcase/hero-artwork'

export function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">
            <span />
            TECHNOLOGY. INNOVATION. TRANSFORMATION.
          </p>
          <h1>
            <span>Building Digital Experiences.</span>
            <em>Engineering Business Growth.</em>
          </h1>
          <p className="hero-description">
            We design, develop and deliver intelligent digital solutions that help businesses build
            a stronger online presence, simplify operations and scale with confidence.
          </p>
          <div className="hero-actions">
            <Link prefetch={false} href="#contact" className="button primary">
              Let&apos;s Discuss Your Project
            </Link>
            <Link prefetch={false} href="#solutions" className="button secondary">
              Explore Our Solutions
            </Link>
          </div>
        </div>
        <HeroArtwork />
      </div>
    </section>
  )
}
