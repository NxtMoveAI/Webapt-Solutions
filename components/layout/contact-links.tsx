import { Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { site } from '@/config/site'

export function ContactLinks() {
  const { email, phone, location, whatsapp } = site.contact
  if (!email && !phone && !location && !whatsapp) return null
  return (
    <ul className="contact-links">
      {email && (
        <li>
          <Mail size={17} aria-hidden />
          <a href={'mailto:' + email}>{email}</a>
        </li>
      )}
      {phone && (
        <li>
          <Phone size={17} aria-hidden />
          <a href={'tel:' + phone.replace(/[^+\d]/g, '')}>Call Us at: {phone}</a>
        </li>
      )}
      {location && (
        <li>
          <MapPin size={17} aria-hidden />
          <span>{location}</span>
        </li>
      )}
      {whatsapp && (
        <li>
          <MessageCircle size={17} aria-hidden />
          <a href={whatsapp}>WhatsApp</a>
        </li>
      )}
    </ul>
  )
}

export function SocialLinks() {
  const { instagram, facebook, linkedin } = site.contact
  const profiles = [
    { label: 'Instagram', href: instagram, icon: Instagram },
    { label: 'Facebook', href: facebook, icon: Facebook },
    { label: 'LinkedIn', href: linkedin, icon: Linkedin },
  ].filter((profile): profile is { label: string; href: string; icon: typeof Instagram } => Boolean(profile.href))
  if (!profiles.length) return null
  return (
    <div className="social-links">
      {profiles.map(({ label, href, icon: Icon }) => (
        <a key={label} aria-label={label} href={href}>
          <Icon size={18} aria-hidden />
        </a>
      ))}
    </div>
  )
}
