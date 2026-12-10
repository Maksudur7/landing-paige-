import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { SiteSetting } from '@/payload-types'
import { asMedia, resolveMediaUrl } from '@/lib/cms'

function FooterLink({ href, label }: { href: string; label: string }) {
  const isExternal = /^https?:\/\//i.test(href)
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    )
  }
  return <Link href={href}>{label}</Link>
}

export function SiteFooter({ siteSettings }: { siteSettings: SiteSetting }) {
  const navLinks = siteSettings.navigationLinks?.length
    ? siteSettings.navigationLinks
    : [
        { label: 'Home', href: '/' },
        { label: 'Dispatches', href: '/posts' },
        { label: 'Evidence Registry', href: '/evidence' },
        { label: 'Contact', href: '/contact' },
      ]

  const socialLinks = siteSettings.socialLinks?.length
    ? siteSettings.socialLinks
    : [
        ...(siteSettings.contactInfo?.instagramUrl
          ? [{ label: 'Instagram', href: siteSettings.contactInfo.instagramUrl }]
          : []),
        ...(siteSettings.contactInfo?.facebookUrl
          ? [{ label: 'Facebook', href: siteSettings.contactInfo.facebookUrl }]
          : []),
        ...(siteSettings.contactInfo?.mapUrl
          ? [{ label: 'Business Map', href: siteSettings.contactInfo.mapUrl }]
          : []),
        { label: 'All Dispatches', href: '/posts' },
      ]

  const legalLinks = siteSettings.legalLinks?.length
    ? siteSettings.legalLinks
    : [
        { label: 'Verified Evidence', href: '/evidence' },
        { label: 'Right of Reply', href: '/contact' },
        { label: 'All Reports', href: '/posts' },
      ]

  const footerLogoMedia = asMedia(siteSettings.footerLogo) || asMedia(siteSettings.brandLogo)
  const footerLogoUrl =
    resolveMediaUrl(footerLogoMedia, '/brand/will-cook-group-logo-transparent.png') ||
    '/brand/will-cook-group-logo-transparent.png'
  const footerLogoAlt =
    footerLogoMedia?.alt ||
    siteSettings.seo?.organizationName ||
    `${siteSettings.brandLine1} ${siteSettings.brandLine2} Logo`

  return (
    <footer className="editorial-footer">
      <div className="editorial-container editorial-footer-grid">
        <div className="footer-col-nav">
          <ul className="footer-links-list">
            {navLinks.slice(0, 4).map((item) => (
              <li key={item.href}>
                <FooterLink href={item.href} label={item.label} />
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col-social">
          <ul className="footer-links-list">
            {socialLinks.map((item) => (
              <li key={`${item.label}-${item.href}`}>
                <FooterLink href={item.href} label={item.label} />
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col-legal">
          <ul className="footer-links-list">
            {legalLinks.map((item) => (
              <li key={`${item.label}-${item.href}`}>
                <FooterLink href={item.href} label={item.label} />
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-brand-big">
          <Link
            href="/"
            className="footer-brand-lockup"
            aria-label={`${siteSettings.brandLine1} ${siteSettings.brandLine2} Home`}
          >
            <Image
              src={footerLogoUrl}
              alt={footerLogoAlt}
              width={516}
              height={414}
              className="footer-logo-img"
            />
            <span className="footer-brand-words" aria-hidden="true">
              <span>{siteSettings.brandLine1}</span>
              <span>{siteSettings.brandLine2}</span>
            </span>
          </Link>
        </div>

        <div className="footer-copyright">
          <div>{siteSettings.copyrightText || '© 2026 WillCookPalmSprings.com'}</div>
          <div>
            {siteSettings.seo?.organizationName || 'Will Cook Group — Equity Union Real Estate'} ·{' '}
            {siteSettings.seo?.dreLicense || 'CA DRE #01879277'}
          </div>
          <div>
            {siteSettings.poweredByText || 'Powered by Payload CMS & Next.js'} ·{' '}
            <a href="/sitemap.xml" style={{ textDecoration: 'underline' }}>
              Sitemap
            </a>{' '}
            ·{' '}
            <a href="/rss.xml" style={{ textDecoration: 'underline' }}>
              RSS
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
