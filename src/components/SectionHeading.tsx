interface SectionHeadingProps {
  label: string
  title: string
  subtitle?: string
}

export default function SectionHeading({ label, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <span className="text-accent text-sm font-semibold tracking-wider uppercase">
        {label}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-3">{title}</h2>
      {subtitle && <p className="text-text-muted">{subtitle}</p>}
    </div>
  )
}
