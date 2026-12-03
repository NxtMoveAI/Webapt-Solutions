import { Aperture, Braces, Handshake, MessagesSquare, ShieldCheck, Target } from 'lucide-react'
import { advantages } from '@/data/company'
import { SectionHeading } from '@/components/ui/section-heading'

const advantageIcons = [Target, Aperture, Braces, MessagesSquare, ShieldCheck, Handshake]

export function AdvantageSection() {
  return (
    <section className="section dark advantage-section">
      <div className="container">
        <SectionHeading
          label="THE WEBAPT ADVANTAGE"
          title="More Than Developers. Your Digital Growth Partners."
          centered
        />
        <div className="grid three advantage-grid">
          {advantages.map(({ title, description }, index) => {
            const Icon = advantageIcons[index]
            return (
              <article key={title}>
                <span className="icon-tile">
                  <Icon size={21} aria-hidden />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
