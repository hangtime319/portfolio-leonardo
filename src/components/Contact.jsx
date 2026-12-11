import { site } from '../data/site'
import { Button, Section } from './ui'

export default function Contact() {
  return (
    <Section id="contato" className="flex flex-col items-start gap-5.5">
      <p className="font-mono text-sm text-accent">$ novo-projeto --contato</p>
      <h2 className="max-w-190 text-[clamp(2rem,5vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.03em] text-balance">
        Vamos construir o seu site?
      </h2>
      <p className="max-w-135 text-lg text-pretty text-muted">
        Conte em poucas linhas o que você precisa. Eu respondo com uma proposta e um
        prazo.
      </p>

      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-3">
        <Button
          href={site.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          size="lg"
          className="px-7"
        >
          WhatsApp {site.whatsapp.label}
        </Button>
        <Button
          href={site.email.href}
          target="_blank"
          rel="noopener noreferrer"
          size="lg"
          variant="ghost"
          className="px-7"
        >
          {site.email.label}
        </Button>
      </div>

      <p className="mt-1.5 text-base text-muted">
        Está recrutando para uma vaga?{' '}
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:underline hover:underline-offset-4"
        >
          Fale comigo pelo LinkedIn
        </a>
        .
      </p>
    </Section>
  )
}
