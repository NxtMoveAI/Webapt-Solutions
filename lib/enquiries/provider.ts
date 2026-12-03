import 'server-only'
import { formatEnquiryEmail, resolveEnquiryAddresses } from './email'
import type { Enquiry } from './schema'

export type EnquiryProvider = { deliver(enquiry: Enquiry): Promise<void> }

const resendApiUrl = 'https://api.resend.com/emails'

function resendSettings() {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) return undefined
  const addresses = resolveEnquiryAddresses(
    process.env.RESEND_FROM_EMAIL,
    process.env.ENQUIRY_TO_EMAIL,
  )
  if (!addresses) return undefined
  return { apiKey, ...addresses }
}

function webhookSettings() {
  const token = process.env.ENQUIRY_WEBHOOK_TOKEN?.trim()
  try {
    const url = new URL(process.env.ENQUIRY_WEBHOOK_URL ?? '')
    if (token && url.protocol === 'https:' && !url.username && !url.password) return { url, token }
  } catch {}
}

export function enquiriesAvailable() {
  return Boolean(
    (resendSettings() || webhookSettings()) &&
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY &&
    process.env.TURNSTILE_SECRET_KEY,
  )
}

export function createResendProvider(settings: NonNullable<ReturnType<typeof resendSettings>>): EnquiryProvider {
  return {
    async deliver(enquiry) {
      const email = formatEnquiryEmail(enquiry)
      const response = await fetch(resendApiUrl, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + settings.apiKey,
          'Content-Type': 'application/json',
        },
        redirect: 'error',
        body: JSON.stringify({
          from: settings.from,
          to: [settings.to],
          reply_to: enquiry.email,
          subject: email.subject,
          text: email.text,
          html: email.html,
        }),
        signal: AbortSignal.timeout(6500),
      })
      if (!response.ok) throw new Error('Email provider did not accept the enquiry.')
      const payload = (await response.json().catch(() => null)) as { id?: unknown } | null
      if (!payload || typeof payload.id !== 'string' || !payload.id) {
        throw new Error('Email provider did not confirm delivery.')
      }
    },
  }
}

function createWebhookProvider(settings: NonNullable<ReturnType<typeof webhookSettings>>): EnquiryProvider {
  return {
    async deliver(enquiry) {
      const response = await fetch(settings.url, {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + settings.token,
          'Content-Type': 'application/json',
        },
        redirect: 'error',
        body: JSON.stringify({ source: 'webapt-website', enquiry }),
        signal: AbortSignal.timeout(6500),
      })
      if (!response.ok) throw new Error('Enquiry webhook did not accept the submission.')
    },
  }
}

export function enquiryProvider(): EnquiryProvider | undefined {
  if (!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || !process.env.TURNSTILE_SECRET_KEY) {
    return undefined
  }
  const resend = resendSettings()
  if (resend) return createResendProvider(resend)
  const webhook = webhookSettings()
  if (webhook) return createWebhookProvider(webhook)
  return undefined
}

export async function verifyChallenge(token: string, hostname: string) {
  if (!token || !process.env.TURNSTILE_SECRET_KEY) return false
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY, response: token }),
    signal: AbortSignal.timeout(4500),
  })
  if (!response.ok) throw new Error('Could not reach spam verification service.')
  const result = await response.json()
  return result.success === true && result.action === 'enquiry' && result.hostname === hostname
}
