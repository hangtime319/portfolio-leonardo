import { services } from '../data/content'
import { Button, CheckList, Section, SectionHeader } from './ui'

function ServiceCard({ service }) {
  return (
    <article className="flex flex-col gap-[18px] rounded-2xl border border-line bg-surface p-8">
      <span className="self-start font-mono text-[13px] text-accent">{service.tag}</span>
      <h3 className="text-[28px] leading-[1.15] font-semibold tracking-[-0.02em]">
        {service.title}
      </h3>
      <p className="text-pretty text-muted">{service.description}</p>

      <CheckList items={service.features} />

      <div className="mt-auto flex flex-wrap justify-between gap-x-4 gap-y-1.5 border-t border-line pt-[18px] text-base">
        <span className="font-semibold">{service.price}</span>
        <span className="text-muted">{service.deadline}</span>
      </div>
    </article>
  )
}

export default function Services() {
  return (
    <Section id="servicos">
      <SectionHeader
        label="// serviços"
        title="Dois formatos, o mesmo cuidado com quem vai ler."
        text="Nos dois casos você recebe o site publicado, funcionando no celular e no computador."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-2xl border border-dashed border-line-strong px-8 py-6">
        <p className="min-w-0 flex-1 basis-[320px] text-pretty">
          <span className="font-mono text-accent">// </span>
          Esta página é o exemplo. Estrutura, textos e comportamento no celular são o
          tipo de entrega que você recebe.
        </p>
        <Button href="#contato" variant="ghost">
          Quero uma página assim
        </Button>
      </div>
    </Section>
  )
}
