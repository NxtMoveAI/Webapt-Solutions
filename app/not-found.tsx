import Link from 'next/link'
import { InteriorHero } from '@/components/layout/interior-hero'
export default function NotFound() {
  return <InteriorHero label="PAGE NOT FOUND" title="This Page Is Unavailable" description="Use the navigation to find a service, industry or article." crumbs={[{ title: 'Page not found' }]}><Link prefetch={false} className="button primary" href="/">Back to home</Link></InteriorHero>
}
