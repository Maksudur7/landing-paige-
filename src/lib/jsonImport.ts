import type { CollectionSlug, Endpoint, Payload, PayloadRequest } from 'payload'
import { buildLexicalDocument } from './lexical'

export interface JsonImportItemResult {
  action: 'created' | 'updated' | 'error'
  identifier?: string
  slug?: string
  title?: string
  id?: number | string
  error?: string
}

export interface JsonImportSummary {
  total: number
  created: number
  updated: number
  failed: number
}

export interface JsonImportResponse {
  message: string
  results: JsonImportItemResult[]
  summary: JsonImportSummary
}

export type JsonBatchImporter = (args: {
  payload: Payload
  req?: PayloadRequest
  input: unknown
  targetId?: number | string
}) => Promise<JsonImportResponse>

interface PostLookupMaps {
  categoriesById: Map<number, number>
  categoriesBySlug: Map<string, number>
  evidenceById: Map<number, number>
  evidenceByCode: Map<string, number>
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null
}

function toNumericId(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value)
    if (Number.isFinite(parsed)) return parsed
  }
  return null
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function extractImportItems(input: unknown, wrapperKeys: string[]): Record<string, unknown>[] {
  if (Array.isArray(input)) {
    return input.map(asRecord).filter((item): item is Record<string, unknown> => item !== null)
  }

  const record = asRecord(input)
  if (!record) return []

  for (const key of [...wrapperKeys, 'docs']) {
    if (Array.isArray(record[key])) {
      return (record[key] as unknown[])
        .map(asRecord)
        .filter((item): item is Record<string, unknown> => item !== null)
    }
  }

  return [record]
}

function accessOpts(req?: PayloadRequest) {
  return req ? { req, overrideAccess: false as const } : {}
}

async function resolveRelationId(
  collection: CollectionSlug,
  rawValue: unknown,
  payload: Payload,
  req?: PayloadRequest,
): Promise<number | null> {
  if (rawValue === null || rawValue === undefined) return null

  const record = asRecord(rawValue)
  const candidateId = record ? toNumericId(record.id) : toNumericId(rawValue)
  if (candidateId === null) return null

  try {
    const found = await payload.findByID({
      collection,
      id: candidateId,
      depth: 0,
      ...accessOpts(req),
    })
    return typeof found?.id === 'number' ? found.id : null
  } catch {
    return null
  }
}

async function resolveUpsertId({
  collection,
  uniqueField,
  uniqueValue,
  targetId,
  itemCount,
  payload,
  req,
}: {
  collection: CollectionSlug
  uniqueField: string
  uniqueValue: string
  targetId?: number | string
  itemCount: number
  payload: Payload
  req?: PayloadRequest
}): Promise<number | string | null> {
  const opts = accessOpts(req)
  const parsedTargetId = itemCount === 1 ? toNumericId(targetId) : null

  if (parsedTargetId !== null) {
    try {
      const targetDoc = await payload.findByID({
        collection,
        id: parsedTargetId,
        depth: 0,
        ...opts,
      })
      if (targetDoc?.id !== undefined) {
        return targetDoc.id
      }
    } catch {
      // Fall back to unique field lookup when targetId is absent
    }
  }

  const existing = await payload.find({
    collection,
    where: {
      [uniqueField]: {
        equals: uniqueValue,
      },
    },
    limit: 1,
    depth: 0,
    ...opts,
  })

  return existing.docs.length > 0 ? existing.docs[0].id : null
}

async function runBatchImport<TItem extends Record<string, unknown>>({
  collection,
  label,
  items,
  targetId,
  payload,
  req,
  getKeyAndData,
}: {
  collection: CollectionSlug
  label: string
  items: TItem[]
  targetId?: number | string
  payload: Payload
  req?: PayloadRequest
  getKeyAndData: (
    item: TItem,
  ) => Promise<{
    uniqueField: string
    uniqueValue: string
    title?: string
    data: Record<string, unknown>
    error?: string
  }>
}): Promise<JsonImportResponse> {
  if (items.length === 0) {
    return {
      message: `No valid ${label} JSON objects found in request payload.`,
      results: [],
      summary: { total: 0, created: 0, updated: 0, failed: 0 },
    }
  }

  const opts = accessOpts(req)
  const results: JsonImportItemResult[] = []

  for (const rawItem of items) {
    let uniqueValue = ''
    let title: string | undefined

    try {
      const prepared = await getKeyAndData(rawItem)
      uniqueValue = prepared.uniqueValue
      title = prepared.title

      if (prepared.error) {
        results.push({
          action: 'error',
          identifier: uniqueValue || undefined,
          slug: prepared.uniqueField === 'slug' ? uniqueValue || undefined : undefined,
          title,
          error: prepared.error,
        })
        continue
      }

      const updateId = await resolveUpsertId({
        collection,
        uniqueField: prepared.uniqueField,
        uniqueValue,
        targetId,
        itemCount: items.length,
        payload,
        req,
      })

      if (updateId !== null) {
        const updated = await payload.update({
          collection,
          id: updateId,
          data: prepared.data as never,
          depth: 0,
          ...opts,
        })
        results.push({
          action: 'updated',
          identifier: uniqueValue,
          slug: prepared.uniqueField === 'slug' ? uniqueValue : undefined,
          title,
          id: updated.id,
        })
      } else {
        const created = await payload.create({
          collection,
          data: prepared.data as never,
          depth: 0,
          ...opts,
        })
        results.push({
          action: 'created',
          identifier: uniqueValue,
          slug: prepared.uniqueField === 'slug' ? uniqueValue : undefined,
          title,
          id: created.id,
        })
      }
    } catch (error) {
      results.push({
        action: 'error',
        identifier: uniqueValue || undefined,
        title,
        error: error instanceof Error ? error.message : `Failed to import ${label}.`,
      })
    }
  }

  const created = results.filter((r) => r.action === 'created').length
  const updated = results.filter((r) => r.action === 'updated').length
  const failed = results.filter((r) => r.action === 'error').length

  return {
    message: `Imported ${created + updated} of ${results.length} ${label} (${created} created, ${updated} updated, ${failed} failed).`,
    results,
    summary: {
      total: results.length,
      created,
      updated,
      failed,
    },
  }
}

async function buildPostLookupMaps(payload: Payload, req?: PayloadRequest): Promise<PostLookupMaps> {
  const opts = accessOpts(req)
  const [categoriesResult, evidenceResult] = await Promise.all([
    payload.find({ collection: 'categories', limit: 500, depth: 0, ...opts }),
    payload.find({ collection: 'evidence-documents', limit: 500, depth: 0, ...opts }),
  ])

  const categoriesById = new Map<number, number>()
  const categoriesBySlug = new Map<string, number>()
  for (const doc of categoriesResult.docs) {
    categoriesById.set(doc.id, doc.id)
    if (typeof doc.slug === 'string' && doc.slug.trim()) {
      categoriesBySlug.set(doc.slug.trim().toLowerCase(), doc.id)
    }
  }

  const evidenceById = new Map<number, number>()
  const evidenceByCode = new Map<string, number>()
  for (const doc of evidenceResult.docs) {
    evidenceById.set(doc.id, doc.id)
    if (typeof doc.documentCode === 'string' && doc.documentCode.trim()) {
      evidenceByCode.set(doc.documentCode.trim().toUpperCase(), doc.id)
    }
  }

  return { categoriesById, categoriesBySlug, evidenceById, evidenceByCode }
}

function resolveMappedIds(
  rawList: unknown,
  byId: Map<number, number>,
  byKey: Map<string, number>,
  objectKeyField: string,
  normalizeKey: (key: string) => string,
): number[] {
  if (!Array.isArray(rawList)) return []
  const resolved = new Set<number>()

  for (const item of rawList) {
    const record = asRecord(item)
    if (record) {
      const keyVal = typeof record[objectKeyField] === 'string' ? normalizeKey(record[objectKeyField]) : ''
      if (keyVal && byKey.has(keyVal)) {
        resolved.add(byKey.get(keyVal)!)
        continue
      }
      const id = toNumericId(record.id)
      if (id !== null && byId.has(id)) {
        resolved.add(id)
      }
      continue
    }

    if (typeof item === 'string' && item.trim()) {
      const match = byKey.get(normalizeKey(item))
      if (match !== undefined) {
        resolved.add(match)
        continue
      }
    }

    const numericId = toNumericId(item)
    if (numericId !== null && byId.has(numericId)) {
      resolved.add(numericId)
    }
  }

  return Array.from(resolved)
}

function normalizeDynamicRows(rawRows: unknown) {
  if (!Array.isArray(rawRows)) return undefined

  return rawRows
    .map((row) => {
      const record = asRecord(row)
      if (!record) return null
      const fieldLabel = typeof record.fieldLabel === 'string' ? record.fieldLabel.trim() : ''
      const fieldValue = typeof record.fieldValue === 'string' ? record.fieldValue.trim() : ''
      if (!fieldLabel || !fieldValue) return null

      return {
        fieldLabel,
        fieldValue,
        fieldNotes: typeof record.fieldNotes === 'string' ? record.fieldNotes : undefined,
        highlight: Boolean(record.highlight),
      }
    })
    .filter((row): row is NonNullable<typeof row> => row !== null)
}

function normalizePostContent(rawContent: unknown) {
  const record = asRecord(rawContent)
  if (record && asRecord(record.root)) {
    return record
  }

  if (typeof rawContent === 'string' && rawContent.trim()) {
    const paragraphs = rawContent
      .split(/\n{2,}/)
      .map((chunk) => chunk.trim())
      .filter(Boolean)
    return buildLexicalDocument(paragraphs.map((text) => ({ type: 'paragraph' as const, text })))
  }

  return undefined
}

function stripSystemFields(raw: Record<string, unknown>): Record<string, unknown> {
  const clean: Record<string, unknown> = { ...raw }
  delete clean.id
  delete clean.createdAt
  delete clean.updatedAt
  return clean
}

/** Normalizes and upserts (by slug or targetId) one or many Post JSON payloads. */
export async function importPostsFromJson({
  payload,
  req,
  input,
  targetId,
}: Parameters<JsonBatchImporter>[0]): Promise<JsonImportResponse> {
  const items = extractImportItems(input, ['posts'])
  const maps = items.length > 0 ? await buildPostLookupMaps(payload, req) : null

  return runBatchImport({
    collection: 'posts',
    label: 'post(s)',
    items,
    targetId,
    payload,
    req,
    getKeyAndData: async (rawPost) => {
      const title = typeof rawPost.title === 'string' ? rawPost.title.trim() : ''
      const rawSlug = typeof rawPost.slug === 'string' ? rawPost.slug.trim() : ''
      const effectiveSlug = rawSlug ? slugify(rawSlug) : slugify(title)

      if (!title || !effectiveSlug) {
        return {
          uniqueField: 'slug',
          uniqueValue: effectiveSlug,
          title,
          data: {},
          error: 'Each post JSON object must include non-empty "title" and "slug" fields.',
        }
      }

      const clean = stripSystemFields(rawPost)
      clean.title = title
      clean.slug = effectiveSlug

      if (maps && 'categories' in rawPost) {
        clean.categories = resolveMappedIds(
          rawPost.categories,
          maps.categoriesById,
          maps.categoriesBySlug,
          'slug',
          (v) => v.trim().toLowerCase(),
        )
      }

      if (maps && 'supportingEvidence' in rawPost) {
        clean.supportingEvidence = resolveMappedIds(
          rawPost.supportingEvidence,
          maps.evidenceById,
          maps.evidenceByCode,
          'documentCode',
          (v) => v.trim().toUpperCase(),
        )
      }

      if ('featuredImage' in rawPost) {
        clean.featuredImage = await resolveRelationId('media', rawPost.featuredImage, payload, req)
      }

      if ('dynamicDetailsTable' in rawPost) {
        const rows = normalizeDynamicRows(rawPost.dynamicDetailsTable)
        if (rows !== undefined) {
          clean.dynamicDetailsTable = rows
        } else {
          delete clean.dynamicDetailsTable
        }
      }

      if ('content' in rawPost) {
        const content = normalizePostContent(rawPost.content)
        if (content !== undefined) {
          clean.content = content
        } else {
          delete clean.content
        }
      }

      return { uniqueField: 'slug', uniqueValue: effectiveSlug, title, data: clean }
    },
  })
}

/** Normalizes and upserts (by slug or targetId) one or many Category JSON payloads. */
export async function importCategoriesFromJson({
  payload,
  req,
  input,
  targetId,
}: Parameters<JsonBatchImporter>[0]): Promise<JsonImportResponse> {
  const items = extractImportItems(input, ['categories'])

  return runBatchImport({
    collection: 'categories',
    label: 'category(ies)',
    items,
    targetId,
    payload,
    req,
    getKeyAndData: async (rawCategory) => {
      const title = typeof rawCategory.title === 'string' ? rawCategory.title.trim() : ''
      const rawSlug = typeof rawCategory.slug === 'string' ? rawCategory.slug.trim() : ''
      const effectiveSlug = rawSlug ? slugify(rawSlug) : slugify(title)

      if (!title || !effectiveSlug) {
        return {
          uniqueField: 'slug',
          uniqueValue: effectiveSlug,
          title,
          data: {},
          error: 'Each category JSON object must include a non-empty "title" (and "slug").',
        }
      }

      const clean = stripSystemFields(rawCategory)
      clean.title = title
      clean.slug = effectiveSlug

      return { uniqueField: 'slug', uniqueValue: effectiveSlug, title, data: clean }
    },
  })
}

/** Normalizes and upserts (by documentCode or targetId) one or many EvidenceDocument JSON payloads. */
export async function importEvidenceDocumentsFromJson({
  payload,
  req,
  input,
  targetId,
}: Parameters<JsonBatchImporter>[0]): Promise<JsonImportResponse> {
  const items = extractImportItems(input, ['evidenceDocuments', 'evidence'])

  return runBatchImport({
    collection: 'evidence-documents',
    label: 'evidence document(s)',
    items,
    targetId,
    payload,
    req,
    getKeyAndData: async (rawDoc) => {
      const documentCode =
        typeof rawDoc.documentCode === 'string' ? rawDoc.documentCode.trim() : ''
      const title = typeof rawDoc.title === 'string' ? rawDoc.title.trim() : ''

      if (!documentCode || !title) {
        return {
          uniqueField: 'documentCode',
          uniqueValue: documentCode,
          title,
          data: {},
          error:
            'Each evidence document JSON object must include non-empty "documentCode" and "title" fields.',
        }
      }

      const clean = stripSystemFields(rawDoc)
      clean.documentCode = documentCode
      clean.title = title

      if ('documentFile' in rawDoc) {
        clean.documentFile = await resolveRelationId(
          'document-files',
          rawDoc.documentFile,
          payload,
          req,
        )
      }

      return { uniqueField: 'documentCode', uniqueValue: documentCode, title, data: clean }
    },
  })
}

/** Builds a shared authenticated POST `/import-json` Payload collection endpoint. */
export function createJsonImportEndpoint(importer: JsonBatchImporter): Endpoint {
  return {
    path: '/import-json',
    method: 'post',
    handler: async (req) => {
      if (!req.user) {
        return Response.json({ error: 'Authentication required to import JSON.' }, { status: 401 })
      }

      let body: unknown
      try {
        if (typeof req.json === 'function') {
          body = await req.json()
        } else {
          return Response.json({ error: 'Invalid request body.' }, { status: 400 })
        }
      } catch {
        return Response.json({ error: 'Invalid JSON payload.' }, { status: 400 })
      }

      const targetId =
        typeof req.url === 'string'
          ? (new URL(req.url, 'http://localhost').searchParams.get('targetId') ?? undefined)
          : undefined

      const result = await importer({
        payload: req.payload,
        req,
        input: body,
        targetId,
      })

      if (result.summary.total === 0) {
        return Response.json({ ...result, error: result.message }, { status: 400 })
      }

      if (
        result.summary.failed > 0 &&
        result.summary.created === 0 &&
        result.summary.updated === 0
      ) {
        return Response.json(
          { ...result, error: result.results[0]?.error || result.message },
          { status: 400 },
        )
      }

      return Response.json(result, { status: 200 })
    },
  }
}
