'use client'

import React, { useActionState, useEffect, useRef } from 'react'
import { CheckCircle2, AlertCircle, Send } from 'lucide-react'
import { submitInquiryAction, type InquiryFormState } from '@/app/(frontend)/actions'

const initialState: InquiryFormState = {
  status: 'idle',
  message: '',
}

export function InquiryForm() {
  const [state, formAction, isPending] = useActionState(submitInquiryAction, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.status === 'success') {
      formRef.current?.reset()
    }
  }, [state.status])

  return (
    <form ref={formRef} action={formAction} className="inquiry-form" noValidate>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="inquiryType">Submission Type</label>
          <select id="inquiryType" name="inquiryType" defaultValue="documentation" required>
            <option value="documentation">Submit Verified Documentation</option>
            <option value="right-of-reply">Right of Reply / Official Statement</option>
            <option value="correction">Correction or Clarification Request</option>
            <option value="general">General / Press Inquiry</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="name">Full Name</label>
          <input id="name" name="name" type="text" placeholder="Your full name" required />
        </div>

        <div className="form-field">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="name@organization.com"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="organization">Organization / Role (Optional)</label>
          <input
            id="organization"
            name="organization"
            type="text"
            placeholder="Legal counsel, press, or contributor"
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="subject">Subject</label>
        <input
          id="subject"
          name="subject"
          type="text"
          placeholder="Brief topic or exhibit reference"
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="message">Details &amp; Document Provenance</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Describe your submission, record reference, or official statement."
          required
        />
      </div>

      {state.status !== 'idle' && (
        <div
          className={`form-alert ${state.status === 'success' ? 'form-alert--success' : 'form-alert--error'}`}
          role="status"
        >
          {state.status === 'success' ? (
            <CheckCircle2 size={16} aria-hidden="true" />
          ) : (
            <AlertCircle size={16} aria-hidden="true" />
          )}
          <span>{state.message}</span>
        </div>
      )}

      <div>
        <button type="submit" className="editorial-submit-btn" disabled={isPending}>
          <Send size={15} aria-hidden="true" />
          <span>{isPending ? 'Submitting...' : '[ Submit for Editorial Review ]'}</span>
        </button>
      </div>
    </form>
  )
}
