import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'

export function Breadcrumbs({ items }: { items: { title: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="breadcrumbs">
        <li>
          <Link prefetch={false} href="/">
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.title}>
            <ChevronRight aria-hidden size={14} />
            {item.href ? (
              <Link prefetch={false} href={item.href}>
                {item.title}
              </Link>
            ) : (
              <span aria-current="page">{item.title}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function InteriorHero({
  label,
  title,
  description,
  crumbs,
  children,
}: {
  label: string
  title: string
  description: string
  crumbs: { title: string; href?: string }[]
  children?: ReactNode
}) {
  return (
    <section className="interior-hero">
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <p className="eyebrow">
          <span />
          {label}
        </p>
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </div>
    </section>
  )
}
