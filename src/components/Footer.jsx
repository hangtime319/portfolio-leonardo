import { site } from '../data/site'
import { Container } from './ui'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-line-soft">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-6 text-sm text-muted">
        <span>
          © {year} {site.name} · Desenvolvedor front-end · Brasil
        </span>
        <span className="flex flex-wrap gap-x-5">
          <a href={site.github} className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-4">
            GitHub
          </a>
          <a href={site.linkedin} className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-4">
            LinkedIn
          </a>
        </span>
      </Container>
    </footer>
  )
}
