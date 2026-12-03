import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { site } from '@/config/site'

export function MainCta() {
  return (
    <section className="main-cta">
      <div className="container">
        <div className="cta-panel">
          <div>
            <h2>Have an Idea? Let&apos;s Build It Together.</h2>
            <p>
              Whether you’re launching a business, upgrading your digital presence or exploring
              intelligent automation, we can help you turn an idea into a practical solution.
            </p>
          </div>
          <div className="cta-actions">
            <Link prefetch={false} href="/#contact" className="button light">
              Start Your Project
            </Link>
            {site.contact.whatsapp && (
              <a href={site.contact.whatsapp} className="button on-dark">
                <MessageCircle size={17} aria-hidden />
                Connect on WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
