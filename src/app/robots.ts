import type { MetadataRoute } from 'next'

import { getSiteContext } from '@/lib/cms'
import { DEFAULT_SITE_URL, getSiteBaseUrl } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  let baseUrl = DEFAULT_SITE_URL
  try {
    const { siteSettings } = await getSiteContext()
    baseUrl = getSiteBaseUrl(siteSettings)
  } catch {
    // Fallback to default canonical base URL
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/posts', '/posts/', '/evidence', '/contact', '/rss.xml', '/api/media/file/'],
        disallow: [
          '/admin',
          '/admin/',
          '/api/users',
          '/api/inquiries',
          '/api/subscribers',
          '/api/payload-preferences',
          '/api/graphql',
          '/api/graphql-playground',
          '/posts?*q=*',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: ['/', '/posts', '/posts/', '/evidence', '/contact', '/rss.xml', '/api/media/file/'],
        disallow: ['/admin', '/admin/', '/api/users', '/api/inquiries', '/api/subscribers'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}
