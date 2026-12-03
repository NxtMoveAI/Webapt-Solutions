import Link from 'next/link'
import { Bolt, Layers3, Rocket } from 'lucide-react'
import { engagements } from '@/data/company'
import { enquiriesLinkFor } from '@/lib/enquiries/links'
import { Checks } from '@/components/ui/checks'
import { SectionHeading } from '@/components/ui/section-heading'

const engagementIcons = [Rocket, Bolt, Layers3]

export function EngagementSection() {
  return (
    <section className="section engagement-section">
      <div className="container">
        <SectionHeading
          label="ENGAGEMENT MODELS"
          title="The Right Technology Partnership for Your Business"
          centered
        />
        <div className="grid three engagement-grid">
          {engagements.map((entry, i) => {
            const Icon = engagementIcons[i]
            return (
              <article key={entry.title}>
                <span className="icon-tile">
                  <Icon size={23} aria-hidden />
                </span>
                <h3>{entry.title}</h3>
                <p>{entry.description}</p>
                <Checks items={entry.capabilities} />
                <Link
                  prefetch={false}
                  href={enquiriesLinkFor(entry.service)}
                  className={'button ' + (i === 1 ? 'primary' : 'secondary')}
                >
                  {entry.action}
                </Link>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
