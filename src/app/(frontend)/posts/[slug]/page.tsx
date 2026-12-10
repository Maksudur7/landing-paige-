import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { DynamicDetailsTable } from '@/components/DynamicDetailsTable'
import { EvidenceCard } from '@/components/EvidenceCard'
import { JsonLd } from '@/components/JsonLd'
import { PostCard } from '@/components/PostCard'
import {
  asCategories,
  asEvidenceList,
  asMedia,
  formatDateLabel,
  formatPostTypeLabel,
  getPostBySlug,
  getPublishedPosts,
  getSiteContext,
  resolveMediaUrl,
} from '@/lib/cms'
import { buildPostDetailJsonLd, buildPostMetadata, parseKeywordsList } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const [{ siteSettings }, post] = await Promise.all([getSiteContext(), getPostBySlug(slug)])
  if (!post) {
    return {
      title: 'Dispatch Not Found',
      robots: { index: false, follow: false },
    }
  }
  return buildPostMetadata(siteSettings, post)
}

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [{ siteSettings }, post] = await Promise.all([getSiteContext(), getPostBySlug(slug)])

  if (!post) {
    notFound()
  }

  const relatedPosts = await getPublishedPosts({ limit: 4, excludeId: post.id })
  const media = asMedia(post.featuredImage)
  const coverUrl = resolveMediaUrl(post.featuredImage, post.fallbackImagePath, 'hero')
  const categories = asCategories(post.categories)
  const exhibits = asEvidenceList(post.supportingEvidence)
  const postJsonLd = buildPostDetailJsonLd(siteSettings, post)
  const postKeywords = parseKeywordsList(post.seo?.focusKeyword, post.seo?.keywords).slice(0, 12)
  const publishedIso = post.publishedAt ?? post.createdAt

  return (
    <article className="article-page">
      <JsonLd data={postJsonLd} />
      <div className="editorial-container">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Dispatches', href: '/posts' },
            { label: post.title },
          ]}
        />

        <Link href="/posts" className="bracket-link">
          [ ← Back to All Dispatches ]
        </Link>

        <header className="article-header">
          <div className="article-meta-bar">
            <span>{formatPostTypeLabel(post.postType)}</span>
            <span>·</span>
            <time dateTime={publishedIso}>{formatDateLabel(publishedIso)}</time>
            {post.authorName && (
              <>
                <span>·</span>
                <span>By {post.authorName}</span>
              </>
            )}
            {post.readTimeMinutes && (
              <>
                <span>·</span>
                <span>{post.readTimeMinutes} min read</span>
              </>
            )}
          </div>

          <h1>{post.title}</h1>
          <p className="article-subtitle">{post.summary}</p>
        </header>

        {coverUrl && (
          <figure className="article-cover-wrap">
            <Image
              src={coverUrl}
              alt={media?.alt || post.title}
              width={1440}
              height={860}
              className="article-cover-img"
              priority
            />
            {(media?.caption || media?.sourceAttribution) && (
              <figcaption className="article-cover-caption">
                {media.caption}{' '}
                {media.sourceAttribution ? `— Source: ${media.sourceAttribution}` : ''}
              </figcaption>
            )}
          </figure>
        )}

        <div className="article-content-layout">
          <div>
            <RichText data={post.content} className="rich-text-body" />

            <DynamicDetailsTable
              title={post.detailsSectionTitle}
              description={post.detailsSectionDescription}
              columns={post.detailsTableColumns}
              rows={post.dynamicDetailsTable}
            />
          </div>

          <aside className="article-sidebar">
            {categories.length > 0 && (
              <div className="editorial-panel">
                <h3>Topics</h3>
                <div className="drawer-pill-list">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/posts?category=${encodeURIComponent(cat.slug)}`}
                      className="drawer-pill"
                    >
                      {cat.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="editorial-panel">
              <h3>Editorial &amp; Verification Status</h3>
              <ul className="meta-checklist">
                <li>
                  <strong>Sources Verified:</strong>{' '}
                  {post.verificationChecklist?.evidenceVerified ? 'Confirmed' : 'Pending'}
                </li>
                <li>
                  <strong>Compliance Check:</strong>{' '}
                  {post.verificationChecklist?.legalReviewCompleted ? 'Completed' : 'Pending'}
                </li>
                {post.verificationChecklist?.reviewerNotes && (
                  <li>
                    <strong>Notes:</strong> {post.verificationChecklist.reviewerNotes}
                  </li>
                )}
              </ul>
            </div>

            {exhibits.length > 0 && (
              <div className="editorial-panel">
                <h3>Supporting Exhibits ({exhibits.length})</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {exhibits.map((doc) => (
                    <EvidenceCard key={doc.id} doc={doc} />
                  ))}
                </div>
              </div>
            )}

            <div className="editorial-panel">
              <h3>Right of Reply &amp; Corrections</h3>
              <p style={{ margin: '0 0 14px', fontSize: '13.5px', color: 'var(--body-ink)' }}>
                Have clarifying public documentation or an official statement regarding this topic?
              </p>
              <Link href="/contact" className="bracket-link">
                [ Submit Official Response ]
              </Link>
            </div>

            {postKeywords.length > 0 && (
              <div className="editorial-panel">
                <h3>Search Topics &amp; Coverage</h3>
                <div className="drawer-pill-list">
                  {postKeywords.map((kw) => (
                    <Link
                      key={kw}
                      href={`/posts?q=${encodeURIComponent(kw)}`}
                      className="drawer-pill"
                    >
                      {kw}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {relatedPosts.length > 0 && (
          <section style={{ marginTop: '64px', paddingTop: '36px', borderTop: '1px solid var(--border)' }}>
            <div className="trending-header">
              <h2 className="section-micro-heading">More Dispatches</h2>
              <Link href="/posts" className="bracket-link">
                [ Browse All ]
              </Link>
            </div>
            <div className="portrait-grid">
              {relatedPosts.map((related) => (
                <PostCard key={related.id} post={related} variant="portrait" />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  )
}
