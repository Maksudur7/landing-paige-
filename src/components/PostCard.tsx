import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Post } from '@/payload-types'
import { formatDateLabel, formatPostTypeLabel, resolveMediaUrl } from '@/lib/cms'

export function PostCard({
  post,
  variant = 'portrait',
  minimal = false,
}: {
  post: Post
  variant?: 'portrait' | 'horizontal'
  minimal?: boolean
}) {
  const imageSrc = resolveMediaUrl(
    post.featuredImage,
    post.fallbackImagePath,
    variant === 'horizontal' ? 'card' : undefined,
  )

  if (variant === 'horizontal') {
    return (
      <article className="fresh-item">
        <Link href={`/posts/${post.slug}`} className="fresh-item-thumb-link">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={post.title}
              width={480}
              height={300}
              className="fresh-item-thumb"
            />
          ) : (
            <div className="fresh-item-thumb image-fallback" />
          )}
        </Link>

        <div className="fresh-item-body">
          <h3>
            <Link href={`/posts/${post.slug}`}>{post.title}</Link>
          </h3>
          <p className="fresh-item-summary">{post.summary}</p>
          {!minimal && (
            <Link href={`/posts/${post.slug}`} className="bracket-link fresh-item-cta">
              [ See Details ]
            </Link>
          )}
        </div>
      </article>
    )
  }

  return (
    <article className="portrait-card">
      <Link href={`/posts/${post.slug}`} className="portrait-card-image-wrap">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={post.title}
            width={600}
            height={840}
            className="portrait-card-image"
          />
        ) : (
          <div className="portrait-card-image image-fallback" />
        )}
      </Link>

      <div className="portrait-card-content">
        {!minimal && (
          <div className="portrait-card-meta">
            <span>{formatPostTypeLabel(post.postType)}</span>
            <span>·</span>
            <time dateTime={post.publishedAt ?? post.createdAt}>
              {formatDateLabel(post.publishedAt ?? post.createdAt)}
            </time>
          </div>
        )}
        <h3>
          <Link href={`/posts/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.summary}</p>
        {!minimal && (
          <Link href={`/posts/${post.slug}`} className="bracket-link portrait-card-cta">
            [ See Details ]
          </Link>
        )}
      </div>
    </article>
  )
}
