'use client'

import { useState } from 'react'
import { projectCategories, projects } from '@/data/projects'
import { TextLink } from '@/components/ui/text-link'
import { SolutionPreview } from './solution-preview'

export function Portfolio() {
  const [filter, setFilter] = useState('All')
  const visible =
    filter === 'All' ? projects : projects.filter((project) => project.categories.includes(filter))
  return (
    <>
      <div className="filters" aria-label="Filter concept demonstrations">
        {['All', ...projectCategories].map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {visible.length} {visible.length === 1 ? 'concept' : 'concepts'} shown.
      </p>
      <div className="grid three portfolio-grid">
        {visible.map((project) => (
          <article key={project.slug} className="project-card">
            <SolutionPreview kind={project.kind} />
            <div className="card-body">
              <p className="content-tag">Concept demo · {project.industry}</p>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <TextLink href={'/portfolio/' + project.slug} label={'View concept, ' + project.name}>
                View concept
              </TextLink>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
