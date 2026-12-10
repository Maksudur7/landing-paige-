'use server'

import { getPayload } from 'payload'
import config from '@/payload.config'

export interface InquiryFormState {
  status: 'idle' | 'success' | 'error'
  message: string
}

export interface NewsletterFormState {
  status: 'idle' | 'success' | 'error'
  message: string
}

const VALID_TYPES = new Set([
  'documentation',
  'right-of-reply',
  'correction',
  'general',
])

const recentSubmissions = new Map<string, number[]>()

function isRateLimited(bucket: string, maxRequests = 10, windowMs = 60_000): boolean {
  const now = Date.now()
  const timestamps = (recentSubmissions.get(bucket) ?? []).filter((ts) => now - ts < windowMs)
  if (timestamps.length >= maxRequests) {
    recentSubmissions.set(bucket, timestamps)
    return true
  }
  timestamps.push(now)
  recentSubmissions.set(bucket, timestamps)
  return false
}

export async function submitInquiryAction(
  _prevState: InquiryFormState,
  formData: FormData,
): Promise<InquiryFormState> {
  // Honeypot trap for automated spam bots
  if (String(formData.get('website') ?? '').trim().length > 0) {
    return {
      status: 'success',
      message: 'Your submission has been logged for editorial and verification review.',
    }
  }

  const inquiryType = String(formData.get('inquiryType') ?? 'general').trim()
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const organization = String(formData.get('organization') ?? '').trim()
  const subject = String(formData.get('subject') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  if (isRateLimited(`inquiry:${email.toLowerCase() || 'anon'}`, 5, 60_000)) {
    return {
      status: 'error',
      message: 'Too many submissions in a short period. Please wait a minute and try again.',
    }
  }

  if (!VALID_TYPES.has(inquiryType)) {
    return { status: 'error', message: 'Please select a valid inquiry category.' }
  }
  if (name.length < 2) {
    return { status: 'error', message: 'Please provide your full name.' }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 'error', message: 'Please provide a valid email address.' }
  }
  if (subject.length < 3) {
    return { status: 'error', message: 'Please provide a concise subject line.' }
  }
  if (message.length < 15) {
    return {
      status: 'error',
      message: 'Please provide at least 15 characters describing your submission or response.',
    }
  }

  try {
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })

    await payload.create({
      collection: 'inquiries',
      overrideAccess: true,
      data: {
        inquiryType: inquiryType as
          | 'documentation'
          | 'right-of-reply'
          | 'correction'
          | 'general',
        name,
        email,
        organization: organization || undefined,
        subject,
        message,
        status: 'new',
      },
    })

    return {
      status: 'success',
      message: 'Your submission has been logged for editorial and verification review.',
    }
  } catch (error) {
    console.error('Failed to record inquiry:', error)
    return {
      status: 'error',
      message: 'Unable to submit right now. Please try again in a moment.',
    }
  }
}

export async function subscribeNewsletterAction(
  _prevState: NewsletterFormState,
  formData: FormData,
): Promise<NewsletterFormState> {
  // Honeypot trap for automated spam bots
  if (String(formData.get('website') ?? '').trim().length > 0) {
    return {
      status: 'success',
      message: 'Subscribed! Welcome to the newsletter.',
    }
  }

  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const consent = formData.get('consent') === 'on' || formData.get('consent') === 'true'

  if (isRateLimited(`newsletter:${email || 'anon'}`, 5, 60_000)) {
    return {
      status: 'error',
      message: 'Please wait a moment before trying again.',
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 'error', message: 'Please enter a valid email address.' }
  }
  if (!consent) {
    return { status: 'error', message: 'Please check the consent box to subscribe.' }
  }

  try {
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })

    const existing = await payload.find({
      collection: 'subscribers',
      overrideAccess: true,
      limit: 1,
      where: {
        email: { equals: email },
      },
    })

    if (existing.totalDocs > 0) {
      return {
        status: 'success',
        message: 'You are already subscribed to dispatches.',
      }
    }

    await payload.create({
      collection: 'subscribers',
      overrideAccess: true,
      data: {
        email,
        consentAccepted: true,
        source: 'landing-newsletter',
        subscribedAt: new Date().toISOString(),
      },
    })

    return {
      status: 'success',
      message: 'Subscribed! Welcome to the newsletter.',
    }
  } catch (error) {
    console.error('Newsletter subscription failed:', error)
    return {
      status: 'error',
      message: 'Could not subscribe right now. Please try again.',
    }
  }
}
