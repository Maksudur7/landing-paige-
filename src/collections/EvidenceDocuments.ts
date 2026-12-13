import type { CollectionConfig } from 'payload'
import { createJsonImportEndpoint, importEvidenceDocumentsFromJson } from '../lib/jsonImport'

export const EvidenceDocuments: CollectionConfig = {
  slug: 'evidence-documents',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['documentCode', 'title', 'documentType', 'verificationStatus', 'recordDate'],
    description:
      'Registry of primary-source public records and verified supporting exhibits linked to published reports.',
    components: {
      beforeListTable: ['/components/admin/CollectionJsonImporter#CollectionJsonImporter'],
    },
  },
  access: {
    read: ({ req: { user } }) => {
      if (user) return true
      return {
        verificationStatus: {
          in: ['verified', 'redacted-verified'],
        },
      }
    },
  },
  endpoints: [createJsonImportEndpoint(importEvidenceDocumentsFromJson)],
  fields: [
    {
      name: 'jsonImporter',
      type: 'ui',
      admin: {
        components: {
          Field: '/components/admin/CollectionJsonImporter#CollectionJsonImporter',
        },
      },
    },
    {
      name: 'documentCode',
      type: 'text',
      required: true,
      unique: true,
      label: 'Exhibit Code',
      admin: {
        placeholder: 'e.g. EX-001',
      },
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Document Title',
    },
    {
      name: 'documentType',
      type: 'select',
      required: true,
      defaultValue: 'public-record',
      options: [
        { label: 'Public Property / County Record', value: 'public-record' },
        { label: 'Regulatory / Licensing Filing', value: 'regulatory-filing' },
        { label: 'Court / Legal Record', value: 'legal-record' },
        { label: 'Transaction / Contract Exhibit', value: 'contract-record' },
        { label: 'Editorial Standard / Methodology', value: 'methodology' },
      ],
    },
    {
      name: 'recordDate',
      type: 'date',
      label: 'Document Date',
    },
    {
      name: 'sourceReference',
      type: 'text',
      required: true,
      label: 'Source / Provenance Reference',
      admin: {
        description: 'Official agency, docket number, or certified custodian reference.',
      },
    },
    {
      name: 'verificationStatus',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      options: [
        { label: 'Pending Verification', value: 'pending' },
        { label: 'Verified Primary Record', value: 'verified' },
        { label: 'Redacted & Verified', value: 'redacted-verified' },
        { label: 'Archived / Superseded', value: 'archived' },
      ],
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      label: 'Factual Document Summary',
    },
    {
      name: 'verificationNotes',
      type: 'textarea',
      label: 'Chain-of-Custody & Verification Notes',
    },
    {
      name: 'documentFile',
      type: 'upload',
      relationTo: 'document-files',
      label: 'Attached PDF / Scan',
    },
  ],
}
