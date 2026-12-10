import type { MetadataRoute } from 'next'

import { getCategories, getPublishedPosts, getSiteContext, resolveMediaUrl } from '@/lib/cms'
import { DEFAULT_SITE_URL, getSiteBaseUrl, toAbsoluteUrl } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let baseUrl = DEFAULT_SITE_URL
  const now = new Date()

  try {
    const [{ siteSettings }, posts, categories] = await Promise.all([
      getSiteContext(),
      getPublishedPosts({ limit: 500 }),
      getCategories(),
    ])

    baseUrl = getSiteBaseUrl(siteSettings)

    const staticEntries: MetadataRoute.Sitemap = [
      {
        url: baseUrl,
        lastModified: now,
        changeFrequency: 'daily',
        priority: 1.0,
      },
      {
        url: `${baseUrl}/posts`,
        lastModified: now,
        changeFrequency: 'daily',
        priority: 0.9,
      },
      {
        url: `${baseUrl}/evidence`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.85,
      },
      {
        url: `${baseUrl}/contact`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.8,
      },
    ]

    const categoryEntries: MetadataRoute.Sitemap = categories.map((cat) => ({
      url: `${baseUrl}/posts?category=${encodeURIComponent(cat.slug)}`,
      lastModified: cat.updatedAt ? new Date(cat.updatedAt) : now,
      changeFrequency: 'weekly',
      priority: 0.75,
    }))

    const postEntries: MetadataRoute.Sitemap = posts
      .filter((post) => !post.seo?.noIndex)
      .map((post) => {
        const imageRel = resolveMediaUrl(post.featuredImage, post.fallbackImagePath, 'hero')
        const imageAbs = imageRel ? toAbsoluteUrl(baseUrl, imageRel) : null
        return {
          url: `${baseUrl}/posts/${post.slug}`,
          lastModified: new Date(post.updatedAt || post.publishedAt || post.createdAt),
          changeFrequency: 'weekly',
          priority: post.placement === 'hero-lead' || post.placement === 'fresh-list' ? 0.9 : 0.85,
          ...(imageAbs ? { images: [imageAbs] } : {}),
        }
      })

    return [...staticEntries, ...categoryEntries, ...postEntries]
  } catch {
    return [
      {
        url: baseUrl,
        lastModified: now,
        changeFrequency: 'daily',
        priority: 1.0,
      },
      {
        url: `${baseUrl}/posts`,
        lastModified: now,
        changeFrequency: 'daily',
        priority: 0.9,
      },
      {
        url: `${baseUrl}/evidence`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.85,
      },
      {
        url: `${baseUrl}/contact`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.8,
      },
    ]
  }
}
