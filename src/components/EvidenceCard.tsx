import React from 'react'
import { CheckCircle2, ExternalLink } from 'lucide-react'
import type { EvidenceDocument } from '@/payload-types'
import {
  asDocumentFile,
  formatDateLabel,
  formatEvidenceStatusLabel,
  formatEvidenceTypeLabel,
} from '@/lib/cms'

export function EvidenceCard({ doc }: { doc: EvidenceDocument }) {
  const attachedFile = asDocumentFile(doc.documentFile)

  return (
    <article className="evidence-card">
      <div className="evidence-header">
        <span className="evidence-code">{doc.documentCode}</span>
        <span className="badge-verified">
          <CheckCircle2 size={12} aria-hidden="true" />
          <span>{formatEvidenceStatusLabel(doc.verificationStatus)}</span>
        </span>
      </div>

      <h3 style={{ fontSize: '1.1rem' }}>{doc.title}</h3>

      <p>{doc.summary}</p>

      <div className="evidence-source">
        <strong>Type:</strong> {formatEvidenceTypeLabel(doc.documentType)} ·{' '}
        <strong>Date:</strong>{' '}
        {doc.recordDate ? (
          <time dateTime={doc.recordDate}>{formatDateLabel(doc.recordDate)}</time>
        ) : (
          formatDateLabel(doc.recordDate)
        )}
      </div>

      <div className="evidence-source">
        <strong>Provenance:</strong> {doc.sourceReference}
      </div>

      {attachedFile?.url && (
        <div>
          <a
            href={attachedFile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bracket-link"
          >
            <span>[ Open Attached Document ]</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>
      )}
    </article>
  )
}
