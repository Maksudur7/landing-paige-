import { getPublishedPosts, getSiteContext } from '@/lib/cms'
import { getSiteBaseUrl } from '@/lib/seo'

export const dynamic = 'force-dynamic'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const [{ siteSettings }, posts] = await Promise.all([
    getSiteContext(),
    getPublishedPosts({ limit: 50 }),
  ])

  const baseUrl = getSiteBaseUrl(siteSettings)
  const channelTitle =
    siteSettings.seo?.organizationName ||
    siteSettings.siteName ||
    'Will Cook Group — Equity Union Real Estate | Palm Springs'
  const channelDescription =
    siteSettings.seo?.defaultMetaDescription ||
    siteSettings.tagline ||
    'Palm Springs real estate briefings, mid-century modern guides, and verified public records.'

  const itemsXml = posts
    .filter((post) => !post.seo?.noIndex)
    .map((post) => {
      const link = `${baseUrl}/posts/${post.slug}`
      const pubDate = new Date(post.publishedAt || post.createdAt).toUTCString()
      const author = post.authorName || siteSettings.seo?.principalName || 'Will Cook'
      return [
        '    <item>',
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <dc:creator>${escapeXml(author)}</dc:creator>`,
        `      <description>${escapeXml(post.summary)}</description>`,
        '    </item>',
      ].join('\n')
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(channelTitle)}</title>
    <link>${escapeXml(baseUrl)}</link>
    <description>${escapeXml(channelDescription)}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${escapeXml(`${baseUrl}/rss.xml`)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
    },
  })
}
