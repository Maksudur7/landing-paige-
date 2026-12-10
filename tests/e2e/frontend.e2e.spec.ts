import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('renders editorial layout and opens blog post details with dynamic table', async ({
    page,
  }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/WillCookPalmSprings\.com/)
    await expect(page).toHaveTitle(/Will Cook Group/)
    await expect(page).toHaveTitle(/Equity Union Real Estate/)

    const canonical = page.locator('link[rel="canonical"]')
    await expect(canonical).toHaveAttribute('href', /https?:\/\//)

    const jsonLdCount = await page.locator('script[type="application/ld+json"]').count()
    expect(jsonLdCount).toBeGreaterThanOrEqual(2)

    await page.getByRole('link', { name: '[ Read the Latest ]' }).click()
    await expect(page).toHaveURL(/\/posts\//)
    await expect(page.locator('table.editorial-table')).toBeVisible()
  })

  test('serves robots.txt, sitemap.xml, and rss.xml for search engine indexing', async ({
    request,
  }) => {
    const robotsRes = await request.get('/robots.txt')
    expect(robotsRes.ok()).toBe(true)
    const robotsText = await robotsRes.text()
    expect(robotsText).toContain('Sitemap:')
    expect(robotsText).toContain('/sitemap.xml')

    const sitemapRes = await request.get('/sitemap.xml')
    expect(sitemapRes.ok()).toBe(true)
    const sitemapText = await sitemapRes.text()
    expect(sitemapText).toContain('will-cook-group-equity-union-real-estate-palm-springs-profile')
    expect(sitemapText).toContain('/evidence')
    expect(sitemapText).toContain('/contact')

    const rssRes = await request.get('/rss.xml')
    expect(rssRes.ok()).toBe(true)
    const rssText = await rssRes.text()
    expect(rssText).toContain('<rss version="2.0"')
    expect(rssText).toContain('Will Cook Group')
  })
})
