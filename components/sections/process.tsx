import { Aperture, CodeXml, Compass, Headphones, Lightbulb, Rocket } from 'lucide-react'
import { process } from '@/data/company'
import { SectionHeading } from '@/components/ui/section-heading'

const processIcons = [Compass, Lightbulb, Aperture, CodeXml, Rocket, Headphones]

export function ProcessSection() {
  return (
    <section className="section process-section" id="process">
      <div className="container">
        <SectionHeading label="HOW WE WORK" title="From Your Idea to Real-World Impact" centered />
        <ol className="process-timeline">
          {process.map(({ title, description }, index) => {
            const Icon = processIcons[index]
            return (
              <li key={title}>
                <span className="process-icon">
                  <Icon size={21} aria-hidden />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
