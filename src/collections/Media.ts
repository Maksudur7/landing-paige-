import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    useAsTitle: 'alt',
    defaultColumns: ['alt', 'licenseType', 'sourceAttribution', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      label: 'Alt Text',
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Caption / Context',
    },
    {
      name: 'sourceAttribution',
      type: 'text',
      label: 'Source / Attribution',
      admin: {
        description:
          'Document the photographer, public archive, or authorized source for this asset.',
      },
    },
    {
      name: 'licenseType',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      label: 'Publication License Status',
      options: [
        { label: 'Public Domain / CC0', value: 'public-domain' },
        { label: 'Creative Commons (With Attribution)', value: 'creative-commons' },
        { label: 'Licensed Commercial / Editorial', value: 'editorial-license' },
        { label: 'Client-Owned / Written Permission', value: 'client-owned' },
        { label: 'Pending Legal Clearance', value: 'pending' },
      ],
    },
    {
      name: 'permissionReference',
      type: 'text',
      label: 'License URL or Permission Reference',
      admin: {
        description: 'Only publish photos with verified legal permission for publication.',
      },
    },
  ],
  upload: {
    staticDir: process.env.MEDIA_STATIC_DIR || 'media',
    mimeTypes: ['image/*'],
    imageSizes: [
      {
        name: 'card',
        width: 900,
        height: 540,
        position: 'centre',
      },
      {
        name: 'hero',
        width: 1600,
        height: 960,
        position: 'centre',
      },
    ],
  },
}
