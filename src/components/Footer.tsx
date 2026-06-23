import { personalInfo } from '../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-muted">
            © {year} {personalInfo.name}
          </p>
          <p className="text-sm text-text-muted font-mono">
            MERN Stack Developer · Dubai, UAE
          </p>
        </div>
      </div>
    </footer>
  )
}
