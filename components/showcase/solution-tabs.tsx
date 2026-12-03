'use client'

import Link from 'next/link'
import { useRef, useState, type KeyboardEvent } from 'react'
import { enquiriesLinkFor } from '@/lib/enquiries/links'
import { showcase } from '@/data/showcase'
import { Checks } from '@/components/ui/checks'
import { SolutionPreview } from './solution-preview'

export function Showcase() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const panels = useRef<(HTMLDivElement | null)[]>([])
  const activeTab = useRef(0)
  const item = showcase[active]

  function select(index: number) {
    if (index === activeTab.current) return
    activeTab.current = index
    setActive(index)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    void import('framer-motion/dom')
      .then(({ animate }) => {
        const panel = panels.current[index]
        if (panel && activeTab.current === index)
          animate(panel, { transform: ['translateY(5px)', 'translateY(0)'] }, { duration: 0.18 })
      })
      .catch(() => {})
  }

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    if (event.key === 'ArrowRight') next = (index + 1) % showcase.length
    else if (event.key === 'ArrowLeft') next = (index + showcase.length - 1) % showcase.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = showcase.length - 1
    else return
    event.preventDefault()
    select(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="showcase">
      <div className="showcase-tabs" role="tablist" aria-label="Solution types">
        {showcase.map((entry, index) => (
          <button
            key={entry.kind}
            ref={(element) => {
              tabs.current[index] = element
            }}
            type="button"
            role="tab"
            id={'solution-tab-' + index}
            aria-selected={active === index}
            aria-controls={'solution-panel-' + index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => select(index)}
            onKeyDown={(event) => move(event, index)}
          >
            {entry.name}
          </button>
        ))}
      </div>
      {showcase.map((entry, index) => (
        <div
          key={entry.kind}
          role="tabpanel"
          aria-labelledby={'solution-tab-' + index}
          id={'solution-panel-' + index}
          hidden={index !== active}
          tabIndex={0}
        >
          {index === active && (
            <div
              className="showcase-panel"
              ref={(element) => {
                panels.current[index] = element
              }}
            >
              <SolutionPreview kind={item.kind} />
              <div className="showcase-copy">
                <p className="content-tag">Illustrative solution preview</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Checks items={item.benefits} />
                <Link
                  prefetch={false}
                  className="button primary"
                  href={enquiriesLinkFor(item.service)}
                >
                  Discuss this solution
                </Link>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
