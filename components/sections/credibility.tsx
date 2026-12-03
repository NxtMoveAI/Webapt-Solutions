import Image from 'next/image'
import { approvedTechnologies } from '@/config/site'
import { testimonials } from '@/data/company'
import { SectionHeading } from '@/components/ui/section-heading'

export function TechnologySection() {
  if (!approvedTechnologies.length) return null
  return (
    <section className="section soft">
      <div className="container">
        <SectionHeading title="Built with Modern Technology" centered />
        <ul className="technology-list">
          {approvedTechnologies.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function TestimonialSection() {
  if (!testimonials.length) return null
  return (
    <section className="section soft">
      <div className="container">
        <SectionHeading title="What Our Clients Say" centered />
        <div className="grid three">
          {testimonials.map((person) => (
            <figure className="testimonial" key={person.name + person.company}>
              <blockquote>{person.quote}</blockquote>
              <figcaption>
                <Image src={person.photograph} width={48} height={48} alt="" />
                <div>
                  <b>{person.name}</b>
                  <p>
                    {person.designation}, {person.company} · {person.projectCategory}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
