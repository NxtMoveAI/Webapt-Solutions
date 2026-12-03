import {
  Aperture,
  AppWindow,
  BarChart3,
  CodeXml,
  Globe2,
  ShieldCheck,
  Sparkles,
  Waypoints,
} from 'lucide-react'
import { services, type Service } from '@/data/services'
import { TextLink } from '@/components/ui/text-link'

const serviceIcons = {
  web: Globe2,
  spark: Sparkles,
  code: CodeXml,
  design: Aperture,
  app: AppWindow,
  growth: BarChart3,
  integration: Waypoints,
  shield: ShieldCheck,
}

export function ServiceCards() {
  return (
    <div className="grid four service-grid">
      {services.map((service) => (
        <ServiceCard key={service.slug} service={service} />
      ))}
    </div>
  )
}

function ServiceCard({ service }: { service: Service }) {
  const Icon = serviceIcons[service.icon]
  return (
    <article className="service-card">
      <span className="icon-tile">
        <Icon size={23} strokeWidth={1.8} aria-hidden />
      </span>
      <h3>{service.name}</h3>
      <p>{service.description}</p>
      <TextLink href={'/services/' + service.slug} label={'Explore Service, ' + service.name}>
        Explore Service
      </TextLink>
    </article>
  )
}
