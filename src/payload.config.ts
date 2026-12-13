import { postgresAdapter } from '@payloadcms/db-postgres'
import { sql, sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig, createLocalReq } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Categories } from './collections/Categories'
import { DocumentFiles } from './collections/DocumentFiles'
import { EvidenceDocuments } from './collections/EvidenceDocuments'
import { Inquiries } from './collections/Inquiries'
import { Media } from './collections/Media'
import { Posts } from './collections/Posts'
import { Subscribers } from './collections/Subscribers'
import { Users } from './collections/Users'
import { LandingPage } from './globals/LandingPage'
import { SiteSettings } from './globals/SiteSettings'
import { migrations as sqliteMigrations } from './migrations'
import { pgMigrations } from './migrations/postgres'
import { ensureSeeded } from './seed/seed'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const databaseUrl = process.env.DATABASE_URL || 'file:./palm-springs-dispatch.db'
const isPostgres = /^postgres(ql)?:\/\//i.test(databaseUrl)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: '· WillCookPalmSprings.com CMS',
    },
  },
  collections: [
    Users,
    Posts,
    EvidenceDocuments,
    DocumentFiles,
    Categories,
    Media,
    Subscribers,
    Inquiries,
  ],
  globals: [LandingPage, SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: isPostgres
    ? postgresAdapter({
        pool: {
          connectionString: databaseUrl,
          max: 5,
          connectionTimeoutMillis: 8000,
          idleTimeoutMillis: 5000,
          allowExitOnIdle: true,
        },
        push: process.env.PAYLOAD_PG_PUSH === 'true',
        migrationDir: path.resolve(dirname, 'migrations/postgres'),
        prodMigrations: pgMigrations,
      })
    : sqliteAdapter({
        client: {
          url: databaseUrl,
          ...(process.env.DATABASE_AUTH_TOKEN ? { authToken: process.env.DATABASE_AUTH_TOKEN } : {}),
        },
      }),
  onInit: async (payload) => {
    if (process.env.VERCEL && !isPostgres) {
      payload.logger.error(
        'VERCEL CONFIG ERROR: DATABASE_URL is not set to a Neon PostgreSQL connection string (postgresql://...).',
      )
    }
    if (process.env.VERCEL && !process.env.PAYLOAD_SECRET) {
      payload.logger.error('VERCEL CONFIG ERROR: PAYLOAD_SECRET environment variable is missing.')
    }
    if (process.env.PAYLOAD_SKIP_SEED === 'true') return
    try {
      if (!isPostgres) {
        type SqliteMigrationDb = Parameters<(typeof sqliteMigrations)[number]['up']>[0]['db']
        const db = payload.db as unknown as { drizzle?: SqliteMigrationDb }
        if (db?.drizzle) {
          const tableCheck = await db.drizzle.run(
            sql`SELECT name FROM sqlite_master WHERE type='table' AND name='site_settings'`,
          )
          if (tableCheck.rows.length === 0 && sqliteMigrations.length > 0) {
            const req = await createLocalReq({}, payload)
            for (const migration of sqliteMigrations) {
              await migration.up({ db: db.drizzle, payload, req })
            }
          }
        }
      }
      await ensureSeeded(payload)
    } catch (error) {
      payload.logger.warn(
        `Initial seed skipped or deferred: ${error instanceof Error ? error.message : String(error)}`,
      )
    }
  },
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: {
        media: true,
        'document-files': true,
      },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      clientUploads: true,
    }),
  ],
})
