import { projects } from '../data/projects'
import { Icon, ImageSlot, Section, SectionHeader, Tag } from './ui'

function ProjectCard({ project, featured = false }) {
  const { title, description, tags, href, linkLabel, image, imageLabel } = project

  return (
    <article
      className={`flex flex-col rounded-2xl border border-line bg-surface transition-colors hover:border-line-hover ${
        featured ? 'gap-5 p-3' : 'gap-4 p-2.5'
      }`}
    >
      <ImageSlot
        src={image}
        alt={`Captura de tela do projeto ${title}`}
        label={imageLabel}
        className={`aspect-[16/10] w-full ${featured ? 'rounded-[10px]' : 'rounded-lg text-[13px]'}`}
      />

      <div
        className={`flex flex-1 flex-col ${
          featured ? 'gap-3 px-3 pb-3' : 'gap-2.5 px-2.5 pb-2.5'
        }`}
      >
        <h3
          className={
            featured
              ? 'text-2xl leading-tight font-semibold tracking-[-0.015em]'
              : 'text-lg leading-tight font-semibold'
          }
        >
          {title}
        </h3>
        <p
          className={`text-pretty text-muted ${
            featured ? 'text-base' : 'text-sm leading-[1.55]'
          }`}
        >
          {description}
        </p>

        <ul className={`flex flex-wrap ${featured ? 'gap-2' : 'gap-1.5'}`} aria-label="Tecnologias">
          {tags.map((tag) => (
            <li key={tag}>
              <Tag compact={!featured}>{tag}</Tag>
            </li>
          ))}
        </ul>

        <a
          href={href}
          className={`mt-auto inline-flex min-h-11 items-center gap-2 font-mono text-accent hover:underline hover:underline-offset-4 ${
            featured ? 'text-sm' : 'text-[13px]'
          }`}
        >
          {linkLabel}
          <Icon name="external" size={featured ? 16 : 14} />
        </a>
      </div>
    </article>
  )
}

export default function Portfolio() {
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <Section id="portfolio">
      <SectionHeader
        label="// portfólio"
        title="Projetos que saíram do papel e estão no ar."
        text="Cada um começou como um design para reproduzir fielmente e virou um app funcionando, responsivo e publicado. O Economizaê é um projeto próprio, com banco de dados."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {featured.map((project) => (
          <ProjectCard key={project.id} project={project} featured />
        ))}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {others.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}
