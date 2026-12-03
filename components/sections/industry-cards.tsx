import Image from 'next/image'
import { industries } from '@/data/industries'
import { TextLink } from '@/components/ui/text-link'

export function IndustryCards() {
  return (
    <div className="grid four industries-grid">
      {industries.map((industry) => (
        <article className="industry-card" key={industry.slug}>
          <div className="industry-photo">
            <Image
              src={'/images/' + industry.slug + '.webp'}
              fill
              sizes="(max-width: 620px) 95vw, (max-width: 990px) 47vw, 25vw"
              alt={industry.alt}
            />
          </div>
          <div className="card-body">
            <h3>{industry.name}</h3>
            <p>{industry.description}</p>
            <p className="industry-example">
              <strong>Example</strong> {industry.example}
            </p>
            <TextLink
              href={'/industries/' + industry.slug}
              label={'Explore industry, ' + industry.name}
            >
              Explore industry
            </TextLink>
          </div>
        </article>
      ))}
    </div>
  )
}
