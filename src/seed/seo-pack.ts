import type { Payload } from 'payload'

import { buildLexicalDocument } from '../lib/lexical'
import {
  DEFAULT_CITIES_AND_NEIGHBORHOODS,
  DEFAULT_FAQ_ITEMS,
  DEFAULT_MARKET_HIGHLIGHTS,
  DEFAULT_SPECIALTIES,
} from '../lib/seo-defaults'

export const SITE_SETTINGS_SEO_DATA = {
  defaultMetaTitle:
    'Will Cook Group — Equity Union Real Estate | Palm Springs Luxury & Mid-Century Modern | WillCookPalmSprings.com',
  titleTemplate: '%s | Will Cook Group — Equity Union Real Estate',
  defaultMetaDescription:
    'Will Cook Group at Equity Union Real Estate in Palm Springs, CA (DRE #01879277). Luxury estates, mid-century modern homes, Coachella Valley guides & verified records.',
  keywords:
    'Will Cook Group, Will Cook Group Equity Union Real Estate, Will Cook Equity Union Real Estate, Will Cook Palm Springs, Will Cook Real Estate, Will Cook Associate Broker, Will Cook Realtor Palm Springs, California DRE 01879277, Equity Union Real Estate Palm Springs, 460 S Palm Canyon Drive Palm Springs CA 92262, Palm Springs real estate, Greater Palm Springs homes for sale, Coachella Valley real estate, Palm Springs mid-century modern homes, Desert Modernism, Rancho Mirage real estate, Palm Desert real estate, Indian Wells real estate, La Quinta real estate, Cathedral City real estate, Old Las Palmas, Vista Las Palmas, The Movie Colony, Twin Palms, Indian Canyons, Racquet Club Estates, Andreas Hills, Thunderbird Heights, The Club at Morningside, Silver Spur Ranch, Eldorado Country Club, La Quinta Cove, William Krisel, Donald Wexler, Albert Frey, Richard Neutra, Alexander homes, REAL Trends Top 1.5%, Palm Springs Life Top Realtor, WillCookPalmSprings.com',
  canonicalBaseUrl: 'https://www.willcookpalmsprings.com',
  organizationName: 'Will Cook Group — Equity Union Real Estate',
  brokerageName: 'Equity Union Real Estate',
  principalName: 'Will Cook',
  principalTitle: 'Associate Broker & Team Leader',
  dreLicense: 'CA DRE #01879277',
  officeStreetAddress: '460 S. Palm Canyon Drive',
  officeLocality: 'Palm Springs',
  officeRegion: 'CA',
  officePostalCode: '92262',
  serviceAreas:
    'Palm Springs, Rancho Mirage, Palm Desert, Indian Wells, La Quinta, Cathedral City, Desert Hot Springs, Indio, Coachella Valley, Riverside County',
  specialties:
    'Luxury Estates, Mid-Century Modern Homes, Desert Modernism, Gated Communities, Golf Course Properties, Condominiums, Vacation & Second Homes, Investment Properties, Public Property & DRE Record Verification',
  sameAsLinks: [
    { label: 'Equity Union Instagram', url: 'https://www.instagram.com/equityunionofficial' },
    { label: 'Will Cook Group Instagram', url: 'https://www.instagram.com/willcookgroup' },
    { label: 'Will Cook Group Facebook', url: 'https://www.facebook.com/WillCookGroup' },
    { label: 'Will Cook Group Official Web', url: 'https://willcook.net' },
  ],
}

export const LANDING_PAGE_SEO_DATA = {
  metaTitle:
    'Will Cook Group — Equity Union Real Estate | Palm Springs Luxury & Mid-Century Modern | WillCookPalmSprings.com',
  metaDescription:
    'Will Cook Group at Equity Union Real Estate in Palm Springs, CA (DRE #01879277, 460 S. Palm Canyon Dr). Luxury estates, mid-century modern homes & Coachella Valley reports.',
  focusKeyword: 'Will Cook Group Equity Union Real Estate',
  keywords:
    'Will Cook Group, Will Cook Group Equity Union Real Estate, Will Cook Palm Springs, Equity Union Real Estate Palm Springs, Will Cook Realtor, Will Cook Associate Broker, CA DRE 01879277, Palm Springs luxury real estate, Palm Springs mid-century modern homes, Coachella Valley real estate, Rancho Mirage homes for sale, Palm Desert homes, Indian Wells country club estates, La Quinta Cove real estate, Old Las Palmas, Vista Las Palmas, Twin Palms, The Movie Colony, Indian Canyons, William Krisel, Donald Wexler, Albert Frey, Alexander homes',
}

export const LANDING_PAGE_MARKET_EXPERTISE_DATA = {
  enabled: true,
  eyebrow: 'Will Cook Group · Equity Union Real Estate · CA DRE #01879277',
  heading: 'Greater Palm Springs Real Estate & Architectural Coverage',
  intro:
    'Led by Associate Broker Will Cook with over 24 years of luxury brokerage experience across Palm Springs, Boston, and Miami Beach, the Will Cook Group at Equity Union Real Estate (460 S. Palm Canyon Drive, Palm Springs, CA 92262) represents discerning buyers and sellers across the Coachella Valley.',
  highlights: DEFAULT_MARKET_HIGHLIGHTS,
  areasEyebrow: 'Service Areas & Neighborhoods',
  areasHeading: 'Coachella Valley & Palm Springs Communities',
  citiesAndNeighborhoods: DEFAULT_CITIES_AND_NEIGHBORHOODS,
  areasPrimaryCtaLabel: '[ Explore Market Guides ]',
  areasPrimaryCtaHref: '/posts',
  areasSecondaryCtaLabel: '[ Verify Public Records & DRE #01879277 ]',
  areasSecondaryCtaHref: '/evidence',
  specialtiesEyebrow: 'Brokerage & Property Focus',
  specialtiesHeading: 'Architectural, Luxury & Due Diligence Specialties',
  specialties: DEFAULT_SPECIALTIES,
  specialtiesCtaLabel: '[ Contact & Inquiries ]',
  specialtiesCtaHref: '/contact',
}

export const LANDING_PAGE_FAQ_DATA = {
  enabled: true,
  eyebrow: 'Frequently Asked Questions',
  heading: 'Will Cook Group & Equity Union Real Estate FAQ',
  intro:
    'Direct answers to common searches regarding Will Cook Group, Equity Union Real Estate in Palm Springs, California DRE license #01879277, neighborhoods served, and property due diligence.',
  items: DEFAULT_FAQ_ITEMS,
}

const EXISTING_POST_SEO: Record<
  string,
  { focusKeyword: string; keywords: string; metaDescription: string }
> = {
  'inside-modern-palm-springs-public-records': {
    focusKeyword: 'Palm Springs public property records',
    keywords:
      'Palm Springs public records, Will Cook Group, Equity Union Real Estate, Riverside County property records, California DRE verification, Palm Springs real estate due diligence',
    metaDescription:
      'How structured editorial reporting and verified Riverside County property documentation bring clarity to Palm Springs real estate records.',
  },
  '5-essential-record-checks-desert-property': {
    focusKeyword: 'Palm Springs property contract verification',
    keywords:
      'California DRE public lookup, Riverside County Assessor Clerk Recorder, Palm Springs building permits, escrow verification, Will Cook Group buyer checklist',
    metaDescription:
      'Pre-closing Palm Springs real estate verification checklist covering California DRE license lookup, chain of title, city permit history, and escrow review.',
  },
  'editorial-verification-protects-public-archives': {
    focusKeyword: 'real estate record verification standards',
    keywords:
      'editorial verification standards, verified property exhibits, Palm Springs public records archive, WillCookPalmSprings.com',
    metaDescription:
      'Inside the verification workflow ensuring every published Palm Springs real estate dispatch and exhibit is backed by primary-source documentation.',
  },
  'bold-color-clean-typography-digital-magazines': {
    focusKeyword: 'Palm Springs editorial design',
    keywords:
      'Palm Springs digital publication, modern architectural editorial design, WillCookPalmSprings.com',
    metaDescription:
      'Visual hierarchy, asymmetric editorial layouts, and readable typography for Palm Springs architecture and real estate reporting.',
  },
  'desert-color-study-coachella-valley': {
    focusKeyword: 'Coachella Valley desert architecture',
    keywords:
      'Coachella Valley architecture, Palm Springs interiors, desert modernism materials, limestone and travertine Palm Springs',
    metaDescription:
      'Exploring desert light, travertine, stucco, and architectural palettes across contemporary Palm Springs and Coachella Valley residences.',
  },
  'mid-century-architecture-preservation-guide': {
    focusKeyword: 'Palm Springs mid-century architecture preservation',
    keywords:
      'Palm Springs Class 1 historic site, Mills Act Palm Springs, mid-century modern preservation, Historic Site Preservation Board, Will Cook Group',
    metaDescription:
      'Guide to Palm Springs Class 1 historic site rules, Mills Act property tax incentives, and documented mid-century modern renovation standards.',
  },
  'precision-hardware-craft-report': {
    focusKeyword: 'Palm Springs architectural hardware specifications',
    keywords:
      'architectural hardware Palm Springs, 316 stainless steel desert fixtures, luxury home craftsmanship',
    metaDescription:
      'Inspecting architectural hardware specifications, corrosion-resistant finishes, and documented warranties in desert luxury homes.',
  },
}

const CATEGORY_SEO: Record<
  string,
  { metaTitle: string; metaDescription: string; keywords: string }
> = {
  'architecture-design': {
    metaTitle: 'Palm Springs Mid-Century Modern & Desert Architecture Guides',
    metaDescription:
      'Explore Palm Springs desert modernism, mid-century modern estates, William Krisel & Donald Wexler homes, and architectural preservation insights.',
    keywords:
      'Palm Springs mid-century modern, Desert Modernism, Alexander homes, William Krisel, Donald Wexler, Albert Frey, Will Cook Group architecture',
  },
  'local-dispatches': {
    metaTitle: 'Palm Springs & Coachella Valley Real Estate Dispatches',
    metaDescription:
      'Greater Palm Springs and Coachella Valley real estate market briefings, brokerage profiles, and neighborhood spotlights.',
    keywords:
      'Will Cook Group, Equity Union Real Estate Palm Springs, Coachella Valley market briefings, Rancho Mirage, Palm Desert, Indian Wells, La Quinta',
  },
  'buyer-guides': {
    metaTitle: 'Palm Springs Buyer, Seller & Public Record Verification Guides',
    metaDescription:
      'Practical real estate checklists for California DRE license #01879277 verification, Riverside County deeds, luxury estates, and golf communities.',
    keywords:
      'Palm Springs buyer guide, CA DRE 01879277 lookup, Riverside County property records, Palm Springs luxury home buying guide',
  },
  'editorial-standards': {
    metaTitle: 'Editorial Verification Standards & Primary Source Protocols',
    metaDescription:
      'Source verification rules, media licensing standards, and right-of-reply policies for WillCookPalmSprings.com.',
    keywords:
      'editorial standards, primary source verification, right of reply, WillCookPalmSprings.com',
  },
}

export async function ensureWillCookSeoContent(payload: Payload): Promise<void> {
  const [siteSettings, landingPage, existingCategories, existingPosts, existingEvidence] =
    await Promise.all([
      payload.findGlobal({ slug: 'site-settings', overrideAccess: true }),
      payload.findGlobal({ slug: 'landing-page', overrideAccess: true }),
      payload.find({ collection: 'categories', limit: 50, overrideAccess: true }),
      payload.find({ collection: 'posts', limit: 100, overrideAccess: true }),
      payload.find({ collection: 'evidence-documents', limit: 50, overrideAccess: true }),
    ])

  // 1. Ensure EX-002 verified public DRE & Equity Union brokerage reference exists
  let exhibitDre = existingEvidence.docs.find((doc) => doc.documentCode === 'EX-002')
  if (!exhibitDre) {
    exhibitDre = await payload.create({
      collection: 'evidence-documents',
      overrideAccess: true,
      data: {
        documentCode: 'EX-002',
        title: 'California DRE License #01879277 & Equity Union Real Estate Brokerage Reference',
        documentType: 'regulatory-filing',
        recordDate: '2026-11-26T00:00:00.000Z',
        sourceReference:
          'California Department of Real Estate (DRE) Public License Lookup & Equity Union Real Estate (460 S. Palm Canyon Dr, Palm Springs, CA 92262)',
        verificationStatus: 'verified',
        summary:
          'Public licensing and brokerage reference confirming Will Cook (Associate Broker, California DRE #01879277) as Team Leader of the Will Cook Group affiliated with Equity Union Real Estate in Palm Springs, California.',
        verificationNotes:
          'Verified against public California DRE licensing records and official Equity Union Real Estate brokerage directory.',
      },
    })
  }

  // 2. Populate/merge SiteSettings SEO fields without wiping existing custom values
  const existingSeo = siteSettings.seo ?? {}
  await payload.updateGlobal({
    slug: 'site-settings',
    overrideAccess: true,
    data: {
      siteName:
        siteSettings.siteName === 'WillCookPalmSprings.com — Verified Public Records & Editorial Reports'
          ? 'WillCookPalmSprings.com — Will Cook Group | Equity Union Real Estate'
          : siteSettings.siteName,
      seo: {
        defaultMetaTitle:
          existingSeo.defaultMetaTitle || SITE_SETTINGS_SEO_DATA.defaultMetaTitle,
        titleTemplate: existingSeo.titleTemplate || SITE_SETTINGS_SEO_DATA.titleTemplate,
        defaultMetaDescription:
          existingSeo.defaultMetaDescription || SITE_SETTINGS_SEO_DATA.defaultMetaDescription,
        keywords: existingSeo.keywords || SITE_SETTINGS_SEO_DATA.keywords,
        canonicalBaseUrl:
          existingSeo.canonicalBaseUrl || SITE_SETTINGS_SEO_DATA.canonicalBaseUrl,
        googleSiteVerification: existingSeo.googleSiteVerification ?? undefined,
        bingSiteVerification: existingSeo.bingSiteVerification ?? undefined,
        organizationName:
          existingSeo.organizationName || SITE_SETTINGS_SEO_DATA.organizationName,
        brokerageName: existingSeo.brokerageName || SITE_SETTINGS_SEO_DATA.brokerageName,
        principalName: existingSeo.principalName || SITE_SETTINGS_SEO_DATA.principalName,
        principalTitle: existingSeo.principalTitle || SITE_SETTINGS_SEO_DATA.principalTitle,
        dreLicense: existingSeo.dreLicense || SITE_SETTINGS_SEO_DATA.dreLicense,
        officeStreetAddress:
          existingSeo.officeStreetAddress || SITE_SETTINGS_SEO_DATA.officeStreetAddress,
        officeLocality: existingSeo.officeLocality || SITE_SETTINGS_SEO_DATA.officeLocality,
        officeRegion: existingSeo.officeRegion || SITE_SETTINGS_SEO_DATA.officeRegion,
        officePostalCode: existingSeo.officePostalCode || SITE_SETTINGS_SEO_DATA.officePostalCode,
        serviceAreas: existingSeo.serviceAreas || SITE_SETTINGS_SEO_DATA.serviceAreas,
        specialties: existingSeo.specialties || SITE_SETTINGS_SEO_DATA.specialties,
        sameAsLinks:
          existingSeo.sameAsLinks && existingSeo.sameAsLinks.length > 0
            ? existingSeo.sameAsLinks
            : SITE_SETTINGS_SEO_DATA.sameAsLinks,
      },
    },
  })

  // 3. Populate/merge LandingPage SEO, Market Coverage, and FAQ fields
  const existingMarket = landingPage.marketExpertiseSection ?? {}
  const existingFaq = landingPage.faqSection ?? {}
  const existingLpSeo = landingPage.seo ?? {}

  await payload.updateGlobal({
    slug: 'landing-page',
    overrideAccess: true,
    data: {
      editorialGridSection: {
        sectionTitle: landingPage.editorialGridSection.sectionTitle,
        browseAllLabel:
          landingPage.editorialGridSection.browseAllLabel || '[ Browse All Dispatches ]',
        browseAllHref: landingPage.editorialGridSection.browseAllHref || '/posts',
      },
      marketExpertiseSection: {
        enabled: existingMarket.enabled ?? true,
        eyebrow: existingMarket.eyebrow || LANDING_PAGE_MARKET_EXPERTISE_DATA.eyebrow,
        heading: existingMarket.heading || LANDING_PAGE_MARKET_EXPERTISE_DATA.heading,
        intro: existingMarket.intro || LANDING_PAGE_MARKET_EXPERTISE_DATA.intro,
        highlights:
          existingMarket.highlights && existingMarket.highlights.length > 0
            ? existingMarket.highlights
            : LANDING_PAGE_MARKET_EXPERTISE_DATA.highlights,
        areasEyebrow:
          existingMarket.areasEyebrow || LANDING_PAGE_MARKET_EXPERTISE_DATA.areasEyebrow,
        areasHeading:
          existingMarket.areasHeading || LANDING_PAGE_MARKET_EXPERTISE_DATA.areasHeading,
        citiesAndNeighborhoods:
          existingMarket.citiesAndNeighborhoods &&
          existingMarket.citiesAndNeighborhoods.length > 0
            ? existingMarket.citiesAndNeighborhoods
            : LANDING_PAGE_MARKET_EXPERTISE_DATA.citiesAndNeighborhoods,
        areasPrimaryCtaLabel:
          existingMarket.areasPrimaryCtaLabel ||
          LANDING_PAGE_MARKET_EXPERTISE_DATA.areasPrimaryCtaLabel,
        areasPrimaryCtaHref:
          existingMarket.areasPrimaryCtaHref ||
          LANDING_PAGE_MARKET_EXPERTISE_DATA.areasPrimaryCtaHref,
        areasSecondaryCtaLabel:
          existingMarket.areasSecondaryCtaLabel ||
          LANDING_PAGE_MARKET_EXPERTISE_DATA.areasSecondaryCtaLabel,
        areasSecondaryCtaHref:
          existingMarket.areasSecondaryCtaHref ||
          LANDING_PAGE_MARKET_EXPERTISE_DATA.areasSecondaryCtaHref,
        specialtiesEyebrow:
          existingMarket.specialtiesEyebrow ||
          LANDING_PAGE_MARKET_EXPERTISE_DATA.specialtiesEyebrow,
        specialtiesHeading:
          existingMarket.specialtiesHeading ||
          LANDING_PAGE_MARKET_EXPERTISE_DATA.specialtiesHeading,
        specialties:
          existingMarket.specialties && existingMarket.specialties.length > 0
            ? existingMarket.specialties
            : LANDING_PAGE_MARKET_EXPERTISE_DATA.specialties,
        specialtiesCtaLabel:
          existingMarket.specialtiesCtaLabel ||
          LANDING_PAGE_MARKET_EXPERTISE_DATA.specialtiesCtaLabel,
        specialtiesCtaHref:
          existingMarket.specialtiesCtaHref ||
          LANDING_PAGE_MARKET_EXPERTISE_DATA.specialtiesCtaHref,
      },
      faqSection: {
        enabled: existingFaq.enabled ?? true,
        eyebrow: existingFaq.eyebrow || LANDING_PAGE_FAQ_DATA.eyebrow,
        heading: existingFaq.heading || LANDING_PAGE_FAQ_DATA.heading,
        intro: existingFaq.intro || LANDING_PAGE_FAQ_DATA.intro,
        items:
          existingFaq.items && existingFaq.items.length > 0
            ? existingFaq.items
            : LANDING_PAGE_FAQ_DATA.items,
      },
      seo: {
        metaTitle: existingLpSeo.metaTitle || LANDING_PAGE_SEO_DATA.metaTitle,
        metaDescription:
          existingLpSeo.metaDescription || LANDING_PAGE_SEO_DATA.metaDescription,
        focusKeyword: existingLpSeo.focusKeyword || LANDING_PAGE_SEO_DATA.focusKeyword,
        keywords: existingLpSeo.keywords || LANDING_PAGE_SEO_DATA.keywords,
      },
    },
  })

  // 4. Populate Category SEO fields
  const catBySlug = new Map(existingCategories.docs.map((cat) => [cat.slug, cat]))
  for (const cat of existingCategories.docs) {
    const seoPatch = CATEGORY_SEO[cat.slug]
    if (seoPatch && (!cat.seo?.metaTitle || !cat.seo?.keywords)) {
      await payload.update({
        collection: 'categories',
        id: cat.id,
        overrideAccess: true,
        data: {
          seo: {
            metaTitle: cat.seo?.metaTitle || seoPatch.metaTitle,
            metaDescription: cat.seo?.metaDescription || seoPatch.metaDescription,
            keywords: cat.seo?.keywords || seoPatch.keywords,
          },
        },
      })
    }
  }

  // 5. Populate SEO fields on existing posts if empty
  for (const post of existingPosts.docs) {
    const seoPatch = EXISTING_POST_SEO[post.slug]
    if (seoPatch && (!post.seo?.keywords || !post.seo?.focusKeyword)) {
      await payload.update({
        collection: 'posts',
        id: post.id,
        overrideAccess: true,
        data: {
          seo: {
            metaTitle: post.seo?.metaTitle || post.title,
            metaDescription: post.seo?.metaDescription || seoPatch.metaDescription,
            focusKeyword: post.seo?.focusKeyword || seoPatch.focusKeyword,
            keywords: post.seo?.keywords || seoPatch.keywords,
          },
        },
      })
    }
  }

  // 6. Create the 4 high-intent Will Cook Group / Equity Union Real Estate SEO articles if missing
  const existingSlugs = new Set(existingPosts.docs.map((p) => p.slug))
  const mediaList = await payload.find({ collection: 'media', limit: 20, overrideAccess: true })
  const mediaByFilename = (fragment: string) =>
    mediaList.docs.find(
      (m) =>
        (m.filename || '').includes(fragment) ||
        (m.permissionReference || '').includes(fragment),
    )?.id

  const catArchitecture = catBySlug.get('architecture-design')?.id
  const catNews = catBySlug.get('local-dispatches')?.id
  const catGuides = catBySlug.get('buyer-guides')?.id

  const seoPostsToSeed = [
    {
      title:
        'Will Cook Group — Equity Union Real Estate: Palm Springs Brokerage Profile, DRE #01879277 & Recognition',
      slug: 'will-cook-group-equity-union-real-estate-palm-springs-profile',
      postType: 'report' as const,
      placement: 'fresh-list' as const,
      authorName: 'Will Cook Group Editorial Desk',
      readTimeMinutes: 6,
      featuredOnLanding: true,
      publishedAt: '2026-11-28T12:00:00.000Z',
      categories: [catNews, catGuides].filter((v): v is number => Boolean(v)),
      featuredImage: mediaByFilename('hero-editorial'),
      fallbackImagePath: '/demo/hero-editorial.jpg',
      supportingEvidence: [exhibitDre.id],
      summary:
        'Verified profile of Will Cook (Associate Broker, CA DRE #01879277) and the Will Cook Group at Equity Union Real Estate, 460 S. Palm Canyon Drive, Palm Springs, CA 92262 — serving Greater Palm Springs and Coachella Valley luxury buyers and sellers.',
      seo: {
        metaTitle: 'Will Cook Group — Equity Union Real Estate Palm Springs (CA DRE #01879277)',
        metaDescription:
          'Profile for Will Cook Group at Equity Union Real Estate in Palm Springs, CA (DRE #01879277, 460 S. Palm Canyon Dr) — REAL Trends Top 1.5% & Palm Springs Life Top Realtor.',
        focusKeyword: 'Will Cook Group Equity Union Real Estate',
        keywords:
          'Will Cook Group, Will Cook Group Equity Union Real Estate, Will Cook Palm Springs, Will Cook Equity Union, Will Cook Associate Broker, CA DRE 01879277, 460 S Palm Canyon Drive Palm Springs CA 92262, REAL Trends Top 1.5%, Palm Springs Life Top Realtor, Will Cook reviews, Will Cook Zillow, Will Cook Realtor',
      },
      content: buildLexicalDocument([
        {
          type: 'heading',
          tag: 'h2',
          text: 'Who Leads the Will Cook Group at Equity Union Real Estate?',
        },
        {
          type: 'paragraph',
          text: 'The Will Cook Group is a top-producing Greater Palm Springs real estate team led by Associate Broker Will Cook and affiliated with Equity Union Real Estate at 460 S. Palm Canyon Drive, Palm Springs, CA 92262. Holding California Department of Real Estate license #01879277, Will Cook brings more than 24 years of real estate industry experience spanning Palm Springs, Boston, and Miami Beach luxury markets.',
        },
        {
          type: 'paragraph',
          text: 'Before entering residential brokerage, Will Cook directed large-scale implementation projects in the medical software industry—an operational discipline reflected in the Will Cook Group’s structured transaction management, data-backed pricing strategy, and clear client advocacy.',
        },
        {
          type: 'heading',
          tag: 'h2',
          text: 'Rankings, Awards & Greater Palm Springs Market Specialization',
        },
        {
          type: 'list',
          items: [
            'Ranked in the top 1% of real estate agents across the Greater Palm Springs area and top 1.5% nationwide by REAL Trends Verified.',
            'Repeatedly honored as a Palm Springs Life Top Realtor across multiple annual recognition lists.',
            'Specializes in mid-century modern homes, luxury residential estates, gated communities, golf course properties, condominiums, vacation homes, and investment properties.',
            'Serves buyers and sellers across Palm Springs, Rancho Mirage, Palm Desert, Indian Wells, La Quinta, Cathedral City, Desert Hot Springs, and Indio.',
          ],
        },
      ]),
      detailsSectionTitle: 'Will Cook Group — Equity Union Real Estate Verification & Credentials',
      detailsSectionDescription:
        'Structured reference table summarizing public brokerage, licensing, office location, and recognition details.',
      detailsTableColumns: {
        column1Label: 'Credential / Attribute',
        column2Label: 'Verified Detail',
        column3Label: 'Public Reference',
      },
      dynamicDetailsTable: [
        {
          fieldLabel: 'Team & Brokerage',
          fieldValue: 'Will Cook Group · Equity Union Real Estate',
          fieldNotes: 'Greater Palm Springs & Coachella Valley',
          highlight: true,
        },
        {
          fieldLabel: 'Principal / Team Leader',
          fieldValue: 'Will Cook — Associate Broker',
          fieldNotes: '24+ years in luxury residential real estate',
          highlight: false,
        },
        {
          fieldLabel: 'California DRE License',
          fieldValue: 'CA DRE #01879277',
          fieldNotes: 'Linked Exhibit EX-002 · CA DRE Lookup',
          highlight: true,
        },
        {
          fieldLabel: 'Office Address',
          fieldValue: '460 S. Palm Canyon Drive, Palm Springs, CA 92262',
          fieldNotes: 'Equity Union Real Estate Palm Springs Office',
          highlight: false,
        },
        {
          fieldLabel: 'Industry Rankings',
          fieldValue: 'Top 1% Greater Palm Springs · Top 1.5% Nationwide (REAL Trends)',
          fieldNotes: 'Multi-year Palm Springs Life Top Realtor',
          highlight: false,
        },
      ],
      verificationChecklist: {
        evidenceVerified: true,
        legalReviewCompleted: true,
        reviewerNotes: 'Backed by Exhibit EX-002 public licensing and brokerage records.',
      },
      _status: 'published' as const,
    },
    {
      title:
        'Greater Palm Springs & Coachella Valley Neighborhood Guide: Palm Springs, Rancho Mirage, Palm Desert, Indian Wells & La Quinta',
      slug: 'greater-palm-springs-coachella-valley-neighborhood-guide-will-cook-group',
      postType: 'guide' as const,
      placement: 'grid' as const,
      authorName: 'Will Cook Group Market Desk',
      readTimeMinutes: 7,
      featuredOnLanding: true,
      publishedAt: '2026-11-27T14:00:00.000Z',
      categories: [catNews, catGuides].filter((v): v is number => Boolean(v)),
      featuredImage: mediaByFilename('panoramic-strip'),
      fallbackImagePath: '/demo/panoramic-strip.jpg',
      summary:
        'Explore the desert neighborhoods served by Will Cook Group at Equity Union Real Estate—from Old Las Palmas, Vista Las Palmas, and The Movie Colony in Palm Springs to Thunderbird Heights, Silver Spur Ranch, Eldorado Country Club, and La Quinta Cove.',
      seo: {
        metaTitle:
          'Palm Springs, Rancho Mirage, Palm Desert, Indian Wells & La Quinta Neighborhood Guide',
        metaDescription:
          'Comprehensive Greater Palm Springs & Coachella Valley neighborhood guide by Will Cook Group (Equity Union Real Estate): Old Las Palmas, Vista Las Palmas, Twin Palms, Indian Canyons, Rancho Mirage, Palm Desert & La Quinta.',
        focusKeyword: 'Greater Palm Springs neighborhoods real estate',
        keywords:
          'Old Las Palmas, Vista Las Palmas, The Movie Colony, Movie Colony East, Twin Palms, Indian Canyons, Racquet Club Estates, Andreas Hills, Araby, Rancho Mirage real estate, Thunderbird Heights, The Club at Morningside, Magnesia Falls Cove, Palm Desert Silver Spur Ranch, Shadow Mountain, Indian Wells Eldorado Country Club, La Quinta Cove, Cathedral City real estate, Will Cook Group neighborhoods',
      },
      content: buildLexicalDocument([
        {
          type: 'heading',
          tag: 'h2',
          text: 'Navigating Coachella Valley Luxury & Architectural Enclaves',
        },
        {
          type: 'paragraph',
          text: 'Every desert city in Greater Palm Springs carries a distinct architectural lineage, HOA framework, and lifestyle profile. Whether buyers are searching for celebrity-era estates in Old Las Palmas, gated fairways in Rancho Mirage, or dramatic mountain backdrops in La Quinta Cove, neighborhood-level knowledge drives smarter negotiations.',
        },
        {
          type: 'heading',
          tag: 'h2',
          text: 'Signature Palm Springs Neighborhoods',
        },
        {
          type: 'list',
          items: [
            'Old Las Palmas & Vista Las Palmas: Celebrated historic estates and iconic mid-century residences by William Krisel, Alexander Construction, and Meiselman.',
            'The Movie Colony & Movie Colony East: Classic Hollywood retreats blending Spanish Colonial Revival and Desert Modern architecture near downtown Palm Springs.',
            'Twin Palms, Racquet Club Estates & Sunrise Park: Concentrated pockets of post-and-beam Alexander homes with butterfly roofs and clerestory glass.',
            'Indian Canyons, Andreas Hills & Araby: Expansive South Palm Springs canyon estates, custom ranch homes, and golf-front living near mountain trails.',
          ],
        },
      ]),
      detailsSectionTitle: 'Coachella Valley City & Community Breakdown',
      detailsSectionDescription:
        'Key cities and signature neighborhoods covered by Will Cook Group — Equity Union Real Estate.',
      detailsTableColumns: {
        column1Label: 'City / Area',
        column2Label: 'Notable Neighborhoods & Clubs',
        column3Label: 'Primary Housing Profile',
      },
      dynamicDetailsTable: [
        {
          fieldLabel: 'Palm Springs',
          fieldValue:
            'Old Las Palmas, Vista Las Palmas, The Movie Colony, Twin Palms, Indian Canyons, Racquet Club Estates, Andreas Hills, Araby',
          fieldNotes: 'Mid-century modern, historic estates & canyon golf homes',
          highlight: true,
        },
        {
          fieldLabel: 'Rancho Mirage',
          fieldValue: 'Thunderbird Heights, Thunderbird Country Club, The Club at Morningside, Magnesia Falls Cove',
          fieldNotes: 'Gated luxury estates & private country clubs',
          highlight: false,
        },
        {
          fieldLabel: 'Palm Desert',
          fieldValue: 'Silver Spur Ranch, Shadow Mountain, El Paseo corridor',
          fieldNotes: 'Mid-century pockets, luxury condos & resort living',
          highlight: false,
        },
        {
          fieldLabel: 'Indian Wells & La Quinta',
          fieldValue: 'Eldorado Country Club, Indian Wells private clubs, La Quinta Cove',
          fieldNotes: 'Ultra-luxury golf estates & Santa Rosa mountain retreats',
          highlight: false,
        },
        {
          fieldLabel: 'Cathedral City, DHS & Indio',
          fieldValue: 'Cathedral Canyon, Desert Hot Springs spa retreats, Indio estates',
          fieldNotes: 'Investment homes, vacation properties & value enclaves',
          highlight: false,
        },
      ],
      verificationChecklist: { evidenceVerified: true, legalReviewCompleted: true },
      _status: 'published' as const,
    },
    {
      title:
        'Mid-Century Modern Homes in Palm Springs: William Krisel, Donald Wexler, Albert Frey & Alexander Estates Guide',
      slug: 'mid-century-modern-homes-palm-springs-krisel-wexler-frey-buying-guide',
      postType: 'feature' as const,
      placement: 'grid' as const,
      authorName: 'Will Cook Group Architecture Desk',
      readTimeMinutes: 6,
      featuredOnLanding: true,
      publishedAt: '2026-11-26T15:00:00.000Z',
      categories: [catArchitecture, catGuides].filter((v): v is number => Boolean(v)),
      featuredImage: mediaByFilename('newsletter-feature'),
      fallbackImagePath: '/demo/newsletter-feature.jpg',
      summary:
        'What buyers and sellers search when evaluating Palm Springs Desert Modernism: butterfly roofs, clerestory windows, post-and-beam engineering, William Krisel & Alexander tracts, Donald Wexler steel homes, and Class 1 / Mills Act considerations.',
      seo: {
        metaTitle:
          'Palm Springs Mid-Century Modern Homes: Krisel, Wexler, Frey & Alexander Buying Guide',
        metaDescription:
          'Guide to buying and selling Mid-Century Modern (MCM) homes in Palm Springs with Will Cook Group at Equity Union Real Estate—covering William Krisel, Donald Wexler, Albert Frey, Richard Neutra, Alexander & Meiselman tracts.',
        focusKeyword: 'Palm Springs mid-century modern homes',
        keywords:
          'Palm Springs mid-century modern homes, MCM homes Palm Springs, Desert Modernism real estate, William Krisel Palm Springs, Alexander Construction homes, Meiselman homes, Donald Wexler steel houses, Albert Frey Palm Springs, Richard Neutra, William F Cody, John Lautner, Hugh Kaptur, butterfly roof, clerestory windows, terrazzo floors, post and beam architecture',
      },
      content: buildLexicalDocument([
        {
          type: 'heading',
          tag: 'h2',
          text: 'Understanding Desert Modernism Pedigree & Value',
        },
        {
          type: 'paragraph',
          text: 'Palm Springs holds one of the world’s largest concentrations of intact mid-century modern (1945–1970) residential architecture. Provenance matters: homes designed by William Krisel, Donald Wexler, Albert Frey, Richard Neutra, William F. Cody, John Lautner, or Hugh Kaptur carry distinct architectural authenticity and market demand.',
        },
        {
          type: 'heading',
          tag: 'h2',
          text: 'Architectural Features & Due Diligence',
        },
        {
          type: 'list',
          items: [
            'Signature Elements: Post-and-beam framing, butterfly and flat roofs, clerestory windows, floor-to-ceiling glass walls, tongue-and-groove ceilings, terrazzo floors, and indoor-outdoor pool courtyards.',
            'Historic Designation: Confirm whether a residence holds Class 1 Historic Site designation or an active Mills Act restoration contract with the City of Palm Springs.',
            'Land Tenure Check: Verify fee simple ownership versus leased land (including Agua Caliente Band of Cahuilla Indians lease terms where applicable) prior to making an offer.',
          ],
        },
      ]),
      detailsSectionTitle: 'Iconic Palm Springs Mid-Century Architects & Builders',
      detailsSectionDescription:
        'Reference index of defining Palm Springs architects and signature residential traits.',
      detailsTableColumns: {
        column1Label: 'Architect / Builder',
        column2Label: 'Notable Tracts & Works',
        column3Label: 'Signature Design Hallmarks',
      },
      dynamicDetailsTable: [
        {
          fieldLabel: 'William Krisel / Alexander Construction',
          fieldValue: 'Twin Palms, Vista Las Palmas, Racquet Club Estates',
          fieldNotes: 'Butterfly roofs, clerestory windows, decorative block screens',
          highlight: true,
        },
        {
          fieldLabel: 'Donald Wexler',
          fieldValue: 'Steel Development Houses, Royal Hawaiian Estates',
          fieldNotes: 'Prefabricated steel framing & sleek desert pavilions',
          highlight: false,
        },
        {
          fieldLabel: 'Albert Frey & Richard Neutra',
          fieldValue: 'Desert Modernist custom residences & Kaufmann House',
          fieldNotes: 'Steel-and-glass transparency integrated into desert boulders',
          highlight: false,
        },
        {
          fieldLabel: 'William F. Cody & Hugh Kaptur',
          fieldValue: 'Country club estates & South Palm Springs custom homes',
          fieldNotes: 'Low-slung horizontal rooflines & expansive indoor-outdoor patios',
          highlight: false,
        },
      ],
      verificationChecklist: { evidenceVerified: true, legalReviewCompleted: true },
      _status: 'published' as const,
    },
    {
      title:
        'Luxury Estates, Golf Course & Gated Community Real Estate with Will Cook Group at Equity Union',
      slug: 'luxury-golf-gated-communities-palm-springs-equity-union-will-cook',
      postType: 'guide' as const,
      placement: 'grid' as const,
      authorName: 'Will Cook Group Advisory Desk',
      readTimeMinutes: 5,
      featuredOnLanding: true,
      publishedAt: '2026-11-25T16:00:00.000Z',
      categories: [catNews, catGuides].filter((v): v is number => Boolean(v)),
      featuredImage: mediaByFilename('post-card-3'),
      fallbackImagePath: '/demo/post-card-3.jpg',
      summary:
        'How Will Cook Group at Equity Union Real Estate guides luxury home buyers, sellers, second-home owners, and investors across golf course communities, gated estates, and high-design condominiums throughout Greater Palm Springs.',
      seo: {
        metaTitle:
          'Palm Springs Luxury, Golf Course & Gated Homes — Will Cook Group | Equity Union Real Estate',
        metaDescription:
          'Luxury estates, gated communities, golf course homes, condos, and vacation/investment properties across Palm Springs, Rancho Mirage, Palm Desert, Indian Wells & La Quinta with Will Cook Group at Equity Union Real Estate.',
        focusKeyword: 'Palm Springs luxury real estate Will Cook Group',
        keywords:
          'Palm Springs luxury real estate, gated communities Palm Springs, golf course homes Coachella Valley, The Club at Morningside Rancho Mirage, Eldorado Country Club Indian Wells, Mountain Shadows Palm Springs, vacation homes Palm Springs, investment properties Palm Springs, Equity Union Real Estate luxury',
      },
      content: buildLexicalDocument([
        {
          type: 'heading',
          tag: 'h2',
          text: 'Strategic Representation for Desert Luxury Buyers & Sellers',
        },
        {
          type: 'paragraph',
          text: 'Combining Equity Union Real Estate’s marketing reach with Will Cook’s 24+ years of negotiation across Palm Springs, Boston, and Miami Beach, the Will Cook Group guides both primary-residence buyers and out-of-market second-home clients through gated club transfers, HOA reserve disclosures, and short-term rental ordinance verification.',
        },
        {
          type: 'heading',
          tag: 'h2',
          text: 'Core Property Categories & Due Diligence',
        },
        {
          type: 'list',
          items: [
            'Gated Golf & Country Club Estates: Review club equity vs. non-equity membership rules in Thunderbird, Morningside, Eldorado, and Indian Canyons.',
            'Condominiums & Lock-and-Leave Second Homes: Inspect HOA financials, roof/solar assessments, and land-lease vs. fee-simple deeds.',
            'Vacation & Investment Properties: Confirm city-specific short-term vacation rental permits in Palm Springs, Rancho Mirage, Palm Desert, or La Quinta.',
          ],
        },
      ]),
      detailsSectionTitle: 'Property Categories & Transaction Checkpoints',
      detailsSectionDescription:
        'Overview of luxury property verticals served by Will Cook Group — Equity Union Real Estate.',
      detailsTableColumns: {
        column1Label: 'Property Category',
        column2Label: 'Featured Desert Markets',
        column3Label: 'Key Due Diligence Focus',
      },
      dynamicDetailsTable: [
        {
          fieldLabel: 'Gated Luxury & Golf Estates',
          fieldValue: 'Rancho Mirage, Indian Wells, South Palm Springs',
          fieldNotes: 'HOA CC&Rs, club membership status & architectural guidelines',
          highlight: true,
        },
        {
          fieldLabel: 'Mid-Century Modern Condos',
          fieldValue: 'Palm Springs & Palm Desert',
          fieldNotes: 'Fee-simple vs. leased land status & HOA reserve studies',
          highlight: false,
        },
        {
          fieldLabel: 'Vacation & Investment Homes',
          fieldValue: 'Greater Palm Springs & Coachella Valley',
          fieldNotes: 'Municipal STR ordinance caps & seasonal yield records',
          highlight: false,
        },
      ],
      verificationChecklist: { evidenceVerified: true, legalReviewCompleted: true },
      _status: 'published' as const,
    },
  ]

  for (const postData of seoPostsToSeed) {
    if (!existingSlugs.has(postData.slug)) {
      await payload.create({
        collection: 'posts',
        overrideAccess: true,
        data: postData,
      })
    }
  }
}
