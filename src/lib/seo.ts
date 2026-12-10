import type { Metadata } from 'next'

import type {
  Category,
  EvidenceDocument,
  LandingPage,
  Post,
  SiteSetting,
} from '@/payload-types'
import { asCategories, asMedia, resolveMediaUrl } from '@/lib/cms'
import { DEFAULT_FAQ_ITEMS } from '@/lib/seo-defaults'

export const DEFAULT_SITE_URL = 'https://www.willcookpalmsprings.com'

export const DEFAULT_SEO_KEYWORDS = [
  'Will Cook Group',
  'Will Cook Group Equity Union Real Estate',
  'Will Cook Equity Union Real Estate',
  'Will Cook Palm Springs',
  'Will Cook Real Estate',
  'Will Cook Associate Broker',
  'Will Cook Realtor Palm Springs',
  'California DRE 01879277',
  'CA DRE #01879277',
  'Equity Union Real Estate Palm Springs',
  '460 S Palm Canyon Drive Palm Springs CA 92262',
  'WillCookPalmSprings.com',
  'Palm Springs real estate',
  'Greater Palm Springs homes for sale',
  'Coachella Valley real estate',
  'Palm Springs luxury real estate',
  'Palm Springs mid-century modern homes',
  'Desert Modernism homes Palm Springs',
  'Rancho Mirage real estate',
  'Palm Desert real estate',
  'Indian Wells real estate',
  'La Quinta real estate',
  'Cathedral City real estate',
  'Old Las Palmas homes',
  'Vista Las Palmas mid-century modern',
  'The Movie Colony Palm Springs',
  'Twin Palms Palm Springs',
  'Indian Canyons homes for sale',
  'Racquet Club Estates',
  'Andreas Hills Palm Springs',
  'Thunderbird Heights Rancho Mirage',
  'The Club at Morningside',
  'Silver Spur Ranch Palm Desert',
  'Eldorado Country Club Indian Wells',
  'La Quinta Cove homes',
  'William Krisel Alexander homes',
  'Donald Wexler steel houses',
  'Albert Frey Palm Springs',
  'Richard Neutra desert architecture',
  'REAL Trends Verified top 1.5%',
  'Palm Springs Life Top Realtor',
  'Palm Springs golf course homes',
  'Palm Springs gated community homes',
  'Palm Springs vacation and investment homes',
  'Riverside County property records verification',
]

export function getSiteBaseUrl(siteSettings?: SiteSetting | null): string {
  const raw =
    siteSettings?.seo?.canonicalBaseUrl?.trim() ||
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '') ||
    (siteSettings?.preferredDomain?.trim()
      ? `https://www.${siteSettings.preferredDomain.trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '')}`
      : '') ||
    DEFAULT_SITE_URL

  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`
  return withProtocol.replace(/\/+$/, '')
}

export function toAbsoluteUrl(baseUrl: string, pathOrUrl?: string | null): string {
  if (!pathOrUrl) return baseUrl
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  const normalizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${baseUrl}${normalizedPath}`
}

export function parseKeywordsList(...inputs: Array<string | null | undefined | string[]>): string[] {
  const seen = new Set<string>()
  const result: string[] = []

  for (const input of inputs) {
    if (!input) continue
    const parts = Array.isArray(input) ? input : input.split(/[,;\n]+/)
    for (const rawPart of parts) {
      const cleaned = rawPart.trim()
      if (!cleaned) continue
      const key = cleaned.toLowerCase()
      if (!seen.has(key)) {
        seen.add(key)
        result.push(cleaned)
      }
    }
  }

  return result
}

export function formatTitleWithTemplate(
  pageTitle: string,
  siteSettings?: SiteSetting | null,
): string {
  if (/will cook group/i.test(pageTitle) && /equity union/i.test(pageTitle)) {
    return pageTitle
  }
  const template =
    siteSettings?.seo?.titleTemplate?.trim() || '%s | Will Cook Group — Equity Union Real Estate'
  if (template.includes('%s')) {
    return template.replace('%s', pageTitle)
  }
  return `${pageTitle} | ${template}`
}

function buildTitleField(
  pageTitle: string,
): Metadata['title'] {
  if (/will cook group/i.test(pageTitle) && /equity union/i.test(pageTitle)) {
    return { absolute: pageTitle }
  }
  return pageTitle
}

function isUsableContactValue(value?: string | null): value is string {
  if (!value) return false
  const trimmed = value.trim()
  if (!trimmed) return false
  return !/pending/i.test(trimmed)
}

function extractPlainTextFromLexical(node: unknown): string {
  if (!node || typeof node !== 'object') return ''
  const record = node as Record<string, unknown>
  const parts: string[] = []
  if (typeof record.text === 'string') {
    parts.push(record.text)
  }
  if (Array.isArray(record.children)) {
    for (const child of record.children) {
      const childText = extractPlainTextFromLexical(child)
      if (childText) parts.push(childText)
    }
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim()
}

export function resolveSiteOgImage(
  siteSettings?: SiteSetting | null,
  landingPage?: LandingPage | null,
): { url: string; width: number; height: number; alt: string } {
  const baseUrl = getSiteBaseUrl(siteSettings)
  const siteOgMedia = asMedia(siteSettings?.seo?.ogImage)
  const landingOgMedia = asMedia(landingPage?.seo?.ogImage)
  const heroMedia = asMedia(landingPage?.hero?.heroImage)

  const chosenMedia = landingOgMedia || siteOgMedia || heroMedia
  const relOrAbs =
    resolveMediaUrl(chosenMedia, '/demo/hero-editorial.jpg', 'hero') || '/demo/hero-editorial.jpg'

  return {
    url: toAbsoluteUrl(baseUrl, relOrAbs),
    width: chosenMedia?.sizes?.hero?.width || chosenMedia?.width || 1200,
    height: chosenMedia?.sizes?.hero?.height || chosenMedia?.height || 630,
    alt:
      chosenMedia?.alt ||
      'Will Cook Group — Equity Union Real Estate | Palm Springs Luxury & Mid-Century Modern Real Estate',
  }
}

export function buildRootMetadata(
  siteSettings?: SiteSetting | null,
  landingPage?: LandingPage | null,
): Metadata {
  const baseUrl = getSiteBaseUrl(siteSettings)
  const defaultTitle =
    siteSettings?.seo?.defaultMetaTitle?.trim() ||
    siteSettings?.siteName ||
    'Will Cook Group — Equity Union Real Estate | WillCookPalmSprings.com'
  const defaultDescription =
    siteSettings?.seo?.defaultMetaDescription?.trim() ||
    siteSettings?.tagline ||
    'Will Cook Group at Equity Union Real Estate in Palm Springs, CA (DRE #01879277). Verified Palm Springs real estate records, mid-century modern homes, and Coachella Valley luxury market briefings.'

  const keywords = parseKeywordsList(siteSettings?.seo?.keywords, DEFAULT_SEO_KEYWORDS)
  const ogImage = resolveSiteOgImage(siteSettings, landingPage)
  const titleTemplate =
    siteSettings?.seo?.titleTemplate?.trim() || '%s | Will Cook Group — Equity Union Real Estate'

  const verification: Metadata['verification'] = {}
  if (siteSettings?.seo?.googleSiteVerification?.trim()) {
    verification.google = siteSettings.seo.googleSiteVerification.trim()
  }
  if (siteSettings?.seo?.bingSiteVerification?.trim()) {
    verification.other = {
      'msvalidate.01': siteSettings.seo.bingSiteVerification.trim(),
    }
  }

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: defaultTitle,
      template: titleTemplate,
    },
    description: defaultDescription,
    keywords,
    applicationName: 'WillCookPalmSprings.com',
    category: 'Real Estate',
    authors: [
      {
        name: siteSettings?.seo?.principalName || 'Will Cook',
        url: baseUrl,
      },
      {
        name: siteSettings?.seo?.organizationName || 'Will Cook Group — Equity Union Real Estate',
        url: baseUrl,
      },
    ],
    creator: siteSettings?.seo?.organizationName || 'Will Cook Group — Equity Union Real Estate',
    publisher: siteSettings?.seo?.organizationName || 'Will Cook Group — Equity Union Real Estate',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    alternates: {
      canonical: '/',
      types: {
        'application/rss+xml': `${baseUrl}/rss.xml`,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: baseUrl,
      siteName:
        siteSettings?.seo?.organizationName ||
        'Will Cook Group — Equity Union Real Estate | WillCookPalmSprings.com',
      title: defaultTitle,
      description: defaultDescription,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: defaultTitle,
      description: defaultDescription,
      images: [ogImage.url],
    },
    ...(Object.keys(verification).length > 0 ? { verification } : {}),
  }
}

export function buildHomeMetadata(
  siteSettings?: SiteSetting | null,
  landingPage?: LandingPage | null,
): Metadata {
  const baseUrl = getSiteBaseUrl(siteSettings)
  const title =
    landingPage?.seo?.metaTitle?.trim() ||
    siteSettings?.seo?.defaultMetaTitle?.trim() ||
    'Will Cook Group — Equity Union Real Estate | Palm Springs Luxury & Mid-Century Modern | WillCookPalmSprings.com'
  const description =
    landingPage?.seo?.metaDescription?.trim() ||
    siteSettings?.seo?.defaultMetaDescription?.trim() ||
    siteSettings?.tagline

  const keywords = parseKeywordsList(
    landingPage?.seo?.focusKeyword,
    landingPage?.seo?.keywords,
    siteSettings?.seo?.keywords,
    DEFAULT_SEO_KEYWORDS,
  )
  const ogImage = resolveSiteOgImage(siteSettings, landingPage)

  return {
    title: {
      absolute: title,
    },
    description,
    keywords,
    alternates: {
      canonical: baseUrl,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: baseUrl,
      siteName:
        siteSettings?.seo?.organizationName || 'Will Cook Group — Equity Union Real Estate',
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
    },
  }
}

export function buildPostsArchiveMetadata(
  siteSettings: SiteSetting,
  options?: {
    category?: Category | null
    searchQuery?: string
  },
): Metadata {
  const baseUrl = getSiteBaseUrl(siteSettings)
  const cat = options?.category
  const q = options?.searchQuery?.trim()

  let rawTitle =
    siteSettings.postsPage?.heading ||
    'Palm Springs Real Estate Dispatches, Guides & Public Record Reports'
  let description =
    siteSettings.postsPage?.intro ||
    'Market reports, mid-century modern architecture guides, and verified Palm Springs real estate briefings from Will Cook Group at Equity Union Real Estate.'

  if (cat) {
    rawTitle =
      cat.seo?.metaTitle?.trim() ||
      `${cat.title} — Palm Springs Real Estate & Editorial Dispatches`
    description =
      cat.seo?.metaDescription?.trim() ||
      cat.description ||
      `Explore ${cat.title} briefings, verified property records, and Coachella Valley real estate reports.`
  } else if (q) {
    rawTitle = `Search Results for "${q}" — Dispatches & Real Estate Reports`
  }

  const canonicalPath = cat ? `/posts?category=${encodeURIComponent(cat.slug)}` : '/posts'
  const canonicalUrl = `${baseUrl}${canonicalPath}`
  const ogImage = resolveSiteOgImage(siteSettings)

  return {
    title: buildTitleField(rawTitle),
    description,
    keywords: parseKeywordsList(
      cat?.seo?.keywords,
      cat?.title,
      siteSettings.seo?.keywords,
      DEFAULT_SEO_KEYWORDS,
    ),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: q
      ? {
          index: false,
          follow: true,
        }
      : {
          index: true,
          follow: true,
        },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: canonicalUrl,
      title: formatTitleWithTemplate(rawTitle, siteSettings),
      description,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: formatTitleWithTemplate(rawTitle, siteSettings),
      description,
      images: [ogImage.url],
    },
  }
}

export function buildPostMetadata(siteSettings: SiteSetting, post: Post): Metadata {
  const baseUrl = getSiteBaseUrl(siteSettings)
  const rawTitle = post.seo?.metaTitle?.trim() || post.title
  const description = post.seo?.metaDescription?.trim() || post.summary
  const canonicalUrl = post.seo?.canonicalUrl?.trim()
    ? toAbsoluteUrl(baseUrl, post.seo.canonicalUrl.trim())
    : `${baseUrl}/posts/${post.slug}`

  const media = asMedia(post.featuredImage)
  const imageRel = resolveMediaUrl(post.featuredImage, post.fallbackImagePath, 'hero')
  const ogImage = imageRel
    ? {
        url: toAbsoluteUrl(baseUrl, imageRel),
        width: media?.sizes?.hero?.width || media?.width || 1200,
        height: media?.sizes?.hero?.height || media?.height || 800,
        alt: media?.alt || post.title,
      }
    : resolveSiteOgImage(siteSettings)

  const categories = asCategories(post.categories)
  const keywords = parseKeywordsList(
    post.seo?.focusKeyword,
    post.seo?.keywords,
    categories.map((c) => c.title),
    siteSettings.seo?.keywords,
    'Will Cook Group',
    'Equity Union Real Estate',
    'Palm Springs Real Estate',
  )

  return {
    title: buildTitleField(rawTitle),
    description,
    keywords,
    authors: [
      {
        name: post.authorName || siteSettings.seo?.principalName || 'Will Cook',
      },
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: post.seo?.noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    openGraph: {
      type: 'article',
      locale: 'en_US',
      url: canonicalUrl,
      siteName:
        siteSettings.seo?.organizationName || 'Will Cook Group — Equity Union Real Estate',
      title: formatTitleWithTemplate(rawTitle, siteSettings),
      description,
      publishedTime: post.publishedAt || post.createdAt,
      modifiedTime: post.updatedAt,
      authors: [post.authorName || siteSettings.seo?.principalName || 'Will Cook'],
      tags: keywords.slice(0, 15),
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: formatTitleWithTemplate(rawTitle, siteSettings),
      description,
      images: [ogImage.url],
    },
  }
}

export function buildEvidenceMetadata(siteSettings: SiteSetting): Metadata {
  const baseUrl = getSiteBaseUrl(siteSettings)
  const title =
    siteSettings.evidencePage?.heading ||
    'Verified Evidence & California Public Record Registry'
  const description =
    siteSettings.evidencePage?.intro ||
    'Primary-source public property records, California DRE #01879277 verification references, and Riverside County documentation for Will Cook Group at Equity Union Real Estate in Palm Springs.'
  const canonicalUrl = `${baseUrl}/evidence`
  const ogImage = resolveSiteOgImage(siteSettings)

  return {
    title,
    description,
    keywords: parseKeywordsList(
      'California DRE 01879277 verification',
      'Will Cook Group public records',
      'Equity Union Real Estate Palm Springs verification',
      'Riverside County property deed lookup',
      'Palm Springs real estate due diligence',
      siteSettings.seo?.keywords,
    ),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: canonicalUrl,
      title: formatTitleWithTemplate(title, siteSettings),
      description,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: formatTitleWithTemplate(title, siteSettings),
      description,
      images: [ogImage.url],
    },
  }
}

export function buildContactMetadata(siteSettings: SiteSetting): Metadata {
  const baseUrl = getSiteBaseUrl(siteSettings)
  const title =
    siteSettings.contactInfo?.sectionHeading ||
    'Contact Will Cook Group — Equity Union Real Estate Palm Springs'
  const rawDesc = siteSettings.contactInfo?.sectionDescription?.trim()
  const brokerageContext = `${siteSettings.seo?.organizationName || 'Will Cook Group — Equity Union Real Estate'} (${siteSettings.seo?.dreLicense || 'CA DRE #01879277'}, ${siteSettings.seo?.officeStreetAddress || '460 S. Palm Canyon Drive'}, Palm Springs, CA).`
  const description =
    rawDesc && rawDesc.length >= 130
      ? rawDesc
      : `${rawDesc ? `${rawDesc} ` : ''}${brokerageContext}`
  const canonicalUrl = `${baseUrl}/contact`
  const ogImage = resolveSiteOgImage(siteSettings)

  return {
    title,
    description,
    keywords: parseKeywordsList(
      'Contact Will Cook Group',
      'Will Cook Equity Union Real Estate contact',
      '460 S Palm Canyon Drive Palm Springs CA 92262',
      'Palm Springs real estate consultation',
      'Right of Reply WillCookPalmSprings.com',
      siteSettings.seo?.keywords,
    ),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: canonicalUrl,
      title: formatTitleWithTemplate(title, siteSettings),
      description,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: formatTitleWithTemplate(title, siteSettings),
      description,
      images: [ogImage.url],
    },
  }
}

export function buildGlobalJsonLd(
  siteSettings: SiteSetting,
  landingPage?: LandingPage | null,
): Record<string, unknown> {
  const baseUrl = getSiteBaseUrl(siteSettings)
  const ogImage = resolveSiteOgImage(siteSettings, landingPage)

  const sameAs = new Set<string>()
  if (siteSettings.contactInfo?.instagramUrl) {
    sameAs.add(siteSettings.contactInfo.instagramUrl)
  }
  if (siteSettings.contactInfo?.facebookUrl) {
    sameAs.add(siteSettings.contactInfo.facebookUrl)
  }
  if (Array.isArray(siteSettings.seo?.sameAsLinks)) {
    for (const item of siteSettings.seo.sameAsLinks) {
      if (item.url && /^https?:\/\//i.test(item.url)) {
        sameAs.add(item.url.trim())
      }
    }
  }
  if (sameAs.size === 0) {
    sameAs.add('https://www.instagram.com/equityunionofficial')
    sameAs.add('https://www.instagram.com/willcookgroup')
    sameAs.add('https://www.facebook.com/WillCookGroup')
    sameAs.add('https://willcook.net')
  }

  const areaServedList = parseKeywordsList(
    siteSettings.seo?.serviceAreas ||
      'Palm Springs, Rancho Mirage, Palm Desert, Indian Wells, La Quinta, Cathedral City, Desert Hot Springs, Indio, Coachella Valley, Riverside County',
  ).map((area) => ({
    '@type': 'AdministrativeArea',
    name: `${area}, California`,
  }))

  const knowsAboutList = parseKeywordsList(
    siteSettings.seo?.specialties,
    'Mid-Century Modern Architecture',
    'Luxury Residential Real Estate',
    'Greater Palm Springs & Coachella Valley Real Estate',
    'Gated Communities & Golf Course Properties',
    'California DRE License Verification',
    'Riverside County Public Property Records',
  )

  const contactPoint: Record<string, unknown> = {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    url: `${baseUrl}/contact`,
    availableLanguage: ['English'],
  }
  if (isUsableContactValue(siteSettings.contactInfo?.publicEmail)) {
    contactPoint.email = siteSettings.contactInfo?.publicEmail.trim()
  }
  if (isUsableContactValue(siteSettings.contactInfo?.publicPhone)) {
    contactPoint.telephone = siteSettings.contactInfo?.publicPhone.trim()
  }

  const brandLogoUrl = toAbsoluteUrl(
    baseUrl,
    resolveMediaUrl(siteSettings.brandLogo, '/brand/will-cook-group-square.png') ||
      '/brand/will-cook-group-square.png',
  )

  const orgNode: Record<string, unknown> = {
    '@type': ['RealEstateAgent', 'LocalBusiness', 'Organization'],
    '@id': `${baseUrl}/#organization`,
    name: siteSettings.seo?.organizationName || 'Will Cook Group — Equity Union Real Estate',
    alternateName: [
      'Will Cook Group',
      'Will Cook Palm Springs',
      'Will Cook Group | Equity Union Real Estate',
      'WillCookPalmSprings.com',
    ],
    url: baseUrl,
    logo: {
      '@type': 'ImageObject',
      url: brandLogoUrl,
      width: 512,
      height: 512,
    },
    image: ogImage.url,
    description:
      siteSettings.seo?.defaultMetaDescription ||
      'Will Cook Group at Equity Union Real Estate in Palm Springs, CA (DRE #01879277). Luxury homes, mid-century modern architecture, Coachella Valley market briefings, and verified public records.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteSettings.seo?.officeStreetAddress || '460 S. Palm Canyon Drive',
      addressLocality: siteSettings.seo?.officeLocality || 'Palm Springs',
      addressRegion: siteSettings.seo?.officeRegion || 'CA',
      postalCode: siteSettings.seo?.officePostalCode || '92262',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 33.8165,
      longitude: -116.5469,
    },
    parentOrganization: {
      '@type': 'RealEstateAgent',
      name: siteSettings.seo?.brokerageName || 'Equity Union Real Estate',
      url: 'https://www.equityunion.com',
    },
    founder: {
      '@id': `${baseUrl}/#person-will-cook`,
    },
    areaServed: areaServedList,
    knowsAbout: knowsAboutList,
    sameAs: Array.from(sameAs),
    contactPoint,
  }

  if (isUsableContactValue(siteSettings.contactInfo?.publicPhone)) {
    orgNode.telephone = siteSettings.contactInfo?.publicPhone.trim()
  }
  if (isUsableContactValue(siteSettings.contactInfo?.publicEmail)) {
    orgNode.email = siteSettings.contactInfo?.publicEmail.trim()
  }

  const personNode: Record<string, unknown> = {
    '@type': 'Person',
    '@id': `${baseUrl}/#person-will-cook`,
    name: siteSettings.seo?.principalName || 'Will Cook',
    jobTitle: siteSettings.seo?.principalTitle || 'Associate Broker & Team Leader',
    identifier: siteSettings.seo?.dreLicense || 'CA DRE #01879277',
    worksFor: {
      '@id': `${baseUrl}/#organization`,
    },
    affiliation: {
      '@type': 'RealEstateAgent',
      name: siteSettings.seo?.brokerageName || 'Equity Union Real Estate',
    },
    knowsAbout: knowsAboutList,
    sameAs: Array.from(sameAs),
  }

  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: baseUrl,
    name:
      siteSettings.seo?.organizationName ||
      siteSettings.siteName ||
      'Will Cook Group — Equity Union Real Estate',
    alternateName: 'WillCookPalmSprings.com',
    description: siteSettings.seo?.defaultMetaDescription || siteSettings.tagline,
    inLanguage: 'en-US',
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/posts?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [orgNode, personNode, websiteNode],
  }
}

export function buildHomeJsonLd(
  siteSettings: SiteSetting,
  landingPage: LandingPage,
  posts: Post[],
): Record<string, unknown> {
  const baseUrl = getSiteBaseUrl(siteSettings)
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${baseUrl}/#webpage`,
      url: baseUrl,
      name:
        landingPage.seo?.metaTitle ||
        siteSettings.seo?.defaultMetaTitle ||
        siteSettings.siteName,
      description:
        landingPage.seo?.metaDescription ||
        siteSettings.seo?.defaultMetaDescription ||
        siteSettings.tagline,
      isPartOf: {
        '@id': `${baseUrl}/#website`,
      },
      about: {
        '@id': `${baseUrl}/#organization`,
      },
      inLanguage: 'en-US',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: baseUrl,
        },
      ],
    },
  ]

  if (posts.length > 0) {
    graph.push({
      '@type': 'ItemList',
      name: 'Featured Palm Springs & Will Cook Group Dispatches',
      itemListElement: posts.slice(0, 8).map((post, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${baseUrl}/posts/${post.slug}`,
        name: post.title,
      })),
    })
  }

  const configuredFaq = (landingPage.faqSection?.items || []).filter(
    (item) => item.question?.trim() && item.answer?.trim(),
  )
  const faqItems = configuredFaq.length > 0 ? configuredFaq : DEFAULT_FAQ_ITEMS
  if (landingPage.faqSection?.enabled !== false && faqItems.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question.trim(),
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer.trim(),
        },
      })),
    })
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

export function buildPostsArchiveJsonLd(
  siteSettings: SiteSetting,
  posts: Post[],
  category?: Category | null,
): Record<string, unknown> {
  const baseUrl = getSiteBaseUrl(siteSettings)
  const pageUrl = category
    ? `${baseUrl}/posts?category=${encodeURIComponent(category.slug)}`
    : `${baseUrl}/posts`

  const breadcrumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
    { '@type': 'ListItem', position: 2, name: 'Dispatches', item: `${baseUrl}/posts` },
  ]
  if (category) {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 3,
      name: category.title,
      item: pageUrl,
    })
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#collection`,
        url: pageUrl,
        name: category
          ? `${category.title} — Will Cook Group Dispatches`
          : siteSettings.postsPage?.heading || 'All Dispatches & Reports',
        description:
          category?.description ||
          siteSettings.postsPage?.intro ||
          siteSettings.seo?.defaultMetaDescription,
        isPartOf: { '@id': `${baseUrl}/#website` },
        about: { '@id': `${baseUrl}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs,
      },
      {
        '@type': 'ItemList',
        itemListElement: posts.slice(0, 20).map((post, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${baseUrl}/posts/${post.slug}`,
          name: post.title,
        })),
      },
    ],
  }
}

export function buildPostDetailJsonLd(siteSettings: SiteSetting, post: Post): Record<string, unknown> {
  const baseUrl = getSiteBaseUrl(siteSettings)
  const postUrl = `${baseUrl}/posts/${post.slug}`
  const imageRel = resolveMediaUrl(post.featuredImage, post.fallbackImagePath, 'hero')
  const imageUrl = imageRel ? toAbsoluteUrl(baseUrl, imageRel) : resolveSiteOgImage(siteSettings).url
  const categories = asCategories(post.categories)
  const bodyText = extractPlainTextFromLexical(post.content?.root)
  const wordCount = bodyText ? bodyText.split(/\s+/).filter(Boolean).length : undefined

  const keywords = parseKeywordsList(
    post.seo?.focusKeyword,
    post.seo?.keywords,
    categories.map((c) => c.title),
    'Will Cook Group',
    'Equity Union Real Estate',
    'Palm Springs Real Estate',
  )

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': post.postType === 'news' || post.postType === 'report' ? 'NewsArticle' : 'Article',
        '@id': `${postUrl}#article`,
        headline: post.title,
        description: post.seo?.metaDescription?.trim() || post.summary,
        image: [imageUrl],
        datePublished: post.publishedAt || post.createdAt,
        dateModified: post.updatedAt || post.publishedAt || post.createdAt,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': postUrl,
        },
        author: {
          '@type': 'Person',
          name: post.authorName || siteSettings.seo?.principalName || 'Will Cook',
        },
        publisher: {
          '@id': `${baseUrl}/#organization`,
        },
        articleSection: categories.map((c) => c.title),
        keywords: keywords.join(', '),
        inLanguage: 'en-US',
        ...(post.readTimeMinutes ? { timeRequired: `PT${post.readTimeMinutes}M` } : {}),
        ...(wordCount ? { wordCount } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Dispatches', item: `${baseUrl}/posts` },
          { '@type': 'ListItem', position: 3, name: post.title, item: postUrl },
        ],
      },
    ],
  }
}

export function buildEvidenceJsonLd(
  siteSettings: SiteSetting,
  exhibits: EvidenceDocument[],
): Record<string, unknown> {
  const baseUrl = getSiteBaseUrl(siteSettings)
  const pageUrl = `${baseUrl}/evidence`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#collection`,
        url: pageUrl,
        name: siteSettings.evidencePage?.heading || 'Verified Evidence & Document Registry',
        description:
          siteSettings.evidencePage?.intro ||
          'Verified primary-source public records and documentation.',
        isPartOf: { '@id': `${baseUrl}/#website` },
        about: { '@id': `${baseUrl}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Evidence Registry', item: pageUrl },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'Verified Public Records & Exhibits',
        itemListElement: exhibits.map((doc, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'DigitalDocument',
            identifier: doc.documentCode,
            name: doc.title,
            description: doc.summary,
            ...(doc.recordDate ? { dateCreated: doc.recordDate } : {}),
          },
        })),
      },
    ],
  }
}

export function buildContactJsonLd(siteSettings: SiteSetting): Record<string, unknown> {
  const baseUrl = getSiteBaseUrl(siteSettings)
  const pageUrl = `${baseUrl}/contact`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': `${pageUrl}#contact`,
        url: pageUrl,
        name: siteSettings.contactInfo?.sectionHeading || 'Contact & Right of Reply',
        description: siteSettings.contactInfo?.sectionDescription,
        isPartOf: { '@id': `${baseUrl}/#website` },
        mainEntity: { '@id': `${baseUrl}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: pageUrl },
        ],
      },
    ],
  }
}
