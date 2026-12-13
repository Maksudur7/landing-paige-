import type { CollectionConfig } from 'payload'
import { createJsonImportEndpoint, importCategoriesFromJson } from '../lib/jsonImport'

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    useAsTitle: 'title',
    components: {
      beforeListTable: ['/components/admin/CollectionJsonImporter#CollectionJsonImporter'],
    },
  },
  access: {
    read: () => true,
  },
  endpoints: [createJsonImportEndpoint(importCategoriesFromJson)],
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
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'seo',
      type: 'group',
      label: 'Category SEO Metadata',
      fields: [
        {
          name: 'metaTitle',
          type: 'text',
          label: 'Category Meta Title',
        },
        {
          name: 'metaDescription',
          type: 'textarea',
          label: 'Category Meta Description',
        },
        {
          name: 'keywords',
          type: 'textarea',
          label: 'Category Keywords',
        },
      ],
    },
  ],
}
