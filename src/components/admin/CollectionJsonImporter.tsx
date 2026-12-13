'use client'

import React, { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'

type SupportedCollectionSlug = 'posts' | 'categories' | 'evidence-documents'

interface ImportResultItem {
  action: 'created' | 'updated' | 'error'
  identifier?: string
  slug?: string
  title?: string
  id?: number | string
  error?: string
}

const IMPORTER_CONFIG: Record<
  SupportedCollectionSlug,
  {
    heading: string
    itemLabel: string
    itemsLabel: string
    uniqueKey: string
    placeholder: string
  }
> = {
  posts: {
    heading: 'JSON Post Importer',
    itemLabel: 'Post',
    itemsLabel: 'Post(s)',
    uniqueKey: 'slug',
    placeholder:
      'Paste post JSON here, e.g. { "title": "...", "slug": "...", "postType": "feature", "summary": "...", "content": { "root": ... }, "_status": "published" }',
  },
  categories: {
    heading: 'JSON Category Importer',
    itemLabel: 'Category',
    itemsLabel: 'Category(ies)',
    uniqueKey: 'slug',
    placeholder:
      'Paste category JSON here, e.g. { "title": "...", "slug": "...", "description": "..." }',
  },
  'evidence-documents': {
    heading: 'JSON Evidence Document Importer',
    itemLabel: 'Evidence Document',
    itemsLabel: 'Evidence Document(s)',
    uniqueKey: 'documentCode',
    placeholder:
      'Paste evidence JSON here, e.g. { "documentCode": "EX-001", "title": "...", "sourceReference": "...", "summary": "..." }',
  },
}

export function CollectionJsonImporter() {
  const router = useRouter()
  const pathname = usePathname()

  const routeMatch = pathname?.match(
    /\/collections\/(posts|categories|evidence-documents)(?:\/([^/?#]+))?/,
  )
  const collectionSlug = (routeMatch?.[1] as SupportedCollectionSlug | undefined) ?? 'posts'
  const routeSegment = routeMatch?.[2]
  const currentDocId = routeSegment && /^\d+$/.test(routeSegment) ? routeSegment : null
  const isDocumentRoute = Boolean(currentDocId || routeSegment === 'create')
  const config = IMPORTER_CONFIG[collectionSlug]

  const [open, setOpen] = useState(false)
  const [jsonText, setJsonText] = useState('')
  const [loading, setLoading] = useState(false)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [results, setResults] = useState<ImportResultItem[]>([])
  const [errorText, setErrorText] = useState<string | null>(null)

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    setErrorText(null)
    setStatusMessage(null)
    try {
      const content = await file.text()
      setJsonText(content)
    } catch {
      setErrorText('Could not read the selected JSON file.')
    }
  }

  const handleImport = async () => {
    setErrorText(null)
    setStatusMessage(null)
    setResults([])

    const trimmed = jsonText.trim()
    if (!trimmed) {
      setErrorText('Please paste JSON or choose a .json file first.')
      return
    }

    let parsed: unknown
    try {
      parsed = JSON.parse(trimmed)
    } catch (err) {
      setErrorText(
        `Invalid JSON syntax: ${err instanceof Error ? err.message : 'Unable to parse JSON.'}`,
      )
      return
    }

    setLoading(true)
    try {
      const baseEndpoint = `/api/${collectionSlug}/import-json`
      const endpoint =
        currentDocId && !Array.isArray(parsed)
          ? `${baseEndpoint}?targetId=${encodeURIComponent(currentDocId)}`
          : baseEndpoint

      const res = await fetch(endpoint, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(parsed),
      })

      const data = (await res.json().catch(() => ({}))) as {
        message?: string
        error?: string
        results?: ImportResultItem[]
      }

      if (!res.ok) {
        setErrorText(data.error || data.message || `Import failed (HTTP ${res.status}).`)
        if (Array.isArray(data.results)) setResults(data.results)
        return
      }

      setResults(Array.isArray(data.results) ? data.results : [])
      setStatusMessage(data.message || 'JSON import completed.')

      const firstSuccess = (data.results ?? []).find(
        (item) => item.action === 'created' || item.action === 'updated',
      )

      if (firstSuccess) {
        if (isDocumentRoute) {
          if (!currentDocId && firstSuccess.id) {
            router.push(`/admin/collections/${collectionSlug}/${firstSuccess.id}`)
          } else {
            window.location.reload()
          }
        } else {
          router.refresh()
        }
      }
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : 'Network error during JSON import.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        marginBottom: '20px',
        border: '1px solid var(--theme-elevation-150)',
        borderRadius: '4px',
        background: 'var(--theme-elevation-50)',
        padding: '12px 16px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <strong style={{ fontSize: '14px', color: 'var(--theme-text)' }}>
            {config.heading}
          </strong>
          <span
            style={{
              marginLeft: '10px',
              fontSize: '12px',
              color: 'var(--theme-elevation-600)',
            }}
          >
            Paste or upload a single JSON object {'{...}'} or array {'[{...}]'} to create or
            update{' '}
            {currentDocId
              ? `${config.itemLabel} #${currentDocId} directly`
              : `items by ${config.uniqueKey}`}
            .
          </span>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          style={{
            padding: '6px 14px',
            borderRadius: '4px',
            border: '1px solid var(--theme-elevation-250)',
            background: 'var(--theme-bg)',
            color: 'var(--theme-text)',
            fontSize: '12.5px',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          {open ? 'Hide JSON Importer' : 'Import from JSON'}
        </button>
      </div>

      {open && (
        <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <label
              style={{
                fontSize: '12.5px',
                fontWeight: 600,
                color: 'var(--theme-text)',
              }}
            >
              Upload .json file (optional):{' '}
              <input
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                style={{ marginLeft: '6px', fontSize: '12px' }}
              />
            </label>
          </div>

          <textarea
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
            rows={10}
            placeholder={config.placeholder}
            style={{
              width: '100%',
              fontFamily: 'monospace',
              fontSize: '12px',
              padding: '10px',
              borderRadius: '4px',
              border: '1px solid var(--theme-elevation-200)',
              background: 'var(--theme-input-bg)',
              color: 'var(--theme-text)',
              resize: 'vertical',
            }}
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <button
              type="button"
              disabled={loading}
              onClick={handleImport}
              style={{
                padding: '8px 16px',
                borderRadius: '4px',
                border: 'none',
                background: 'var(--theme-elevation-900)',
                color: 'var(--theme-elevation-50)',
                fontSize: '13px',
                fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.65 : 1,
              }}
            >
              {loading ? 'Importing...' : `Import / Update ${config.itemsLabel}`}
            </button>

            {jsonText && (
              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  setJsonText('')
                  setErrorText(null)
                  setStatusMessage(null)
                  setResults([])
                }}
                style={{
                  padding: '8px 12px',
                  borderRadius: '4px',
                  border: '1px solid var(--theme-elevation-200)',
                  background: 'transparent',
                  color: 'var(--theme-text)',
                  fontSize: '12.5px',
                  cursor: 'pointer',
                }}
              >
                Clear
              </button>
            )}
          </div>

          {errorText && (
            <div
              role="alert"
              style={{
                padding: '10px 12px',
                borderRadius: '4px',
                border: '1px solid var(--theme-error-500)',
                color: 'var(--theme-error-500)',
                fontSize: '13px',
              }}
            >
              {errorText}
            </div>
          )}

          {statusMessage && (
            <div
              role="status"
              style={{
                padding: '10px 12px',
                borderRadius: '4px',
                border: '1px solid var(--theme-success-500)',
                color: 'var(--theme-success-500)',
                fontSize: '13px',
              }}
            >
              {statusMessage}
            </div>
          )}

          {results.length > 0 && (
            <ul
              style={{
                margin: 0,
                paddingLeft: '18px',
                fontSize: '12.5px',
                color: 'var(--theme-text)',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              {results.map((item, idx) => {
                const keyLabel = item.identifier || item.slug
                return (
                  <li key={`${keyLabel || idx}-${idx}`}>
                    <strong>{item.action.toUpperCase()}</strong>
                    {keyLabel ? ` [${keyLabel}]` : ''}
                    {item.title ? ` — ${item.title}` : ''}
                    {item.error ? `: ${item.error}` : ''}
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
