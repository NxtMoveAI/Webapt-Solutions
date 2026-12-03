import type { Metadata } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import { site } from '@/config/site'
import { SiteHeader } from '@/components/layout/site-header'
import { FloatingWhatsApp, SiteFooter } from '@/components/layout/site-footer'
import { JsonLd } from '@/components/seo/json-ld'
import './tailwind.css'
import '@/styles/globals.scss'

const inter = localFont({ src: '../public/fonts/inter.woff2', weight: '400 800', variable: '--font-inter', display: 'swap' })
const jakarta = localFont({ src: '../public/fonts/plus-jakarta-sans.woff2', weight: '400 800', variable: '--font-jakarta', display: 'swap' })

export const metadata: Metadata = {
  title: { default: site.title, template: '%s | WebApt Solutions' },
  description: site.description,
  metadataBase: site.url ? new URL(site.url) : undefined,
  icons: { icon: { url: '/logos/webapt-logo.svg', type: 'image/svg+xml' } },
  robots: site.url && process.env.NEXT_PUBLIC_SITE_INDEXING === 'true' ? undefined : { index: false, follow: true },
  openGraph: { siteName: site.name, type: 'website', description: site.description, images: site.url ? [{ url: '/images/webapt-social.jpg', width: 1200, height: 630, alt: 'WebApt Solutions' }] : undefined },
  twitter: { card: 'summary_large_image', images: site.url ? ['/images/webapt-social.jpg'] : undefined },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" className={inter.variable + ' ' + jakarta.variable}>
    <body id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <FloatingWhatsApp />
      <JsonLd value={{ '@context': 'https://schema.org', '@type': 'Organization', name: site.name, legalName: site.legalName, description: site.description, url: site.url, logo: site.url ? new URL('/logos/webapt-logo.svg', site.url).href : undefined, email: site.contact.email, telephone: site.contact.phone, sameAs: [site.contact.instagram, site.contact.facebook, site.contact.linkedin].filter(Boolean) }} />
    </body>
  </html>
}
