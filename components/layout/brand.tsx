import Image from 'next/image'
import Link from 'next/link'

export function Brand() {
  return (
    <Link prefetch={false} href="/" className="brand" aria-label="WebApt Solutions home">
      <Image src="/logos/webapt-logo.svg" width={31} height={34} alt="" unoptimized />
      <span>
        WebApt <span className="brand-light">Solutions</span>
      </span>
    </Link>
  )
}
