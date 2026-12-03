export function SectionHeading({
  label,
  title,
  description,
  centered = false,
}: {
  label?: string
  title: string
  description?: string
  centered?: boolean
}) {
  return (
    <div className={'section-heading' + (centered ? ' centered' : '')}>
      {label && (
        <p className="eyebrow">
          <span />
          {label}
        </p>
      )}
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}
