function absoluteUrl(value?: string) {
  try {
    const url = new URL(value ?? '')
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.origin : undefined
  } catch {
    return undefined
  }
}

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP?.trim()
const whatsappMessage = 'Hi WebApt Solutions, I would like to discuss a technology requirement for my business.'

export const site = {
  name: 'WebApt Solutions',
  title: 'WebApt Solutions | Website Development, AI Automation & Digital Solutions',
  description: 'WebApt Solutions delivers professional website development, AI automation, custom software and digital technology solutions designed to help businesses grow.',
  url: absoluteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim(),
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim(),
    location: process.env.NEXT_PUBLIC_CONTACT_LOCATION?.trim(),
    instagram: absoluteUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL) ? process.env.NEXT_PUBLIC_INSTAGRAM_URL : undefined,
    linkedin: absoluteUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL) ? process.env.NEXT_PUBLIC_LINKEDIN_URL : undefined,
    whatsapp: whatsappNumber && /^[1-9]\d{7,14}$/.test(whatsappNumber)
      ? 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(whatsappMessage)
      : undefined,
  },
}

export const approvedTechnologies: string[] = []
