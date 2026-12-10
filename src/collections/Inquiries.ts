import type { CollectionConfig } from 'payload'

export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  admin: {
    useAsTitle: 'subject',
    defaultColumns: ['inquiryType', 'name', 'subject', 'status', 'createdAt'],
    description:
      'Public inquiries, submitted documentation leads, correction requests, and right-of-reply statements.',
  },
  access: {
    read: ({ req: { user } }) => Boolean(user),
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'inquiryType',
      type: 'select',
      required: true,
      defaultValue: 'general',
      options: [
        { label: 'Submit Verified Documentation', value: 'documentation' },
        { label: 'Right of Reply / Official Statement', value: 'right-of-reply' },
        { label: 'Correction or Clarification Request', value: 'correction' },
        { label: 'General / Press Inquiry', value: 'general' },
      ],
    },
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'organization',
      type: 'text',
    },
    {
      name: 'subject',
      type: 'text',
      required: true,
    },
    {
      name: 'message',
      type: 'textarea',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Under Editorial Review', value: 'under-review' },
        { label: 'Responded', value: 'responded' },
        { label: 'Archived', value: 'archived' },
      ],
    },
  ],
}
