import type { CollectionConfig } from 'payload'

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    useAsTitle: 'title',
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
