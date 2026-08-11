import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowUpRight, Quote } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { CtaSection } from '../components/CtaSection'
import { Container, Reveal, Section } from '../components/ui'
import { asset } from '../lib/utils'
import { getProject, projects } from '../data/projects'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project) return <Navigate to="/projects" replace />

  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow={project.segment}
        title={project.title}
        breadcrumbs={[{ label: 'Кейсы', to: '/projects' }, { label: project.title }]}
        aside={
          <dl className="grid grid-cols-2 gap-x-8 gap-y-6">
            {[
              ['Город', project.city],
              ['Год', project.year],
              ['Площадь', project.area],
              ['Разделы', project.sections.join(', ')],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/40">{k}</dt>
                <dd className="mt-1.5 text-[15px] font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <section className="px-5 sm:px-6">
        <Container>
          <Reveal>
            <div className="relative rounded-[1.75rem] overflow-hidden aspect-16/9 bg-ink/5">
              <img
                src={asset(`media/${project.image}`)}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <Section>
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          <Reveal>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40">Задача</div>
            <p className="mt-5 text-lg md:text-xl leading-relaxed text-ink/80">{project.task}</p>
          </Reveal>
          <Reveal delay={120}>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40">Решение</div>
            <p className="mt-5 text-lg md:text-xl leading-relaxed text-ink/80">{project.solution}</p>
          </Reveal>
        </div>
      </Section>

      <section className="px-5 sm:px-6 pb-6">
        <Container>
          <Reveal>
            <div className="rounded-[2rem] bg-ink text-white p-8 sm:p-12 md:p-14">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Результат</div>
              <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
                {project.results.map((r) => (
                  <div key={r.label}>
                    <div className="text-3xl md:text-[2.6rem] font-semibold tight leading-none">{r.value}</div>
                    <div className="mt-3.5 text-white/50 text-[14px] leading-snug">{r.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {project.quote && (
        <Section>
          <Reveal>
            <figure className="max-w-4xl">
              <Quote className="w-8 h-8 text-ink/20" />
              <blockquote className="mt-6 text-2xl md:text-[2.25rem] font-medium leading-[1.3] tight-2">
                «{project.quote.text}»
              </blockquote>
              <figcaption className="mt-7 text-ink/45 text-[15px]">{project.quote.author}</figcaption>
            </figure>
          </Reveal>
        </Section>
      )}

      <Section className="!pt-0">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-semibold tight-2 mb-8">Другие объекты</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-4">
          {others.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <Link to={`/projects/${p.slug}`} className="group block">
                <div className="relative rounded-2xl overflow-hidden aspect-4/3 bg-ink/5">
                  <img
                    src={asset(`media/${p.image}`)}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold tight-2">{p.title}</h3>
                    <p className="mt-1.5 text-ink/45 text-[14px] font-mono">
                      {p.city} · {p.area}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-ink/[0.06] group-hover:bg-ink group-hover:text-white flex items-center justify-center transition-colors duration-200 shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaSection source={`Кейс: ${project.title}`} />
    </>
  )
}
