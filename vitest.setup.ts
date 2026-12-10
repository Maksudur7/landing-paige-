import fs from 'node:fs'
import path from 'node:path'
import 'dotenv/config'
import { afterAll } from 'vitest'

const testDbPath = path.resolve(process.cwd(), 'vitest-run.db')
const testMediaDir = path.resolve(process.cwd(), '.vitest-media')
const testEvidenceDir = path.resolve(process.cwd(), '.vitest-evidence')

function cleanupTestArtifacts() {
  for (const suffix of ['', '-wal', '-shm']) {
    const target = `${testDbPath}${suffix}`
    if (fs.existsSync(target)) {
      try {
        fs.unlinkSync(target)
      } catch {
        // Ignore locked file during process shutdown on Windows
      }
    }
  }
  for (const dir of [testMediaDir, testEvidenceDir]) {
    if (fs.existsSync(dir)) {
      try {
        fs.rmSync(dir, { recursive: true, force: true })
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}

cleanupTestArtifacts()

process.env.DATABASE_URL = `file:${testDbPath}`
process.env.MEDIA_STATIC_DIR = testMediaDir
process.env.EVIDENCE_FILES_STATIC_DIR = testEvidenceDir

afterAll(() => {
  cleanupTestArtifacts()
})
