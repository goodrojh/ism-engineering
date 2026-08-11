import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { CtaSection } from '../components/CtaSection'
import { Reveal, Section } from '../components/ui'
import { asset, cx } from '../lib/utils'
import { projects } from '../data/projects'

export default function Projects() {
  const segments = useMemo(() => ['Все', ...new Set(projects.map((p) => p.segment))], [])
  const [filter, setFilter] = useState('Все')
  const visible = filter === 'Все' ? projects : projects.filter((p) => p.segment === filter)

  return (
    <>
      <PageHero
        eyebrow="Кейсы"
        title={
          <>
            Объекты
            <br />и результаты
          </>
        }
        lead="Мы показываем не рендеры, а то, что заказчик получил в цифрах: сколько итераций заняла экспертиза, сколько удалось снять со сметы и что вошло в комплект документации."
        breadcrumbs={[{ label: 'Кейсы' }]}
      />

      <Section className="!pt-4">
        <Reveal>
          <div className="flex flex-wrap gap-2 mb-10">
            {segments.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setFilter(s)}
                className={cx(
                  'px-4 py-2 rounded-full text-sm font-medium border transition-colors duration-200',
                  filter === s ? 'bg-ink text-white border-ink' : 'border-ink/12 text-ink/60 hover:border-ink/35 hover:text-ink',
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-4">
          {visible.map((p, i) => (
            <Reveal key={p.slug} delay={Math.min(i * 70, 300)}>
              <Link
                to={`/projects/${p.slug}`}
                className="group h-full flex flex-col rounded-2xl border border-ink/10 bg-white overflow-hidden hover:border-ink/30 transition-colors duration-300"
              >
                <div className="relative aspect-16/10 overflow-hidden bg-ink/5">
                  <img
                    src={asset(`media/${p.image}`)}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider">
                    {p.segment}
                  </span>
                </div>

                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-2xl md:text-[1.75rem] font-semibold tight-2 leading-tight">{p.title}</h2>
                    <span className="w-10 h-10 rounded-full bg-ink/[0.06] group-hover:bg-ink group-hover:text-white flex items-center justify-center transition-colors duration-200 shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                  <p className="mt-2.5 text-ink/50 text-[14px] font-mono">
                    {p.city} · {p.year} · {p.area}
                  </p>
                  <p className="mt-4 text-ink/60 text-[15px] leading-relaxed flex-1">{p.task}</p>

                  <div className="mt-7 pt-6 border-t border-ink/10 grid grid-cols-2 gap-x-6 gap-y-4">
                    {p.results.slice(0, 2).map((r) => (
                      <div key={r.label}>
                        <div className="text-xl font-semibold tight-1">{r.value}</div>
                        <div className="mt-1 text-[13px] text-ink/45 leading-snug">{r.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaSection source="Страница кейсов" />
    </>
  )
}
