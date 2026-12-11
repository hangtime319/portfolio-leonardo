import { steps } from '../data/content'
import { Section, SectionHeader } from './ui'

export default function Process() {
  return (
    <Section id="processo">
      <SectionHeader
        label="// como funciona"
        title="Quatro passos, sem surpresa no caminho."
      />

      <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title} className="flex flex-col gap-2 border-t border-line-strong pt-5">
            <span className="font-mono text-sm text-accent">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="text-xl font-semibold">{step.title}</h3>
            <p className="text-[15px] text-pretty text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
