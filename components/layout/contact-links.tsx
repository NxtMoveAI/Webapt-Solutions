import { Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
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
          <a href={'tel:' + phone.replace(/[^+\d]/g, '')}>{phone}</a>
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
  const { instagram, linkedin } = site.contact
  if (!instagram && !linkedin) return null
  return (
    <div className="social-links">
      {instagram && (
        <a aria-label="Instagram" href={instagram}>
          <Instagram size={18} aria-hidden />
        </a>
      )}
      {linkedin && (
        <a aria-label="LinkedIn" href={linkedin}>
          <Linkedin size={18} aria-hidden />
        </a>
      )}
    </div>
  )
}
