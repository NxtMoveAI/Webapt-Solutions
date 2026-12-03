import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { site } from '@/config/site'
import { services } from '@/data/services'
import { Brand } from './brand'
import { ContactLinks, SocialLinks } from './contact-links'

export function SiteFooter() {
  const links = [
    ['About Us', '/about'],
    ['Services', '/services'],
    ['Industries', '/industries'],
    ['Our Work', '/portfolio'],
    ['Insights', '/insights'],
    ['Contact', '/contact'],
  ]
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-company">
            <Brand />
            <p>
              Digital experiences, intelligent automation and software built around the way you
              work.
            </p>
            <SocialLinks />
          </div>
          <div>
            <h2>Quick Links</h2>
            <ul>
              {links.map(([text, href]) => (
                <li key={href}>
                  <Link prefetch={false} href={href}>
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Solutions</h2>
            <ul>
              {services
                .filter(({ icon }) => icon !== 'growth' && icon !== 'shield')
                .map((service) => (
                  <li key={service.slug}>
                    <Link prefetch={false} href={'/services/' + service.slug}>
                      {service.enquiry}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <h2>Connect</h2>
            <ContactLinks />
            <Link prefetch={false} href="/contact" className="footer-contact">
              Discuss your project
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getUTCFullYear()} {site.legalName}. WebApt Solutions is a brand under{' '}
            {site.legalName}. All rights reserved.
          </p>
          <div>
            <Link prefetch={false} href="/privacy-policy">
              Privacy Policy
            </Link>
            <Link prefetch={false} href="/terms">
              Terms &amp; Conditions
            </Link>
            <a className="top-link" href="#top">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export function FloatingWhatsApp() {
  return site.contact.whatsapp ? (
    <a
      className="whatsapp-float"
      href={site.contact.whatsapp}
      aria-label="Discuss your project on WhatsApp"
    >
      <MessageCircle size={25} aria-hidden />
      <span>Let&apos;s Discuss Your Project</span>
    </a>
  ) : null
}
