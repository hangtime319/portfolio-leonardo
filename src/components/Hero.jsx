import { stack } from '../data/site'
import { codeLines } from '../data/content'
import { Button, Container, Icon, Tag } from './ui'

const tokenColor = {
  kw: 'text-lilac',
  name: 'text-accent',
  punct: 'text-code',
  prop: 'text-code-prop',
  str: 'text-mint',
  plain: '',
}

function CodeWindow() {
  return (
    <div
      aria-hidden="true"
      className="min-w-0 overflow-hidden rounded-[14px] border border-line bg-surface"
    >
      <div className="flex h-[42px] items-center gap-2 border-b border-line px-4">
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="ml-3 font-mono text-[13px] text-muted">leonardo.js</span>
      </div>

      <div className="overflow-x-auto px-5 pt-5 pb-6 font-mono text-sm leading-[26px]">
        {codeLines.map((tokens, i) => {
          const isLast = i === codeLines.length - 1
          return (
            <div key={i} className="flex gap-4">
              <span className="w-[18px] shrink-0 text-right text-code-num select-none">
                {i + 1}
              </span>
              <span className="whitespace-pre">
                {tokens.map(([type, text], j) => (
                  <span key={j} className={tokenColor[type]}>
                    {text}
                  </span>
                ))}
                {isLast && (
                  <span className="ml-1 inline-block h-4 w-2 animate-blink bg-accent align-[-3px] motion-reduce:animate-none" />
                )}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="topo">
      <Container className="pt-16 pb-26">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-6">
            <p className="font-mono text-sm text-accent">// Leonardo Amaral · Brasil</p>

            <h1 className="text-[clamp(2.25rem,4.6vw,3.25rem)] leading-[1.1] font-bold tracking-[-0.03em] text-balance">
              Desenvolvedor front-end que cria sites{' '}
              <span className="text-accent">claros e responsivos.</span>
            </h1>

            <p className="max-w-[500px] text-lg text-pretty text-muted">
              Crio landing pages e sites institucionais com React e Tailwind CSS,
              pensando primeiro em quem vai ler. Mais de 10 anos de atendimento me
              ensinaram o que o cliente quer saber.
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <Button href="#contato">
                Pedir orçamento
                <Icon name="arrow" />
              </Button>
              <Button href="#portfolio" variant="ghost">
                Ver projetos
              </Button>
            </div>

            <ul className="mt-1 flex flex-wrap gap-2" aria-label="Tecnologias">
              {stack.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </div>

          <CodeWindow />
        </div>
      </Container>
    </section>
  )
}
