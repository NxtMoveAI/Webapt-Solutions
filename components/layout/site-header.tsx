'use client'

import Link from 'next/link'
import { ChevronDown, Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { services } from '@/data/services'
import { Brand } from './brand'

const navigation = [
  { label: 'Home', id: 'home', path: '/' },
  { label: 'About Us', id: 'about', path: '/about' },
  { label: 'Services', id: 'services', path: '/services' },
  { label: 'Industries', id: 'industries', path: '/industries' },
  { label: 'Our Work', id: 'work', path: '/portfolio' },
  { label: 'Insights', id: 'insights', path: '/insights' },
]

export function SiteHeader() {
  const path = usePathname()
  const onHome = path === '/'
  const [menuPath, setMenuPath] = useState<string | null>(null)
  const [dropdownPath, setDropdownPath] = useState<string | null>(null)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const menu = menuPath === path
  const dropdown = dropdownPath === path
  const headerRef = useRef<HTMLElement>(null)
  const dropdownRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function update() {
      setScrolled(window.scrollY > 12)
      if (!onHome) return
      const current = [...navigation]
        .reverse()
        .find(
          (item) =>
            (document.getElementById(item.id)?.getBoundingClientRect().top ?? Infinity) <= 155,
        )
      setActive(current?.id ?? 'home')
    }
    if (window.scrollY > 12) update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [onHome])

  useEffect(() => {
    function handlePointer(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        setDropdownPath(null)
        setMenuPath(null)
      }
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (dropdown) {
        setDropdownPath(null)
        dropdownRef.current?.focus()
      } else if (menu) {
        setMenuPath(null)
        menuRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', handlePointer)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('pointerdown', handlePointer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [dropdown, menu])

  function close() {
    setMenuPath(null)
    setDropdownPath(null)
  }

  return (
    <header ref={headerRef} className={'site-header' + (scrolled ? ' scrolled' : '')}>
      <div className="container header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => {
            const current = onHome
              ? active === item.id
              : path === item.path || (item.path !== '/' && path.startsWith(item.path + '/'))
            return (
              <div className={'nav-item' + (current ? ' active' : '')} key={item.id}>
                <Link
                  prefetch={false}
                  href={onHome ? '/#' + item.id : item.path}
                  aria-current={current ? (onHome ? 'location' : 'page') : undefined}
                  onClick={close}
                >
                  {item.label}
                </Link>
                {item.id === 'services' && (
                  <>
                    <button
                      ref={dropdownRef}
                      type="button"
                      aria-label="Show service categories"
                      aria-expanded={dropdown}
                      aria-controls="service-menu"
                      onClick={() => setDropdownPath(dropdown ? null : path)}
                    >
                      <ChevronDown size={14} aria-hidden />
                    </button>
                    <div id="service-menu" className="service-menu" hidden={!dropdown}>
                      {services.map((service) => (
                        <Link
                          prefetch={false}
                          onClick={close}
                          key={service.slug}
                          href={'/services/' + service.slug}
                        >
                          {service.name}
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )
          })}
        </nav>
        <Link
          prefetch={false}
          href="/#contact"
          className="button primary header-cta"
          onClick={close}
        >
          Let&apos;s Talk
        </Link>
        <button
          className="menu-toggle"
          type="button"
          ref={menuRef}
          aria-expanded={menu}
          aria-controls="mobile-nav"
          aria-label={menu ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuPath(menu ? null : path)}
        >
          {menu ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      {menu && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link
              prefetch={false}
              href={onHome ? '/#' + item.id : item.path}
              key={item.id}
              onClick={close}
              aria-current={onHome && active === item.id ? 'location' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link prefetch={false} className="button primary" href="/#contact" onClick={close}>
            Let&apos;s Talk
          </Link>
        </nav>
      )}
    </header>
  )
}
