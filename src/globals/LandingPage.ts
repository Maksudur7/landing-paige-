import type { GlobalConfig } from 'payload'

export const LandingPage: GlobalConfig = {
  slug: 'landing-page',
  label: 'Landing Page Layout',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'hero',
      type: 'group',
      label: '1. Hero & Feature Split',
      fields: [
        {
          name: 'headlineLine1',
          type: 'text',
          required: true,
          defaultValue: 'Read Beyond',
        },
        {
          name: 'headlineLine2',
          type: 'text',
          required: true,
          defaultValue: 'the Headlines',
        },
        {
          name: 'heroImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Left Tall Hero Photo',
        },
        {
          name: 'miniFeatureImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Right Top Mini Thumbnail',
        },
        {
          name: 'miniFeatureText',
          type: 'textarea',
          required: true,
          defaultValue:
            'Your daily briefing on Palm Springs architecture, verified records, and modern real estate stories.',
        },
        {
          name: 'miniFeatureLinkLabel',
          type: 'text',
          defaultValue: '[ Read the Latest ]',
        },
        {
          name: 'miniFeatureLinkHref',
          type: 'text',
          defaultValue: '/posts',
        },
        {
          name: 'quoteBlockText',
          type: 'textarea',
          required: true,
          defaultValue: 'Clear facts, clean design, and verified details. End of story.',
        },
      ],
    },
    {
      name: 'featuredRowSection',
      type: 'group',
      label: '2. Highlighted Stories Section (Asymmetric List)',
      fields: [
        {
          name: 'sectionTitle',
          type: 'text',
          required: true,
          defaultValue: 'Fresh Off the Press',
        },
        {
          name: 'maxItems',
          type: 'number',
          defaultValue: 2,
          min: 1,
          max: 6,
        },
      ],
    },
    {
      name: 'newsletterSection',
      type: 'group',
      label: '3. Newsletter Split Section',
      fields: [
        {
          name: 'heading',
          type: 'text',
          required: true,
          defaultValue: 'Join the Dispatch',
        },
        {
          name: 'subheading',
          type: 'textarea',
          required: true,
          defaultValue:
            'Get verified briefs, local market breakdowns, and new editorial dispatches straight to your inbox.',
        },
        {
          name: 'emailLabel',
          type: 'text',
          defaultValue: 'Email *',
        },
        {
          name: 'checkboxLabel',
          type: 'text',
          defaultValue: 'Yes, subscribe me to your newsletter. *',
        },
        {
          name: 'buttonLabel',
          type: 'text',
          defaultValue: '[ Submit ]',
        },
        {
          name: 'sideImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Right Side Editorial Image',
        },
        {
          name: 'sideImageAlt',
          type: 'text',
          defaultValue: 'Editorial studio feature',
          label: 'Right Side Image Alt Text',
        },
      ],
    },
    {
      name: 'aboutSection',
      type: 'group',
      label: '4. Centered Editorial Statement & Panoramic Banner',
      fields: [
        {
          name: 'heading',
          type: 'text',
          required: true,
          defaultValue: 'Journalism Unboxed',
        },
        {
          name: 'body',
          type: 'textarea',
          required: true,
          defaultValue:
            'Independent reporting and public-record documentation focused on Palm Springs real estate transparency, verified exhibits, and reader clarity.',
        },
        {
          name: 'ctaLabel',
          type: 'text',
          defaultValue: '[ View Evidence Registry ]',
        },
        {
          name: 'ctaHref',
          type: 'text',
          defaultValue: '/evidence',
        },
        {
          name: 'panoramicImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Full-Width Panoramic Banner Image',
        },
        {
          name: 'panoramicImageAlt',
          type: 'text',
          defaultValue: 'Palm Springs architectural panorama',
          label: 'Panoramic Banner Alt Text',
        },
      ],
    },
    {
      name: 'editorialGridSection',
      type: 'group',
      label: '5. Four-Column Portrait Post Grid',
      fields: [
        {
          name: 'sectionTitle',
          type: 'text',
          required: true,
          defaultValue: 'Still Trending',
        },
        {
          name: 'maxItems',
          type: 'number',
          defaultValue: 4,
          min: 1,
          max: 8,
        },
        {
          name: 'emptyText',
          type: 'text',
          defaultValue: 'New editorial dispatches and market reports will appear here soon.',
          label: 'Empty Grid Message',
        },
        {
          name: 'browseAllLabel',
          type: 'text',
          defaultValue: '[ Browse All Dispatches ]',
          label: 'Browse All Link Label',
        },
        {
          name: 'browseAllHref',
          type: 'text',
          defaultValue: '/posts',
          label: 'Browse All Link URL',
        },
      ],
    },
    {
      name: 'marketExpertiseSection',
      type: 'group',
      label: '6. Will Cook Group — Equity Union Real Estate & Coachella Valley Coverage',
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          defaultValue: true,
          label: 'Show Market Coverage Section on Homepage',
        },
        {
          name: 'eyebrow',
          type: 'text',
          defaultValue: 'Will Cook Group · Equity Union Real Estate · CA DRE #01879277',
        },
        {
          name: 'heading',
          type: 'text',
          defaultValue: 'Greater Palm Springs Real Estate & Architectural Coverage',
        },
        {
          name: 'intro',
          type: 'textarea',
          defaultValue:
            'Led by Associate Broker Will Cook with over 24 years of luxury brokerage experience across Palm Springs, Boston, and Miami Beach, the Will Cook Group at Equity Union Real Estate (460 S. Palm Canyon Drive, Palm Springs, CA 92262) represents discerning buyers and sellers across the Coachella Valley.',
        },
        {
          name: 'highlights',
          type: 'array',
          label: 'Credentials & Brokerage Highlights',
          fields: [
            {
              name: 'label',
              type: 'text',
              required: true,
            },
            {
              name: 'value',
              type: 'text',
              required: true,
            },
            {
              name: 'detail',
              type: 'text',
            },
          ],
        },
        {
          name: 'areasEyebrow',
          type: 'text',
          defaultValue: 'Service Areas & Neighborhoods',
          label: 'Left Panel Eyebrow',
        },
        {
          name: 'areasHeading',
          type: 'text',
          defaultValue: 'Coachella Valley & Palm Springs Communities',
          label: 'Left Panel Heading',
        },
        {
          name: 'citiesAndNeighborhoods',
          type: 'array',
          label: 'Coachella Valley Cities & Neighborhoods',
          fields: [
            {
              name: 'city',
              type: 'text',
              required: true,
            },
            {
              name: 'neighborhoods',
              type: 'textarea',
              required: true,
            },
          ],
        },
        {
          name: 'areasPrimaryCtaLabel',
          type: 'text',
          defaultValue: '[ Explore Market Guides ]',
        },
        {
          name: 'areasPrimaryCtaHref',
          type: 'text',
          defaultValue: '/posts',
        },
        {
          name: 'areasSecondaryCtaLabel',
          type: 'text',
          defaultValue: '[ Verify Public Records & DRE #01879277 ]',
        },
        {
          name: 'areasSecondaryCtaHref',
          type: 'text',
          defaultValue: '/evidence',
        },
        {
          name: 'specialtiesEyebrow',
          type: 'text',
          defaultValue: 'Brokerage & Property Focus',
          label: 'Right Panel Eyebrow',
        },
        {
          name: 'specialtiesHeading',
          type: 'text',
          defaultValue: 'Architectural, Luxury & Due Diligence Specialties',
          label: 'Right Panel Heading',
        },
        {
          name: 'specialties',
          type: 'array',
          label: 'Architectural & Property Specialties',
          fields: [
            {
              name: 'title',
              type: 'text',
              required: true,
            },
            {
              name: 'description',
              type: 'textarea',
              required: true,
            },
          ],
        },
        {
          name: 'specialtiesCtaLabel',
          type: 'text',
          defaultValue: '[ Contact & Inquiries ]',
        },
        {
          name: 'specialtiesCtaHref',
          type: 'text',
          defaultValue: '/contact',
        },
      ],
    },
    {
      name: 'faqSection',
      type: 'group',
      label: '7. Frequently Asked Questions (SEO & FAQPage Schema)',
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          defaultValue: true,
          label: 'Show FAQ Section on Homepage',
        },
        {
          name: 'eyebrow',
          type: 'text',
          defaultValue: 'Frequently Asked Questions',
        },
        {
          name: 'heading',
          type: 'text',
          defaultValue: 'Will Cook Group & Equity Union Real Estate FAQ',
        },
        {
          name: 'intro',
          type: 'textarea',
          defaultValue:
            'Direct answers to common searches regarding Will Cook Group, Equity Union Real Estate in Palm Springs, California DRE license #01879277, neighborhoods served, and property due diligence.',
        },
        {
          name: 'items',
          type: 'array',
          label: 'FAQ Items',
          fields: [
            {
              name: 'question',
              type: 'text',
              required: true,
            },
            {
              name: 'answer',
              type: 'textarea',
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: 'seo',
      type: 'group',
      label: '8. Homepage SEO Settings',
      fields: [
        {
          name: 'metaTitle',
          type: 'text',
          defaultValue:
            'Will Cook Group — Equity Union Real Estate | Palm Springs Luxury & Mid-Century Modern | WillCookPalmSprings.com',
          label: 'Homepage Meta Title',
        },
        {
          name: 'metaDescription',
          type: 'textarea',
          defaultValue:
            'Official Palm Springs hub for Will Cook Group at Equity Union Real Estate (CA DRE #01879277, 460 S. Palm Canyon Dr). Luxury estates, mid-century modern homes, Rancho Mirage, Palm Desert, Indian Wells & La Quinta market reports and verified records.',
          label: 'Homepage Meta Description',
        },
        {
          name: 'focusKeyword',
          type: 'text',
          defaultValue: 'Will Cook Group Equity Union Real Estate',
          label: 'Primary Focus Keyword',
        },
        {
          name: 'keywords',
          type: 'textarea',
          defaultValue:
            'Will Cook Group, Will Cook Group Equity Union Real Estate, Will Cook Palm Springs, Equity Union Real Estate Palm Springs, Will Cook Realtor, Will Cook Associate Broker, CA DRE 01879277, Palm Springs luxury real estate, Palm Springs mid-century modern homes, Coachella Valley real estate, Rancho Mirage homes for sale, Palm Desert homes, Indian Wells country club estates, La Quinta Cove real estate, Old Las Palmas, Vista Las Palmas, Twin Palms, The Movie Colony, Indian Canyons, William Krisel, Donald Wexler, Albert Frey, Alexander homes',
          label: 'Homepage SEO Keywords',
        },
        {
          name: 'ogImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Homepage OpenGraph Image',
        },
      ],
    },
  ],
}
