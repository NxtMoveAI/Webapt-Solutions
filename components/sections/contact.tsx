import { Suspense } from 'react'
import { CalendarCheck } from 'lucide-react'
import { site } from '@/config/site'
import { enquiriesAvailable } from '@/lib/enquiries/provider'
import { ContactEnquiry } from '@/components/forms/contact-enquiry'
import { EnquiryForm } from '@/components/forms/enquiry-form'
import { ContactLinks, SocialLinks } from '@/components/layout/contact-links'
import { SectionHeading } from '@/components/ui/section-heading'

export function ContactSection({ showHeading = true }: { showHeading?: boolean }) {
  const available = enquiriesAvailable()
  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-layout">
        <div>
          {showHeading && (
            <SectionHeading label="LET’S CONNECT" title="Tell Us What You Want to Build" />
          )}
          <p>
            Share the challenge you’re facing, who the solution is for and what you want it to
            accomplish. A project brief helps us understand where to begin.
          </p>
          <ContactLinks />
          {(site.contact.instagram || site.contact.facebook || site.contact.linkedin) && (
            <div className="contact-social">
              <h3>Connect With Us</h3>
              <SocialLinks />
            </div>
          )}
          <div className="contact-prep">
            <CalendarCheck size={22} aria-hidden />
            <div>
              <h3>Preparing your brief</h3>
              <p>Include any deadlines, existing tools, and changes you’d like to see.</p>
            </div>
          </div>
        </div>
        {showHeading ? (
          <EnquiryForm available={available} />
        ) : (
          <Suspense fallback={<EnquiryForm available={available} />}>
            <ContactEnquiry available={available} />
          </Suspense>
        )}
      </div>
    </section>
  )
}
