import Link from 'next/link'
import type { ReactNode } from 'react'

export function TextLink({
  href,
  children,
  label,
}: {
  href: string
  children: ReactNode
  label?: string
}) {
  return (
    <Link prefetch={false} className="text-link" href={href} aria-label={label}>
      {children}
    </Link>
  )
}
