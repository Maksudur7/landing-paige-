import fs from 'node:fs'
import path from 'node:path'
import type { Payload } from 'payload'

import { buildLexicalDocument } from '../lib/lexical'
import { ensureWillCookSeoContent } from './seo-pack'

let seedPromise: Promise<void> | null = null

export async function ensureSeeded(payload: Payload): Promise<void> {
  if (seedPromise) return seedPromise

  seedPromise = runSeed(payload).finally(() => {
    seedPromise = null
  })

  return seedPromise
}

async function seedMediaAsset(
  payload: Payload,
  fileName: string,
  alt: string,
  caption: string,
) {
  if (process.env.VERCEL && !process.env.BLOB_READ_WRITE_TOKEN) {
    return null
  }

  const fullPath = path.resolve(process.cwd(), 'public', 'demo', fileName)
  if (!fs.existsSync(fullPath)) {
    return null
  }

  try {
    return await payload.create({
      collection: 'media',
      overrideAccess: true,
      filePath: fullPath,
      data: {
        alt,
        caption,
        sourceAttribution: 'Original Editorial Studio Render (Local Asset)',
        licenseType: 'client-owned',
        permissionReference: `local://public/demo/${fileName}`,
      },
    })
  } catch (error) {
    payload.logger.warn(
      `Seed media skipped for ${fileName}: ${error instanceof Error ? error.message : String(error)}`,
    )
    return null
  }
}

async function runSeed(payload: Payload): Promise<void> {
  const existingCategories = await payload.find({
    collection: 'categories',
    limit: 1,
    overrideAccess: true,
  })

  if (existingCategories.totalDocs > 0) {
    return
  }

  const [catArchitecture, catNews, catGuides, catStandards] = await Promise.all([
    payload.create({
      collection: 'categories',
      overrideAccess: true,
      data: {
        title: 'Architecture & Design',
        slug: 'architecture-design',
        description: 'Palm Springs desert modernism, studio objects, and architectural features.',
      },
    }),
    payload.create({
      collection: 'categories',
      overrideAccess: true,
      data: {
        title: 'Local Dispatches',
        slug: 'local-dispatches',
        description: 'Curated real estate briefings, civic updates, and community spotlights.',
      },
    }),
    payload.create({
      collection: 'categories',
      overrideAccess: true,
      data: {
        title: 'Buyer & Record Guides',
        slug: 'buyer-guides',
        description: 'Practical checklists for verifying public property records and filings.',
      },
    }),
    payload.create({
      collection: 'categories',
      overrideAccess: true,
      data: {
        title: 'Editorial Standards',
        slug: 'editorial-standards',
        description: 'Verification protocols, media licensing, and right-of-reply guidelines.',
      },
    }),
  ])

  const [
    heroImg,
    leadThumbImg,
    newsletterImg,
    panoramicImg,
    card1Img,
    card2Img,
    card3Img,
    card4Img,
  ] = await Promise.all([
    seedMediaAsset(
      payload,
      'hero-editorial.jpg',
      'Sunlit Palm Springs courtyard wall with geometric shadow and magenta floral accent',
      'Lead editorial cover visual.',
    ),
    seedMediaAsset(
      payload,
      'lead-thumb.jpg',
      'Minimalist editorial still life with folded broadsheet, camera lens, and fountain pen',
      'Daily briefing desk composition.',
    ),
    seedMediaAsset(
      payload,
      'newsletter-feature.jpg',
      'Mid-century tubular chrome and black leather lounge chair in studio light',
      'Modernist studio chair showcase.',
    ),
    seedMediaAsset(
      payload,
      'panoramic-strip.jpg',
      'Wide architectural view of travertine steps and desert modernist pavilion in Palm Springs',
      'Palm Springs desert pavilion panorama.',
    ),
    seedMediaAsset(
      payload,
      'post-card-1.jpg',
      'Glossy red architectural scale model and stacked design magazines on steel table',
      'Architectural scale study.',
    ),
    seedMediaAsset(
      payload,
      'post-card-2.jpg',
      'Cobalt silk scarf beside matte black sunglasses on textured limestone',
      'Desert color study.',
    ),
    seedMediaAsset(
      payload,
      'post-card-3.jpg',
      'Tailored navy coat next to vibrant red sculptural lounge chair in concrete loft',
      'Material & silhouette report.',
    ),
    seedMediaAsset(
      payload,
      'post-card-4.jpg',
      'Sculptural silver architectural rings and metallic hardware on pale slate',
      'Craft & hardware showcase.',
    ),
  ])

  const exhibitProtocol = await payload.create({
    collection: 'evidence-documents',
    overrideAccess: true,
    data: {
      documentCode: 'EX-000',
      title: 'Editorial Verification & Media Licensing Protocol',
      documentType: 'methodology',
      recordDate: '2026-11-25T00:00:00.000Z',
      sourceReference: 'Palm Springs Dispatch Standards Board — v1.0',
      verificationStatus: 'verified',
      summary:
        'Foundational editorial protocol requiring primary-source verification, accurate public citations, and cleared media licenses across all published features.',
      verificationNotes: 'Verified internal editorial standard active across all publications.',
    },
  })

  await payload.create({
    collection: 'evidence-documents',
    overrideAccess: true,
    data: {
      documentCode: 'EX-001',
      title: 'California Public Property & License Verification Guide',
      documentType: 'public-record',
      recordDate: '2026-11-20T00:00:00.000Z',
      sourceReference: 'Public Consumer Checklist — Riverside County & DRE Reference',
      verificationStatus: 'verified',
      summary:
        'Step-by-step reference index showing how buyers and journalists verify real estate license numbers, recorded deeds, and public court filings.',
      verificationNotes: 'Verified informational guide for public due diligence.',
    },
  })

  // 1. Hero Mini-Lead Post ([Read the Latest])
  await payload.create({
    collection: 'posts',
    overrideAccess: true,
    data: {
      title: 'Inside Modern Palm Springs: Reading Public Records Like an Editor',
      slug: 'inside-modern-palm-springs-public-records',
      postType: 'news',
      placement: 'hero-lead',
      authorName: 'Editorial Desk',
      readTimeMinutes: 5,
      featuredOnLanding: true,
      publishedAt: '2026-11-25T12:00:00.000Z',
      categories: [catNews.id, catGuides.id],
      featuredImage: leadThumbImg?.id,
      fallbackImagePath: '/demo/lead-thumb.jpg',
      supportingEvidence: [exhibitProtocol.id],
      summary:
        'How clean editorial presentation and structured data tables transform complex Palm Springs property documentation into readable public briefings.',
      content: buildLexicalDocument([
        {
          type: 'heading',
          tag: 'h2',
          text: 'Why Structured Context Matters in Local Reporting',
        },
        {
          type: 'paragraph',
          text: 'Modern readers expect both visual clarity and verifiable facts. Instead of burying critical dates, filing categories, and source status inside long paragraphs, each dispatch combines long-form editorial analysis with a structured reference table.',
        },
        {
          type: 'heading',
          tag: 'h2',
          text: 'Core Verification Steps Before Any Feature Publishes',
        },
        {
          type: 'list',
          items: [
            'Confirm primary public agency docket or county recorder reference.',
            'Attach cleared, attributed photography or original editorial studio visuals.',
            'Summarize measurable timeline entries in the dynamic specification table below.',
            'Provide a clear Right of Reply channel for formal clarifications.',
          ],
        },
      ]),
      detailsSectionTitle: 'Dispatch Metadata & Verification Summary',
      detailsSectionDescription:
        'Dynamic table entries managed directly inside Payload CMS. Editors can add, edit, or reorder rows per post.',
      detailsTableColumns: {
        column1Label: 'Field / Checkpoint',
        column2Label: 'Current Specification',
        column3Label: 'Verification Note',
      },
      dynamicDetailsTable: [
        {
          fieldLabel: 'Coverage Region',
          fieldValue: 'Palm Springs & Coachella Valley, CA',
          fieldNotes: 'Riverside County jurisdiction',
          highlight: true,
        },
        {
          fieldLabel: 'Editorial Format',
          fieldValue: 'News Dispatch + Structured Table',
          fieldNotes: 'Managed dynamically via Payload CMS',
          highlight: false,
        },
        {
          fieldLabel: 'Media Licensing',
          fieldValue: 'Cleared Studio / Client-Owned Assets',
          fieldNotes: 'Attribution stored in Media collection',
          highlight: false,
        },
        {
          fieldLabel: 'Reader Corrections',
          fieldValue: 'Open via Contact & Right of Reply',
          fieldNotes: 'Reviewed by editorial desk prior to update',
          highlight: false,
        },
      ],
      verificationChecklist: {
        evidenceVerified: true,
        legalReviewCompleted: true,
        reviewerNotes: 'Verified baseline editorial feature.',
      },
      _status: 'published',
    },
  })

  // 2. Highlighted Horizontal List Item 1
  await payload.create({
    collection: 'posts',
    overrideAccess: true,
    data: {
      title: '5 Essential Record Checks Before Signing Any Desert Property Contract',
      slug: '5-essential-record-checks-desert-property',
      postType: 'guide',
      placement: 'fresh-list',
      authorName: 'Maya Lin-Carter',
      readTimeMinutes: 6,
      featuredOnLanding: true,
      publishedAt: '2026-11-24T15:00:00.000Z',
      categories: [catGuides.id, catNews.id],
      featuredImage: card1Img?.id,
      fallbackImagePath: '/demo/post-card-1.jpg',
      summary:
        'A concise pre-closing checklist covering license verification, recorded title history, escrow disclosures, and municipal permit lookups.',
      content: buildLexicalDocument([
        {
          type: 'heading',
          tag: 'h2',
          text: 'Verifying Paperwork Before Escrow Closes',
        },
        {
          type: 'paragraph',
          text: 'Whether purchasing a mid-century residence or reviewing commercial terms in Palm Springs, independent document verification protects buyers from clerical errors, missing addenda, and misrepresentation.',
        },
        {
          type: 'paragraph',
          text: 'Use the dynamic checklist table below to compare official state portals, county records, and required disclosures side by side.',
        },
      ]),
      detailsSectionTitle: 'Pre-Closing Verification Table',
      detailsSectionDescription: 'Public repositories and steps to confirm before signing.',
      detailsTableColumns: {
        column1Label: 'Verification Step',
        column2Label: 'Official Registry / Source',
        column3Label: 'What to Confirm',
      },
      dynamicDetailsTable: [
        {
          fieldLabel: 'Broker / Agent License',
          fieldValue: 'California DRE Public Lookup',
          fieldNotes: 'Active license status & disciplinary history',
          highlight: true,
        },
        {
          fieldLabel: 'Chain of Title',
          fieldValue: 'Riverside County Assessor-Clerk-Recorder',
          fieldNotes: 'Grant deeds, liens, and easements',
          highlight: false,
        },
        {
          fieldLabel: 'Permit History',
          fieldValue: 'City of Palm Springs Building Dept.',
          fieldNotes: 'Finalized inspections & renovation sign-offs',
          highlight: false,
        },
        {
          fieldLabel: 'Escrow Holder Status',
          fieldValue: 'DFPI / DRE Escrow Licensing Check',
          fieldNotes: 'Independent verified escrow instructions',
          highlight: false,
        },
      ],
      verificationChecklist: {
        evidenceVerified: true,
        legalReviewCompleted: true,
      },
      _status: 'published',
    },
  })

  // 3. Highlighted Horizontal List Item 2
  await payload.create({
    collection: 'posts',
    overrideAccess: true,
    data: {
      title: 'How Editorial Verification Protects Readers and Public Archives',
      slug: 'editorial-verification-protects-public-archives',
      postType: 'editorial-standard',
      placement: 'fresh-list',
      authorName: 'Editorial Standards Desk',
      readTimeMinutes: 4,
      featuredOnLanding: true,
      publishedAt: '2026-11-23T11:30:00.000Z',
      categories: [catStandards.id],
      featuredImage: card2Img?.id,
      fallbackImagePath: '/demo/post-card-2.jpg',
      supportingEvidence: [exhibitProtocol.id],
      summary:
        'Inside the Payload CMS workflow that keeps unverified drafts private while publishing properly sourced stories, exhibits, and corrections.',
      content: buildLexicalDocument([
        {
          type: 'heading',
          tag: 'h2',
          text: 'Built-In Safeguards From Draft to Publication',
        },
        {
          type: 'paragraph',
          text: 'Every story hosted on this platform passes through structured editorial stages. Investigative reports require linked exhibits, while standard lifestyle or architectural articles retain clean provenance notes.',
        },
      ]),
      detailsSectionTitle: 'CMS Workflow Comparison',
      detailsTableColumns: {
        column1Label: 'Workflow Stage',
        column2Label: 'Visibility Status',
        column3Label: 'Requirement',
      },
      dynamicDetailsTable: [
        {
          fieldLabel: 'Stage 01 · Intake Draft',
          fieldValue: 'Admin Only (Private)',
          fieldNotes: 'Pending primary records & media review',
          highlight: false,
        },
        {
          fieldLabel: 'Stage 02 · Exhibit Link',
          fieldValue: 'Verified Registry Check',
          fieldNotes: 'Redacted PDF & source docket logged',
          highlight: true,
        },
        {
          fieldLabel: 'Stage 03 · Published Dispatch',
          fieldValue: 'Live on Frontend & Archive',
          fieldNotes: 'Full article + dynamic facts table visible',
          highlight: false,
        },
      ],
      verificationChecklist: {
        evidenceVerified: true,
        legalReviewCompleted: true,
      },
      _status: 'published',
    },
  })

  // 4-7. Four-Column Portrait Editorial Grid ("Still Trending")
  await payload.create({
    collection: 'posts',
    overrideAccess: true,
    data: {
      title: 'Why Bold Color & Clean Typography Define Modern Digital Magazines',
      slug: 'bold-color-clean-typography-digital-magazines',
      postType: 'feature',
      placement: 'grid',
      authorName: 'Elena Vance',
      readTimeMinutes: 4,
      featuredOnLanding: true,
      publishedAt: '2026-11-22T14:00:00.000Z',
      categories: [catArchitecture.id],
      featuredImage: card1Img?.id,
      fallbackImagePath: '/demo/post-card-1.jpg',
      summary:
        'A visual breakdown of high-contrast editorial grids, asymmetric hero splits, and distraction-free reading on desktop and mobile.',
      content: buildLexicalDocument([
        {
          type: 'heading',
          tag: 'h2',
          text: 'Editorial Hierarchy Over Visual Clutter',
        },
        {
          type: 'paragraph',
          text: 'Great digital publications pair stark white whitespace with saturated typographic accents, allowing photography and structured insights to breathe across every screen size.',
        },
      ]),
      detailsSectionTitle: 'Responsive Breakpoint Specs',
      detailsTableColumns: {
        column1Label: 'Breakpoint',
        column2Label: 'Grid Layout',
        column3Label: 'Key Behavior',
      },
      dynamicDetailsTable: [
        {
          fieldLabel: 'Desktop (>= 1024px)',
          fieldValue: '2-Col Asymmetric Hero / 4-Col Card Grid',
          fieldNotes: 'Horizontal feature feed & full-bleed strip',
          highlight: true,
        },
        {
          fieldLabel: 'Tablet (641px – 1023px)',
          fieldValue: '2-Col Balanced Grid',
          fieldNotes: 'Adaptive spacing & legible type scale',
          highlight: false,
        },
        {
          fieldLabel: 'Mobile (<= 640px)',
          fieldValue: 'Single-Column Stack + 2-Col Mini Lead',
          fieldNotes: 'Stacked responsive tables & slide-out drawer',
          highlight: false,
        },
      ],
      verificationChecklist: { evidenceVerified: true, legalReviewCompleted: true },
      _status: 'published',
    },
  })

  await payload.create({
    collection: 'posts',
    overrideAccess: true,
    data: {
      title: 'Desert Color Study: Limestone, Cobalt & Sunlight in Coachella Valley',
      slug: 'desert-color-study-coachella-valley',
      postType: 'feature',
      placement: 'grid',
      authorName: 'Julian Brooks',
      readTimeMinutes: 3,
      featuredOnLanding: true,
      publishedAt: '2026-11-21T10:00:00.000Z',
      categories: [catArchitecture.id],
      featuredImage: card2Img?.id,
      fallbackImagePath: '/demo/post-card-2.jpg',
      summary:
        'Exploring how local light, warm stone palettes, and saturated accents shape contemporary interiors across Palm Springs.',
      content: buildLexicalDocument([
        {
          type: 'heading',
          tag: 'h2',
          text: 'Materiality Under High-Contrast Sunlight',
        },
        {
          type: 'paragraph',
          text: 'Desert residences balance heat-reflective stucco and natural travertine with fearless color accents that come alive against crisp afternoon shadows.',
        },
      ]),
      detailsSectionTitle: 'Palette & Material Reference',
      detailsTableColumns: {
        column1Label: 'Material / Element',
        column2Label: 'Origin / Finish',
        column3Label: 'Design Application',
      },
      dynamicDetailsTable: [
        {
          fieldLabel: 'Honed Travertine',
          fieldValue: 'Matte Warm Sand',
          fieldNotes: 'Exterior courtyards & low plinths',
          highlight: false,
        },
        {
          fieldLabel: 'Textured Plaster',
          fieldValue: 'Gallery White',
          fieldNotes: 'Solar reflection & clean shadow lines',
          highlight: true,
        },
        {
          fieldLabel: 'Cobalt & Magenta Accents',
          fieldValue: 'Saturated Silk & Flora',
          fieldNotes: 'Focal contrast against neutral stone',
          highlight: false,
        },
      ],
      verificationChecklist: { evidenceVerified: true, legalReviewCompleted: true },
      _status: 'published',
    },
  })

  await payload.create({
    collection: 'posts',
    overrideAccess: true,
    data: {
      title: 'Mid-Century Architecture Preservation: Permits, Covenants & Care',
      slug: 'mid-century-architecture-preservation-guide',
      postType: 'news',
      placement: 'grid',
      authorName: 'Samira Patel',
      readTimeMinutes: 5,
      featuredOnLanding: true,
      publishedAt: '2026-11-20T09:00:00.000Z',
      categories: [catArchitecture.id, catNews.id],
      featuredImage: card3Img?.id,
      fallbackImagePath: '/demo/post-card-3.jpg',
      summary:
        'Understanding Class 1 historic site rules, Mills Act property incentives, and documented renovation standards.',
      content: buildLexicalDocument([
        {
          type: 'heading',
          tag: 'h2',
          text: 'Documenting Historic Renovations Properly',
        },
        {
          type: 'paragraph',
          text: 'Historic preservation depends on accurate records—from original architectural drawings to recorded preservation contracts and verified city sign-offs.',
        },
      ]),
      detailsSectionTitle: 'Historic Designation Overview',
      detailsTableColumns: {
        column1Label: 'Program / Tier',
        column2Label: 'Administering Body',
        column3Label: 'Key Requirement',
      },
      dynamicDetailsTable: [
        {
          fieldLabel: 'Class 1 Historic Site',
          fieldValue: 'Palm Springs Historic Site Preservation Board',
          fieldNotes: 'Exterior alteration review required',
          highlight: true,
        },
        {
          fieldLabel: 'Mills Act Contract',
          fieldValue: 'City & County Recorder',
          fieldNotes: 'Recorded 10-year restoration plan',
          highlight: false,
        },
      ],
      verificationChecklist: { evidenceVerified: true, legalReviewCompleted: true },
      _status: 'published',
    },
  })

  await payload.create({
    collection: 'posts',
    overrideAccess: true,
    data: {
      title: 'The Precision Hardware & Craft Report: Details That Last',
      slug: 'precision-hardware-craft-report',
      postType: 'guide',
      placement: 'grid',
      authorName: 'Editorial Desk',
      readTimeMinutes: 4,
      featuredOnLanding: true,
      publishedAt: '2026-11-19T16:00:00.000Z',
      categories: [catArchitecture.id, catGuides.id],
      featuredImage: card4Img?.id,
      fallbackImagePath: '/demo/post-card-4.jpg',
      summary:
        'From brushed steel fixtures to verifiable product warranties, why documented specifications matter in high-design spaces.',
      content: buildLexicalDocument([
        {
          type: 'heading',
          tag: 'h2',
          text: 'Inspecting Specifications Before Purchasing',
        },
        {
          type: 'paragraph',
          text: 'Every durable interior relies on transparent material sourcing, authentic hardware stamps, and written supplier documentation.',
        },
      ]),
      detailsSectionTitle: 'Material Specification Table',
      detailsTableColumns: {
        column1Label: 'Component',
        column2Label: 'Grade / Alloy',
        column3Label: 'Recommended Check',
      },
      dynamicDetailsTable: [
        {
          fieldLabel: 'Architectural Pulls',
          fieldValue: '316 Brushed Stainless Steel',
          fieldNotes: 'Corrosion resistant for outdoor exposure',
          highlight: false,
        },
        {
          fieldLabel: 'Custom Millwork Hinges',
          fieldValue: 'Concealed Brass Pivot',
          fieldNotes: 'Verify load rating & warranty certificate',
          highlight: true,
        },
      ],
      verificationChecklist: { evidenceVerified: true, legalReviewCompleted: true },
      _status: 'published',
    },
  })

  // 8. Private Draft Template for Client-Specific Case Reports
  await payload.create({
    collection: 'posts',
    overrideAccess: true,
    data: {
      title: '[Template Draft] Investigative Report & Evidence Breakdown',
      slug: 'template-draft-investigative-report',
      postType: 'report',
      placement: 'archive-only',
      authorName: 'Editorial Review Board',
      readTimeMinutes: 5,
      featuredOnLanding: false,
      categories: [catStandards.id],
      summary:
        'Private draft template demonstrating how verified case reports combine narrative analysis, linked exhibits, and a dynamic timeline/facts table.',
      content: buildLexicalDocument([
        {
          type: 'heading',
          tag: 'h2',
          text: 'Insert Verified Factual Narrative',
        },
        {
          type: 'paragraph',
          text: 'Attach primary public records or certified exhibits in Supporting Evidence before publishing.',
        },
      ]),
      detailsSectionTitle: 'Case Timeline & Exhibit Index',
      detailsTableColumns: {
        column1Label: 'Date / Milestone',
        column2Label: 'Verified Record',
        column3Label: 'Exhibit Code',
      },
      dynamicDetailsTable: [
        {
          fieldLabel: 'Pending Client Input',
          fieldValue: 'Awaiting certified documentation',
          fieldNotes: 'Held safely in Draft mode',
          highlight: false,
        },
      ],
      verificationChecklist: {
        evidenceVerified: false,
        legalReviewCompleted: false,
        reviewerNotes: 'Remains in Draft until client supplies verified exhibits.',
      },
      _status: 'draft',
    },
  })

  await payload.updateGlobal({
    slug: 'site-settings',
    overrideAccess: true,
    data: {
      brandLine1: 'Will Cook',
      brandLine2: 'Palm Springs',
      siteName: 'WillCookPalmSprings.com — Verified Public Records & Editorial Reports',
      tagline:
        'Verified Palm Springs real estate records, documented reports, and public due diligence.',
      theme: {
        accentColor: '#A800A4',
        glowCoreColor: '#9B0092',
        glowEdgeColor: '#FF2AF2',
        submitButtonColor: '#7BFF1A',
        footerColor: '#0C0C0C',
      },
      preferredDomain: 'WillCookPalmSprings.com',
      navigationLinks: [
        { label: 'Home', href: '/' },
        { label: 'Dispatches', href: '/posts' },
        { label: 'Evidence Registry', href: '/evidence' },
        { label: 'Contact', href: '/contact' },
      ],
      socialLinks: [
        { label: 'Instagram', href: 'https://www.instagram.com/equityunionofficial' },
        { label: 'All Dispatches', href: '/posts' },
        { label: 'Evidence Registry', href: '/evidence' },
      ],
      legalLinks: [
        { label: 'Evidence Registry', href: '/evidence' },
        { label: 'Right of Reply', href: '/contact' },
        { label: 'All Reports', href: '/posts' },
      ],
      postsPage: {
        eyebrow: 'Editorial Archive & Reports',
        heading: 'All Dispatches & Reports',
        intro:
          'Browse every published report, public-record briefing, and verified guide. Click any story to inspect its full narrative, linked exhibits, and structured fact table.',
        emptyText:
          'No published dispatches matched your filter. Try clearing the search or selecting another topic.',
      },
      evidencePage: {
        eyebrow: 'Primary Source Ledger',
        heading: 'Verified Evidence & Document Registry',
        intro:
          'Every exhibit listed publicly below has passed source-provenance verification. Items marked Pending Verification remain hidden until verified and properly redacted.',
        emptyText:
          'Verified public exhibits will be published here as they clear editorial review.',
        submissionHeading: 'Have Verified Public Records or a Clarification?',
        submissionDescription:
          'Submit document references, official filings, or right-of-reply statements for editorial review.',
        submissionCtaLabel: '[ Go to Submission Form ]',
      },
      contactInfo: {
        eyebrow: 'Public Contact & Verification',
        sectionHeading: 'Contact, Submissions & Right of Reply',
        sectionDescription:
          'Submit verified public records, general inquiries, or formal right-of-reply clarifications.',
        directoryHeading: 'Authorized Contact Directory',
        formHeading: 'Send Verified Records or an Official Response',
        authorizedContactName: 'Editorial & Standards Desk',
        publicEmail: 'Pending verified business email',
        publicPhone: 'Pending authorized business line',
        businessAddress: 'Palm Springs, California',
        instagramUrl: 'https://www.instagram.com/equityunionofficial',
        contactSourceNote:
          'Only publicly available and legally authorized business contact details are published.',
      },
      copyrightText: '© 2026 WillCookPalmSprings.com',
      poweredByText: 'Will Cook Group · Equity Union Real Estate',
    },
  })

  await payload.updateGlobal({
    slug: 'landing-page',
    overrideAccess: true,
    data: {
      hero: {
        headlineLine1: 'Read Beyond',
        headlineLine2: 'the Headlines',
        heroImage: heroImg?.id,
        miniFeatureImage: leadThumbImg?.id,
        miniFeatureText:
          'Verified Palm Springs real estate public records, documented findings, and due diligence.',
        miniFeatureLinkLabel: '[ Read the Latest ]',
        miniFeatureLinkHref: '/posts/inside-modern-palm-springs-public-records',
        quoteBlockText: 'If it matters to the record, verify it cleanly. End of story.',
      },
      featuredRowSection: {
        sectionTitle: 'Fresh Off the Press',
        maxItems: 2,
      },
      newsletterSection: {
        heading: 'Join the Dispatch',
        subheading:
          'Get verified public-record briefs, local property guides, and new reports delivered straight to your inbox.',
        emailLabel: 'Email *',
        checkboxLabel: 'Yes, subscribe me to your newsletter. *',
        buttonLabel: '[ Submit ]',
        sideImage: newsletterImg?.id,
        sideImageAlt: 'Editorial studio feature',
      },
      aboutSection: {
        heading: 'Verified Records First',
        body: 'WillCookPalmSprings.com pairs clean visual reporting with verified public records and structured fact tables. Every investigative claim remains private in draft until backed by primary documentation.',
        ctaLabel: '[ View Evidence Registry ]',
        ctaHref: '/evidence',
        panoramicImage: panoramicImg?.id,
        panoramicImageAlt: 'Palm Springs architectural panorama',
      },
      editorialGridSection: {
        sectionTitle: 'Still Trending',
        maxItems: 4,
        emptyText: 'New editorial dispatches and market reports will appear here soon.',
      },
    },
  })

  await ensureWillCookSeoContent(payload)
}
