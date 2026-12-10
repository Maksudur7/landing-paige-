// @vitest-environment node
import { getPayload, type Payload } from 'payload'
import config from '@/payload.config'
import { buildLexicalDocument } from '@/lib/lexical'
import {
  buildGlobalJsonLd,
  buildHomeJsonLd,
  buildHomeMetadata,
  buildPostDetailJsonLd,
  buildPostMetadata,
} from '@/lib/seo'
import { getPublishedPosts } from '@/lib/cms'

import { describe, it, beforeAll, expect } from 'vitest'

let payload: Payload

describe('Payload CMS Editorial Blog, Dynamic Tables & Verification', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
  }, 30000)

  it('populates site-settings, landing-page globals, and media assets via seed', async () => {
    const [siteSettings, landingPage, media] = await Promise.all([
      payload.findGlobal({ slug: 'site-settings' }),
      payload.findGlobal({ slug: 'landing-page' }),
      payload.find({ collection: 'media', limit: 20 }),
    ])

    expect(siteSettings.brandLine1).toBe('Will Cook')
    expect(siteSettings.brandLine2).toBe('Palm Springs')
    expect(siteSettings.preferredDomain).toBe('WillCookPalmSprings.com')
    expect(siteSettings.theme?.accentColor).toBe('#A800A4')
    expect(siteSettings.postsPage?.heading).toBeTruthy()
    expect(siteSettings.evidencePage?.heading).toBeTruthy()
    expect(landingPage.hero.headlineLine1).toBe('Read Beyond')
    expect(landingPage.aboutSection.ctaHref).toBe('/evidence')
    expect(media.totalDocs).toBeGreaterThanOrEqual(8)
  })

  it('stores dynamic structured table rows inside blog posts and hides draft posts publicly', async () => {
    const publicPosts = await payload.find({
      collection: 'posts',
      overrideAccess: false,
      limit: 20,
    })

    expect(publicPosts.docs.length).toBeGreaterThanOrEqual(7)
    expect(publicPosts.docs.every((doc) => doc._status === 'published')).toBe(true)

    const postWithTable = publicPosts.docs.find(
      (doc) => Array.isArray(doc.dynamicDetailsTable) && doc.dynamicDetailsTable.length > 0,
    )
    expect(postWithTable).toBeDefined()
    expect(postWithTable?.detailsTableColumns?.column1Label).toBeTruthy()
  })

  it('blocks publishing investigative reports without verified evidence and exhibits while allowing standard posts', async () => {
    await expect(
      payload.create({
        collection: 'posts',
        overrideAccess: true,
        data: {
          title: 'Unverified Test Report',
          slug: `test-unverified-${Date.now()}`,
          postType: 'report',
          placement: 'archive-only',
          summary: 'Should fail verification gate.',
          content: buildLexicalDocument([{ type: 'paragraph', text: 'Body' }]),
          detailsTableColumns: {
            column1Label: 'Field',
            column2Label: 'Value',
            column3Label: 'Notes',
          },
          verificationChecklist: {
            evidenceVerified: false,
          },
          _status: 'published',
        },
      }),
    ).rejects.toThrow(/Publication blocked/i)

    const standardPost = await payload.create({
      collection: 'posts',
      overrideAccess: true,
      data: {
        title: 'Standard Editorial Test Article',
        slug: `standard-test-${Date.now()}`,
        postType: 'feature',
        placement: 'grid',
        summary: 'Standard feature with dynamic table rows.',
        content: buildLexicalDocument([{ type: 'paragraph', text: 'Article body.' }]),
        detailsTableColumns: {
          column1Label: 'Topic',
          column2Label: 'Detail',
          column3Label: 'Source',
        },
        dynamicDetailsTable: [
          { fieldLabel: 'Row 1', fieldValue: 'Dynamic Value 1', fieldNotes: 'Verified' },
          { fieldLabel: 'Row 2', fieldValue: 'Dynamic Value 2', fieldNotes: 'Optional' },
        ],
        _status: 'published',
      },
    })

    expect(standardPost.dynamicDetailsTable?.length).toBe(2)

    await payload.delete({
      collection: 'posts',
      id: standardPost.id,
      overrideAccess: true,
    })
  })

  it('supports newsletter subscribers collection', async () => {
    const email = `reader-${Date.now()}@example.com`
    const sub = await payload.create({
      collection: 'subscribers',
      overrideAccess: true,
      data: {
        email,
        consentAccepted: true,
        source: 'vitest',
        subscribedAt: new Date().toISOString(),
      },
    })

    expect(sub.email).toBe(email)

    await payload.delete({
      collection: 'subscribers',
      id: sub.id,
      overrideAccess: true,
    })
  })

  it('builds Will Cook Group — Equity Union Real Estate SEO metadata, JSON-LD graphs, and keyword search', async () => {
    const [siteSettings, landingPage, posts] = await Promise.all([
      payload.findGlobal({ slug: 'site-settings', depth: 2 }),
      payload.findGlobal({ slug: 'landing-page', depth: 2 }),
      getPublishedPosts({ searchQuery: 'Equity Union Real Estate', limit: 10 }),
    ])

    expect(siteSettings.seo?.organizationName).toContain('Will Cook Group')
    expect(siteSettings.seo?.brokerageName).toBe('Equity Union Real Estate')
    expect(siteSettings.seo?.dreLicense).toContain('01879277')
    expect(landingPage.marketExpertiseSection?.enabled).toBe(true)
    expect(landingPage.marketExpertiseSection?.areasHeading).toBeTruthy()
    expect(landingPage.marketExpertiseSection?.specialtiesHeading).toBeTruthy()
    expect(landingPage.faqSection?.enabled).toBe(true)
    expect(landingPage.editorialGridSection?.browseAllLabel).toBeTruthy()
    expect(posts.length).toBeGreaterThanOrEqual(1)

    const homeMeta = buildHomeMetadata(siteSettings, landingPage)
    expect(String((homeMeta.title as { absolute?: string })?.absolute)).toContain('Will Cook Group')
    expect(String((homeMeta.title as { absolute?: string })?.absolute)).toContain('Equity Union Real Estate')
    expect(homeMeta.description).toContain('01879277')
    expect(Array.isArray(homeMeta.keywords)).toBe(true)
    expect(homeMeta.keywords).toContain('Will Cook Group')

    const globalJsonLd = buildGlobalJsonLd(siteSettings, landingPage)
    const graph = globalJsonLd['@graph'] as Array<Record<string, unknown>>
    const orgNode = graph.find((n) => Array.isArray(n['@type']) && (n['@type'] as string[]).includes('RealEstateAgent'))
    expect(orgNode?.name).toContain('Will Cook Group')

    const homeJsonLd = buildHomeJsonLd(siteSettings, landingPage, posts)
    const homeGraph = homeJsonLd['@graph'] as Array<Record<string, unknown>>
    const faqNode = homeGraph.find((n) => n['@type'] === 'FAQPage')
    expect(faqNode).toBeDefined()

    const firstPost = posts[0]
    const postMeta = buildPostMetadata(siteSettings, firstPost)
    expect(postMeta.openGraph).toBeDefined()
    const postJsonLd = buildPostDetailJsonLd(siteSettings, firstPost)
    expect((postJsonLd['@graph'] as unknown[]).length).toBe(2)
  })
})
