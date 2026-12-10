'use client'

import React, { useActionState, useEffect, useRef } from 'react'
import { subscribeNewsletterAction, type NewsletterFormState } from '@/app/(frontend)/actions'

const initialState: NewsletterFormState = {
  status: 'idle',
  message: '',
}

export function NewsletterBox({
  heading,
  subheading,
  emailLabel,
  checkboxLabel,
  buttonLabel,
}: {
  heading: string
  subheading: string
  emailLabel: string
  checkboxLabel: string
  buttonLabel: string
}) {
  const [state, formAction, isPending] = useActionState(
    subscribeNewsletterAction,
    initialState,
  )
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.status === 'success') {
      formRef.current?.reset()
    }
  }, [state.status])

  return (
    <div className="glow-box newsletter-box">
      <div className="newsletter-inner">
        <h2>{heading}</h2>
        <p className="newsletter-sub">{subheading}</p>

        <form ref={formRef} action={formAction} className="newsletter-form" noValidate>
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="sr-only"
          />
          <label className="newsletter-field">
            <span>{emailLabel}</span>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              aria-label="Email address"
            />
          </label>

          <label className="newsletter-checkbox">
            <input type="checkbox" name="consent" required />
            <span>{checkboxLabel}</span>
          </label>

          <button type="submit" className="lime-submit-btn" disabled={isPending}>
            {isPending ? '[ Submitting... ]' : buttonLabel}
          </button>

          {state.status !== 'idle' && (
            <div
              className={`newsletter-status ${
                state.status === 'success'
                  ? 'newsletter-status--ok'
                  : 'newsletter-status--err'
              }`}
              role="status"
            >
              {state.message}
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
