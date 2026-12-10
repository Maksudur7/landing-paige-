import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings, Theme & Contact',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'brandLine1',
      type: 'text',
      required: true,
      defaultValue: 'Will Cook',
    },
    {
      name: 'brandLine2',
      type: 'text',
      required: true,
      defaultValue: 'Palm Springs',
    },
    {
      name: 'brandLogo',
      type: 'upload',
      relationTo: 'media',
      label: 'Header Brand Logo (Optional Override)',
      admin: {
        description:
          'Defaults to the Will Cook Group logo if left empty. Upload a custom logo here to override.',
      },
    },
    {
      name: 'footerLogo',
      type: 'upload',
      relationTo: 'media',
      label: 'Footer Brand Logo (Optional Override)',
      admin: {
        description:
          'Defaults to the transparent Will Cook Group logo on the dark footer if left empty.',
      },
    },
    {
      name: 'siteName',
      type: 'text',
      required: true,
      defaultValue: 'WillCookPalmSprings.com — Verified Public Records & Editorial Reports',
    },
    {
      name: 'tagline',
      type: 'text',
      required: true,
      defaultValue:
        'Verified Palm Springs real estate records, documented reports, and public due diligence.',
    },
    {
      name: 'theme',
      type: 'group',
      label: 'Dynamic Brand Colors',
      fields: [
        {
          name: 'accentColor',
          type: 'text',
          defaultValue: '#A800A4',
          label: 'Primary Editorial Color (Headings & Links)',
        },
        {
          name: 'glowCoreColor',
          type: 'text',
          defaultValue: '#9B0092',
          label: 'Gradient Box Center Color',
        },
        {
          name: 'glowEdgeColor',
          type: 'text',
          defaultValue: '#FF2AF2',
          label: 'Gradient Box Outer Neon Color',
        },
        {
          name: 'submitButtonColor',
          type: 'text',
          defaultValue: '#7BFF1A',
          label: 'Newsletter Submit Button Color',
        },
        {
          name: 'footerColor',
          type: 'text',
          defaultValue: '#0C0C0C',
          label: 'Footer Background Color',
        },
      ],
    },
    {
      name: 'preferredDomain',
      type: 'text',
      defaultValue: 'WillCookPalmSprings.com',
    },
    {
      name: 'seo',
      type: 'group',
      label: 'SEO, Brokerage Identity & Structured Schema',
      fields: [
        {
          name: 'defaultMetaTitle',
          type: 'text',
          defaultValue:
            'Will Cook Group — Equity Union Real Estate | Palm Springs Luxury & Mid-Century Modern | WillCookPalmSprings.com',
          label: 'Default Meta Title',
        },
        {
          name: 'titleTemplate',
          type: 'text',
          defaultValue: '%s | Will Cook Group — Equity Union Real Estate',
          label: 'Inner Page Title Template',
          admin: {
            description: 'Use %s where the page title should appear.',
          },
        },
        {
          name: 'defaultMetaDescription',
          type: 'textarea',
          defaultValue:
            'Will Cook Group at Equity Union Real Estate in Palm Springs, CA (DRE #01879277). Verified Palm Springs real estate records, mid-century modern homes, luxury estates, Rancho Mirage, Palm Desert, Indian Wells & La Quinta market briefings.',
          label: 'Default Meta Description',
        },
        {
          name: 'keywords',
          type: 'textarea',
          defaultValue:
            'Will Cook Group, Will Cook Group Equity Union Real Estate, Will Cook Palm Springs, Will Cook Real Estate, Will Cook Associate Broker, Equity Union Real Estate Palm Springs, California DRE 01879277, Palm Springs real estate, Greater Palm Springs homes for sale, Palm Springs mid-century modern homes, Coachella Valley luxury real estate, Rancho Mirage real estate, Palm Desert real estate, Indian Wells real estate, La Quinta real estate, Cathedral City real estate, Old Las Palmas, Vista Las Palmas, The Movie Colony, Twin Palms, Indian Canyons, Racquet Club Estates, Andreas Hills, 460 S Palm Canyon Drive Palm Springs, REAL Trends Top 1.5%, Palm Springs Life Top Realtor, WillCookPalmSprings.com',
          label: 'Primary & Long-Tail SEO Keywords',
        },
        {
          name: 'canonicalBaseUrl',
          type: 'text',
          defaultValue: 'https://www.willcookpalmsprings.com',
          label: 'Canonical Site URL (https://...)',
        },
        {
          name: 'ogImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Default OpenGraph Social Share Image',
        },
        {
          name: 'googleSiteVerification',
          type: 'text',
          label: 'Google Search Console Verification Code',
          admin: {
            description: 'Optional meta verification token from Google Search Console.',
          },
        },
        {
          name: 'bingSiteVerification',
          type: 'text',
          label: 'Bing Webmaster Verification Code',
        },
        {
          name: 'organizationName',
          type: 'text',
          defaultValue: 'Will Cook Group — Equity Union Real Estate',
          label: 'Schema Organization / Team Name',
        },
        {
          name: 'brokerageName',
          type: 'text',
          defaultValue: 'Equity Union Real Estate',
          label: 'Brokerage Name',
        },
        {
          name: 'principalName',
          type: 'text',
          defaultValue: 'Will Cook',
          label: 'Lead Broker / Principal Name',
        },
        {
          name: 'principalTitle',
          type: 'text',
          defaultValue: 'Associate Broker & Team Leader',
          label: 'Lead Broker Title',
        },
        {
          name: 'dreLicense',
          type: 'text',
          defaultValue: 'CA DRE #01879277',
          label: 'California DRE License Number',
        },
        {
          name: 'officeStreetAddress',
          type: 'text',
          defaultValue: '460 S. Palm Canyon Drive',
          label: 'Brokerage Office Street Address',
        },
        {
          name: 'officeLocality',
          type: 'text',
          defaultValue: 'Palm Springs',
          label: 'Office City',
        },
        {
          name: 'officeRegion',
          type: 'text',
          defaultValue: 'CA',
          label: 'Office State',
        },
        {
          name: 'officePostalCode',
          type: 'text',
          defaultValue: '92262',
          label: 'Office ZIP Code',
        },
        {
          name: 'serviceAreas',
          type: 'textarea',
          defaultValue:
            'Palm Springs, Rancho Mirage, Palm Desert, Indian Wells, La Quinta, Cathedral City, Desert Hot Springs, Indio, Coachella Valley, Riverside County',
          label: 'Service Areas (Cities & Regions)',
        },
        {
          name: 'specialties',
          type: 'textarea',
          defaultValue:
            'Luxury Estates, Mid-Century Modern Homes, Desert Modernism, Gated Communities, Golf Course Properties, Condominiums, Vacation & Second Homes, Investment Properties, Public Property & DRE Record Verification',
          label: 'Real Estate & Editorial Specialties',
        },
        {
          name: 'sameAsLinks',
          type: 'array',
          label: 'Official External Profile URLs (Schema sameAs)',
          fields: [
            {
              name: 'label',
              type: 'text',
              required: true,
            },
            {
              name: 'url',
              type: 'text',
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: 'navigationLinks',
      type: 'array',
      label: 'Navigation Menu Links',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'href',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'socialLinks',
      type: 'array',
      label: 'Footer Middle Column Links',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'href',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'legalLinks',
      type: 'array',
      label: 'Footer Legal Column Links',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'href',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'postsPage',
      type: 'group',
      label: 'Dispatches / Articles Page Content',
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          defaultValue: 'Editorial Archive & Reports',
        },
        {
          name: 'heading',
          type: 'text',
          defaultValue: 'All Dispatches & Reports',
        },
        {
          name: 'intro',
          type: 'textarea',
          defaultValue:
            'Browse every published report, public-record briefing, and verified guide. Click any story to inspect its full narrative, linked exhibits, and structured fact table.',
        },
        {
          name: 'emptyText',
          type: 'text',
          defaultValue:
            'No published dispatches matched your filter. Try clearing the search or selecting another topic.',
        },
      ],
    },
    {
      name: 'evidencePage',
      type: 'group',
      label: 'Evidence Registry Page Content',
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          defaultValue: 'Primary Source Ledger',
        },
        {
          name: 'heading',
          type: 'text',
          defaultValue: 'Verified Evidence & Document Registry',
        },
        {
          name: 'intro',
          type: 'textarea',
          defaultValue:
            'Every exhibit listed publicly below has passed source-provenance verification. Items marked Pending Verification remain hidden until verified and properly redacted.',
        },
        {
          name: 'emptyText',
          type: 'text',
          defaultValue:
            'Verified public exhibits will be published here as they clear editorial review.',
        },
        {
          name: 'submissionHeading',
          type: 'text',
          defaultValue: 'Have Verified Public Records or a Clarification?',
        },
        {
          name: 'submissionDescription',
          type: 'textarea',
          defaultValue:
            'Submit document references, official filings, or right-of-reply statements for editorial review.',
        },
        {
          name: 'submissionCtaLabel',
          type: 'text',
          defaultValue: '[ Go to Submission Form ]',
        },
      ],
    },
    {
      name: 'contactInfo',
      type: 'group',
      label: 'Authorized Public Contact Details',
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          defaultValue: 'Public Contact & Verification',
        },
        {
          name: 'sectionHeading',
          type: 'text',
          defaultValue: 'Contact, Submissions & Right of Reply',
        },
        {
          name: 'sectionDescription',
          type: 'textarea',
          defaultValue:
            'Send story leads, verified public records, press inquiries, or official right-of-reply responses.',
        },
        {
          name: 'directoryHeading',
          type: 'text',
          defaultValue: 'Authorized Contact Directory',
        },
        {
          name: 'formHeading',
          type: 'text',
          defaultValue: 'Send Verified Records or an Official Response',
        },
        {
          name: 'authorizedContactName',
          type: 'text',
          defaultValue: 'Editorial & Standards Desk',
        },
        {
          name: 'publicEmail',
          type: 'text',
          defaultValue: 'Pending verified business email',
        },
        {
          name: 'publicPhone',
          type: 'text',
          defaultValue: 'Pending authorized business line',
        },
        {
          name: 'businessAddress',
          type: 'text',
          defaultValue: 'Palm Springs, California',
        },
        {
          name: 'mapUrl',
          type: 'text',
          label: 'Authorized Business Map URL',
          admin: {
            description:
              'Only add a publicly available and authorized business office map URL (never private residential addresses).',
          },
        },
        {
          name: 'facebookUrl',
          type: 'text',
          label: 'Authorized Public Facebook URL',
        },
        {
          name: 'instagramUrl',
          type: 'text',
          defaultValue: 'https://www.instagram.com/equityunionofficial',
          label: 'Authorized Public Instagram URL',
        },
        {
          name: 'contactSourceNote',
          type: 'textarea',
          defaultValue:
            'Only verified, publicly available, and authorized business contact details are published.',
        },
      ],
    },
    {
      name: 'copyrightText',
      type: 'text',
      defaultValue: '© 2026 WillCookPalmSprings.com',
    },
    {
      name: 'poweredByText',
      type: 'text',
      defaultValue: 'Will Cook Group · Equity Union Real Estate',
    },
  ],
}
