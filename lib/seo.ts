import type { Metadata } from 'next'
import { site } from '@/config/site'

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const socialTitle = path === '/' ? title : title + ' | ' + site.name
  const image = site.url ? new URL('/images/webapt-social.jpg', site.url) : undefined
  return {
    title: { absolute: socialTitle },
    description,
    alternates: site.url ? { canonical: new URL(path, site.url) } : undefined,
    openGraph: { title: socialTitle, description, siteName: site.name, type: 'website', images: image ? [{ url: image, width: 1200, height: 630, alt: site.name }] : undefined, url: site.url ? new URL(path, site.url) : undefined },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: image ? [image] : undefined },
  }
}
