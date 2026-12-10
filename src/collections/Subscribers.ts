import type { CollectionConfig } from 'payload'

export const Subscribers: CollectionConfig = {
  slug: 'subscribers',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'consentAccepted', 'subscribedAt'],
    description: 'Newsletter subscribers captured from the landing page subscription form.',
  },
  access: {
    read: ({ req: { user } }) => Boolean(user),
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'email',
      type: 'email',
      required: true,
      unique: true,
    },
    {
      name: 'consentAccepted',
      type: 'checkbox',
      required: true,
      defaultValue: true,
      label: 'Newsletter Opt-In Consent Accepted',
    },
    {
      name: 'source',
      type: 'text',
      defaultValue: 'landing-newsletter',
    },
    {
      name: 'subscribedAt',
      type: 'date',
    },
  ],
}
