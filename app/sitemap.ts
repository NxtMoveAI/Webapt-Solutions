import type { MetadataRoute } from 'next'
import { site } from '@/config/site'
import { industries } from '@/data/industries'
import { projects } from '@/data/projects'
import { services } from '@/data/services'
import { articles } from '@/data/articles'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url || process.env.NEXT_PUBLIC_SITE_INDEXING !== 'true') return []
  return [
    '/', '/about', '/services', '/industries', '/portfolio', '/insights', '/contact',
    ...services.map(({ slug }) => '/services/' + slug),
    ...industries.map(({ slug }) => '/industries/' + slug),
    ...projects.map(({ slug }) => '/portfolio/' + slug),
    ...articles.map(({ slug }) => '/insights/' + slug),
  ].map(path => ({ url: new URL(path, site.url).href }))
}
