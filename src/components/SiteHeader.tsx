'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Search, X } from 'lucide-react'

interface NavLinkItem {
  label: string
  href: string
}

interface CategoryShortcut {
  title: string
  slug: string
}

export function SiteHeader({
  brandLine1,
  brandLine2,
  logoUrl,
  logoAlt,
  navLinks,
  categories,
}: {
  brandLine1: string
  brandLine2: string
  logoUrl?: string
  logoAlt?: string
  navLinks: NavLinkItem[]
  categories: CategoryShortcut[]
}) {
  const resolvedLogoUrl = logoUrl || '/brand/will-cook-group-logo.png'
  const resolvedLogoAlt = logoAlt || `${brandLine1} ${brandLine2} Logo`
  const pathname = usePathname()
  const router = useRouter()
  const [openPath, setOpenPath] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const drawerOpen = openPath === pathname

  useEffect(() => {
    if (!drawerOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenPath(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [drawerOpen])

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault()
    const trimmed = searchTerm.trim()
    setOpenPath(null)
    if (trimmed) {
      router.push(`/posts?q=${encodeURIComponent(trimmed)}`)
    } else {
      router.push('/posts')
    }
  }

  return (
    <>
      <header className="editorial-header">
        <div className="editorial-container editorial-header-inner">
          <Link
            href="/"
            className="brand-lockup"
            aria-label={`${brandLine1} ${brandLine2} — Will Cook Group Equity Union Real Estate`}
          >
            <span className="brand-logo-badge">
              <Image
                src={resolvedLogoUrl}
                alt={resolvedLogoAlt}
                width={516}
                height={414}
                className="brand-logo-img"
                priority
              />
            </span>
            <span className="brand-stack">
              <span>{brandLine1}</span>
              <span>{brandLine2}</span>
            </span>
          </Link>

          <button
            type="button"
            className="hamburger-btn"
            onClick={() => setOpenPath(pathname)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpenPath(null)
          }}
        >
          <aside className="drawer-panel">
            <div className="drawer-top">
              <Link href="/" className="brand-lockup" onClick={() => setOpenPath(null)}>
                <span className="brand-logo-badge">
                  <Image
                    src={resolvedLogoUrl}
                    alt={resolvedLogoAlt}
                    width={516}
                    height={414}
                    className="brand-logo-img"
                  />
                </span>
                <span className="brand-stack">
                  <span>{brandLine1}</span>
                  <span>{brandLine2}</span>
                </span>
              </Link>
              <button
                type="button"
                className="drawer-close"
                onClick={() => setOpenPath(null)}
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSearch} className="drawer-search">
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search articles & reports..."
                aria-label="Search articles"
              />
              <button type="submit" aria-label="Submit search">
                <Search size={16} />
              </button>
            </form>

            <nav className="drawer-nav">
              <div className="drawer-section-label">Navigation</div>
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenPath(null)}
                  className={`drawer-link ${pathname === item.href ? 'drawer-link--active' : ''}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {categories.length > 0 && (
              <div className="drawer-categories">
                <div className="drawer-section-label">Topics</div>
                <div className="drawer-pill-list">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/posts?category=${encodeURIComponent(cat.slug)}`}
                      onClick={() => setOpenPath(null)}
                      className="drawer-pill"
                    >
                      {cat.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}

          </aside>
        </div>
      )}
    </>
  )
}
