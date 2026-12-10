import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { EvidenceCard } from '@/components/EvidenceCard'
import { JsonLd } from '@/components/JsonLd'
import { getSiteContext, getVerifiedEvidence } from '@/lib/cms'
import { buildEvidenceJsonLd, buildEvidenceMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const { siteSettings } = await getSiteContext()
  return buildEvidenceMetadata(siteSettings)
}

export default async function EvidenceRegistryPage() {
  const [{ siteSettings }, exhibits] = await Promise.all([
    getSiteContext(),
    getVerifiedEvidence(50),
  ])

  const meta = siteSettings.evidencePage
  const evidenceJsonLd = buildEvidenceJsonLd(siteSettings, exhibits)

  return (
    <section className="page-band">
      <JsonLd data={evidenceJsonLd} />
      <div className="editorial-container">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Evidence Registry' },
          ]}
        />

        <div className="page-intro">
          <span className="eyebrow-mono">{meta?.eyebrow || 'Primary Source Ledger'}</span>
          <h1>{meta?.heading || 'Verified Evidence & Document Registry'}</h1>
          <p>
            {meta?.intro ||
              'Every exhibit listed publicly below has passed source-provenance verification. Items marked Pending Verification remain hidden until verified and properly redacted.'}
          </p>
        </div>

        {exhibits.length > 0 ? (
          <div className="evidence-grid">
            {exhibits.map((doc) => (
              <EvidenceCard key={doc.id} doc={doc} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            {meta?.emptyText ||
              'Verified public exhibits will be published here as they clear editorial review.'}
          </div>
        )}

        <div className="editorial-panel" style={{ marginTop: '36px' }}>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '8px' }}>
            {meta?.submissionHeading || 'Have Verified Public Records or a Clarification?'}
          </h2>
          <p style={{ margin: '0 0 14px', color: 'var(--body-ink)' }}>
            {meta?.submissionDescription ||
              'Submit document references, official filings, or right-of-reply statements for editorial review.'}
          </p>
          <Link href="/contact" className="bracket-link">
            {meta?.submissionCtaLabel || '[ Go to Submission Form ]'}
          </Link>
        </div>
      </div>
    </section>
  )
}
