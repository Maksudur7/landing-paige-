import * as React from 'react'
import { getPayload, type Where } from 'payload'
import config from '@/payload.config'
import type {
  Category,
  DocumentFile,
  EvidenceDocument,
  LandingPage,
  Media,
  Post,
  SiteSetting,
} from '@/payload-types'

const reactCache: <T extends (...args: never[]) => unknown>(fn: T) => T =
  'cache' in React && typeof React.cache === 'function'
    ? (React.cache as <T extends (...args: never[]) => unknown>(fn: T) => T)
    : (fn) => fn

const globalForCms = globalThis as typeof globalThis & {
  __payloadInflight?: Promise<Awaited<ReturnType<typeof getPayload>>> | null
}

export async function getPayloadClient() {
  if (globalForCms.__payloadInflight) {
    return globalForCms.__payloadInflight
  }

  const initPromise = config
    .then((payloadConfig) => getPayload({ config: payloadConfig }))
    .finally(() => {
      if (globalForCms.__payloadInflight === initPromise) {
        globalForCms.__payloadInflight = null
      }
    })

  globalForCms.__payloadInflight = initPromise
  return initPromise
}

export const getSiteContext = reactCache(async (): Promise<{
  siteSettings: SiteSetting
  landingPage: LandingPage
}> => {
  const payload = await getPayloadClient()
  const [siteSettings, landingPage] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', depth: 1 }),
    payload.findGlobal({ slug: 'landing-page', depth: 1 }),
  ])

  return { siteSettings, landingPage }
})

export const getCategories = reactCache(async (): Promise<Category[]> => {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'categories',
    limit: 50,
    sort: 'title',
  })
  return result.docs
})

export const getCategoryBySlug = reactCache(async (slug: string): Promise<Category | null> => {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'categories',
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
  })
  return result.docs[0] ?? null
})

export async function getPublishedPosts(options?: {
  limit?: number
  categorySlug?: string
  placement?: Post['placement']
  searchQuery?: string
  excludeId?: number
}): Promise<Post[]> {
  const payload = await getPayloadClient()
  const conditions: Where[] = [
    {
      _status: {
        equals: 'published',
      },
    },
  ]

  if (options?.placement) {
    conditions.push({
      placement: {
        equals: options.placement,
      },
    })
  }

  if (options?.excludeId) {
    conditions.push({
      id: {
        not_equals: options.excludeId,
      },
    })
  }

  if (options?.searchQuery && options.searchQuery.trim().length > 0) {
    const q = options.searchQuery.trim()
    conditions.push({
      or: [
        { title: { like: q } },
        { summary: { like: q } },
        { authorName: { like: q } },
        { 'seo.focusKeyword': { like: q } },
        { 'seo.keywords': { like: q } },
      ],
    })
  }

  if (options?.categorySlug) {
    const categoryResult = await payload.find({
      collection: 'categories',
      where: {
        slug: {
          equals: options.categorySlug,
        },
      },
      limit: 1,
    })

    const matchedCategory = categoryResult.docs[0]
    if (!matchedCategory) {
      return []
    }

    conditions.push({
      categories: {
        contains: matchedCategory.id,
      },
    })
  }

  const result = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: options?.limit ?? 24,
    sort: '-publishedAt',
    where: {
      and: conditions,
    },
  })

  return result.docs
}

export const getPostBySlug = reactCache(async (slug: string): Promise<Post | null> => {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'posts',
    depth: 2,
    limit: 1,
    where: {
      and: [
        {
          slug: {
            equals: slug,
          },
        },
        {
          _status: {
            equals: 'published',
          },
        },
      ],
    },
  })

  return result.docs[0] ?? null
})

export const getVerifiedEvidence = reactCache(async (limit = 20): Promise<EvidenceDocument[]> => {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'evidence-documents',
    depth: 2,
    limit,
    sort: 'documentCode',
    where: {
      verificationStatus: {
        in: ['verified', 'redacted-verified'],
      },
    },
  })

  return result.docs
})

const POST_TYPE_LABELS: Record<Post['postType'], string> = {
  feature: 'Editorial Feature',
  news: 'News Dispatch',
  guide: 'Guide & Checklist',
  'editorial-standard': 'Editorial Standard',
  report: 'Documented Report',
  'document-analysis': 'Document Analysis',
  'right-of-reply': 'Right of Reply',
}

const EVIDENCE_TYPE_LABELS: Record<EvidenceDocument['documentType'], string> = {
  'public-record': 'Public Property Record',
  'regulatory-filing': 'Regulatory Filing',
  'legal-record': 'Court / Legal Record',
  'contract-record': 'Contract Exhibit',
  methodology: 'Editorial Protocol',
}

const EVIDENCE_STATUS_LABELS: Record<EvidenceDocument['verificationStatus'], string> = {
  pending: 'Pending Review',
  verified: 'Verified Primary Record',
  'redacted-verified': 'Redacted & Verified',
  archived: 'Archived',
}

export function formatPostTypeLabel(postType: Post['postType']): string {
  return POST_TYPE_LABELS[postType] ?? 'Dispatch'
}

export function formatEvidenceTypeLabel(docType: EvidenceDocument['documentType']): string {
  return EVIDENCE_TYPE_LABELS[docType] ?? 'Exhibit'
}

export function formatEvidenceStatusLabel(
  status: EvidenceDocument['verificationStatus'],
): string {
  return EVIDENCE_STATUS_LABELS[status] ?? status
}

export function formatDateLabel(dateValue?: string | null): string {
  if (!dateValue) return 'Pending date'
  const parsed = new Date(dateValue)
  if (Number.isNaN(parsed.getTime())) return 'Pending date'
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed)
}

export function asMedia(value: number | Media | null | undefined): Media | null {
  return value && typeof value === 'object' ? value : null
}

const DEMO_JPG_FILES = new Set([
  'hero-editorial',
  'lead-thumb',
  'newsletter-feature',
  'panoramic-strip',
  'post-card-1',
  'post-card-2',
  'post-card-3',
  'post-card-4',
])

function normalizeFallbackImagePath(fallbackPath?: string | null): string | null {
  if (!fallbackPath) return null
  const match = fallbackPath.match(/^\/demo\/([a-z0-9-]+)\.png$/i)
  if (match && DEMO_JPG_FILES.has(match[1].toLowerCase())) {
    return `/demo/${match[1].toLowerCase()}.jpg`
  }
  return fallbackPath
}

export function resolveMediaUrl(
  mediaValue: number | Media | null | undefined,
  fallbackPath?: string | null,
  preferredSize?: 'card' | 'hero',
): string | null {
  const media = asMedia(mediaValue)
  if (media) {
    if (preferredSize === 'card' && media.sizes?.card?.url) return media.sizes.card.url
    if (preferredSize === 'hero' && media.sizes?.hero?.url) return media.sizes.hero.url
    if (media.url) return media.url
  }
  return normalizeFallbackImagePath(fallbackPath)
}

export function asDocumentFile(
  value: number | DocumentFile | null | undefined,
): DocumentFile | null {
  return value && typeof value === 'object' ? value : null
}

export function asCategories(values: (number | Category)[] | null | undefined): Category[] {
  if (!Array.isArray(values)) return []
  return values.filter((item): item is Category => typeof item === 'object' && item !== null)
}

export function asEvidenceList(
  values: (number | EvidenceDocument)[] | null | undefined,
): EvidenceDocument[] {
  if (!Array.isArray(values)) return []
  return values.filter(
    (item): item is EvidenceDocument => typeof item === 'object' && item !== null,
  )
}
