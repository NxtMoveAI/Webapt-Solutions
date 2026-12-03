import type { MetadataRoute } from 'next'
import { site } from '@/config/site'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  if (!site.url || process.env.NEXT_PUBLIC_SITE_INDEXING !== 'true') return { rules: { userAgent: '*', disallow: '/' } }
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: new URL('/sitemap.xml', site.url).href }
}
