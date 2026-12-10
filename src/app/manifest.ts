import type { MetadataRoute } from 'next'

import { getSiteContext } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  let name = 'Will Cook Group — Equity Union Real Estate | Palm Springs'
  let shortName = 'Will Cook PS'
  let description =
    'Will Cook Group at Equity Union Real Estate in Palm Springs, CA (DRE #01879277). Verified Palm Springs real estate records, luxury estates, and mid-century modern market briefings.'
  let themeColor = '#A800A4'

  try {
    const { siteSettings } = await getSiteContext()
    name =
      siteSettings.seo?.organizationName ||
      siteSettings.siteName ||
      'Will Cook Group — Equity Union Real Estate'
    shortName = `${siteSettings.brandLine1} ${siteSettings.brandLine2}`.trim() || 'Will Cook'
    description = siteSettings.seo?.defaultMetaDescription || siteSettings.tagline || description
    themeColor = siteSettings.theme?.accentColor || '#A800A4'
  } catch {
    // Fallback to static defaults
  }

  return {
    name,
    short_name: shortName,
    description,
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: themeColor,
    icons: [
      {
        src: '/brand/will-cook-group-icon.png',
        sizes: '64x64',
        type: 'image/png',
      },
      {
        src: '/brand/will-cook-group-apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
      {
        src: '/brand/will-cook-group-square.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
