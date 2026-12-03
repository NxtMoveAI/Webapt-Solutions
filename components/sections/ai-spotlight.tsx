import Link from 'next/link'
import { Sparkles } from 'lucide-react'
import { SectionHeading } from '@/components/ui/section-heading'
import { Checks } from '@/components/ui/checks'
import { Workflow } from '@/components/showcase/workflow'

export function AiSection() {
  return (
    <section className="section ai-section">
      <div className="container split ai-split">
        <div>
          <SectionHeading label="AI & AUTOMATION" title="Make Your Business Work Smarter with AI" />
          <p>
            Intelligent automation can simplify everyday operations, reduce repetitive work and make
            it easier to follow up with customers.
          </p>
          <Checks
            items={[
              'AI customer support',
              'Lead qualification',
              'Automated follow-ups',
              'Document processing',
              'Business reporting',
              'Workflow automation',
            ]}
          />
          <Link
            prefetch={false}
            className="button primary"
            href="/services/ai-solutions-automation"
          >
            Explore AI Solutions
          </Link>
        </div>
        <div className="workflow-board">
          <div className="workflow-board-title">
            <span className="icon-tile">
              <Sparkles size={19} aria-hidden />
            </span>
            <div>
              <h3>From inbox to insight</h3>
              <p>Illustrative enquiry workflow</p>
            </div>
          </div>
          <Workflow />
        </div>
      </div>
    </section>
  )
}
