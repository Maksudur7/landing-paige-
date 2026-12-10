import type { CollectionConfig } from 'payload'

export const DocumentFiles: CollectionConfig = {
  slug: 'document-files',
  admin: {
    useAsTitle: 'title',
    description: 'Upload verified PDF records or document scans to attach to Evidence entries.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'redactionApplied',
      type: 'checkbox',
      defaultValue: true,
      label: 'Sensitive personal identifiers redacted before publication',
    },
  ],
  upload: {
    staticDir: process.env.EVIDENCE_FILES_STATIC_DIR || 'evidence-files',
    mimeTypes: ['application/pdf', 'image/png', 'image/jpeg', 'image/webp'],
  },
}
