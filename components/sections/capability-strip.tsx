import { Blocks, Braces, Globe2, Layers3, Sparkles } from 'lucide-react'

const capabilityItems = [
  { label: 'Web Development', Icon: Globe2 },
  { label: 'AI & Automation', Icon: Sparkles },
  { label: 'Custom Software', Icon: Braces },
  { label: 'Digital Transformation', Icon: Layers3 },
  { label: 'Business Integrations', Icon: Blocks },
]

export function CapabilityStrip() {
  return (
    <div className="capability-strip">
      <div className="container">
        <ul aria-label="Business capabilities">
          {capabilityItems.map(({ label, Icon }) => (
            <li key={label}>
              <Icon size={19} strokeWidth={1.8} aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
