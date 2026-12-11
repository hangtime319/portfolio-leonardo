import { principles } from '../data/content'
import { site } from '../data/site'
import { Icon, ImageSlot, Section } from './ui'

const linkClass =
  'inline-flex min-h-11 items-center font-mono text-sm text-accent hover:underline hover:underline-offset-4'

export default function About() {
  return (
    <Section id="sobre" className="grid items-center gap-14 md:grid-cols-2">
      <div className="flex justify-center">
        <ImageSlot
          src={site.photo}
          alt="Foto de Leonardo Amaral"
          label="Sua foto"
          className="aspect-4/5 w-full max-w-100 rounded-2xl border border-line text-[15px]"
        />
      </div>

      <div className="flex flex-col gap-4.5">
        <p className="font-mono text-sm text-accent">// sobre</p>
        <h2 className="text-[clamp(1.75rem,3.6vw,2.5rem)] leading-[1.15] font-bold tracking-tight text-balance">
          Quem vai fazer o seu site.
        </h2>
        <p className="text-pretty text-muted">
          Sou o Leonardo, desenvolvedor front-end no Brasil. Antes de programar,
          passei mais de 10 anos no atendimento e nas vendas, falando com cliente
          todos os dias. Isso me ensinou a organizar uma página pelo que o visitante
          quer saber, e não pelo que é mais bonito de mostrar.
        </p>
        <p className="text-pretty text-muted">
          Sou formado em Sistemas de Informação e hoje trabalho com React e Tailwind
          CSS.
        </p>

        <ul className="mt-1 flex flex-col gap-2.5 text-base">
          {principles.map((item) => (
            <li key={item.title} className="flex items-start gap-3">
              <Icon name="check" size={18} strokeWidth={2.4} className="mt-1 shrink-0 text-accent" />
              <span>
                <strong className="font-semibold">{item.title}</strong>{' '}
                <span className="text-muted">{item.text}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-1 flex flex-wrap gap-x-6 gap-y-1">
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            linkedin
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            github
          </a>
        </div>
      </div>
    </Section>
  )
}
