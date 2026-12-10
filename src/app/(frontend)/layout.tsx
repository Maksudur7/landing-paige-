import React from 'react'
import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'

import { JsonLd } from '@/components/JsonLd'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { asMedia, getCategories, getSiteContext, resolveMediaUrl } from '@/lib/cms'
import { buildGlobalJsonLd, buildRootMetadata } from '@/lib/seo'
import './styles.css'

export const dynamic = 'force-dynamic'

const fontSans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
})

const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '600'],
})

export async function generateMetadata(): Promise<Metadata> {
  const { siteSettings, landingPage } = await getSiteContext()
  return buildRootMetadata(siteSettings, landingPage)
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const [{ siteSettings, landingPage }, categories] = await Promise.all([
    getSiteContext(),
    getCategories(),
  ])

  const themeVars = {
    '--brand-magenta': siteSettings.theme?.accentColor || '#A800A4',
    '--glow-core': siteSettings.theme?.glowCoreColor || '#9B0092',
    '--glow-edge': siteSettings.theme?.glowEdgeColor || '#FF2AF2',
    '--lime-btn': siteSettings.theme?.submitButtonColor || '#7BFF1A',
    '--footer-bg': siteSettings.theme?.footerColor || '#0C0C0C',
  } as React.CSSProperties

  const navLinks = siteSettings.navigationLinks?.length
    ? siteSettings.navigationLinks
    : [
        { label: 'Home', href: '/' },
        { label: 'All Dispatches', href: '/posts' },
        { label: 'Evidence Registry', href: '/evidence' },
        { label: 'Contact', href: '/contact' },
      ]

  const globalJsonLd = buildGlobalJsonLd(siteSettings, landingPage)
  const brandLogoMedia = asMedia(siteSettings.brandLogo)
  const headerLogoUrl =
    resolveMediaUrl(brandLogoMedia, '/brand/will-cook-group-logo.png') ||
    '/brand/will-cook-group-logo.png'
  const headerLogoAlt =
    brandLogoMedia?.alt ||
    siteSettings.seo?.organizationName ||
    `${siteSettings.brandLine1} ${siteSettings.brandLine2} Logo`

  return (
    <html lang="en" className={`${fontSans.variable} ${fontMono.variable}`}>
      <body style={themeVars}>
        <JsonLd data={globalJsonLd} />
        <SiteHeader
          brandLine1={siteSettings.brandLine1}
          brandLine2={siteSettings.brandLine2}
          logoUrl={headerLogoUrl}
          logoAlt={headerLogoAlt}
          navLinks={navLinks}
          categories={categories.map((c) => ({ title: c.title, slug: c.slug }))}
        />
        <main id="main-content">{children}</main>
        <SiteFooter siteSettings={siteSettings} />
      </body>
    </html>
  )
}
