import { z } from 'zod'
import type { Enquiry } from './schema'

const defaultFrom = 'WebApt Solutions <enquiries@webaptsolutions.com>'
const defaultTo = 'info@webaptsolutions.com'

function cleanLine(value: string) {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function extractEmailAddress(value: string) {
  const match = value.match(/<([^<>@\s]+@[^<>@\s]+)>/)
  return (match ? match[1] : value).trim().toLowerCase()
}

export function isWebaptSender(value: string) {
  if (/[\r\n]/.test(value)) return false
  const email = extractEmailAddress(value)
  if (!z.email().safeParse(email).success) return false
  const domain = email.slice(email.lastIndexOf('@') + 1)
  return domain === 'webaptsolutions.com' || domain.endsWith('.webaptsolutions.com')
}

export function resolveEnquiryAddresses(fromEnv?: string, toEnv?: string) {
  const from = fromEnv?.trim() || defaultFrom
  const to = toEnv?.trim() || defaultTo
  if (!isWebaptSender(from) || /[\r\n]/.test(to) || !z.email().safeParse(to).success) {
    return undefined
  }
  return { from, to }
}

export function formatEnquiryEmail(enquiry: Enquiry) {
  const fields: Array<[string, string]> = [
    ['Full name', enquiry.name],
    ['Company name', enquiry.company || 'Not provided'],
    ['Email address', enquiry.email],
    ['Phone number', enquiry.phone || 'Not provided'],
    ['Industry', enquiry.industry || 'Not provided'],
    ['Service required', enquiry.service],
    ['Estimated budget', enquiry.budget || 'Not provided'],
    ['Privacy consent', enquiry.consent ? 'Confirmed' : 'Not confirmed'],
  ]

  const subject = `New Project Enquiry: ${cleanLine(enquiry.service)} — ${cleanLine(enquiry.name)}`

  const text = [
    'New project enquiry received from the WebApt Solutions website (Navlore AI Technologies LLP).',
    '',
    ...fields.map(([label, value]) => `${label}: ${value}`),
    '',
    'Project description:',
    enquiry.description,
  ].join('\n')

  const rowsHtml = fields
    .map(
      ([label, value]) =>
        `<tr><th align="left" style="padding:8px 12px;border-bottom:1px solid #e6e4ee;color:#4c5368;font-weight:600;vertical-align:top;white-space:nowrap;">${escapeHtml(label)}</th><td style="padding:8px 12px;border-bottom:1px solid #e6e4ee;color:#171529;">${escapeHtml(value)}</td></tr>`,
    )
    .join('')

  const descriptionHtml = escapeHtml(enquiry.description).replace(/\r?\n/g, '<br />')

  const html = [
    '<div style="font-family:Arial,sans-serif;color:#171529;line-height:1.6;max-width:640px;">',
    '<h2 style="margin:0 0 12px;color:#2f2774;">New Project Enquiry</h2>',
    '<p style="margin:0 0 16px;color:#4c5368;">Submitted via the WebApt Solutions website (Navlore AI Technologies LLP).</p>',
    `<table style="width:100%;border-collapse:collapse;border:1px solid #e6e4ee;margin-bottom:16px;">${rowsHtml}</table>`,
    '<h3 style="margin:0 0 8px;color:#171529;font-size:15px;">Project description</h3>',
    `<div style="padding:12px;border:1px solid #e6e4ee;border-radius:6px;background:#f8f9fc;color:#171529;">${descriptionHtml}</div>`,
    '</div>',
  ].join('')

  return { subject, text, html }
}
