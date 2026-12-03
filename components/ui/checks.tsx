import { Check } from 'lucide-react'

export function Checks({ items }: { items: readonly string[] }) {
  return (
    <ul className="checks">
      {items.map((item) => (
        <li key={item}>
          <Check size={16} aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  )
}
