import 'server-only'
import type { Enquiry } from './schema'

export type EnquiryProvider = { deliver(enquiry: Enquiry): Promise<void> }

function webhookSettings() {
  const token = process.env.ENQUIRY_WEBHOOK_TOKEN
  try {
    const url = new URL(process.env.ENQUIRY_WEBHOOK_URL ?? '')
    if (token && url.protocol === 'https:' && !url.username && !url.password) return { url, token }
  } catch {}
}

export function enquiriesAvailable() {
  return Boolean(
    webhookSettings() &&
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY &&
    process.env.TURNSTILE_SECRET_KEY,
  )
}

export function enquiryProvider(): EnquiryProvider | undefined {
  const settings = webhookSettings()
  if (!settings || !enquiriesAvailable()) return undefined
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
