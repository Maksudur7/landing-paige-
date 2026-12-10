import React from 'react'
import Link from 'next/link'

export default function NotFoundPage() {
  return (
    <section className="page-band">
      <div className="editorial-container">
        <div className="empty-state">
          <span className="eyebrow-mono">404 · Dispatch Unavailable</span>
          <h1 style={{ margin: '10px 0 12px' }}>Article or Exhibit Not Found</h1>
          <p style={{ maxWidth: '520px', margin: '0 auto 22px' }}>
            The requested dispatch may still be in private draft or the link may have moved.
          </p>
          <Link href="/" className="bracket-link">
            [ Return to Home ]
          </Link>
        </div>
      </div>
    </section>
  )
}
