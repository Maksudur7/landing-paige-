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
import { getPublishedPosts, resolveMediaUrl } from '@/lib/cms'
import {
  importCategoriesFromJson,
  importEvidenceDocumentsFromJson,
  importPostsFromJson,
} from '@/lib/jsonImport'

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

  it('imports, normalizes, updates by targetId, and validates posts via importPostsFromJson', async () => {
    const [categories, evidenceDocs] = await Promise.all([
      payload.find({ collection: 'categories', limit: 1, depth: 0 }),
      payload.find({ collection: 'evidence-documents', limit: 1, depth: 0 }),
    ])

    const existingCat = categories.docs[0]
    const existingEvidence = evidenceDocs.docs[0]
    expect(existingCat).toBeDefined()
    expect(existingEvidence).toBeDefined()

    const uniqueSlug = `json-import-test-${Date.now()}`

    const createResult = await importPostsFromJson({
      payload,
      input: {
        id: 999999,
        title: 'JSON Import Verification Test Post',
        slug: uniqueSlug,
        postType: 'feature',
        placement: 'archive-only',
        summary: 'Safe integration test verifying normalized JSON import.',
        categories: [{ id: 999999, slug: existingCat.slug }],
        supportingEvidence: [{ id: 999999, documentCode: existingEvidence.documentCode }],
        featuredImage: { id: 999999 },
        content: buildLexicalDocument([{ type: 'paragraph', text: 'Imported test body copy.' }]),
        detailsTableColumns: {
          column1Label: 'Field',
          column2Label: 'Value',
          column3Label: 'Notes',
        },
        dynamicDetailsTable: [
          {
            id: 'stale-row-id-123',
            fieldLabel: 'Test Row',
            fieldValue: 'Normalized Value',
            fieldNotes: 'Row note',
            highlight: true,
          },
        ],
        _status: 'published',
      },
    })

    expect(createResult.results[0]?.error).toBeUndefined()
    expect(createResult.summary.created).toBe(1)
    expect(createResult.summary.failed).toBe(0)
    const createdId = createResult.results[0]?.id
    expect(createdId).toBeDefined()

    const updatedSlug = `${uniqueSlug}-updated`
    const updateByTargetResult = await importPostsFromJson({
      payload,
      targetId: createdId,
      input: {
        title: 'Updated via targetId',
        slug: updatedSlug,
        postType: 'feature',
        placement: 'archive-only',
        summary: 'Updated summary via targetId.',
        content: buildLexicalDocument([{ type: 'paragraph', text: 'Updated test body.' }]),
        _status: 'published',
      },
    })

    expect(updateByTargetResult.results[0]?.error).toBeUndefined()
    expect(updateByTargetResult.summary.updated).toBe(1)
    expect(updateByTargetResult.results[0]?.id).toBe(createdId)

    const invalidReportResult = await importPostsFromJson({
      payload,
      input: {
        title: 'Unverified Report Should Fail',
        slug: `${uniqueSlug}-invalid`,
        postType: 'report',
        placement: 'archive-only',
        summary: 'Should trigger handlePostHooks verification error.',
        supportingEvidence: [],
        verificationChecklist: {
          evidenceVerified: false,
        },
        content: buildLexicalDocument([{ type: 'paragraph', text: 'Test' }]),
        _status: 'published',
      },
    })

    expect(invalidReportResult.summary.failed).toBe(1)
    expect(invalidReportResult.results[0]?.action).toBe('error')

    if (createdId) {
      await payload.delete({
        collection: 'posts',
        id: createdId,
        overrideAccess: true,
      })
    }
  })

  it('imports and upserts Categories and Evidence Documents via JSON helpers', async () => {
    const suffix = Date.now()
    const catSlug = `test-cat-${suffix}`
    const docCode = `EX-TEST-${suffix}`

    const catCreate = await importCategoriesFromJson({
      payload,
      input: {
        id: 999999,
        title: 'Test Category Import',
        slug: catSlug,
        description: 'Created via JSON category importer.',
      },
    })
    expect(catCreate.results[0]?.error).toBeUndefined()
    expect(catCreate.summary.created).toBe(1)
    const catId = catCreate.results[0]?.id
    expect(catId).toBeDefined()

    const catUpdate = await importCategoriesFromJson({
      payload,
      targetId: catId,
      input: {
        title: 'Test Category Updated',
        slug: `${catSlug}-updated`,
      },
    })
    expect(catUpdate.results[0]?.error).toBeUndefined()
    expect(catUpdate.summary.updated).toBe(1)
    expect(catUpdate.results[0]?.id).toBe(catId)

    const evCreate = await importEvidenceDocumentsFromJson({
      payload,
      input: {
        id: 999999,
        documentCode: docCode,
        title: 'Test Evidence JSON Import',
        documentType: 'public-record',
        sourceReference: 'County Recorder Test Index',
        verificationStatus: 'verified',
        summary: 'Verified test exhibit imported via JSON.',
        documentFile: { id: 999999 },
      },
    })
    expect(evCreate.results[0]?.error).toBeUndefined()
    expect(evCreate.summary.created).toBe(1)
    const evId = evCreate.results[0]?.id
    expect(evId).toBeDefined()

    const evUpdate = await importEvidenceDocumentsFromJson({
      payload,
      targetId: evId,
      input: {
        documentCode: `${docCode}-UPD`,
        title: 'Test Evidence Updated',
      },
    })
    expect(evUpdate.results[0]?.error).toBeUndefined()
    expect(evUpdate.summary.updated).toBe(1)
    expect(evUpdate.results[0]?.id).toBe(evId)

    if (catId) {
      await payload.delete({ collection: 'categories', id: catId, overrideAccess: true })
    }
    if (evId) {
      await payload.delete({ collection: 'evidence-documents', id: evId, overrideAccess: true })
    }
  })

  it('normalizes legacy .png demo fallback paths to .jpg without altering custom paths', () => {
    expect(resolveMediaUrl(null, '/demo/post-card-4.png')).toBe('/demo/post-card-4.jpg')
    expect(resolveMediaUrl(null, '/demo/hero-editorial.png')).toBe('/demo/hero-editorial.jpg')
    expect(resolveMediaUrl(null, '/demo/custom-upload.png')).toBe('/demo/custom-upload.png')
  })
})
