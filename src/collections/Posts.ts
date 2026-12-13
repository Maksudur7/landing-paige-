import { APIError, type CollectionBeforeChangeHook, type CollectionConfig } from 'payload'
import { createJsonImportEndpoint, importPostsFromJson } from '../lib/jsonImport'

function slugifyTitle(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const handlePostHooks: CollectionBeforeChangeHook = ({ data, originalDoc }) => {
  const nextTitle = data.title ?? originalDoc?.title
  if (!data.slug && nextTitle) {
    data.slug = slugifyTitle(String(nextTitle))
  } else if (data.slug) {
    data.slug = slugifyTitle(String(data.slug))
  }

  const nextStatus = data._status ?? originalDoc?._status
  const nextPostType = data.postType ?? originalDoc?.postType

  if (nextStatus === 'published') {
    if (nextPostType === 'report' || nextPostType === 'document-analysis') {
      const checklist = {
        ...(originalDoc?.verificationChecklist ?? {}),
        ...(data.verificationChecklist ?? {}),
      }
      if (!checklist.evidenceVerified) {
        throw new APIError(
          'Publication blocked: confirm "Supporting evidence & primary records verified" before publishing investigative reports.',
          400,
          undefined,
          true,
        )
      }
      const nextEvidence = data.supportingEvidence ?? originalDoc?.supportingEvidence
      if (!Array.isArray(nextEvidence) || nextEvidence.length === 0) {
        throw new APIError(
          'Publication blocked: Reports and Document Analyses must link at least one Verified Evidence Document.',
          400,
          undefined,
          true,
        )
      }
    }

    if (!data.publishedAt && !originalDoc?.publishedAt) {
      data.publishedAt = new Date().toISOString()
    }
  }

  return data
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'postType', 'placement', '_status', 'publishedAt'],
    description:
      'Editorial blog articles, news stories, and documented reports with customizable dynamic data tables.',
    components: {
      beforeListTable: ['/components/admin/CollectionJsonImporter#CollectionJsonImporter'],
    },
  },
  versions: {
    drafts: true,
  },
  access: {
    read: ({ req: { user } }) => {
      if (user) return true
      return {
        _status: {
          equals: 'published',
        },
      }
    },
  },
  endpoints: [createJsonImportEndpoint(importPostsFromJson)],
  hooks: {
    beforeChange: [handlePostHooks],
  },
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
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
        description: 'Auto-generated from title if left blank.',
      },
    },
    {
      name: 'postType',
      type: 'select',
      required: true,
      defaultValue: 'feature',
      label: 'Article Format',
      options: [
        { label: 'Editorial Feature', value: 'feature' },
        { label: 'News Dispatch', value: 'news' },
        { label: 'Design & Culture Guide', value: 'guide' },
        { label: 'Editorial Standard', value: 'editorial-standard' },
        { label: 'Documented Report (Requires Exhibit)', value: 'report' },
        { label: 'Document Analysis (Requires Exhibit)', value: 'document-analysis' },
        { label: 'Right of Reply / Statement', value: 'right-of-reply' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'placement',
      type: 'select',
      required: true,
      defaultValue: 'grid',
      label: 'Homepage Section Placement',
      options: [
        { label: 'Hero Mini Feature ([Read the Latest])', value: 'hero-lead' },
        { label: 'Highlighted Horizontal List (Fresh Feed)', value: 'fresh-list' },
        { label: '4-Column Editorial Grid (Bottom Grid)', value: 'grid' },
        { label: 'Blog Archive Only', value: 'archive-only' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'authorName',
      type: 'text',
      defaultValue: 'Editorial Desk',
      label: 'Author / Byline',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'readTimeMinutes',
      type: 'number',
      defaultValue: 4,
      min: 1,
      max: 60,
      label: 'Read Time (Minutes)',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'featuredOnLanding',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show on Landing Page',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      label: 'Published Date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    {
      name: 'categories',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      label: 'Subtitle / Card Excerpt',
      admin: {
        description:
          'Short punchy summary displayed under the title on the homepage and blog archive.',
      },
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Cover Image',
    },
    {
      name: 'fallbackImagePath',
      type: 'text',
      label: 'Optional Local Fallback Image Path',
      admin: {
        description: 'Used automatically if no uploaded Media image is attached (e.g. /demo/post-card-1.png).',
      },
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      label: 'Main Article Content',
    },
    {
      name: 'detailsSectionTitle',
      type: 'text',
      defaultValue: 'Structured Breakdown & Key Facts',
      label: 'Dynamic Table Section Title',
    },
    {
      name: 'detailsSectionDescription',
      type: 'textarea',
      label: 'Dynamic Table Intro Note',
    },
    {
      name: 'detailsTableColumns',
      type: 'group',
      label: 'Dynamic Table Column Headers',
      fields: [
        {
          name: 'column1Label',
          type: 'text',
          defaultValue: 'Item / Field',
          required: true,
        },
        {
          name: 'column2Label',
          type: 'text',
          defaultValue: 'Value / Details',
          required: true,
        },
        {
          name: 'column3Label',
          type: 'text',
          defaultValue: 'Context / Reference',
          required: true,
        },
      ],
    },
    {
      name: 'dynamicDetailsTable',
      type: 'array',
      label: 'Dynamic Data Table Rows',
      admin: {
        description:
          'Add as many dynamic rows as needed. Displayed as a structured responsive table on the blog details page.',
      },
      fields: [
        {
          name: 'fieldLabel',
          type: 'text',
          required: true,
          label: 'Column 1 — Field / Label',
        },
        {
          name: 'fieldValue',
          type: 'text',
          required: true,
          label: 'Column 2 — Value / Detail',
        },
        {
          name: 'fieldNotes',
          type: 'text',
          label: 'Column 3 — Notes / Reference',
        },
        {
          name: 'highlight',
          type: 'checkbox',
          defaultValue: false,
          label: 'Highlight Row',
        },
      ],
    },
    {
      name: 'supportingEvidence',
      type: 'relationship',
      relationTo: 'evidence-documents',
      hasMany: true,
      label: 'Linked Verified Exhibits (Optional for Standard Posts)',
    },
    {
      name: 'verificationChecklist',
      type: 'group',
      label: 'Editorial & Evidence Checklist',
      fields: [
        {
          name: 'evidenceVerified',
          type: 'checkbox',
          defaultValue: true,
          label: 'Supporting evidence & sources verified',
        },
        {
          name: 'legalReviewCompleted',
          type: 'checkbox',
          defaultValue: true,
          label: 'Editorial compliance review completed',
        },
        {
          name: 'reviewerNotes',
          type: 'textarea',
          label: 'Verification & Source Notes',
        },
        {
          name: 'lastReviewedAt',
          type: 'date',
          label: 'Last Verified Date',
        },
      ],
    },
    {
      name: 'seo',
      type: 'group',
      label: 'SEO & Social Sharing Metadata',
      fields: [
        {
          name: 'metaTitle',
          type: 'text',
          label: 'Custom Meta Title (SEO)',
          admin: {
            description: 'Optional override for search engines (recommended 50–65 characters). Defaults to post title.',
          },
        },
        {
          name: 'metaDescription',
          type: 'textarea',
          label: 'Custom Meta Description (SEO)',
          admin: {
            description: 'Optional summary for Google search snippets (recommended 140–160 characters). Defaults to summary.',
          },
        },
        {
          name: 'focusKeyword',
          type: 'text',
          label: 'Primary Focus Keyword',
        },
        {
          name: 'keywords',
          type: 'textarea',
          label: 'SEO Keywords & Search Phrases (comma-separated)',
        },
        {
          name: 'canonicalUrl',
          type: 'text',
          label: 'Canonical URL Override (Optional)',
        },
        {
          name: 'noIndex',
          type: 'checkbox',
          defaultValue: false,
          label: 'Exclude from search indexing (noindex)',
        },
      ],
    },
  ],
}
