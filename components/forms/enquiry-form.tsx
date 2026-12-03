'use client'

import Link from 'next/link'
import { CircleAlert, LoaderCircle, Send } from 'lucide-react'
import { useState } from 'react'
import { SpamChallenge } from './spam-challenge'
import { useForm, type Resolver } from 'react-hook-form'
import { enquiryServices, budgets } from '@/config/enquiry'
import { industries } from '@/data/industries'
import type { EnquiryInput } from '@/lib/enquiries/schema'

const textFields = [
  {
    name: 'name',
    label: 'Full name',
    autoComplete: 'name',
    placeholder: 'Your name',
    required: true,
  },
  {
    name: 'company',
    label: 'Company name',
    autoComplete: 'organization',
    placeholder: 'Your company',
    required: false,
  },
  {
    name: 'email',
    label: 'Email address',
    autoComplete: 'email',
    placeholder: 'you@company.com',
    required: true,
  },
  {
    name: 'phone',
    label: 'Phone number',
    autoComplete: 'tel',
    placeholder: 'Your phone number',
    required: false,
  },
] as const

const validateEnquiry: Resolver<EnquiryInput> = async (values, context, options) => {
  const [{ zodResolver }, { enquirySchema }] = await Promise.all([
    import('@hookform/resolvers/zod'),
    import('@/lib/enquiries/schema'),
  ])
  return zodResolver(enquirySchema)(values, context, options)
}

export function EnquiryForm({
  available,
  initialService,
}: {
  available: boolean
  initialService?: (typeof enquiryServices)[number]
}) {
  const [result, setResult] = useState<{ kind: 'success' | 'error'; text: string } | null>(null)
  const [token, setToken] = useState('')
  const [resetCount, setResetCount] = useState(0)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: validateEnquiry,
    defaultValues: {
      name: '',
      company: '',
      email: '',
      phone: '',
      industry: '',
      service: initialService,
      budget: '',
      description: '',
      consent: false,
      website: '',
      turnstile: '',
    },
  })

  async function submit(values: EnquiryInput) {
    setResult(null)
    if (!available) return
    if (!token) {
      setResult({ kind: 'error', text: 'Complete the spam verification before submitting.' })
      return
    }
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, turnstile: token }),
      })
      const data = (await response.json().catch(() => null)) as { message?: string } | null
      const fallbackMessage = response.ok
        ? 'Your enquiry has been sent to WebApt Solutions.'
        : 'Enquiry delivery could not be confirmed. Please try again later.'
      setResult({
        kind: response.ok ? 'success' : 'error',
        text: data?.message || fallbackMessage,
      })
      if (response.ok) reset()
    } catch {
      setResult({
        kind: 'error',
        text: 'The enquiry could not be sent. Check your connection and try again.',
      })
    } finally {
      setToken('')
      setResetCount((count) => count + 1)
    }
  }

  const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  const selectFields = [
    {
      name: 'industry',
      label: 'Industry',
      prompt: 'Select an industry',
      values: [...industries.map((industry) => industry.name), 'Other'],
      required: false,
    },
    {
      name: 'service',
      label: 'Service required',
      prompt: 'Select a service',
      values: enquiryServices,
      required: true,
    },
    {
      name: 'budget',
      label: 'Estimated budget',
      prompt: 'Select a range',
      values: budgets,
      required: false,
    },
  ] as const

  return (
    <form
      className="enquiry-form"
      id="enquiry"
      noValidate
      onSubmit={handleSubmit(submit)}
      aria-label="Project enquiry"
      aria-busy={isSubmitting}
    >
      <div className="form-grid">
        {textFields.map(({ name, label, autoComplete, placeholder, required }) => (
          <div className="field" key={name}>
            <label htmlFor={'enquiry-' + name}>
              {label}
              {required && <span aria-hidden> *</span>}
            </label>
            <input
              id={'enquiry-' + name}
              {...register(name)}
              type={name === 'email' ? 'email' : name === 'phone' ? 'tel' : 'text'}
              required={required}
              autoComplete={autoComplete}
              placeholder={placeholder}
              aria-invalid={!!errors[name]}
              aria-describedby={errors[name] ? name + '-error' : undefined}
            />
            {errors[name] && (
              <p className="field-error" id={name + '-error'}>
                {errors[name].message}
              </p>
            )}
          </div>
        ))}
        {selectFields.map(({ name, label, prompt, values, required }) => (
          <div className="field" key={name}>
            <label htmlFor={'enquiry-' + name}>
              {label}
              {required && <span aria-hidden> *</span>}
            </label>
            <select
              id={'enquiry-' + name}
              {...register(name)}
              required={required}
              aria-invalid={!!errors[name]}
              aria-describedby={errors[name] ? name + '-error' : undefined}
            >
              <option value="">{prompt}</option>
              {values.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
            {errors[name] && (
              <p className="field-error" id={name + '-error'}>
                {errors[name].message}
              </p>
            )}
          </div>
        ))}
        <div className="field form-span">
          <label htmlFor="enquiry-description">
            Project description <span aria-hidden>*</span>
          </label>
          <textarea
            id="enquiry-description"
            {...register('description')}
            required
            rows={4}
            maxLength={3000}
            placeholder="Tell us about your goals and what you need to build."
            aria-invalid={!!errors.description}
            aria-describedby={errors.description ? 'description-error' : undefined}
          />
          {errors.description && (
            <p className="field-error" id="description-error">
              {errors.description.message}
            </p>
          )}
        </div>
      </div>
      <div hidden>
        <label htmlFor="enquiry-website">Leave this field blank</label>
        <input id="enquiry-website" {...register('website')} tabIndex={-1} autoComplete="off" />
      </div>
      <div className="consent">
        <input
          id="enquiry-consent"
          type="checkbox"
          {...register('consent')}
          required
          aria-invalid={!!errors.consent}
          aria-describedby={errors.consent ? 'consent-error' : undefined}
        />
        <label htmlFor="enquiry-consent">
          I agree to be contacted about this enquiry and have read the{' '}
          <Link prefetch={false} href="/privacy-policy">
            Privacy Policy
          </Link>
          .
        </label>
      </div>
      {errors.consent && (
        <p className="field-error" id="consent-error">
          {errors.consent.message}
        </p>
      )}
      {available && key && (
        <SpamChallenge siteKey={key} onToken={setToken} resetCount={resetCount} />
      )}
      {!available && (
        <p className="form-notice">
          <CircleAlert size={17} aria-hidden /> Enquiry delivery is currently unavailable.
        </p>
      )}
      {result && (
        <p
          className={'form-notice ' + result.kind}
          role={result.kind === 'error' ? 'alert' : 'status'}
        >
          {result.text}
        </p>
      )}
      <button className="button primary" type="submit" disabled={!available || isSubmitting}>
        {isSubmitting ? (
          <LoaderCircle className="spinner" size={17} aria-hidden />
        ) : (
          <Send size={16} aria-hidden />
        )}
        {isSubmitting ? 'Sending enquiry' : 'Send Enquiry'}
      </button>
    </form>
  )
}
