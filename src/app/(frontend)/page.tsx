import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

import { JsonLd } from '@/components/JsonLd'
import { NewsletterBox } from '@/components/NewsletterBox'
import { PostCard } from '@/components/PostCard'
import { ScrollReveal } from '@/components/ScrollReveal'
import { getPublishedPosts, getSiteContext, resolveMediaUrl } from '@/lib/cms'
import { buildHomeJsonLd, buildHomeMetadata } from '@/lib/seo'
import {
  DEFAULT_CITIES_AND_NEIGHBORHOODS,
  DEFAULT_FAQ_ITEMS,
  DEFAULT_MARKET_HIGHLIGHTS,
  DEFAULT_SPECIALTIES,
} from '@/lib/seo-defaults'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const { siteSettings, landingPage } = await getSiteContext()
  return buildHomeMetadata(siteSettings, landingPage)
}

export default async function HomePage() {
  const [{ siteSettings, landingPage }, allPublished] = await Promise.all([
    getSiteContext(),
    getPublishedPosts({ limit: 24 }),
  ])

  const freshPosts = allPublished.filter((post) => post.placement === 'fresh-list').slice(0, 4)
  const gridPosts = allPublished.filter((post) => post.placement === 'grid').slice(0, 8)
  const leadPosts = allPublished.filter((post) => post.placement === 'hero-lead').slice(0, 1)
  const fallbackPosts = allPublished.slice(0, 8)

  const hero = landingPage?.hero
  const featuredRowSection = landingPage?.featuredRowSection
  const newsletterSection = landingPage?.newsletterSection
  const aboutSection = landingPage?.aboutSection
  const editorialGridSection = landingPage?.editorialGridSection

  const heroImageUrl = resolveMediaUrl(
    hero?.heroImage,
    '/demo/hero-editorial.jpg',
    'hero',
  )
  const miniLeadImageUrl = resolveMediaUrl(
    hero?.miniFeatureImage,
    leadPosts[0]
      ? resolveMediaUrl(leadPosts[0].featuredImage, leadPosts[0].fallbackImagePath, 'card')
      : '/demo/lead-thumb.jpg',
    'card',
  )
  const newsletterSideUrl = resolveMediaUrl(
    newsletterSection?.sideImage,
    '/demo/newsletter-feature.jpg',
    'hero',
  )
  const panoramicUrl = resolveMediaUrl(
    aboutSection?.panoramicImage,
    '/demo/panoramic-strip.jpg',
    'hero',
  )

  const highlightedList =
    freshPosts.length > 0
      ? freshPosts.slice(0, featuredRowSection?.maxItems ?? 2)
      : fallbackPosts.slice(0, 2)

  const editorialGrid =
    gridPosts.length > 0
      ? gridPosts.slice(0, editorialGridSection?.maxItems ?? 4)
      : fallbackPosts.slice(0, 4)

  const miniLeadTarget =
    hero?.miniFeatureLinkHref ||
    (leadPosts[0] ? `/posts/${leadPosts[0].slug}` : '/posts')

  const market = landingPage.marketExpertiseSection
  const highlights =
    market?.highlights && market.highlights.length > 0
      ? market.highlights
      : DEFAULT_MARKET_HIGHLIGHTS
  const citiesAndNeighborhoods =
    market?.citiesAndNeighborhoods && market.citiesAndNeighborhoods.length > 0
      ? market.citiesAndNeighborhoods
      : DEFAULT_CITIES_AND_NEIGHBORHOODS
  const specialties =
    market?.specialties && market.specialties.length > 0
      ? market.specialties
      : DEFAULT_SPECIALTIES

  const faq = landingPage.faqSection
  const faqItems =
    faq?.items && faq.items.length > 0 ? faq.items : DEFAULT_FAQ_ITEMS

  const allHomePosts = [...leadPosts, ...highlightedList, ...editorialGrid]
  const uniqueHomePosts = allHomePosts.filter(
    (post, index, self) => self.findIndex((p) => p.id === post.id) === index,
  )
  const homeJsonLd = buildHomeJsonLd(siteSettings, landingPage, uniqueHomePosts)

  return (
    <>
      <JsonLd data={homeJsonLd} />

      {/* 1. Giant Headline + Asymmetric 2-Column Hero Split */}
      <section className="hero-editorial">
        <div className="editorial-container">
          <h1 className="hero-display-title hero-enter">
            <span>{hero?.headlineLine1 || 'Read Beyond'}</span>
            <span>{hero?.headlineLine2 || 'the Headlines'}</span>
          </h1>

          <div className="hero-split">
            <div className="hero-left-media hero-enter-delayed">
              {heroImageUrl && (
                <Image
                  src={heroImageUrl}
                  alt={`${hero?.headlineLine1 || 'Read Beyond'} ${hero?.headlineLine2 || 'the Headlines'} — Will Cook Group Equity Union Real Estate Palm Springs`}
                  width={1200}
                  height={1540}
                  className="hero-left-img"
                  priority
                />
              )}
            </div>

            <div className="hero-right-stack">
              <div className="mini-lead-row hero-enter-delayed">
                {miniLeadImageUrl && (
                  <Link href={miniLeadTarget} className="mini-lead-thumb-wrap">
                    <Image
                      src={miniLeadImageUrl}
                      alt={hero?.miniFeatureText || 'Latest editorial briefing'}
                      width={640}
                      height={400}
                      className="mini-lead-thumb"
                    />
                  </Link>
                )}

                <div className="mini-lead-copy">
                  <p className="mini-lead-text">
                    {hero?.miniFeatureText ||
                      'Your daily briefing on Palm Springs architecture, verified records, and modern real estate stories.'}
                  </p>
                  <Link href={miniLeadTarget} className="bracket-link">
                    {hero?.miniFeatureLinkLabel || '[ Read the Latest ]'}
                  </Link>
                </div>
              </div>

              <ScrollReveal className="hero-quote-wrap">
                <div className="glow-box hero-quote-box">
                  <p>
                    {hero?.quoteBlockText ||
                      'If it matters to the record, verify it cleanly. End of story.'}
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Asymmetric Highlighted Feed ("Fresh Off the Press") */}
      <section className="fresh-section">
        <div className="editorial-container fresh-grid">
          <ScrollReveal>
            <h2 className="section-micro-heading">
              {featuredRowSection?.sectionTitle || 'Fresh Off the Press'}
            </h2>
          </ScrollReveal>

          <div className="fresh-list">
            {highlightedList.map((post, index) => (
              <ScrollReveal key={post.id} delayMs={index * 110}>
                <PostCard post={post} variant="horizontal" minimal />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Newsletter Split ("Join the Dispatch") */}
      <section className="newsletter-section">
        <div className="editorial-container newsletter-split">
          <ScrollReveal>
            <NewsletterBox
              heading={newsletterSection?.heading || 'Join the Dispatch'}
              subheading={
                newsletterSection?.subheading ||
                'Get verified briefs, local market breakdowns, and new editorial dispatches straight to your inbox.'
              }
              emailLabel={newsletterSection?.emailLabel || 'Email *'}
              checkboxLabel={
                newsletterSection?.checkboxLabel ||
                'Yes, subscribe me to your newsletter. *'
              }
              buttonLabel={newsletterSection?.buttonLabel || '[ Submit ]'}
            />
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="newsletter-side-wrap">
            {newsletterSideUrl && (
              <Image
                src={newsletterSideUrl}
                alt={newsletterSection?.sideImageAlt || 'Editorial studio feature'}
                width={1080}
                height={1080}
                className="newsletter-side-photo"
              />
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Centered About Band + Full-Width Panoramic Strip */}
      <section className="about-band">
        <ScrollReveal className="about-band-inner">
          <h2>{aboutSection?.heading || 'Verified Records First'}</h2>
          <p>
            {aboutSection?.body ||
              'WillCookPalmSprings.com pairs clean architectural storytelling with verified public records and structured fact tables.'}
          </p>
          <Link href={aboutSection?.ctaHref || '/evidence'} className="bracket-link">
            {aboutSection?.ctaLabel || '[ View Evidence Registry ]'}
          </Link>
        </ScrollReveal>
      </section>

      {panoramicUrl && (
        <ScrollReveal className="panoramic-wrap">
          <Image
            src={panoramicUrl}
            alt={
              aboutSection?.panoramicImageAlt ||
              'Palm Springs desert modernist pavilion panorama — Will Cook Group Equity Union Real Estate'
            }
            width={1600}
            height={640}
            className="panoramic-img"
          />
        </ScrollReveal>
      )}

      {/* 5. Four-Column Portrait Editorial Grid ("Still Trending") */}
      <section className="trending-section">
        <div className="editorial-container">
          <ScrollReveal className="trending-header">
            <h2 className="section-micro-heading">
              {editorialGridSection?.sectionTitle || 'Still Trending'}
            </h2>
            <Link
              href={editorialGridSection?.browseAllHref || '/posts'}
              className="bracket-link"
            >
              {editorialGridSection?.browseAllLabel || '[ Browse All Dispatches ]'}
            </Link>
          </ScrollReveal>

          {editorialGrid.length > 0 ? (
            <div className="portrait-grid">
              {editorialGrid.map((post, index) => (
                <ScrollReveal key={post.id} delayMs={index * 85}>
                  <PostCard post={post} variant="portrait" minimal />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              {editorialGridSection?.emptyText ||
                'New editorial dispatches and market reports will appear here soon.'}
            </div>
          )}
        </div>
      </section>

      {/* 6. Will Cook Group — Equity Union Real Estate Market & Neighborhood Coverage */}
      {market?.enabled !== false && (
        <section className="seo-coverage-section" aria-labelledby="market-expertise-heading">
          <div className="editorial-container">
            <ScrollReveal className="seo-section-intro">
              <span className="eyebrow-mono">
                {market?.eyebrow ||
                  'Will Cook Group · Equity Union Real Estate · CA DRE #01879277'}
              </span>
              <h2 id="market-expertise-heading">
                {market?.heading || 'Greater Palm Springs Real Estate & Architectural Coverage'}
              </h2>
              <p>
                {market?.intro ||
                  'Led by Associate Broker Will Cook with over 24 years of luxury brokerage experience across Palm Springs, Boston, and Miami Beach, the Will Cook Group at Equity Union Real Estate (460 S. Palm Canyon Drive, Palm Springs, CA 92262) represents buyers and sellers across the Coachella Valley.'}
              </p>
            </ScrollReveal>

            <div className="seo-highlights-grid">
              {highlights.map((item, idx) => (
                <ScrollReveal key={`${item.label}-${idx}`} delayMs={idx * 70}>
                  <div className="editorial-panel seo-highlight-card">
                    <span className="eyebrow-mono">{item.label}</span>
                    <h3>{item.value}</h3>
                    {item.detail && <p>{item.detail}</p>}
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div className="seo-two-col">
              <ScrollReveal className="editorial-panel">
                <span className="eyebrow-mono">
                  {market?.areasEyebrow || 'Service Areas & Neighborhoods'}
                </span>
                <h3 className="seo-panel-title">
                  {market?.areasHeading || 'Coachella Valley & Palm Springs Communities'}
                </h3>
                <dl className="seo-city-list">
                  {citiesAndNeighborhoods.map((entry, idx) => (
                    <div key={`${entry.city}-${idx}`} className="seo-city-row">
                      <dt>{entry.city}</dt>
                      <dd>{entry.neighborhoods}</dd>
                    </div>
                  ))}
                </dl>
                <div className="seo-panel-links">
                  {market?.areasPrimaryCtaLabel !== '' && (
                    <Link
                      href={market?.areasPrimaryCtaHref || '/posts'}
                      className="bracket-link"
                    >
                      {market?.areasPrimaryCtaLabel || '[ Explore Market Guides ]'}
                    </Link>
                  )}
                  {market?.areasSecondaryCtaLabel !== '' && (
                    <Link
                      href={market?.areasSecondaryCtaHref || '/evidence'}
                      className="bracket-link"
                    >
                      {market?.areasSecondaryCtaLabel ||
                        '[ Verify Public Records & DRE #01879277 ]'}
                    </Link>
                  )}
                </div>
              </ScrollReveal>

              <ScrollReveal delayMs={80} className="editorial-panel">
                <span className="eyebrow-mono">
                  {market?.specialtiesEyebrow || 'Brokerage & Property Focus'}
                </span>
                <h3 className="seo-panel-title">
                  {market?.specialtiesHeading ||
                    'Architectural, Luxury & Due Diligence Specialties'}
                </h3>
                <div className="seo-specialty-list">
                  {specialties.map((spec, idx) => (
                    <div key={`${spec.title}-${idx}`} className="seo-specialty-item">
                      <h4>{spec.title}</h4>
                      <p>{spec.description}</p>
                    </div>
                  ))}
                </div>
                {market?.specialtiesCtaLabel !== '' && (
                  <div className="seo-panel-links">
                    <Link
                      href={market?.specialtiesCtaHref || '/contact'}
                      className="bracket-link"
                    >
                      {market?.specialtiesCtaLabel || '[ Contact & Inquiries ]'}
                    </Link>
                  </div>
                )}
              </ScrollReveal>
            </div>
          </div>
        </section>
      )}

      {/* 7. Frequently Asked Questions (Matches FAQPage JSON-LD) */}
      {faq?.enabled !== false && (
        <section className="seo-faq-section" aria-labelledby="faq-section-heading">
          <div className="editorial-container">
            <ScrollReveal className="seo-section-intro">
              <span className="eyebrow-mono">{faq?.eyebrow || 'Frequently Asked Questions'}</span>
              <h2 id="faq-section-heading">
                {faq?.heading || 'Will Cook Group & Equity Union Real Estate FAQ'}
              </h2>
              <p>
                {faq?.intro ||
                  'Direct answers to common searches regarding Will Cook Group, Equity Union Real Estate in Palm Springs, California DRE license #01879277, neighborhoods served, and property due diligence.'}
              </p>
            </ScrollReveal>

            <div className="faq-list">
              {faqItems.map((item, idx) => (
                <details
                  key={`${item.question}-${idx}`}
                  className="faq-item"
                  open={idx === 0}
                >
                  <summary className="faq-question">{item.question}</summary>
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
