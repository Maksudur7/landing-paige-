import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { JsonLd } from '@/components/JsonLd'
import { PostCard } from '@/components/PostCard'
import { getCategories, getCategoryBySlug, getPublishedPosts, getSiteContext } from '@/lib/cms'
import { buildPostsArchiveJsonLd, buildPostsArchiveMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>
}): Promise<Metadata> {
  const { category, q } = await searchParams
  const [{ siteSettings }, matchedCategory] = await Promise.all([
    getSiteContext(),
    category ? getCategoryBySlug(category) : Promise.resolve(null),
  ])

  return buildPostsArchiveMetadata(siteSettings, {
    category: matchedCategory,
    searchQuery: q,
  })
}

export default async function PostsArchivePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>
}) {
  const { category, q } = await searchParams
  const [{ siteSettings }, categories, posts, matchedCategory] = await Promise.all([
    getSiteContext(),
    getCategories(),
    getPublishedPosts({ categorySlug: category, searchQuery: q, limit: 30 }),
    category ? getCategoryBySlug(category) : Promise.resolve(null),
  ])

  const postsMeta = siteSettings.postsPage
  const archiveJsonLd = buildPostsArchiveJsonLd(siteSettings, posts, matchedCategory)

  return (
    <section className="page-band">
      <JsonLd data={archiveJsonLd} />
      <div className="editorial-container">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Dispatches', href: matchedCategory ? '/posts' : undefined },
            ...(matchedCategory ? [{ label: matchedCategory.title }] : []),
          ]}
        />

        <div className="page-intro">
          <span className="eyebrow-mono">{postsMeta?.eyebrow || 'Editorial Archive & Reports'}</span>
          <h1>
            {matchedCategory
              ? `${matchedCategory.title} — Dispatches & Guides`
              : postsMeta?.heading || 'All Dispatches & Reports'}
          </h1>
          <p>
            {matchedCategory?.description ||
              postsMeta?.intro ||
              'Browse every published report, public-record briefing, and verified guide. Click any story to inspect its full narrative, linked exhibits, and structured fact table.'}
          </p>
        </div>

        <div className="archive-toolbar">
          <div className="filter-pills" aria-label="Filter by topic">
            <Link
              href="/posts"
              className={`filter-pill ${!category ? 'filter-pill--active' : ''}`}
            >
              All Topics
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/posts?category=${encodeURIComponent(cat.slug)}${q ? `&q=${encodeURIComponent(q)}` : ''}`}
                className={`filter-pill ${category === cat.slug ? 'filter-pill--active' : ''}`}
              >
                {cat.title}
              </Link>
            ))}
          </div>

          <form action="/posts" method="get" className="archive-search-form">
            {category && <input type="hidden" name="category" value={category} />}
            <input
              type="search"
              name="q"
              defaultValue={q || ''}
              placeholder="Search headlines..."
              aria-label="Search headlines"
            />
            {q && (
              <Link
                href={category ? `/posts?category=${encodeURIComponent(category)}` : '/posts'}
                className="bracket-link"
              >
                [ Clear ]
              </Link>
            )}
            <button type="submit">[ Search ]</button>
          </form>
        </div>

        {posts.length > 0 ? (
          <div className="portrait-grid">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} variant="portrait" />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            {postsMeta?.emptyText ||
              'No published dispatches matched your filter. Try clearing the search or selecting another topic.'}
          </div>
        )}
      </div>
    </section>
  )
}
