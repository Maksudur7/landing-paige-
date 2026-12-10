import React from 'react'
import type { Metadata } from 'next'
import { Building2, ExternalLink, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { InquiryForm } from '@/components/InquiryForm'
import { JsonLd } from '@/components/JsonLd'
import { getSiteContext } from '@/lib/cms'
import { buildContactJsonLd, buildContactMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const { siteSettings } = await getSiteContext()
  return buildContactMetadata(siteSettings)
}

export default async function ContactPage() {
  const { siteSettings } = await getSiteContext()
  const contact = siteSettings.contactInfo
  const seoInfo = siteSettings.seo
  const contactJsonLd = buildContactJsonLd(siteSettings)

  const isUsableContact = (value?: string | null): value is string => {
    if (!value) return false
    const trimmed = value.trim()
    return trimmed.length > 0 && !/pending/i.test(trimmed)
  }

  const publicEmail = isUsableContact(contact?.publicEmail) ? contact.publicEmail.trim() : null
  const publicPhone = isUsableContact(contact?.publicPhone) ? contact.publicPhone.trim() : null

  const externalChannels = [
    contact?.mapUrl ? { label: '[ Business Location Map ]', href: contact.mapUrl } : null,
    contact?.facebookUrl ? { label: '[ Public Facebook ]', href: contact.facebookUrl } : null,
    contact?.instagramUrl ? { label: '[ Public Instagram ]', href: contact.instagramUrl } : null,
  ].filter((item): item is { label: string; href: string } => Boolean(item))

  const brokerageOfficeAddress = [
    seoInfo?.officeStreetAddress || '460 S. Palm Canyon Drive',
    seoInfo?.officeLocality || 'Palm Springs',
    `${seoInfo?.officeRegion || 'CA'} ${seoInfo?.officePostalCode || '92262'}`,
  ]
    .filter(Boolean)
    .join(', ')

  return (
    <section className="page-band">
      <JsonLd data={contactJsonLd} />
      <div className="editorial-container">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Contact' },
          ]}
        />

        <div className="page-intro">
          <span className="eyebrow-mono">
            {contact?.eyebrow || 'Public Contact & Verification'}
          </span>
          <h1>{contact?.sectionHeading || 'Contact, Submissions & Right of Reply'}</h1>
          <p>{contact?.sectionDescription}</p>
        </div>

        <div className="split-2col">
          <div className="editorial-panel">
            <h2 style={{ fontSize: '1.45rem', marginBottom: '8px' }}>
              {contact?.directoryHeading || 'Authorized Contact Directory'}
            </h2>

            <ul className="contact-meta-list">
              <li className="contact-meta-item">
                <Building2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <div>
                  <span className="contact-meta-label">Authorized Contact</span>
                  <span>
                    {contact?.authorizedContactName || 'Will Cook Group · Editorial & Advisory Desk'}
                  </span>
                </div>
              </li>
              {publicEmail && (
                <li className="contact-meta-item">
                  <Mail size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                  <div>
                    <span className="contact-meta-label">Public Business Email</span>
                    <a href={`mailto:${publicEmail}`} className="contact-meta-link">
                      {publicEmail}
                    </a>
                  </div>
                </li>
              )}
              {publicPhone && (
                <li className="contact-meta-item">
                  <Phone size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                  <div>
                    <span className="contact-meta-label">Public Business Phone</span>
                    <a
                      href={`tel:${publicPhone.replace(/[^+\d]/g, '')}`}
                      className="contact-meta-link"
                    >
                      {publicPhone}
                    </a>
                  </div>
                </li>
              )}
              <li className="contact-meta-item">
                <MapPin size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <div>
                  <span className="contact-meta-label">Location</span>
                  <span>{contact?.businessAddress || 'Palm Springs, California'}</span>
                </div>
              </li>
              <li className="contact-meta-item">
                <ShieldCheck size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <div>
                  <span className="contact-meta-label">Brokerage &amp; License Reference</span>
                  <span>
                    {seoInfo?.organizationName || 'Will Cook Group — Equity Union Real Estate'} ·{' '}
                    {seoInfo?.dreLicense || 'CA DRE #01879277'} · {brokerageOfficeAddress}
                  </span>
                </div>
              </li>
            </ul>

            {externalChannels.length > 0 && (
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '14px',
                  marginTop: '18px',
                  paddingTop: '14px',
                  borderTop: '1px solid var(--border)',
                }}
              >
                {externalChannels.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bracket-link"
                  >
                    <span>{channel.label}</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}

            {contact?.contactSourceNote && (
              <p style={{ marginTop: '14px', fontSize: '12.5px', color: '#5b4d5a' }}>
                <ShieldCheck
                  size={14}
                  style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
                  aria-hidden="true"
                />
                {contact.contactSourceNote}
              </p>
            )}
          </div>

          <div className="editorial-panel">
            <h2 style={{ fontSize: '1.45rem', marginBottom: '14px' }}>
              {contact?.formHeading || 'Send Verified Records or an Official Response'}
            </h2>
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  )
}
