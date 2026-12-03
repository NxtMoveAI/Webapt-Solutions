function absoluteUrl(value?: string) {
  try {
    const url = new URL(value ?? '')
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.origin : undefined
  } catch {
    return undefined
  }
}

function socialUrl(value: string | undefined, fallback: string) {
  const trimmed = value?.trim()
  return trimmed && absoluteUrl(trimmed) ? trimmed : fallback
}

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP?.trim()
const whatsappMessage = 'Hi WebApt Solutions, I would like to discuss a technology requirement for my business.'

export const site = {
  name: 'WebApt Solutions',
  legalName: 'Navlore AI Technologies LLP',
  title: 'WebApt Solutions | Website Development, AI Automation & Digital Solutions',
  description: 'WebApt Solutions delivers professional website development, AI automation, custom software and digital technology solutions designed to help businesses grow.',
  url: absoluteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || 'info@webaptsolutions.com',
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || '+91 7204219193',
    location: process.env.NEXT_PUBLIC_CONTACT_LOCATION?.trim(),
    instagram: socialUrl(
      process.env.NEXT_PUBLIC_INSTAGRAM_URL,
      'https://www.instagram.com/web_aptsolutions?utm_source=qr&cnvx=anZvNjFicDh6dzli',
    ),
    facebook: socialUrl(
      process.env.NEXT_PUBLIC_FACEBOOK_URL,
      'https://www.facebook.com/webaptsolutions/',
    ),
    linkedin: socialUrl(
      process.env.NEXT_PUBLIC_LINKEDIN_URL,
      'https://www.linkedin.com/company/webapt-solutions/',
    ),
    whatsapp: whatsappNumber && /^[1-9]\d{7,14}$/.test(whatsappNumber)
      ? 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(whatsappMessage)
      : undefined,
  },
}

export const approvedTechnologies: string[] = []
