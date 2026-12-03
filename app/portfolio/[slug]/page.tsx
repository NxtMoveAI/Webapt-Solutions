import { notFound } from 'next/navigation'
import { SolutionPreview } from '@/components/showcase/solution-preview'
import { InteriorHero } from '@/components/layout/interior-hero'
import { TextLink } from '@/components/ui/text-link'
import { projects } from '@/data/projects'
import { pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const project = projects.find(entry => entry.slug === slug)
  if (!project) notFound()
  return pageMetadata(project.name + ' Concept', project.description, '/portfolio/' + slug)
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = projects.find(entry => entry.slug === slug)
  if (!project) notFound()
  return <>
    <InteriorHero label={'CONCEPT DEMO · ' + project.industry.toUpperCase()} title={project.name} description={project.description} crumbs={[{ title: 'Our Work', href: '/portfolio' }, { title: project.name }]} />
    <section className="section"><div className="container split detail-layout">
      <div className="prose"><h2>Problem</h2><p>{project.problem}</p><h2>Proposed solution</h2><p>{project.solution}</p><h2>Intended outcome</h2><p>{project.outcome}</p><TextLink href="/portfolio">Explore more concepts</TextLink></div>
      <div className="detail-aside"><SolutionPreview kind={project.kind} /><div className="prose"><h2>Suggested technology</h2><ul className="content-list">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul></div></div>
    </div></section>
  </>
}
